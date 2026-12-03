import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TypesIdSchema } from '../components'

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

export const pitHandler = new Hono().delete(
  '/_pit',
  describeRoute({
    tags: ['search'],
    summary: 'Close a point in time',
    description:
      'A point in time must be opened explicitly before being used in search requests.\nThe `keep_alive` parameter tells Elasticsearch how long it should persist.\nA point in time is automatically closed when the `keep_alive` period has elapsed.\nHowever, keeping points in time has a cost; close them as soon as they are no longer required for search requests.',
    operationId: 'close-point-in-time',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  succeeded: Type.Boolean({
                    description:
                      'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
                  }),
                  num_freed: Type.Number({
                    description: 'The number of search contexts that were successfully closed.',
                  }),
                }),
              ),
            ),
            examples: {
              ClosePointInTimeResponseExample1: {
                description: 'A successful response from `DELETE /_pit`.',
                value: '{\n  "succeeded": true, \n  "num_freed": 3     \n}',
              },
            },
          },
        },
      },
      '404': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ succeeded: Type.Boolean(), num_freed: Type.Number() }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
  (c) => { throw new Error('Not implemented') },
)
