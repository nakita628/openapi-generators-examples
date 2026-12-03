import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateNetworkInsightsPathResultSchema,
  IpAddressSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateNetworkInsightsPathHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsPath',
    describeRoute({
      operationId: 'GET_CreateNetworkInsightsPath',
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateNetworkInsightsPathResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'SourceIp?': type('string')
          .and(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
        'DestinationIp?': type('string')
          .and(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
        Source: 'string',
        'Destination?': 'string',
        Protocol: "'tcp' | 'udp'",
        'DestinationPort?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 65535'),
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
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        ClientToken: 'string',
        'FilterAtSource?': type({
          'SourceAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The source IPv4 address.'),
          ),
          'SourcePortRange?': type(
            type({
              'FromPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The first port in the range.')),
              'ToPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The last port in the range.')),
            }).describe('Describes a port range.'),
          ).and(type('unknown').describe('The source port range.')),
          'DestinationAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The destination IPv4 address.'),
          ),
          'DestinationPortRange?': type(
            type({
              'FromPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The first port in the range.')),
              'ToPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The last port in the range.')),
            }).describe('Describes a port range.'),
          ).and(type('unknown').describe('The destination port range.')),
        }).describe(
          'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
        ),
        'FilterAtDestination?': type({
          'SourceAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The source IPv4 address.'),
          ),
          'SourcePortRange?': type(
            type({
              'FromPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The first port in the range.')),
              'ToPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The last port in the range.')),
            }).describe('Describes a port range.'),
          ).and(type('unknown').describe('The source port range.')),
          'DestinationAddress?': type(IpAddressSchema).and(
            type('unknown').describe('The destination IPv4 address.'),
          ),
          'DestinationPortRange?': type(
            type({
              'FromPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The first port in the range.')),
              'ToPort?': type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0 & number.integer <= 65535'),
              ).and(type('unknown').describe('The last port in the range.')),
            }).describe('Describes a port range.'),
          ).and(type('unknown').describe('The destination port range.')),
        }).describe(
          'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
        ),
        Action: "'CreateNetworkInsightsPath'",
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
    '/#Action=CreateNetworkInsightsPath',
    describeRoute({
      operationId: 'POST_CreateNetworkInsightsPath',
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateNetworkInsightsPathResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateNetworkInsightsPath'", Version: "'2016-11-15'" })),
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
