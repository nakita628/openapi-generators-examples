import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  RemoveTemplateActionResponseSchema,
} from '../components'

export const removeTemplateActionHandler = new Hono().post(
  '/RemoveTemplateAction',
  describeRoute({
    operationId: 'RemoveTemplateAction',
    description: 'Remove template post migration custom action.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RemoveTemplateActionResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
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
    }),
  ),
  validator(
    'json',
    z.object({
      actionID: z
        .string()
        .regex(/[0-9a-zA-Z]$/)
        .min(1)
        .max(64)
        .meta({ description: 'Template post migration custom action ID to remove.' }),
      launchConfigurationTemplateID: z
        .string()
        .regex(/^lct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({
          description:
            'Launch configuration template ID of the post migration custom action to remove.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
