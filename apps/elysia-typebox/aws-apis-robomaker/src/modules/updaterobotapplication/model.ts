import { t, type UnwrapSchema } from 'elysia'
import {
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
} from '../../components/schemas'

export const UpdaterobotapplicationModel = {
  UpdateRobotApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRobotApplicationBody: t.Object({
    application: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The application information for the robot application.',
    }),
    sources: t.Optional(
      t.Array(SourceConfigSchema, { description: 'The sources of the robot application.' }),
    ),
    robotSoftwareSuite: t.Object(
      {
        name: t.Optional(t.Intersect([RobotSoftwareSuiteTypeSchema, t.Unknown()])),
        version: t.Optional(t.Intersect([RobotSoftwareSuiteVersionTypeSchema, t.Unknown()])),
      },
      { description: 'Information about a robot software suite (ROS distribution).' },
    ),
    currentRevisionId: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.\\-]*',
        minLength: 1,
        maxLength: 40,
        description: 'The revision id for the robot application.',
      }),
    ),
    environment: t.Optional(
      t.Object(
        { uri: t.Optional(t.Intersect([RepositoryUrlSchema, t.Unknown()])) },
        {
          description:
            'The object that contains the Docker image URI for either your robot or simulation applications.',
        },
      ),
    ),
  }),
} as const

export type UpdaterobotapplicationModel = {
  [k in keyof typeof UpdaterobotapplicationModel]: UnwrapSchema<
    (typeof UpdaterobotapplicationModel)[k]
  >
}
