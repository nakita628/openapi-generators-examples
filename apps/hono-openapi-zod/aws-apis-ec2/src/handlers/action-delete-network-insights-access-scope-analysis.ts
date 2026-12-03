import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteNetworkInsightsAccessScopeAnalysisResultSchema } from '../components'

export const actionDeleteNetworkInsightsAccessScopeAnalysisHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    describeRoute({
      operationId: 'GET_DeleteNetworkInsightsAccessScopeAnalysis',
      description: 'Deletes the specified Network Access Scope analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteNetworkInsightsAccessScopeAnalysisResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        NetworkInsightsAccessScopeAnalysisId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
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
    '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    describeRoute({
      operationId: 'POST_DeleteNetworkInsightsAccessScopeAnalysis',
      description: 'Deletes the specified Network Access Scope analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteNetworkInsightsAccessScopeAnalysisResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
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
