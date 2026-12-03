import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CopyBackupToRegionResponseSchema,
  CopyBackupToRegionRequestSchema,
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
} from '../components'

export const xAmzTargetBaldrApiServiceCopyBackupToRegionHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
  describeRoute({
    operationId: 'CopyBackupToRegion',
    description: 'Copy an AWS CloudHSM cluster backup to a different region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CopyBackupToRegionResponseSchema) } },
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
      '485': {
        description: 'CloudHsmTagException',
        content: { 'application/json': { schema: resolver(CloudHsmTagExceptionSchema) } },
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
      'x-amz-target': z.literal('BaldrApiService.CopyBackupToRegion'),
    }),
  ),
  validator('json', CopyBackupToRegionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
