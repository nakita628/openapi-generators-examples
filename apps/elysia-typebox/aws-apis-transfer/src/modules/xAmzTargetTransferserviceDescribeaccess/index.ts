import { Elysia } from 'elysia'
import {
  DescribeAccessRequestSchema,
  DescribeAccessResponseSchema,
  DescribedAccessSchema,
  ExternalIdSchema,
  HomeDirectorySchema,
  HomeDirectoryMapEntrySchema,
  HomeDirectoryMappingsSchema,
  HomeDirectoryTypeSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  MapEntrySchema,
  MapTargetSchema,
  PolicySchema,
  PosixIdSchema,
  PosixProfileSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  SecondaryGidsSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDescribeaccessModel } from './model'

export const xAmzTargetTransferserviceDescribeaccess = new Elysia()
  .model({
    DescribeAccessRequest: DescribeAccessRequestSchema,
    DescribeAccessResponse: DescribeAccessResponseSchema,
    DescribedAccess: DescribedAccessSchema,
    ExternalId: ExternalIdSchema,
    HomeDirectory: HomeDirectorySchema,
    HomeDirectoryMapEntry: HomeDirectoryMapEntrySchema,
    HomeDirectoryMappings: HomeDirectoryMappingsSchema,
    HomeDirectoryType: HomeDirectoryTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MapEntry: MapEntrySchema,
    MapTarget: MapTargetSchema,
    Policy: PolicySchema,
    PosixId: PosixIdSchema,
    PosixProfile: PosixProfileSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    SecondaryGids: SecondaryGidsSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DescribeAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDescribeaccessModel.DescribeAccessHeaders,
    body: 'DescribeAccessRequest',
    response: {
      200: 'DescribeAccessResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the access that is assigned to the specific file transfer protocol-enabled server, as identified by its <code>ServerId</code> property and its <code>ExternalId</code>.</p> <p>The response from this call returns the properties of the access that is associated with the <code>ServerId</code> value that was specified.</p>',
      operationId: 'DescribeAccess',
    },
  })
