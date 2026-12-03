import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CancelKeyDeletionResponseSchema,
  CancelKeyDeletionRequestSchema,
  NotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  DependencyTimeoutExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
} from '../components'

export const xAmzTargetTrentServiceCancelKeyDeletionHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.CancelKeyDeletion',
  describeRoute({
    operationId: 'CancelKeyDeletion',
    description:
      '<p>Cancels the deletion of a KMS key. When this operation succeeds, the key state of the KMS key is <code>Disabled</code>. To enable the KMS key, use <a>EnableKey</a>. </p> <p>For more information about scheduling and canceling deletion of a KMS key, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html">Deleting KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:CancelKeyDeletion</a> (key policy)</p> <p> <b>Related operations</b>: <a>ScheduleKeyDeletion</a> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CancelKeyDeletionResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
      '482': {
        description: 'DependencyTimeoutException',
        content: { 'application/json': { schema: resolver(DependencyTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'KMSInternalException',
        content: { 'application/json': { schema: resolver(KMSInternalExceptionSchema) } },
      },
      '484': {
        description: 'KMSInvalidStateException',
        content: { 'application/json': { schema: resolver(KMSInvalidStateExceptionSchema) } },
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
      'x-amz-target': z.literal('TrentService.CancelKeyDeletion'),
    }),
  ),
  validator('json', CancelKeyDeletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
