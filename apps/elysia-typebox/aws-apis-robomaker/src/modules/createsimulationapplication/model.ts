import { t, type UnwrapSchema } from 'elysia'
import {
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreatesimulationapplicationModel = {
  CreateSimulationApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSimulationApplicationBody: t.Object({
    name: t.String({
      pattern: '[a-zA-Z0-9_\\-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the simulation application.',
    }),
    sources: t.Optional(
      t.Array(SourceConfigSchema, { description: 'The sources of the simulation application.' }),
    ),
    simulationSoftwareSuite: t.Object(
      {
        name: t.Optional(t.Intersect([SimulationSoftwareSuiteTypeSchema, t.Unknown()])),
        version: t.Optional(t.Intersect([SimulationSoftwareSuiteVersionTypeSchema, t.Unknown()])),
      },
      { description: 'Information about a simulation software suite.' },
    ),
    robotSoftwareSuite: t.Object(
      {
        name: t.Optional(t.Intersect([RobotSoftwareSuiteTypeSchema, t.Unknown()])),
        version: t.Optional(t.Intersect([RobotSoftwareSuiteVersionTypeSchema, t.Unknown()])),
      },
      { description: 'Information about a robot software suite (ROS distribution).' },
    ),
    renderingEngine: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([RenderingEngineTypeSchema, t.Unknown()])),
          version: t.Optional(t.Intersect([RenderingEngineVersionTypeSchema, t.Unknown()])),
        },
        { description: 'Information about a rendering engine.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the simulation application.',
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

export type CreatesimulationapplicationModel = {
  [k in keyof typeof CreatesimulationapplicationModel]: UnwrapSchema<
    (typeof CreatesimulationapplicationModel)[k]
  >
}
