import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  RejectEmailNotFoundErrorSchema,
  RejectPhoneNotFoundErrorSchema,
  RejectSubaccountNotFoundErrorSchema,
  RejectsAddRequestSchema,
  RejectsAddResponseSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteResponseSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListResponseSchema,
  RejectsListSmsRequestSchema,
  RejectsListSmsResponseSchema,
  RejectsSmsRejectSchema,
  RequestLimitExceededErrorSchema,
  ServerErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RejectsModel } from './model'

export const rejects = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    RejectEmailNotFoundError: RejectEmailNotFoundErrorSchema,
    RejectPhoneNotFoundError: RejectPhoneNotFoundErrorSchema,
    RejectSubaccountNotFoundError: RejectSubaccountNotFoundErrorSchema,
    RejectsAddRequest: RejectsAddRequestSchema,
    RejectsAddResponse: RejectsAddResponseSchema,
    RejectsAddSmsRequest: RejectsAddSmsRequestSchema,
    RejectsDeleteRequest: RejectsDeleteRequestSchema,
    RejectsDeleteResponse: RejectsDeleteResponseSchema,
    RejectsDeleteSmsRequest: RejectsDeleteSmsRequestSchema,
    RejectsListRequest: RejectsListRequestSchema,
    RejectsListResponse: RejectsListResponseSchema,
    RejectsListSmsRequest: RejectsListSmsRequestSchema,
    RejectsListSmsResponse: RejectsListSmsResponseSchema,
    RejectsSmsReject: RejectsSmsRejectSchema,
    RequestLimitExceededError: RequestLimitExceededErrorSchema,
    ServerError: ServerErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/rejects/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RejectsAddRequest',
    response: {
      200: 'RejectsAddResponse',
      401: 'InvalidKeyError',
      404: 'RejectSubaccountNotFoundError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Rejects'],
      summary: 'Add email to rejection blacklist',
      description:
        'Adds an email to your email rejection denylist. Addresses that you add manually will never expire and there is no reputation penalty for removing them from your denylist. Attempting to denylist an address that has been whitelisted will have no effect.',
      operationId: 'rejects/add',
    },
  })
  .post('/rejects/add-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RejectsAddSmsRequest',
    response: {
      200: 'RejectsSmsReject',
      401: 'InvalidKeyError',
      404: 'RejectSubaccountNotFoundError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Rejects'],
      summary: 'Add phone number to SMS rejection denylist',
      description:
        'Adds a phone number to your SMS rejection denylist. Phone numbers that you add manually will never expire and there is no reputation penalty for removing them from your denylist.',
      operationId: 'rejects/add-sms',
    },
  })
  .post('/rejects/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RejectsListRequest',
    response: {
      200: 'RejectsListResponse',
      401: 'InvalidKeyError',
      404: 'RejectSubaccountNotFoundError',
      429: 'RequestLimitExceededError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Rejects'],
      summary: 'List rejection blacklist entries',
      description:
        'Retrieves your email rejection denylist. You can provide an email address to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
      operationId: 'rejects/list',
    },
  })
  .post('/rejects/list-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RejectsListSmsRequest',
    response: {
      200: 'RejectsListSmsResponse',
      401: 'InvalidKeyError',
      422: 'ValidationError',
      429: 'RequestLimitExceededError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Rejects'],
      summary: 'List SMS rejection denylist entries',
      description:
        'Retrieves your SMS rejection denylist. You can provide a phone number to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
      operationId: 'rejects/list-sms',
    },
  })
  .post('/rejects/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RejectsDeleteRequest',
    response: {
      200: 'RejectsDeleteResponse',
      401: 'InvalidKeyError',
      404: 'RejectEmailNotFoundError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Rejects'],
      summary: 'Delete email from rejection blacklist',
      description:
        'Deletes an email rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
      operationId: 'rejects/delete',
    },
  })
  .post('/rejects/delete-sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RejectsDeleteSmsRequest',
    response: {
      200: 'RejectsSmsReject',
      401: 'InvalidKeyError',
      404: 'RejectPhoneNotFoundError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Rejects'],
      summary: 'Delete phone number from SMS rejection denylist',
      description:
        'Deletes an SMS rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
      operationId: 'rejects/delete-sms',
    },
  })
