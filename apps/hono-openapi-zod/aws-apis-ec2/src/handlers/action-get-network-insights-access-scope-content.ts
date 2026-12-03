import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetNetworkInsightsAccessScopeContentResultSchema } from '../components'

export const actionGetNetworkInsightsAccessScopeContentHandler = new Hono()
  .get(
    '/#Action=GetNetworkInsightsAccessScopeContent',
    describeRoute({
      operationId: 'GET_GetNetworkInsightsAccessScopeContent',
      description: 'Gets the content for the specified Network Access Scope.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetNetworkInsightsAccessScopeContentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        NetworkInsightsAccessScopeId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetNetworkInsightsAccessScopeContent'),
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
    '/#Action=GetNetworkInsightsAccessScopeContent',
    describeRoute({
      operationId: 'POST_GetNetworkInsightsAccessScopeContent',
      description: 'Gets the content for the specified Network Access Scope.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetNetworkInsightsAccessScopeContentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('GetNetworkInsightsAccessScopeContent'),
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
