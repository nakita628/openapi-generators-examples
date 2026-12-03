import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetNetworkInsightsAccessScopeAnalysisFindingsResultSchema } from '../components'

export const actionGetNetworkInsightsAccessScopeAnalysisFindingsHandler = new Hono()
  .get(
    '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    describeRoute({
      operationId: 'GET_GetNetworkInsightsAccessScopeAnalysisFindings',
      description: 'Gets the findings for the specified Network Access Scope analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(GetNetworkInsightsAccessScopeAnalysisFindingsResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        NetworkInsightsAccessScopeAnalysisId: z.string(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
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
    '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    describeRoute({
      operationId: 'POST_GetNetworkInsightsAccessScopeAnalysisFindings',
      description: 'Gets the findings for the specified Network Access Scope analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(GetNetworkInsightsAccessScopeAnalysisFindingsResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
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
