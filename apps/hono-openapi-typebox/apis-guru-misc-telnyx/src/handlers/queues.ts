import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListQueueCallsResponseResponse,
  NotFoundResponseResponse,
  QueueCallResponseResponse,
  QueueResponseResponse,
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

export const queuesHandler = new Hono()
  .get(
    '/queues/:queue_name',
    describeRoute({
      description: 'Retrieve an existing call queue',
      operationId: 'retrieveCallQueue',
      responses: { '200': QueueResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve a call queue',
      tags: ['Queue Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queue_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queue_name/calls',
    describeRoute({
      description: 'Retrieve the list of calls in an existing queue',
      operationId: 'listQueueCalls',
      responses: { '200': ListQueueCallsResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve calls from a queue',
      tags: ['Queue Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queue_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queue_name/calls/:call_control_id',
    describeRoute({
      description: 'Retrieve an existing call from an existing queue',
      operationId: 'retrieveCallFromQueue',
      responses: { '200': QueueCallResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve a call from a queue',
      tags: ['Queue Commands'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ queue_name: Type.String(), call_control_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
