import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ActionSchema,
  FieldSchema,
  GetOGResponseSchema,
  ImageDataSchema,
  ImagesSchema,
} from '../../components/schemas'
import { OgModel } from './model'

export const og = new Elysia()
  .model({
    APIError: APIErrorSchema,
    Action: ActionSchema,
    Field: FieldSchema,
    GetOGResponse: GetOGResponseSchema,
    ImageData: ImageDataSchema,
    Images: ImagesSchema,
  })
  .get('/og', ({ query }) => { throw new Error('Not implemented') }, {
    query: OgModel.GetOGQuery,
    response: { 200: 'GetOGResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Messages'],
      summary: 'Get OG',
      description: 'Get an OpenGraph attachment for a link',
      operationId: 'GetOG',
    },
  })
