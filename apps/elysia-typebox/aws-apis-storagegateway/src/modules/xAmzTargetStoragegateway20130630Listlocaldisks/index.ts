import { Elysia } from 'elysia'
import {
  DiskSchema,
  DiskAllocationTypeSchema,
  DiskAttributeSchema,
  DiskAttributeListSchema,
  DiskIdSchema,
  DisksSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListLocalDisksInputSchema,
  ListLocalDisksOutputSchema,
  LongSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListlocaldisksModel } from './model'

export const xAmzTargetStoragegateway20130630Listlocaldisks = new Elysia()
  .model({
    Disk: DiskSchema,
    DiskAllocationType: DiskAllocationTypeSchema,
    DiskAttribute: DiskAttributeSchema,
    DiskAttributeList: DiskAttributeListSchema,
    DiskId: DiskIdSchema,
    Disks: DisksSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListLocalDisksInput: ListLocalDisksInputSchema,
    ListLocalDisksOutput: ListLocalDisksOutputSchema,
    Long: LongSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListLocalDisks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630ListlocaldisksModel.ListLocalDisksHeaders,
    body: 'ListLocalDisksInput',
    response: {
      200: 'ListLocalDisksOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns a list of the gateway's local disks. To specify which gateway to describe, you use the Amazon Resource Name (ARN) of the gateway in the body of the request.</p> <p>The request returns a list of all disks, specifying which are configured as working storage, cache storage, or stored volume or not configured at all. The response includes a <code>DiskStatus</code> field. This field can have a value of present (the disk is available to use), missing (the disk is no longer connected to the gateway), or mismatch (the disk node is occupied by a disk that has incorrect metadata or the disk content is corrupted).</p>",
      operationId: 'ListLocalDisks',
    },
  })
