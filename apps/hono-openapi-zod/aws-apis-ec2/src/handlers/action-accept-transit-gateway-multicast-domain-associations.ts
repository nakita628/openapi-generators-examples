import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TransitGatewayMulticastDomainId: z.string().exactOptional(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        SubnetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('AcceptTransitGatewayMulticastDomainAssociations'),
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
      z.object({
        Action: z.literal('AcceptTransitGatewayMulticastDomainAssociations'),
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
