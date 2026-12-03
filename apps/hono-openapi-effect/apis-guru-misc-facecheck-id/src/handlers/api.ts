import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrowserJsonResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Remove an image from a search request',
      tags: ['FaceCheckAPI'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_search: Schema.optionalKey(Schema.String),
          id_pic: Schema.optionalKey(Schema.String),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InfoResponseSchema)) },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrowserJsonResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Submit a search request to the search engine and get back search results that contain URLs and all images in base64/webp format',
      tags: ['FaceCheckAPI'],
    }),
    validator('json', Schema.toStandardSchemaV1(SearchDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload_pic',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrowserJsonResponseSchema)),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_search: Schema.optionalKey(Schema.String),
          images: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
