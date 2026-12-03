import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        NetworkInsightsAccessScopeAnalysisId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteNetworkInsightsAccessScopeAnalysis'",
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
      type({ Action: "'DeleteNetworkInsightsAccessScopeAnalysis'", Version: "'2016-11-15'" }),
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
