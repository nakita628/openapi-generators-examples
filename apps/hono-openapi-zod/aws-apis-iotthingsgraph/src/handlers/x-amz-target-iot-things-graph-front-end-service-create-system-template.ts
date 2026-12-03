import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateSystemTemplateResponseSchema,
  CreateSystemTemplateRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
  describeRoute({
    deprecated: true,
    operationId: 'CreateSystemTemplate',
    description:
      "Creates a system. The system is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSystemTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.CreateSystemTemplate'),
    }),
  ),
  validator('json', CreateSystemTemplateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
