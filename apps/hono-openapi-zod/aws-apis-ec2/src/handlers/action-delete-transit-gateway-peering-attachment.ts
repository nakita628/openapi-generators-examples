import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteTransitGatewayPeeringAttachmentResultSchema } from '../components'

export const actionDeleteTransitGatewayPeeringAttachmentHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayPeeringAttachment',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayPeeringAttachment',
      description: 'Deletes a transit gateway peering attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPeeringAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TransitGatewayAttachmentId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteTransitGatewayPeeringAttachment'),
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
    '/#Action=DeleteTransitGatewayPeeringAttachment',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayPeeringAttachment',
      description: 'Deletes a transit gateway peering attachment.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteTransitGatewayPeeringAttachmentResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteTransitGatewayPeeringAttachment'),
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
