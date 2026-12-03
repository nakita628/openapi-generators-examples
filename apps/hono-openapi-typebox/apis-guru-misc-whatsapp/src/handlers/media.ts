import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UploadMediaResponseSchema } from '../components'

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

export const mediaHandler = new Hono()
  .post(
    '/media',
    describeRoute({
      deprecated: false,
      operationId: 'UploadMedia',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UploadMediaResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ MediaId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ MediaId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
