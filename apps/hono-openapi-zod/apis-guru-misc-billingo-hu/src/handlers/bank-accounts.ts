import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BankAccountSchema,
  BankAccountListSchema,
  BadRequestResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const bankAccountsHandler = new Hono()
  .get(
    '/bank-accounts',
    describeRoute({
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recent bank account appearing first.',
      operationId: 'ListBankAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BankAccountListSchema) } },
          description: 'Success response',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'List all bank account',
      tags: ['BankAccount'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank-accounts',
    describeRoute({
      description:
        'Create a new bank account. Returns a bank account object if the create is succeded.',
      operationId: 'CreateBankAccount',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'BankAccount created successfully.',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Create a bank account',
      tags: ['BankAccount'],
    }),
    validator('json', BankAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank-accounts/:id',
    describeRoute({
      description: 'Retrieves the details of an existing bank account.',
      operationId: 'GetBankAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'Success response',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Retrieve a bank account',
      tags: ['BankAccount'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bank-accounts/:id',
    describeRoute({
      description:
        'Update an existing bank accounts. Returns a bank account object if the update is succeded.',
      operationId: 'UpdateBankAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'Bank account updated successfully.',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Update a bank account',
      tags: ['BankAccount'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', BankAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bank-accounts/:id',
    describeRoute({
      description: 'Delete an existing bank account.',
      operationId: 'DeleteBankAccount',
      responses: {
        '204': {
          description: 'Bank account deleted successfully.',
          headers: {
            'Retry-After': {
              description: 'How many seconds you have to wait before making new request.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Request limit per minute.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of requests left for the time window.',
              schema: { format: 'int32', type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'The timestamp at which the current rate limit window resets.',
              schema: { format: 'int32', type: 'integer' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
      summary: 'Delete a bank account',
      tags: ['BankAccount'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
