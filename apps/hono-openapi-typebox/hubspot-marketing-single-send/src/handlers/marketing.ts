import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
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

export const marketingHandler = new Hono().post(
  '/marketing/email-campaigns/2026-09/single-send',
  describeRoute({
    tags: ['Advanced'],
    summary: 'Send an email',
    description: 'Send a template email to a specific recipient.',
    operationId:
      'post-/marketing/email-campaigns/2026-09/single-send_/marketing/v4/email/single-send',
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
    security: [{ oauth2: ['transactional-email'] }, { oauth2: ['marketing-email'] }],
  }),
  validator('json', toStandardSchemaV1(PublicSingleSendRequestEggSchema)),
  (c) => { throw new Error('Not implemented') },
)
