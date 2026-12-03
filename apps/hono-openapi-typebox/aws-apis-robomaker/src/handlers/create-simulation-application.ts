import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const createSimulationApplicationHandler = new Hono().post(
  '/createSimulationApplication',
  describeRoute({
    operationId: 'CreateSimulationApplication',
    description: 'Creates a simulation application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateSimulationApplicationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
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
                Type.Any({
                  description: 'The name of the robot software suite (ROS distribution).',
                }),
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
  ),
  (c) => { throw new Error('Not implemented') },
)
