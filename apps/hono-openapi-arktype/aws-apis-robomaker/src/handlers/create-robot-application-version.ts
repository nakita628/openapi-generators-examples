import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  CreateRobotApplicationVersionResponseSchema,
  S3EtagSchema,
} from '../components'

export const createRobotApplicationVersionHandler = new Hono().post(
  '/createRobotApplicationVersion',
  describeRoute({
    operationId: 'CreateRobotApplicationVersion',
    description: 'Creates a version of a robot application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateRobotApplicationVersionResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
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
      application: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The application information for the robot application.'),
      'currentRevisionId?': type('string')
        .and(/[a-zA-Z0-9_.\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe(
          'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
        ),
      's3Etags?': type(S3EtagSchema)
        .array()
        .describe(
          'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
        ),
      'imageDigest?': type('string')
        .and(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))
        .describe(
          'A SHA256 identifier for the Docker image that you use for your robot application.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
