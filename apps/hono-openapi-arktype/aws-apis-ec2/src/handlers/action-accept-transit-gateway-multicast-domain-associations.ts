import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AcceptTransitGatewayMulticastDomainAssociationsResultSchema,
  StringSchema,
} from '../components'

export const actionAcceptTransitGatewayMulticastDomainAssociationsHandler = new Hono()
  .get(
    '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    describeRoute({
      operationId: 'GET_AcceptTransitGatewayMulticastDomainAssociations',
      description:
        'Accepts a request to associate subnets with a transit gateway multicast domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(AcceptTransitGatewayMulticastDomainAssociationsResultSchema),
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
        Action: "'AcceptTransitGatewayMulticastDomainAssociations'",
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
    '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    describeRoute({
      operationId: 'POST_AcceptTransitGatewayMulticastDomainAssociations',
      description:
        'Accepts a request to associate subnets with a transit gateway multicast domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(AcceptTransitGatewayMulticastDomainAssociationsResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        Action: "'AcceptTransitGatewayMulticastDomainAssociations'",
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
