import { Elysia, t } from 'elysia'
import {
  CreateStudioSessionMappingInputSchema,
  IdentityTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceCreatestudiosessionmappingModel } from './model'

export const xAmzTargetElasticmapreduceCreatestudiosessionmapping = new Elysia()
  .model({
    CreateStudioSessionMappingInput: CreateStudioSessionMappingInputSchema,
    IdentityType: IdentityTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceCreatestudiosessionmappingModel.CreateStudioSessionMappingHeaders,
    body: 'CreateStudioSessionMappingInput',
    response: { 200: t.Void(), 480: 'InternalServerError', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description:
        'Maps a user or group to the Amazon EMR Studio specified by <code>StudioId</code>, and applies a session policy to refine Studio permissions for that user or group. Use <code>CreateStudioSessionMapping</code> to assign users to a Studio when you use IAM Identity Center authentication. For instructions on how to assign users to a Studio when you use IAM authentication, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-manage-users.html#emr-studio-assign-users-groups">Assign a user or group to your EMR Studio</a>.',
      operationId: 'CreateStudioSessionMapping',
    },
  })
