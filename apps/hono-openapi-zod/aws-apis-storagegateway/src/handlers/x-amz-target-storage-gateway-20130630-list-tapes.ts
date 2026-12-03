import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  ListTapesOutputSchema,
  ListTapesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630ListTapesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListTapes',
  describeRoute({
    operationId: 'ListTapes',
    description:
      "<p>Lists virtual tapes in your virtual tape library (VTL) and your virtual tape shelf (VTS). You specify the tapes to list by specifying one or more tape Amazon Resource Names (ARNs). If you don't specify a tape ARN, the operation lists all virtual tapes in both your VTL and VTS.</p> <p>This operation supports pagination. By default, the operation returns a maximum of up to 100 tapes. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tapes in the response. If the number of tapes returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tapes. This operation is only supported in the tape gateway type.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTapesOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('StorageGateway_20130630.ListTapes'),
    }),
  ),
  validator('json', ListTapesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
