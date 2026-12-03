import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  CreateLocationNfsRequestSchema,
  CreateLocationNfsResponseSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  NfsMountOptionsSchema,
  NfsSubdirectorySchema,
  NfsVersionSchema,
  OnPremConfigSchema,
  ServerHostnameSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationnfsModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationnfs = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    CreateLocationNfsRequest: CreateLocationNfsRequestSchema,
    CreateLocationNfsResponse: CreateLocationNfsResponseSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    NfsMountOptions: NfsMountOptionsSchema,
    NfsSubdirectory: NfsSubdirectorySchema,
    NfsVersion: NfsVersionSchema,
    OnPremConfig: OnPremConfigSchema,
    ServerHostname: ServerHostnameSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationNfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationnfsModel.CreateLocationNfsHeaders,
    body: 'CreateLocationNfsRequest',
    response: {
      200: 'CreateLocationNfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Defines a file system on a Network File System (NFS) server that can be read from or written to.',
      operationId: 'CreateLocationNfs',
    },
  })
