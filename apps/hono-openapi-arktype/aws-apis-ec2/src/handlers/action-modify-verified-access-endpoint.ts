import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SubnetIdSchema,
  VerifiedAccessEndpointProtocolSchema,
  ModifyVerifiedAccessEndpointResultSchema,
} from '../components'

export const actionModifyVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessEndpoint',
      description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessEndpointId: 'string',
        'VerifiedAccessGroupId?': 'string',
        'LoadBalancerOptions?': type({
          'SubnetIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(SubnetIdSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The IDs of the subnets.')),
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 65535'),
          ).and(type('unknown').describe('The IP port number.')),
        }).describe(
          'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
        ),
        'NetworkInterfaceOptions?': type({
          'Protocol?': type(VerifiedAccessEndpointProtocolSchema).and(
            type('unknown').describe('The IP protocol.'),
          ),
          'Port?': type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 65535'),
          ).and(type('unknown').describe('The IP port number.')),
        }).describe('Options for a network-interface type Verified Access endpoint.'),
        'Description?': 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyVerifiedAccessEndpoint'",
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
    '/#Action=ModifyVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessEndpoint',
      description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyVerifiedAccessEndpoint'", Version: "'2016-11-15'" })),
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
