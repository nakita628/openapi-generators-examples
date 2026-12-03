import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DeleteWorkGroupOutputSchema,
  DeleteWorkGroupInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaDeleteWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
  describeRoute({
    operationId: 'DeleteWorkGroup',
    description:
      'Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteWorkGroupOutputSchema) } },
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
      'x-amz-target': z.literal('AmazonAthena.DeleteWorkGroup'),
    }),
  ),
  validator('json', DeleteWorkGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
