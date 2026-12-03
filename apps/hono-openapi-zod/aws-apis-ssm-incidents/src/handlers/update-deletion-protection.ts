import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateDeletionProtectionOutputSchema,
} from '../components'

export const updateDeletionProtectionHandler = new Hono().post(
  '/updateDeletionProtection',
  describeRoute({
    operationId: 'UpdateDeletionProtection',
    description:
      'Update deletion protection to either allow or deny deletion of the final Region in a replication set.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDeletionProtectionOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({ description: 'The Amazon Resource Name (ARN) of the replication set to update.' }),
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        })
        .exactOptional(),
      deletionProtected: z
        .boolean()
        .meta({
          description: 'Specifies if deletion protection is turned on or off in your account. ',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
