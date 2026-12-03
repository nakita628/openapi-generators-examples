import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        NetworkInsightsAccessScopeId: 'string',
        Action: "'DeleteNetworkInsightsAccessScope'",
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
      type({ Action: "'DeleteNetworkInsightsAccessScope'", Version: "'2016-11-15'" }),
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
