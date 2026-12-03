import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      name: type('string')
        .and(/[a-zA-Z0-9_\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the simulation application.'),
      'sources?': type(SourceConfigSchema)
        .array()
        .describe('The sources of the simulation application.'),
      simulationSoftwareSuite: type({
        'name?': type(SimulationSoftwareSuiteTypeSchema).and(
          type('unknown').describe('The name of the simulation software suite.'),
        ),
        'version?': type(SimulationSoftwareSuiteVersionTypeSchema).and(
          type('unknown').describe('The version of the simulation software suite.'),
        ),
      }).describe('Information about a simulation software suite.'),
      robotSoftwareSuite: type({
        'name?': type(RobotSoftwareSuiteTypeSchema).and(
          type('unknown').describe('The name of the robot software suite (ROS distribution).'),
        ),
        'version?': type(RobotSoftwareSuiteVersionTypeSchema).and(
          type('unknown').describe('The version of the robot software suite (ROS distribution).'),
        ),
      }).describe('Information about a robot software suite (ROS distribution).'),
      'renderingEngine?': type({
        'name?': type(RenderingEngineTypeSchema).and(
          type('unknown').describe('The name of the rendering engine.'),
        ),
        'version?': type(RenderingEngineVersionTypeSchema).and(
          type('unknown').describe('The version of the rendering engine.'),
        ),
      }).describe('Information about a rendering engine.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the simulation application.',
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
  ),
  (c) => { throw new Error('Not implemented') },
)
