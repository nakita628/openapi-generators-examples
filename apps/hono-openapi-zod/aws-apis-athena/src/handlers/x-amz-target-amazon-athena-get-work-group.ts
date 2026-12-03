import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonAthena.GetWorkGroup'),
    }),
  ),
  validator('json', GetWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
