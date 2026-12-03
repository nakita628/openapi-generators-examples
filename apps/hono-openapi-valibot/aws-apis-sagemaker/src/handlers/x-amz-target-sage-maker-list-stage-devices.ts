import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListStageDevicesResponseSchema, ListStageDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerListStageDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStageDevices',
  describeRoute({
    operationId: 'ListStageDevices',
    description:
      'Lists devices allocated to the stage, containing detailed device information and deployment status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListStageDevicesResponseSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListStageDevices'),
    }),
  ),
  validator('json', ListStageDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
