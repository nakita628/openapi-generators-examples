import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccountSchema, NotFoundSchema } from '../components'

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

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    deprecated: true,
    description:
      'Deprecated. Authenticate and get a token, then you can use the bearer token here to retrieve details about your account.',
    operationId: 'GET_account',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  environment: 'production',
                  features: [
                    'app.dynamic_metadata',
                    'app.event_log',
                    'player.white_label',
                    'stats.player_events',
                    'transcode.mp4_support',
                  ],
                  quota: { quotaRemaining: 54, quotaTotal: 60, quotaUsed: 6 },
                },
              },
            },
            schema: resolver(toStandardSchemaV1(AccountSchema)),
          },
        },
        description: 'Success',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  name: '',
                  status: 404,
                  title: 'The requested resource was not found.',
                  type: 'https://docs.api.video/docs/resourcenot_found',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(NotFoundSchema)),
          },
        },
        description: 'Not Found',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Show account',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
