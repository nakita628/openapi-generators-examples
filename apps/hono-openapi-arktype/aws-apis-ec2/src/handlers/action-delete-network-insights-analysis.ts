import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteNetworkInsightsAnalysisResultSchema } from '../components'

export const actionDeleteNetworkInsightsAnalysisHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsAnalysis',
    describeRoute({
      operationId: 'GET_DeleteNetworkInsightsAnalysis',
      description: 'Deletes the specified network insights analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteNetworkInsightsAnalysisResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        NetworkInsightsAnalysisId: 'string',
        Action: "'DeleteNetworkInsightsAnalysis'",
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
    '/#Action=DeleteNetworkInsightsAnalysis',
    describeRoute({
      operationId: 'POST_DeleteNetworkInsightsAnalysis',
      description: 'Deletes the specified network insights analysis.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteNetworkInsightsAnalysisResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteNetworkInsightsAnalysis'", Version: "'2016-11-15'" }),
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
