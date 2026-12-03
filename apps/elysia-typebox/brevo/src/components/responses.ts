import { t } from 'elysia'
import { BatchAcceptedResponseSchema, BatchEventsResponseSchema } from './schemas'

export const ErrorModelResponseSchema = t.Object({
  code: t.UnionEnum(
    [
      'invalid_parameter',
      'missing_parameter',
      'out_of_range',
      'campaign_processing',
      'campaign_sent',
      'document_not_found',
      'not_enough_credits',
      'permission_denied',
      'duplicate_parameter',
      'duplicate_request',
      'method_not_allowed',
      'unauthorized',
      'account_under_validation',
      'not_acceptable',
      'bad_request',
      'unprocessable_entity',
      'Domain does not exist',
      'Contact email not found',
      'Attribute not found',
      'Category id not found',
      'Invalid parameters passed',
      'Record(s) for identifier not found',
      'Returned when query params are invalid',
      'Returned when invalid data posted',
      'Feed not found',
      'Campaign ID not found',
      'api-key not found',
      'DMARC policy requires domain authentication',
      'DNS records not properly configured',
      'Invalid OTP code provided',
      'OTP code has expired',
      'Domain already exists in your account',
      'The sum of all IP weights must equal 100',
      'Authentication failed',
      'Insufficient credits',
      'Request already processed',
    ],
    {
      example: 'method_not_allowed',
      description: 'Error code displayed in case of a failure',
      default: undefined,
    },
  ),
  message: t.String({
    example: 'POST Method is not allowed on this path',
    description: 'Readable message associated to the failure',
  }),
})

export const CustomRoleErrorResponseSchema = t.Object({
  code: t.String({ example: 'forbidden', description: 'Error code.' }),
  message: t.String({
    example: 'custom roles are only available for enterprise sub-accounts',
    description: 'Readable message associated to the failure.',
  }),
  role_id: t.Optional(
    t.String({
      example: '6650f2a1c2b3d4e5f6a7b8c9',
      description: 'Existing role with the same permissions (`role_duplicate_privileges` only).',
    }),
  ),
})

export const CreateModelResponseSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 5,
    description: 'ID of the object created',
  }),
})

export const CreatedProcessIdResponseSchema = t.Object({
  processId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 78,
    description: 'Id of the process created',
  }),
})

export const BatchEventsAcceptedResponseSchema = BatchAcceptedResponseSchema

export const BatchEventsPartialSuccessResponseSchema = BatchEventsResponseSchema

export const BatchEventsBadRequestResponseSchema = BatchEventsResponseSchema
