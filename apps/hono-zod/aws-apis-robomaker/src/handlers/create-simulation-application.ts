import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagValueSchema,
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
} from '../components'

export const createSimulationApplicationHandler = new Hono().post(
  '/createSimulationApplication',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      name: z
        .string()
        .regex(/[a-zA-Z0-9_\-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the simulation application.' }),
      sources: z
        .array(SourceConfigSchema)
        .meta({ description: 'The sources of the simulation application.' })
        .exactOptional(),
      simulationSoftwareSuite: z
        .object({
          name: z
            .intersection(
              SimulationSoftwareSuiteTypeSchema,
              z.any().meta({ description: 'The name of the simulation software suite.' }),
            )
            .exactOptional(),
          version: z
            .intersection(
              SimulationSoftwareSuiteVersionTypeSchema,
              z.any().meta({ description: 'The version of the simulation software suite.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a simulation software suite.' }),
      robotSoftwareSuite: z
        .object({
          name: z
            .intersection(
              RobotSoftwareSuiteTypeSchema,
              z
                .any()
                .meta({ description: 'The name of the robot software suite (ROS distribution).' }),
            )
            .exactOptional(),
          version: z
            .intersection(
              RobotSoftwareSuiteVersionTypeSchema,
              z
                .any()
                .meta({
                  description: 'The version of the robot software suite (ROS distribution).',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
      renderingEngine: z
        .object({
          name: z
            .intersection(
              RenderingEngineTypeSchema,
              z.any().meta({ description: 'The name of the rendering engine.' }),
            )
            .exactOptional(),
          version: z
            .intersection(
              RenderingEngineVersionTypeSchema,
              z.any().meta({ description: 'The version of the rendering engine.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a rendering engine.' })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the simulation application.',
        })
        .exactOptional(),
      environment: z
        .object({
          uri: z
            .intersection(
              RepositoryUrlSchema,
              z
                .any()
                .meta({
                  description:
                    'The Docker image URI for either your robot or simulation applications.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The object that contains the Docker image URI for either your robot or simulation applications.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
