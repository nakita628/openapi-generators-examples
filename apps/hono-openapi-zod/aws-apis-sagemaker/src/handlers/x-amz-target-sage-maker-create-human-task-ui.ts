import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateHumanTaskUiResponseSchema,
  CreateHumanTaskUiRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateHumanTaskUiHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateHumanTaskUi',
  describeRoute({
    operationId: 'CreateHumanTaskUi',
    description:
      'Defines the settings you will use for the human review workflow user interface. Reviewers will see a three-panel interface with an instruction area, the item to review, and an input area.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateHumanTaskUiResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreateHumanTaskUi'),
    }),
  ),
  validator('json', CreateHumanTaskUiRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
