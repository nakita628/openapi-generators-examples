import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  NfsMountOptionsSchema,
  NfsSubdirectorySchema,
  NfsVersionSchema,
  OnPremConfigSchema,
  UpdateLocationNfsRequestSchema,
  UpdateLocationNfsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUpdatelocationnfsModel } from './model'

export const xAmzTargetFmrsserviceUpdatelocationnfs = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    NfsMountOptions: NfsMountOptionsSchema,
    NfsSubdirectory: NfsSubdirectorySchema,
    NfsVersion: NfsVersionSchema,
    OnPremConfig: OnPremConfigSchema,
    UpdateLocationNfsRequest: UpdateLocationNfsRequestSchema,
    UpdateLocationNfsResponse: UpdateLocationNfsResponseSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UpdateLocationNfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceUpdatelocationnfsModel.UpdateLocationNfsHeaders,
    body: 'UpdateLocationNfsRequest',
    response: {
      200: 'UpdateLocationNfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Updates some of the parameters of a previously created location for Network File System (NFS) access. For information about creating an NFS location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html">Creating a location for NFS</a>.',
      operationId: 'UpdateLocationNfs',
    },
  })
