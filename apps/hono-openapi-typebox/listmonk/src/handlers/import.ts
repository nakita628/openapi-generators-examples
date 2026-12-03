import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ImportStatusSchema } from '../components'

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

export const importHandler = new Hono()
  .get(
    '/import/subscribers',
    describeRoute({
      description: 'returns import status.',
      operationId: 'getImportSubscribers',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'import status',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(ImportStatusSchema) })),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/import/subscribers',
    describeRoute({
      description:
        'handles the uploading and bulk importing of a ZIP file of one or more CSV files.',
      operationId: 'importSubscribers',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'updated import status',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(ImportStatusSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          params: Type.Optional(
            Type.String({
              description:
                'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
              examples: [
                '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
              ],
            }),
          ),
          file: Type.Optional(Type.String({ description: 'File for upload.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/import/subscribers',
    describeRoute({
      description: 'sends a stop signal to the importer.',
      operationId: 'stopImportSubscribers',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(ImportStatusSchema) })),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/import/subscribers/logs',
    describeRoute({
      description: 'returns import logs from an ongoing import',
      operationId: 'getImportSubscriberLogs',
      tags: ['Import'],
      responses: {
        '200': {
          description: 'import statistics',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
