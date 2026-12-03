import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      name: Type.String({
        pattern: '[a-zA-Z0-9_\\-]*',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the simulation application.',
      }),
      sources: Type.Optional(
        Type.Array(SourceConfigSchema, {
          description: 'The sources of the simulation application.',
        }),
      ),
      simulationSoftwareSuite: Type.Object(
        {
          name: Type.Optional(
            Type.Intersect([
              SimulationSoftwareSuiteTypeSchema,
              Type.Any({ description: 'The name of the simulation software suite.' }),
            ]),
          ),
          version: Type.Optional(
            Type.Intersect([
              SimulationSoftwareSuiteVersionTypeSchema,
              Type.Any({ description: 'The version of the simulation software suite.' }),
            ]),
          ),
        },
        { description: 'Information about a simulation software suite.' },
      ),
      robotSoftwareSuite: Type.Object(
        {
          name: Type.Optional(
            Type.Intersect([
              RobotSoftwareSuiteTypeSchema,
              Type.Any({ description: 'The name of the robot software suite (ROS distribution).' }),
            ]),
          ),
          version: Type.Optional(
            Type.Intersect([
              RobotSoftwareSuiteVersionTypeSchema,
              Type.Any({
                description: 'The version of the robot software suite (ROS distribution).',
              }),
            ]),
          ),
        },
        { description: 'Information about a robot software suite (ROS distribution).' },
      ),
      renderingEngine: Type.Optional(
        Type.Object(
          {
            name: Type.Optional(
              Type.Intersect([
                RenderingEngineTypeSchema,
                Type.Any({ description: 'The name of the rendering engine.' }),
              ]),
            ),
            version: Type.Optional(
              Type.Intersect([
                RenderingEngineVersionTypeSchema,
                Type.Any({ description: 'The version of the rendering engine.' }),
              ]),
            ),
          },
          { description: 'Information about a rendering engine.' },
        ),
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the simulation application.',
        }),
      ),
      environment: Type.Optional(
        Type.Object(
          {
            uri: Type.Optional(
              Type.Intersect([
                RepositoryUrlSchema,
                Type.Any({
                  description:
                    'The Docker image URI for either your robot or simulation applications.',
                }),
              ]),
            ),
          },
          {
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
