import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountsAuthInfoResponseSchema,
  AccountsCustomBatchRequestSchema,
  AccountsCustomBatchResponseSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/authinfo',
    describeRoute({
      description: 'Returns information about the authenticated user.',
      operationId: 'content.accounts.authinfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsAuthInfoResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/batch',
    describeRoute({
      description:
        'Retrieves, inserts, updates, and deletes multiple Merchant Center (sub-)accounts in a single request.',
      operationId: 'content.accounts.custombatch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsCustomBatchResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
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
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AccountsCustomBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
