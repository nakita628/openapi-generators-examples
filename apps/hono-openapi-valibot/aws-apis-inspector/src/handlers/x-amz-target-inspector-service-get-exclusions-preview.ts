import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  GetExclusionsPreviewResponseSchema,
  GetExclusionsPreviewRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceGetExclusionsPreviewHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.GetExclusionsPreview',
  describeRoute({
    operationId: 'GetExclusionsPreview',
    description:
      'Retrieves the exclusions preview (a list of ExclusionPreview objects) specified by the preview token. You can obtain the preview token by running the CreateExclusionsPreview API.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetExclusionsPreviewResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('InspectorService.GetExclusionsPreview'),
    }),
  ),
  validator('json', GetExclusionsPreviewRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
