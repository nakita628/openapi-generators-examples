import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankAccountListSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BankAccountSchema)) },
          },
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
    validator('json', Schema.toStandardSchemaV1(BankAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank-accounts/:id',
    describeRoute({
      description: 'Retrieves the details of an existing bank account.',
      operationId: 'GetBankAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BankAccountSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BankAccountSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankAccountSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
