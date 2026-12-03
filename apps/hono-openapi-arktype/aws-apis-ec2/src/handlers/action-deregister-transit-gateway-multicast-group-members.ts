import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NetworkInterfaceIdSchema,
  DeregisterTransitGatewayMulticastGroupMembersResultSchema,
} from '../components'

export const actionDeregisterTransitGatewayMulticastGroupMembersHandler = new Hono()
  .get(
    '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    describeRoute({
      operationId: 'GET_DeregisterTransitGatewayMulticastGroupMembers',
      description:
        'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeregisterTransitGatewayMulticastGroupMembersResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'TransitGatewayMulticastDomainId?': 'string',
        'GroupIpAddress?': 'string',
        'NetworkInterfaceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NetworkInterfaceIdSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeregisterTransitGatewayMulticastGroupMembers'",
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
    '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    describeRoute({
      operationId: 'POST_DeregisterTransitGatewayMulticastGroupMembers',
      description:
        'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeregisterTransitGatewayMulticastGroupMembersResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeregisterTransitGatewayMulticastGroupMembers'", Version: "'2016-11-15'" }),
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
