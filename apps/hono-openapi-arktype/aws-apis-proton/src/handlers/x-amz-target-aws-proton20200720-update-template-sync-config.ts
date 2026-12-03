import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  UpdateTemplateSyncConfigOutputSchema,
  UpdateTemplateSyncConfigInputSchema,
} from '../components'

export const xAmzTargetAwsProton20200720UpdateTemplateSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig',
  describeRoute({
    operationId: 'UpdateTemplateSyncConfig',
    description:
      'Update template sync configuration parameters, except for the <code>templateName</code> and <code>templateType</code>. Repository details (branch, name, and provider) should be of a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateTemplateSyncConfigOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AwsProton20200720.UpdateTemplateSyncConfig'",
    }),
  ),
  validator('json', UpdateTemplateSyncConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
