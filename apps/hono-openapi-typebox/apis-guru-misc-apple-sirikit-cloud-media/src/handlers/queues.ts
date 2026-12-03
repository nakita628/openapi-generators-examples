import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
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
  .post(
    '/queues/playMedia',
    describeRoute({
      operationId: 'playMediaOnQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QueueSchema)) } },
          description: '',
        },
        '204': { description: '' },
        '401': { description: '' },
        '410': { description: '' },
      },
      summary: 'playMedia',
      tags: ['queues'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-applecloudextension-session-id': Type.String({ minLength: 1, maxLength: 128 }),
          'x-applecloudextension-retry-count': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'user-agent': Type.String({
            pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
            maxLength: 250,
          }),
          'accept-language': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlayMediaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/updateActivity',
    describeRoute({
      operationId: 'updateActivityOnQueue',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateActivityResponseSchema)),
            },
          },
          description: '',
        },
        '204': { description: '' },
        '401': { description: '' },
        '404': { description: '' },
        '410': { description: '' },
      },
      summary: 'updateActivity',
      tags: ['queues'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-applecloudextension-session-id': Type.String({ minLength: 1, maxLength: 128 }),
          'x-applecloudextension-retry-count': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'user-agent': Type.String({
            pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
            maxLength: 250,
          }),
          'accept-language': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
