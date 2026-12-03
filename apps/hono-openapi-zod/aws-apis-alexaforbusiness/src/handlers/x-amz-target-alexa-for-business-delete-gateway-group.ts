import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeleteGatewayGroupResponseSchema,
  DeleteGatewayGroupRequestSchema,
  ResourceAssociatedExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
  describeRoute({
    operationId: 'DeleteGatewayGroup',
    description: 'Deletes a gateway group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteGatewayGroupResponseSchema) } },
      },
      '480': {
        description: 'ResourceAssociatedException',
        content: { 'application/json': { schema: resolver(ResourceAssociatedExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AlexaForBusiness.DeleteGatewayGroup'),
    }),
  ),
  validator('json', DeleteGatewayGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
