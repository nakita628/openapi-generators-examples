import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRobotApplicationResponseSchema,
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createRobotApplicationRouter = t.router({
  postCreateRobotApplication: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[a-zA-Z0-9_\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the robot application.'),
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
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A map that contains tag keys and tag values that are attached to the robot application.',
        ),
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
    .output(CreateRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
