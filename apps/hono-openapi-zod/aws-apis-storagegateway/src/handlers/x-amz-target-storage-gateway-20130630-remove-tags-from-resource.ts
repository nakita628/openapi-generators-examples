import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  RemoveTagsFromResourceOutputSchema,
  RemoveTagsFromResourceInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
  describeRoute({
    operationId: 'RemoveTagsFromResource',
    description:
      'Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RemoveTagsFromResourceOutputSchema) } },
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
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.RemoveTagsFromResource'),
    }),
  ),
  validator('json', RemoveTagsFromResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
