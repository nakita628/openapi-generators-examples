import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        NetworkInsightsAccessScopeAnalysisId: 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'NextToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetNetworkInsightsAccessScopeAnalysisFindings'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
      type({ Action: "'GetNetworkInsightsAccessScopeAnalysisFindings'", Version: "'2016-11-15'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
