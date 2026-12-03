import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayMulticastDomainId: v.optional(v.string()),
        GroupIpAddress: v.optional(v.string()),
        NetworkInterfaceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([NetworkInterfaceIdSchema, v.any()])),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeregisterTransitGatewayMulticastGroupSources'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        Action: v.literal('DeregisterTransitGatewayMulticastGroupSources'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
