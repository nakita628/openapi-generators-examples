import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrowserJsonResponseSchema) } },
          description: 'Success',
        },
      },
      summary: 'Remove an image from a search request',
      tags: ['FaceCheckAPI'],
    }),
    validator('query', type({ 'id_search?': 'string', 'id_pic?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/info',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InfoResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(BrowserJsonResponseSchema) } },
          description: 'Success',
        },
      },
      summary:
        'Submit a search request to the search engine and get back search results that contain URLs and all images in base64/webp format',
      tags: ['FaceCheckAPI'],
    }),
    validator('json', SearchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload_pic',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BrowserJsonResponseSchema) } },
          description: 'Success',
        },
      },
      summary:
        'Upload 1 to 3 images as multipart/form-data, and get back a search request that contains id_search and 1 to 3 preview thumbnails',
      tags: ['FaceCheckAPI'],
    }),
    validator(
      'form',
      type({
        'id_search?': 'string',
        'images?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
