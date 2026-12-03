import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.UpdateActionType'),
    }),
  ),
  validator('json', UpdateActionTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
