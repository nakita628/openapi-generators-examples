import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  UpdateStreamModeInputSchema,
} from '../components'

export const xAmzTargetKinesis20131202UpdateStreamModeHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
  describeRoute({
    operationId: 'UpdateStreamMode',
    description:
      ' Updates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data stream. ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('Kinesis_20131202.UpdateStreamMode'),
    }),
  ),
  validator('json', UpdateStreamModeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
