import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIErrorSchema, HLRLookupResponseSchema } from '../components'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  describeRoute({
    deprecated: false,
    description:
      'Connect to the global mobile cellular network and retrieve the status of a mobile device',
    operationId: 'HLRLookup',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(HLRLookupResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'HLR Lookup',
    tags: ['Telephony'],
  }),
  validator('query', type({ number: 'string', 'country-code?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
