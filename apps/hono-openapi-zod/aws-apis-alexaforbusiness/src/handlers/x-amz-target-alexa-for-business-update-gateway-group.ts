import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  NameInUseExceptionSchema,
  UpdateGatewayGroupResponseSchema,
  UpdateGatewayGroupRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateGatewayGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
  describeRoute({
    operationId: 'UpdateGatewayGroup',
    description:
      'Updates the details of a gateway group. If any optional field is not provided, the existing corresponding value is left unmodified.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateGatewayGroupResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'NameInUseException',
        content: { 'application/json': { schema: resolver(NameInUseExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.UpdateGatewayGroup'),
    }),
  ),
  validator('json', UpdateGatewayGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
