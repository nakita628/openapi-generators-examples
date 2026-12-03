import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteNetworkInsightsAccessScopeResultSchema } from '../components'

export const actionDeleteNetworkInsightsAccessScopeHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsAccessScope',
    describeRoute({
      operationId: 'GET_DeleteNetworkInsightsAccessScope',
      description: 'Deletes the specified Network Access Scope.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteNetworkInsightsAccessScopeResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        NetworkInsightsAccessScopeId: z.string(),
        Action: z.literal('DeleteNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteNetworkInsightsAccessScope',
    describeRoute({
      operationId: 'POST_DeleteNetworkInsightsAccessScope',
      description: 'Deletes the specified Network Access Scope.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteNetworkInsightsAccessScopeResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
