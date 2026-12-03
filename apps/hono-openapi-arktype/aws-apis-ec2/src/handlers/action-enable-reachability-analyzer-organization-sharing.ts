import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EnableReachabilityAnalyzerOrganizationSharingResultSchema } from '../components'

export const actionEnableReachabilityAnalyzerOrganizationSharingHandler = new Hono()
  .get(
    '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    describeRoute({
      operationId: 'GET_EnableReachabilityAnalyzerOrganizationSharing',
      description:
        '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(EnableReachabilityAnalyzerOrganizationSharingResultSchema),
            },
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
        Action: "'EnableReachabilityAnalyzerOrganizationSharing'",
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
    '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    describeRoute({
      operationId: 'POST_EnableReachabilityAnalyzerOrganizationSharing',
      description:
        '<p>Establishes a trust relationship between Reachability Analyzer and Organizations. This operation must be performed by the management account for the organization.</p> <p>After you establish a trust relationship, a user in the management account or a delegated administrator account can run a cross-account analysis using resources from the member accounts.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(EnableReachabilityAnalyzerOrganizationSharingResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'EnableReachabilityAnalyzerOrganizationSharing'", Version: "'2016-11-15'" }),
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
