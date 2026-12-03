import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TransitGatewayMulticastDomainId: v.optional(v.string()),
        TransitGatewayAttachmentId: v.optional(v.string()),
        SubnetIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('AcceptTransitGatewayMulticastDomainAssociations'),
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
      v.object({
        Action: v.literal('AcceptTransitGatewayMulticastDomainAssociations'),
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
