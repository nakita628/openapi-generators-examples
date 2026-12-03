import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  WalletTransactionCreateInputSchema,
  WalletTransactionsSchema,
  WalletTransactionSchema,
  WalletTransactionPaymentUrlSchema,
  WalletTransactionConsumptionsPaginatedSchema,
  WalletTransactionFundingsPaginatedSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const walletTransactionsHandler = new Hono()
  .post(
    '/wallet_transactions',
    describeRoute({
      tags: ['wallets'],
      summary: 'Top up a wallet',
      description: 'This endpoint is used to top-up an active wallet.',
      operationId: 'createWalletTransaction',
      responses: {
        '200': {
          description: 'Wallet transaction created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WalletTransactionsSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id',
    describeRoute({
      tags: ['wallets'],
      summary: 'Retrieve a wallet transaction',
      description: 'This endpoint is used to retrieve a specific wallet transaction.',
      operationId: 'findWalletTransaction',
      responses: {
        '200': {
          description: 'Wallet transaction',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WalletTransactionSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet_transactions/:lago_id/payment_url',
    describeRoute({
      tags: ['wallets'],
      summary: 'Generate a payment URL',
      description: 'This endpoint generates a checkout link for a specific wallet transaction.',
      operationId: 'walletTransactionPaymentUrl',
      responses: {
        '200': {
          description: 'Payment URL has been generated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WalletTransactionPaymentUrlSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/consumptions',
    describeRoute({
      tags: ['wallets'],
      summary: 'List all consumptions for a wallet transaction',
      description:
        'This endpoint is used to list all consumption records for an inbound wallet transaction. It shows how the credits from this inbound transaction were consumed by outbound transactions. Only available for traceable wallets.',
      operationId: 'findAllWalletTransactionConsumptions',
      responses: {
        '200': {
          description: 'Wallet transaction consumptions',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WalletTransactionConsumptionsPaginatedSchema),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallet_transactions/:lago_id/fundings',
    describeRoute({
      tags: ['wallets'],
      summary: 'List all fundings for a wallet transaction',
      description:
        'This endpoint is used to list all funding records for an outbound wallet transaction. It shows which inbound transactions funded this outbound transaction. Only available for traceable wallets.',
      operationId: 'findAllWalletTransactionFundings',
      responses: {
        '200': {
          description: 'Wallet transaction fundings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WalletTransactionFundingsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
