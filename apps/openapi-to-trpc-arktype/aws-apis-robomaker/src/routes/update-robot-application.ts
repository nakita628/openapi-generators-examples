import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  UpdateRobotApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const updateRobotApplicationRouter = t.router({
  postUpdateRobotApplication: t.procedure
    .input(
      type({
        application: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The application information for the robot application.'),
        'sources?': type(SourceConfigSchema)
          .array()
          .describe('The sources of the robot application.'),
        robotSoftwareSuite: type({
          'name?': type(RobotSoftwareSuiteTypeSchema).and(
            type('unknown').describe('The name of the robot software suite (ROS distribution).'),
          ),
          'version?': type(RobotSoftwareSuiteVersionTypeSchema).and(
            type('unknown').describe('The version of the robot software suite (ROS distribution).'),
          ),
        }).describe('Information about a robot software suite (ROS distribution).'),
        'currentRevisionId?': type('string')
          .and(/[a-zA-Z0-9_.\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('The revision id for the robot application.'),
        'environment?': type({
          'uri?': type(RepositoryUrlSchema).and(
            type('unknown').describe(
              'The Docker image URI for either your robot or simulation applications.',
            ),
          ),
        }).describe(
          'The object that contains the Docker image URI for either your robot or simulation applications.',
        ),
      }),
    )
    .output(UpdateRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
