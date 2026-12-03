import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ActionIDsSchema,
  ListTemplateActionsResponseSchema,
} from '../components'

export const listTemplateActionsHandler = new Hono().post(
  '/ListTemplateActions',
  describeRoute({
    operationId: 'ListTemplateActions',
    description: 'List template post migration custom actions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTemplateActionsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      filters: z
        .object({
          actionIDs: z
            .intersection(
              ActionIDsSchema,
              z
                .any()
                .meta({
                  description: 'Action IDs to filter template post migration custom actions by.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Template post migration custom action filters.' })
        .exactOptional(),
      launchConfigurationTemplateID: z
        .string()
        .regex(/^lct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Launch configuration template ID.' }),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'Maximum amount of items to return when listing template post migration custom actions.',
        })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({
          description: 'Next token to use when listing template post migration custom actions.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
