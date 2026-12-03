import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateHumanTaskUi'",
    }),
  ),
  validator('json', CreateHumanTaskUiRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
