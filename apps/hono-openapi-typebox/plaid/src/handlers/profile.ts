import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
  PlaidErrorSchema,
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

export const profileHandler = new Hono().post(
  '/profile/network_status/get',
  describeRoute({
    tags: ['plaid'],
    summary: "Check a user's Plaid Network status",
    externalDocs: { url: '/api/profile/#networkstatusget' },
    operationId: 'profileNetworkStatusGet',
    description:
      'The `/profile/network_status/get` endpoint can be used to check whether Plaid has a matching profile for the user.',
    responses: {
      '200': {
        description: 'success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProfileNetworkStatusGetResponseSchema)),
            examples: {
              'example-1': {
                value: { network_status: 'RETURNING_USER', request_id: 'm8MDnv9okwxFNBV' },
              },
            },
          },
        },
      },
      default: {
        description: 'Error response.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
      },
    },
  }),
  validator('json', toStandardSchemaV1(ProfileNetworkStatusGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
