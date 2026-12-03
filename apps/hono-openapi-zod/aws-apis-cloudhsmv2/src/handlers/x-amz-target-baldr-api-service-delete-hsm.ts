import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  DeleteHsmResponseSchema,
  DeleteHsmRequestSchema,
} from '../components'

export const xAmzTargetBaldrApiServiceDeleteHsmHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DeleteHsm',
  describeRoute({
    operationId: 'DeleteHsm',
    description:
      "Deletes the specified HSM. To specify an HSM, you can use its identifier (ID), the IP address of the HSM's elastic network interface (ENI), or the ID of the HSM's ENI. You need to specify only one of these values. To find these values, use <a>DescribeClusters</a>.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteHsmResponseSchema) } },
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
        description: 'CloudHsmResourceNotFoundException',
        content: {
          'application/json': { schema: resolver(CloudHsmResourceNotFoundExceptionSchema) },
        },
      },
      '483': {
        description: 'CloudHsmInvalidRequestException',
        content: {
          'application/json': { schema: resolver(CloudHsmInvalidRequestExceptionSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('BaldrApiService.DeleteHsm'),
    }),
  ),
  validator('json', DeleteHsmRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
