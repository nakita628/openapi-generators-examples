import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DownloadArchiveDtoSchema,
  DownloadInfoDtoSchema,
  DownloadResponseDtoSchema,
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
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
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
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DownloadArchiveDtoSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DownloadResponseDtoSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DownloadInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
