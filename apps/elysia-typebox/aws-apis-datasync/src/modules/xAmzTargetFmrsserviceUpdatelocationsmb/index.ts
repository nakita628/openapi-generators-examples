import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  SmbDomainSchema,
  SmbMountOptionsSchema,
  SmbPasswordSchema,
  SmbSubdirectorySchema,
  SmbUserSchema,
  SmbVersionSchema,
  UpdateLocationSmbRequestSchema,
  UpdateLocationSmbResponseSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUpdatelocationsmbModel } from './model'

export const xAmzTargetFmrsserviceUpdatelocationsmb = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    SmbDomain: SmbDomainSchema,
    SmbMountOptions: SmbMountOptionsSchema,
    SmbPassword: SmbPasswordSchema,
    SmbSubdirectory: SmbSubdirectorySchema,
    SmbUser: SmbUserSchema,
    SmbVersion: SmbVersionSchema,
    UpdateLocationSmbRequest: UpdateLocationSmbRequestSchema,
    UpdateLocationSmbResponse: UpdateLocationSmbResponseSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UpdateLocationSmb', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceUpdatelocationsmbModel.UpdateLocationSmbHeaders,
    body: 'UpdateLocationSmbRequest',
    response: {
      200: 'UpdateLocationSmbResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Updates some of the parameters of a previously created location for Server Message Block (SMB) file system access. For information about creating an SMB location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating a location for SMB</a>.',
      operationId: 'UpdateLocationSmb',
    },
  })
