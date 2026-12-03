import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActivateBiddingFunctionRequestSchema,
  ArchiveBiddingFunctionRequestSchema,
  BiddingFunctionSchema,
  ListBiddingFunctionsResponseSchema,
} from '../components'

export const v1alphaHandler = new Hono()
  .post(
    '/v1alpha/:name:activate',
    describeRoute({
      description:
        'Activates an existing bidding function. An activated function is available for invocation for the server-side TURTLEDOVE simulations.',
      operationId: 'realtimebidding.bidders.biddingFunctions.activate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BiddingFunctionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/realtime-bidding'],
          Oauth2c: ['https://www.googleapis.com/auth/realtime-bidding'],
        },
      ],
      tags: ['bidders'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', ActivateBiddingFunctionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1alpha/:name:archive',
    describeRoute({
      description:
        'Archives an existing bidding function. An archived function will not be available for function invocation for the server-side TURTLEDOVE simulations unless it is activated.',
      operationId: 'realtimebidding.bidders.biddingFunctions.archive',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BiddingFunctionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/realtime-bidding'],
          Oauth2c: ['https://www.googleapis.com/auth/realtime-bidding'],
        },
      ],
      tags: ['bidders'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', ArchiveBiddingFunctionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1alpha/:parent/biddingFunctions',
    describeRoute({
      description: 'Lists the bidding functions that a bidder currently has registered.',
      operationId: 'realtimebidding.bidders.biddingFunctions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListBiddingFunctionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/realtime-bidding'],
          Oauth2c: ['https://www.googleapis.com/auth/realtime-bidding'],
        },
      ],
      tags: ['bidders'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1alpha/:parent/biddingFunctions',
    describeRoute({
      description: 'Creates a new bidding function.',
      operationId: 'realtimebidding.bidders.biddingFunctions.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BiddingFunctionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/realtime-bidding'],
          Oauth2c: ['https://www.googleapis.com/auth/realtime-bidding'],
        },
      ],
      tags: ['bidders'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', BiddingFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
