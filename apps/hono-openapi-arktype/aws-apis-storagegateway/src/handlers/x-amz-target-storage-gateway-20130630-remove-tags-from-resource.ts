import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.RemoveTagsFromResource'",
    }),
  ),
  validator('json', RemoveTagsFromResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
