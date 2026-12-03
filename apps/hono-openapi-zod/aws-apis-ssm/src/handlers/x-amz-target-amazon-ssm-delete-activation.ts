import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  DeleteActivationResultSchema,
  DeleteActivationRequestSchema,
  InvalidActivationIdSchema,
  InvalidActivationSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteActivationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteActivation',
  describeRoute({
    operationId: 'DeleteActivation',
    description:
      "Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteActivationResultSchema) } },
      },
      '480': {
        description: 'InvalidActivationId',
        content: { 'application/json': { schema: resolver(InvalidActivationIdSchema) } },
      },
      '481': {
        description: 'InvalidActivation',
        content: { 'application/json': { schema: resolver(InvalidActivationSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DeleteActivation'),
    }),
  ),
  validator('json', DeleteActivationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
