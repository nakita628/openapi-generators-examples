import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TransitGatewayRouteTableAnnouncementId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DeleteTransitGatewayRouteTableAnnouncement'",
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
      type({ Action: "'DeleteTransitGatewayRouteTableAnnouncement'", Version: "'2016-11-15'" }),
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
