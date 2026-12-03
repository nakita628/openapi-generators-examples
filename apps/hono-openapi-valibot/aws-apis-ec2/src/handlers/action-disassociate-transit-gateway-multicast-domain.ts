import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SubnetIdSchema,
  DisassociateTransitGatewayMulticastDomainResultSchema,
} from '../components'

export const actionDisassociateTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=DisassociateTransitGatewayMulticastDomain',
    describeRoute({
      operationId: 'GET_DisassociateTransitGatewayMulticastDomain',
      description:
        'Disassociates the specified subnets from the transit gateway multicast domain. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateTransitGatewayMulticastDomainResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TransitGatewayMulticastDomainId: v.string(),
        TransitGatewayAttachmentId: v.string(),
        SubnetIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SubnetIdSchema, v.any()])),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DisassociateTransitGatewayMulticastDomain'),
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
    '/#Action=DisassociateTransitGatewayMulticastDomain',
    describeRoute({
      operationId: 'POST_DisassociateTransitGatewayMulticastDomain',
      description:
        'Disassociates the specified subnets from the transit gateway multicast domain. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateTransitGatewayMulticastDomainResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DisassociateTransitGatewayMulticastDomain'),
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
