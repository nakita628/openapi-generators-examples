import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteTransitGatewayMulticastDomainResultSchema } from '../components'

export const actionDeleteTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayMulticastDomain',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayMulticastDomain',
      description: 'Deletes the specified transit gateway multicast domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayMulticastDomainResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TransitGatewayMulticastDomainId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteTransitGatewayMulticastDomain'),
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
    '/#Action=DeleteTransitGatewayMulticastDomain',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayMulticastDomain',
      description: 'Deletes the specified transit gateway multicast domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayMulticastDomainResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteTransitGatewayMulticastDomain'),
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
