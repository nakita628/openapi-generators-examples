import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateSystemTemplateResponseSchema,
  UpdateSystemTemplateRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
  describeRoute({
    deprecated: true,
    operationId: 'UpdateSystemTemplate',
    description:
      "Updates the specified system. You don't need to run this action after updating a workflow. Any deployment that uses the system will see the changes in the system when it is redeployed.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateSystemTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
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
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.UpdateSystemTemplate'),
    }),
  ),
  validator('json', UpdateSystemTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
