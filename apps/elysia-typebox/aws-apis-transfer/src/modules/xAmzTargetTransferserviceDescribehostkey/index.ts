import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateImportedSchema,
  DescribeHostKeyRequestSchema,
  DescribeHostKeyResponseSchema,
  DescribedHostKeySchema,
  HostKeyDescriptionSchema,
  HostKeyFingerprintSchema,
  HostKeyIdSchema,
  HostKeyTypeSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDescribehostkeyModel } from './model'

export const xAmzTargetTransferserviceDescribehostkey = new Elysia()
  .model({
    Arn: ArnSchema,
    DateImported: DateImportedSchema,
    DescribeHostKeyRequest: DescribeHostKeyRequestSchema,
    DescribeHostKeyResponse: DescribeHostKeyResponseSchema,
    DescribedHostKey: DescribedHostKeySchema,
    HostKeyDescription: HostKeyDescriptionSchema,
    HostKeyFingerprint: HostKeyFingerprintSchema,
    HostKeyId: HostKeyIdSchema,
    HostKeyType: HostKeyTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=TransferService.DescribeHostKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDescribehostkeyModel.DescribeHostKeyHeaders,
    body: 'DescribeHostKeyRequest',
    response: {
      200: 'DescribeHostKeyResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Returns the details of the host key that's specified by the <code>HostKeyId</code> and <code>ServerId</code>.",
      operationId: 'DescribeHostKey',
    },
  })
