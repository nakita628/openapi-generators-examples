import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateImportedSchema,
  HostKeyDescriptionSchema,
  HostKeyFingerprintSchema,
  HostKeyIdSchema,
  HostKeyTypeSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListHostKeysRequestSchema,
  ListHostKeysResponseSchema,
  ListedHostKeySchema,
  ListedHostKeysSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListhostkeysModel } from './model'

export const xAmzTargetTransferserviceListhostkeys = new Elysia()
  .model({
    Arn: ArnSchema,
    DateImported: DateImportedSchema,
    HostKeyDescription: HostKeyDescriptionSchema,
    HostKeyFingerprint: HostKeyFingerprintSchema,
    HostKeyId: HostKeyIdSchema,
    HostKeyType: HostKeyTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListHostKeysRequest: ListHostKeysRequestSchema,
    ListHostKeysResponse: ListHostKeysResponseSchema,
    ListedHostKey: ListedHostKeySchema,
    ListedHostKeys: ListedHostKeysSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListHostKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceListhostkeysModel.ListHostKeysHeaders,
    body: 'ListHostKeysRequest',
    response: {
      200: 'ListHostKeysResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Returns a list of host keys for the server that's specified by the <code>ServerId</code> parameter.",
      operationId: 'ListHostKeys',
    },
  })
