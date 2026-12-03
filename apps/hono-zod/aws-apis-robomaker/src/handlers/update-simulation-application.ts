import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
} from '../components'

export const updateSimulationApplicationHandler = new Hono().post(
  '/updateSimulationApplication',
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
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The application information for the simulation application.' }),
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
      currentRevisionId: z
        .string()
        .regex(/[a-zA-Z0-9_.\-]*/)
        .min(1)
        .max(40)
        .meta({ description: 'The revision id for the robot application.' })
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
