import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  RedirectResponseSchema,
  RenderRequestSchema,
  RenderResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    RedirectResponse: RedirectResponseSchema,
    RenderRequest: RenderRequestSchema,
    RenderResponse: RenderResponseSchema,
  })
  .post('/v1/render/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RenderRequest',
    response: {
      200: 'RenderResponse',
      307: 'RedirectResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Render a URL as an image or video',
      operationId: 'renderSync',
      security: [{ SecretKey: [] }],
    },
  })
