import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ImportStatusSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
              jsonSchemaExamples: [
                '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
              ],
            }),
          ),
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'File for upload.' }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ImportStatusSchema) }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
