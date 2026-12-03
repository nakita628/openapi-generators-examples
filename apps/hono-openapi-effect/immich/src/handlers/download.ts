import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DownloadArchiveDtoSchema,
  DownloadInfoDtoSchema,
  DownloadResponseDtoSchema,
} from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    describeRoute({
      description:
        'Download a ZIP archive containing the specified assets. The assets must have been previously requested via the "getDownloadInfo" endpoint.',
      operationId: 'downloadArchive',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download asset archive',
      tags: ['Download'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DownloadArchiveDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    describeRoute({
      description:
        'Retrieve information about how to request a download for the specified assets or album. The response includes groups of assets that can be downloaded together.',
      operationId: 'getDownloadInfo',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DownloadResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve download information',
      tags: ['Download'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DownloadInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
