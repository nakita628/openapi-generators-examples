import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
  PlaidErrorSchema,
} from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(ProfileNetworkStatusGetResponseSchema)),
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ProfileNetworkStatusGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
