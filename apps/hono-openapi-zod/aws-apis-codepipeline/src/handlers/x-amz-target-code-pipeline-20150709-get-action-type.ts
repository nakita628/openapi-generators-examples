import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  GetActionTypeOutputSchema,
  GetActionTypeInputSchema,
  ActionTypeNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709GetActionTypeHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetActionType',
  describeRoute({
    operationId: 'GetActionType',
    description:
      'Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetActionTypeOutputSchema) } },
      },
      '480': {
        description: 'ActionTypeNotFoundException',
        content: { 'application/json': { schema: resolver(ActionTypeNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('CodePipeline_20150709.GetActionType'),
    }),
  ),
  validator('json', GetActionTypeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
