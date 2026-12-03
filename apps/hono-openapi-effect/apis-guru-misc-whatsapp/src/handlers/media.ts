import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UploadMediaResponseSchema } from '../components'

export const mediaHandler = new Hono()
  .post(
    '/media',
    describeRoute({
      deprecated: false,
      operationId: 'UploadMedia',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadMediaResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Upload-Media',
      tags: ['Media'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:MediaId',
    describeRoute({
      deprecated: false,
      operationId: 'DownloadMedia',
      responses: { '200': { content: { 'application/json': {} }, description: '' } },
      summary: 'Download-Media',
      tags: ['Media'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:MediaId',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteMedia',
      responses: { '200': { description: '' } },
      summary: 'Delete-Media',
      tags: ['Media'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
