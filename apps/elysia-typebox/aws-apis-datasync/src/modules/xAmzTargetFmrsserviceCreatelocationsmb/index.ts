import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  CreateLocationSmbRequestSchema,
  CreateLocationSmbResponseSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  ServerHostnameSchema,
  SmbDomainSchema,
  SmbMountOptionsSchema,
  SmbPasswordSchema,
  SmbSubdirectorySchema,
  SmbUserSchema,
  SmbVersionSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationsmbModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationsmb = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    CreateLocationSmbRequest: CreateLocationSmbRequestSchema,
    CreateLocationSmbResponse: CreateLocationSmbResponseSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    ServerHostname: ServerHostnameSchema,
    SmbDomain: SmbDomainSchema,
    SmbMountOptions: SmbMountOptionsSchema,
    SmbPassword: SmbPasswordSchema,
    SmbSubdirectory: SmbSubdirectorySchema,
    SmbUser: SmbUserSchema,
    SmbVersion: SmbVersionSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationSmb', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationsmbModel.CreateLocationSmbHeaders,
    body: 'CreateLocationSmbRequest',
    response: {
      200: 'CreateLocationSmbResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates an endpoint for a Server Message Block (SMB) file server that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html">Creating an SMB location</a>.',
      operationId: 'CreateLocationSmb',
    },
  })
