import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponseSmtpApiTokenViewForwardPagingSchema,
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
  SmtpApiTokenRequestEggSchema,
  SmtpApiTokenViewSchema,
  ErrorResponse,
} from '../components'

export const marketingHandler = new Hono()
  .post(
    '/marketing/transactional/2026-09/single-email/send',
    describeRoute({
      tags: ['Send transactional email'],
      summary: 'Send a single send transactional email asynchronously.',
      description:
        'Asynchronously send a transactional email. Returns the status of the email send with a statusId that can be used to continuously query for the status using the Email Send Status API.',
      operationId: 'post-/marketing/transactional/2026-09/single-email/send_sendEmail',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailSendStatusViewSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicSingleSendRequestEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens',
    describeRoute({
      tags: ['SMTP Tokens'],
      summary: 'Query SMTP API tokens by campaign name or an emailCampaignId.',
      description:
        'Query multiple SMTP API tokens by campaign name or a single token by emailCampaignId.',
      operationId: 'get-/marketing/transactional/2026-09/smtp-tokens_getTokensPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponseSmtpApiTokenViewForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          campaignName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          emailCampaignId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens',
    describeRoute({
      tags: ['SMTP Tokens'],
      summary: 'Create a SMTP API token.',
      description: 'Create a SMTP API token.',
      operationId: 'post-/marketing/transactional/2026-09/smtp-tokens_createToken',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmtpApiTokenViewSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(SmtpApiTokenRequestEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    describeRoute({
      tags: ['SMTP Tokens'],
      summary: 'Query a single token by ID.',
      description: 'Query a single token by ID.',
      operationId: 'get-/marketing/transactional/2026-09/smtp-tokens/{tokenId}_getTokenById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmtpApiTokenViewSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId',
    describeRoute({
      tags: ['SMTP Tokens'],
      summary: 'Delete a single token by ID.',
      description: 'Delete a single token by ID.',
      operationId: 'delete-/marketing/transactional/2026-09/smtp-tokens/{tokenId}_archiveToken',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/transactional/2026-09/smtp-tokens/:tokenId/password-reset',
    describeRoute({
      tags: ['SMTP Tokens'],
      summary: 'Reset the password of an existing token.',
      description:
        'Allows the creation of a replacement password for a given token. Once the password is successfully reset, the old password for the token will be invalid.',
      operationId:
        'post-/marketing/transactional/2026-09/smtp-tokens/{tokenId}/password-reset_resetPassword',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SmtpApiTokenViewSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
