import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NetworkInterfaceIdSchema,
  DeregisterTransitGatewayMulticastGroupSourcesResultSchema,
} from '../components'

export const actionDeregisterTransitGatewayMulticastGroupSourcesHandler = new Hono()
  .get(
    '/#Action=DeregisterTransitGatewayMulticastGroupSources',
    describeRoute({
      operationId: 'GET_DeregisterTransitGatewayMulticastGroupSources',
      description:
        'Deregisters the specified sources (network interfaces) from the transit gateway multicast group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeregisterTransitGatewayMulticastGroupSourcesResultSchema),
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
        Action: "'DeregisterTransitGatewayMulticastGroupSources'",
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
    '/#Action=DeregisterTransitGatewayMulticastGroupSources',
    describeRoute({
      operationId: 'POST_DeregisterTransitGatewayMulticastGroupSources',
      description:
        'Deregisters the specified sources (network interfaces) from the transit gateway multicast group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeregisterTransitGatewayMulticastGroupSourcesResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeregisterTransitGatewayMulticastGroupSources'", Version: "'2016-11-15'" }),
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
