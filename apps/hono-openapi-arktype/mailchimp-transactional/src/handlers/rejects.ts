import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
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
  UnauthorizedResponse,
  RejectEmailNotFoundResponse,
  RejectPhoneNotFoundResponse,
  RejectSubaccountNotFoundResponse,
  RateLimitedResponse,
  ServerErrorResponse,
  ValidationErrorResponse,
} from '../components'

export const rejectsHandler = new Hono()
  .post(
    '/rejects/add',
    describeRoute({
      tags: ['Rejects'],
      summary: 'Add email to rejection blacklist',
      description:
        'Adds an email to your email rejection denylist. Addresses that you add manually will never expire and there is no reputation penalty for removing them from your denylist. Attempting to denylist an address that has been whitelisted will have no effect.',
      operationId: 'rejects/add',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RejectsAddResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': RejectSubaccountNotFoundResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', RejectsAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/add-sms',
    describeRoute({
      tags: ['Rejects'],
      summary: 'Add phone number to SMS rejection denylist',
      description:
        'Adds a phone number to your SMS rejection denylist. Phone numbers that you add manually will never expire and there is no reputation penalty for removing them from your denylist.',
      operationId: 'rejects/add-sms',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RejectsSmsRejectSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': RejectSubaccountNotFoundResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', RejectsAddSmsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/list',
    describeRoute({
      tags: ['Rejects'],
      summary: 'List rejection blacklist entries',
      description:
        'Retrieves your email rejection denylist. You can provide an email address to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
      operationId: 'rejects/list',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RejectsListResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': RejectSubaccountNotFoundResponse,
        '429': RateLimitedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', RejectsListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/list-sms',
    describeRoute({
      tags: ['Rejects'],
      summary: 'List SMS rejection denylist entries',
      description:
        'Retrieves your SMS rejection denylist. You can provide a phone number to limit the results. Returns up to 1000 results. By default, entries that have expired are excluded from the results; set include_expired to true to include them.',
      operationId: 'rejects/list-sms',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RejectsListSmsResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
        '429': RateLimitedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', RejectsListSmsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/delete',
    describeRoute({
      tags: ['Rejects'],
      summary: 'Delete email from rejection blacklist',
      description:
        'Deletes an email rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
      operationId: 'rejects/delete',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RejectsDeleteResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': RejectEmailNotFoundResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', RejectsDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/delete-sms',
    describeRoute({
      tags: ['Rejects'],
      summary: 'Delete phone number from SMS rejection denylist',
      description:
        'Deletes an SMS rejection. There is no limit to how many rejections you can remove from your denylist, but keep in mind that each deletion has an affect on your reputation.',
      operationId: 'rejects/delete-sms',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(RejectsSmsRejectSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': RejectPhoneNotFoundResponse,
        '422': ValidationErrorResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', RejectsDeleteSmsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
