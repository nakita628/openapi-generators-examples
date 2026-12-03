import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ActionTypeNotFoundExceptionSchema,
  UpdateActionTypeInputSchema,
  RequestFailedExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709UpdateActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
  describeRoute({
    operationId: 'UpdateActionType',
    description:
      'Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and <code>UpdateActionType</code> to provide the full structure.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'RequestFailedException',
        content: { 'application/json': { schema: resolver(RequestFailedExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ActionTypeNotFoundException',
        content: { 'application/json': { schema: resolver(ActionTypeNotFoundExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.UpdateActionType'",
    }),
  ),
  validator('json', UpdateActionTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
