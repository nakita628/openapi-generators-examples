import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DataEncryptionExceptionSchema,
  StartEngagementResultSchema,
  StartEngagementRequestSchema,
} from '../components'

export const xAmzTargetSsmContactsStartEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.StartEngagement',
  describeRoute({
    operationId: 'StartEngagement',
    description:
      'Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartEngagementResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'DataEncryptionException',
        content: { 'application/json': { schema: resolver(DataEncryptionExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': v.literal('SSMContacts.StartEngagement'),
    }),
  ),
  validator('json', StartEngagementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
