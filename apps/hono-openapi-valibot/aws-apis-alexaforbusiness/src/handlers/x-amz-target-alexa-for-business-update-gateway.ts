import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  NameInUseExceptionSchema,
  UpdateGatewayResponseSchema,
  UpdateGatewayRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateGatewayHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
  describeRoute({
    operationId: 'UpdateGateway',
    description:
      'Updates the details of a gateway. If any optional field is not provided, the existing corresponding value is left unmodified.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateGatewayResponseSchema) } },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.UpdateGateway'),
    }),
  ),
  validator('json', UpdateGatewayRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
