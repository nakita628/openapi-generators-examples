import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { LinkCreateRequestSchema, LinkResponseSchema, PageLinkResponseSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    describeRoute({
      operationId: 'getPaymentLinks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PageLinkResponseSchema)),
            },
          },
          description: 'default response',
        },
      },
      security: [{ getMultipleAuth: [] }],
      summary: 'List all payment links.',
      tags: ['Link Management'],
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          merchantId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          accountId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          portalId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          mode: Schema.String.check(Schema.isPattern(/live|test/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-links',
    describeRoute({
      operationId: 'createPaymentLink',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ createAuth: [] }],
      summary: 'Create a payment link.',
      tags: ['Link Management'],
    }),
    validator('json', Schema.toStandardSchemaV1(LinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-links/:linkId',
    describeRoute({
      operationId: 'getPaymentLink',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ getSingleAuth: [] }],
      summary: 'Get payment link by id.',
      tags: ['Link Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    describeRoute({
      operationId: 'updatePaymentLink',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkResponseSchema)) },
          },
          description: 'default response',
        },
      },
      security: [{ createAuth: [] }],
      summary: 'Update a payment link.',
      tags: ['Link Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
