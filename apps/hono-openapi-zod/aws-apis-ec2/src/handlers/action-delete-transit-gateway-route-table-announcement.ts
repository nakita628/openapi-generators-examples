import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteTransitGatewayRouteTableAnnouncementResultSchema } from '../components'

export const actionDeleteTransitGatewayRouteTableAnnouncementHandler = new Hono()
  .get(
    '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    describeRoute({
      operationId: 'GET_DeleteTransitGatewayRouteTableAnnouncement',
      description:
        'Advertises to the transit gateway that a transit gateway route table is deleted.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeleteTransitGatewayRouteTableAnnouncementResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TransitGatewayRouteTableAnnouncementId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteTransitGatewayRouteTableAnnouncement'),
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
    '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    describeRoute({
      operationId: 'POST_DeleteTransitGatewayRouteTableAnnouncement',
      description:
        'Advertises to the transit gateway that a transit gateway route table is deleted.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DeleteTransitGatewayRouteTableAnnouncementResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteTransitGatewayRouteTableAnnouncement'),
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
