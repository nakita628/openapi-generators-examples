import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BulkIdsDtoSchema, TrashResponseDtoSchema } from '../components'

export const trashHandler = new Hono()
  .post(
    '/trash/empty',
    describeRoute({
      description: 'Permanently delete all items in the trash.',
      operationId: 'emptyTrash',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrashResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Empty trash',
      tags: ['Trash'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trash/restore',
    describeRoute({
      description: 'Restore all items in the trash.',
      operationId: 'restoreTrash',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrashResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Restore trash',
      tags: ['Trash'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trash/restore/assets',
    describeRoute({
      description: 'Restore specific assets from the trash.',
      operationId: 'restoreAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrashResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Restore assets',
      tags: ['Trash'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
