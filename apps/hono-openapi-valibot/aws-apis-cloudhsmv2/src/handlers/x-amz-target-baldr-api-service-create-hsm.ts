import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CreateHsmResponseSchema,
  CreateHsmRequestSchema,
} from '../components'

export const xAmzTargetBaldrApiServiceCreateHsmHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.CreateHsm',
  describeRoute({
    operationId: 'CreateHsm',
    description:
      'Creates a new hardware security module (HSM) in the specified AWS CloudHSM cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateHsmResponseSchema) } },
      },
      '480': {
        description: 'CloudHsmInternalFailureException',
        content: {
          'application/json': { schema: resolver(CloudHsmInternalFailureExceptionSchema) },
        },
      },
      '481': {
        description: 'CloudHsmServiceException',
        content: { 'application/json': { schema: resolver(CloudHsmServiceExceptionSchema) } },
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
        description: 'CloudHsmAccessDeniedException',
        content: { 'application/json': { schema: resolver(CloudHsmAccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('BaldrApiService.CreateHsm'),
    }),
  ),
  validator('json', CreateHsmRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
