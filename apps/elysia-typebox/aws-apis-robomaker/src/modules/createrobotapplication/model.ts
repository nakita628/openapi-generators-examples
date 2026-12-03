import { t, type UnwrapSchema } from 'elysia'
import {
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreaterobotapplicationModel = {
  CreateRobotApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRobotApplicationBody: t.Object({
    name: t.String({
      pattern: '[a-zA-Z0-9_\\-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the robot application.',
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
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the robot application.',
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

export type CreaterobotapplicationModel = {
  [k in keyof typeof CreaterobotapplicationModel]: UnwrapSchema<
    (typeof CreaterobotapplicationModel)[k]
  >
}
