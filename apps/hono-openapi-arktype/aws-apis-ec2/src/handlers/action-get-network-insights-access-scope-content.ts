import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        NetworkInsightsAccessScopeId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetNetworkInsightsAccessScopeContent'",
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
      type({ Action: "'GetNetworkInsightsAccessScopeContent'", Version: "'2016-11-15'" }),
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
