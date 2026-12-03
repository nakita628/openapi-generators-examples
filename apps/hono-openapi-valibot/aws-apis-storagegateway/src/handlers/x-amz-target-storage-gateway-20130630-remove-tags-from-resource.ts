import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.RemoveTagsFromResource'),
    }),
  ),
  validator('json', RemoveTagsFromResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
