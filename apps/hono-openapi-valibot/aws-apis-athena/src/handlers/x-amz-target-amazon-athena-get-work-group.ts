import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  GetWorkGroupOutputSchema,
  GetWorkGroupInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaGetWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
  describeRoute({
    operationId: 'GetWorkGroup',
    description: 'Returns information about the workgroup with the specified name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetWorkGroupOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonAthena.GetWorkGroup'),
    }),
  ),
  validator('json', GetWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
