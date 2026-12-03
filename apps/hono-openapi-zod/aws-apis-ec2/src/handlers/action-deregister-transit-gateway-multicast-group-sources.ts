import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TransitGatewayMulticastDomainId: z.string().exactOptional(),
        GroupIpAddress: z.string().exactOptional(),
        NetworkInterfaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(NetworkInterfaceIdSchema, z.any())),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeregisterTransitGatewayMulticastGroupSources'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        Action: z.literal('DeregisterTransitGatewayMulticastGroupSources'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
