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
  StartSimulationJobBatchResponseSchema,
  BatchTimeoutInSecondsSchema,
  MaxConcurrencySchema,
  SimulationJobRequestSchema,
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

export const startSimulationJobBatchHandler = new Hono().post(
  '/startSimulationJobBatch',
  describeRoute({
    operationId: 'StartSimulationJobBatch',
    description:
      'Starts a new simulation job batch. The batch is defined using one or more <code>SimulationJobRequest</code> objects. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StartSimulationJobBatchResponseSchema)),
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
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '483': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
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
        clientRequestToken: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_\\-=]*',
            minLength: 1,
            maxLength: 64,
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        ),
        batchPolicy: Type.Optional(
          Type.Object(
            {
              timeoutInSeconds: Type.Optional(
                Type.Intersect([
                  BatchTimeoutInSecondsSchema,
                  Type.Any({
                    description:
                      '<p>The amount of time, in seconds, to wait for the batch to complete. </p> <p>If a batch times out, and there are pending requests that were failing due to an internal failure (like <code>InternalServiceError</code>), they will be moved to the failed list and the batch status will be <code>Failed</code>. If the pending requests were failing for any other reason, the failed pending requests will be moved to the failed list and the batch status will be <code>TimedOut</code>. </p>',
                  }),
                ]),
              ),
              maxConcurrency: Type.Optional(
                Type.Intersect([
                  MaxConcurrencySchema,
                  Type.Any({
                    description:
                      '<p>The number of active simulation jobs create as part of the batch that can be in an active state at the same time. </p> <p>Active states include: <code>Pending</code>,<code>Preparing</code>, <code>Running</code>, <code>Restarting</code>, <code>RunningFailed</code> and <code>Terminating</code>. All other states are terminal states. </p>',
                  }),
                ]),
              ),
            },
            { description: 'Information about the batch policy.' },
          ),
        ),
        createSimulationJobRequests: Type.Array(SimulationJobRequestSchema, {
          minItems: 1,
          maxItems: 1000,
          description: 'A list of simulation job requests to create in the batch.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'A map that contains tag keys and tag values that are attached to the deployment job batch.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
