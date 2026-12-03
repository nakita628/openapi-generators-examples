import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  ModifyBackupAttributesResponseSchema,
  ModifyBackupAttributesRequestSchema,
} from '../components'

export const xAmzTargetBaldrApiServiceModifyBackupAttributesHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
  describeRoute({
    operationId: 'ModifyBackupAttributes',
    description: 'Modifies attributes for AWS CloudHSM backup.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ModifyBackupAttributesResponseSchema) } },
      },
      '480': {
        description: 'CloudHsmAccessDeniedException',
        content: { 'application/json': { schema: resolver(CloudHsmAccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'CloudHsmInternalFailureException',
        content: {
          'application/json': { schema: resolver(CloudHsmInternalFailureExceptionSchema) },
        },
      },
      '482': {
        description: 'CloudHsmInvalidRequestException',
        content: {
          'application/json': { schema: resolver(CloudHsmInvalidRequestExceptionSchema) },
        },
      },
      '483': {
        description: 'CloudHsmResourceNotFoundException',
        content: {
          'application/json': { schema: resolver(CloudHsmResourceNotFoundExceptionSchema) },
        },
      },
      '484': {
        description: 'CloudHsmServiceException',
        content: { 'application/json': { schema: resolver(CloudHsmServiceExceptionSchema) } },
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
      'x-amz-target': "'BaldrApiService.ModifyBackupAttributes'",
    }),
  ),
  validator('json', ModifyBackupAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
