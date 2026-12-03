import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  TagSchema,
  StartNetworkInsightsAnalysisResultSchema,
  ResourceArnSchema,
  ResourceTypeSchema,
} from '../components'

export const actionStartNetworkInsightsAnalysisHandler = new Hono()
  .get(
    '/#Action=StartNetworkInsightsAnalysis',
    describeRoute({
      operationId: 'GET_StartNetworkInsightsAnalysis',
      description:
        'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartNetworkInsightsAnalysisResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        NetworkInsightsPathId: 'string',
        'AdditionalAccount?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'FilterInArn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ResourceArnSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'TagSpecification?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ResourceType?': type(ResourceTypeSchema).and(
                  type('unknown').describe('The type of resource to tag on creation.'),
                ),
                'Tags?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(TagSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The tags to apply to the resource.')),
              }).describe(
                "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
              ),
            ).and('unknown'),
          ).array(),
        ),
        ClientToken: 'string',
        Action: "'StartNetworkInsightsAnalysis'",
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
    '/#Action=StartNetworkInsightsAnalysis',
    describeRoute({
      operationId: 'POST_StartNetworkInsightsAnalysis',
      description:
        'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StartNetworkInsightsAnalysisResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'StartNetworkInsightsAnalysis'", Version: "'2016-11-15'" })),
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
