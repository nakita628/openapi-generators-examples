import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  SourceConfigSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  RepositoryUrlSchema,
  CreateSimulationApplicationResponseSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
} from '../components'

export const createSimulationApplicationHandler = new Hono().post(
  '/createSimulationApplication',
  describeRoute({
    operationId: 'CreateSimulationApplication',
    description: 'Creates a simulation application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateSimulationApplicationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '485': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the simulation application.'),
      ),
      sources: v.optional(
        v.pipe(
          v.array(SourceConfigSchema),
          v.description('The sources of the simulation application.'),
        ),
      ),
      simulationSoftwareSuite: v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              SimulationSoftwareSuiteTypeSchema,
              v.pipe(v.any(), v.description('The name of the simulation software suite.')),
            ]),
            version: v.intersect([
              SimulationSoftwareSuiteVersionTypeSchema,
              v.pipe(v.any(), v.description('The version of the simulation software suite.')),
            ]),
          }),
        ),
        v.description('Information about a simulation software suite.'),
      ),
      robotSoftwareSuite: v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              RobotSoftwareSuiteTypeSchema,
              v.pipe(
                v.any(),
                v.description('The name of the robot software suite (ROS distribution).'),
              ),
            ]),
            version: v.intersect([
              RobotSoftwareSuiteVersionTypeSchema,
              v.pipe(
                v.any(),
                v.description('The version of the robot software suite (ROS distribution).'),
              ),
            ]),
          }),
        ),
        v.description('Information about a robot software suite (ROS distribution).'),
      ),
      renderingEngine: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.intersect([
                RenderingEngineTypeSchema,
                v.pipe(v.any(), v.description('The name of the rendering engine.')),
              ]),
              version: v.intersect([
                RenderingEngineVersionTypeSchema,
                v.pipe(v.any(), v.description('The version of the rendering engine.')),
              ]),
            }),
          ),
          v.description('Information about a rendering engine.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the simulation application.',
          ),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.partial(
            v.object({
              uri: v.intersect([
                RepositoryUrlSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Docker image URI for either your robot or simulation applications.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The object that contains the Docker image URI for either your robot or simulation applications.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
