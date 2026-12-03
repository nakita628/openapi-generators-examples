import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  RejectTransitGatewayMulticastDomainAssociationsResultSchema,
} from '../components'

export const actionRejectTransitGatewayMulticastDomainAssociationsHandler = new Hono()
  .get(
    '/#Action=RejectTransitGatewayMulticastDomainAssociations',
    describeRoute({
      operationId: 'GET_RejectTransitGatewayMulticastDomainAssociations',
      description:
        'Rejects a request to associate cross-account subnets with a transit gateway multicast domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(RejectTransitGatewayMulticastDomainAssociationsResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'TransitGatewayMulticastDomainId?': 'string',
        'TransitGatewayAttachmentId?': 'string',
        'SubnetIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'RejectTransitGatewayMulticastDomainAssociations'",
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
    '/#Action=RejectTransitGatewayMulticastDomainAssociations',
    describeRoute({
      operationId: 'POST_RejectTransitGatewayMulticastDomainAssociations',
      description:
        'Rejects a request to associate cross-account subnets with a transit gateway multicast domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(RejectTransitGatewayMulticastDomainAssociationsResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        Action: "'RejectTransitGatewayMulticastDomainAssociations'",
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
