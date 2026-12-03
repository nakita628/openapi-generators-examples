import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  S3EtagSchema,
  CreateSimulationApplicationVersionResponseSchema,
} from '../components'

export const createSimulationApplicationVersionHandler = new Hono().post(
  '/createSimulationApplicationVersion',
  describeRoute({
    operationId: 'CreateSimulationApplicationVersion',
    description: 'Creates a simulation application with a specific revision id.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(CreateSimulationApplicationVersionResponseSchema),
          },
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
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The application information for the simulation application.'),
      ),
      currentRevisionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description(
            'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          ),
        ),
      ),
      s3Etags: v.optional(
        v.pipe(
          v.array(S3EtagSchema),
          v.description(
            'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
          ),
        ),
      ),
      imageDigest: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
            v.minCodePoints(0),
            v.maxCodePoints(72),
          ),
          v.description(
            'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
