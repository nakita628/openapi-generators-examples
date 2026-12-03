import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  RemoveAttributesFromFindingsResponseSchema,
  RemoveAttributesFromFindingsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceRemoveAttributesFromFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
  describeRoute({
    operationId: 'RemoveAttributesFromFindings',
    description:
      'Removes entire attributes (key and value pairs) from the findings that are specified by the ARNs of the findings where an attribute with the specified key exists.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RemoveAttributesFromFindingsResponseSchema) },
        },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: { 'application/json': { schema: resolver(NoSuchEntityExceptionSchema) } },
      },
      '484': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': { schema: resolver(ServiceTemporarilyUnavailableExceptionSchema) },
        },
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
      'x-amz-target': v.literal('InspectorService.RemoveAttributesFromFindings'),
    }),
  ),
  validator('json', RemoveAttributesFromFindingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
