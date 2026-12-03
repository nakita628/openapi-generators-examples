import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  ShortCodeSchema,
  UpdateShortCodeRequestSchema,
} from '../../components/schemas'
import { ShortCodesModel } from './model'

export const shortCodes = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    ShortCode: ShortCodeSchema,
    UpdateShortCodeRequest: UpdateShortCodeRequestSchema,
  })
  .get('/short_codes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShortCodesModel.listShortCodesQuery,
    response: { 200: ShortCodesModel.listShortCodesResponse200, default: 'Errors' },
    detail: { tags: ['Short Codes'], summary: 'List short codes', operationId: 'listShortCodes' },
  })
  .get('/short_codes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShortCodesModel.retrieveShortCodeParams,
    response: { 200: ShortCodesModel.retrieveShortCodeResponse200, default: 'Errors' },
    detail: {
      tags: ['Short Codes'],
      summary: 'Retrieve a short code',
      operationId: 'retrieveShortCode',
    },
  })
  .patch('/short_codes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ShortCodesModel.updateShortCodeParams,
    body: 'UpdateShortCodeRequest',
    response: { 200: ShortCodesModel.updateShortCodeResponse200, default: 'Errors' },
    detail: {
      tags: ['Short Codes'],
      summary: 'Update short code',
      description:
        'Update the settings for a specific short code. To unbind a short code from a profile, set the `messaging_profile_id` to `null` or an empty string.',
      operationId: 'updateShortCode',
    },
  })
