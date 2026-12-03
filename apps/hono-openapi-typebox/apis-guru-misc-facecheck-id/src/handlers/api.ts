import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from '../components'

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

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrowserJsonResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Remove an image from a search request',
      tags: ['FaceCheckAPI'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id_search: Type.Optional(Type.String()),
          id_pic: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/info',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InfoResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Returns remaining search credits, search engine online status, and number of indexed faces',
      tags: ['FaceCheckAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrowserJsonResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Submit a search request to the search engine and get back search results that contain URLs and all images in base64/webp format',
      tags: ['FaceCheckAPI'],
    }),
    validator('json', toStandardSchemaV1(SearchDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload_pic',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrowserJsonResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary:
        'Upload 1 to 3 images as multipart/form-data, and get back a search request that contains id_search and 1 to 3 preview thumbnails',
      tags: ['FaceCheckAPI'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          id_search: Type.Optional(Type.String()),
          images: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
