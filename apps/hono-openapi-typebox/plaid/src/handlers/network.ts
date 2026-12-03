import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NetworkStatusGetRequestSchema,
  NetworkStatusGetResponseSchema,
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

export const networkHandler = new Hono().post(
  '/network/status/get',
  describeRoute({
    tags: ['plaid'],
    summary: "Check a user's Plaid Network status",
    externalDocs: { url: '/api/network/#networkstatusget' },
    operationId: 'networkStatusGet',
    description:
      'The `/network/status/get` endpoint can be used to check whether Plaid has a matching profile for the user.\nThis is useful for determining if a user is eligible for a streamlined experience, such as Layer. To access this endpoint, contact your Plaid account manager.\n\nNote: it is strongly recommended to check for Layer eligibility in the frontend. `/network/status/get` should only be used for checking Layer eligibility if a frontend check is not possible for your use case.\nFor instructions on performing a frontend eligibility check, see the [Layer documentation](https://plaid.com/docs/layer/#integration-overview).',
    responses: {
      '200': {
        description: 'success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NetworkStatusGetResponseSchema)),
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
  validator('json', toStandardSchemaV1(NetworkStatusGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
