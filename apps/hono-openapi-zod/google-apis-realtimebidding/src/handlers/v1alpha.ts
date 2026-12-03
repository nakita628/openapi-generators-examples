import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
    validator('param', z.object({ parent: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BiddingFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
