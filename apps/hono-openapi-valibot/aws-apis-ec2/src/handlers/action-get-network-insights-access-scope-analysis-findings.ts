import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        NetworkInsightsAccessScopeAnalysisId: v.string(),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
