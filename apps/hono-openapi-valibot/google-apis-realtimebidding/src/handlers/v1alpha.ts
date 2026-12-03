import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', BiddingFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
