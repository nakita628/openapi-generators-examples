import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionResponseSmtpApiTokenViewForwardPagingSchema,
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
  SmtpApiTokenRequestEggSchema,
  SmtpApiTokenViewSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(EmailSendStatusViewSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator('json', toStandardSchemaV1(PublicSingleSendRequestEggSchema)),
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
                toStandardSchemaV1(CollectionResponseSmtpApiTokenViewForwardPagingSchema),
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
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          campaignName: Type.Optional(Type.String({ examples: [null] })),
          emailCampaignId: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(SmtpApiTokenViewSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['transactional-email'] }],
    }),
    validator('json', toStandardSchemaV1(SmtpApiTokenRequestEggSchema)),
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
              schema: resolver(toStandardSchemaV1(SmtpApiTokenViewSchema)),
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
      toStandardSchemaV1(Type.Object({ tokenId: Type.String({ examples: [null] }) })),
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
      toStandardSchemaV1(Type.Object({ tokenId: Type.String({ examples: [null] }) })),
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
              schema: resolver(toStandardSchemaV1(SmtpApiTokenViewSchema)),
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
      toStandardSchemaV1(Type.Object({ tokenId: Type.String({ examples: [null] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
