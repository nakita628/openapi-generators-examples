import { Elysia, t } from 'elysia'
import {
  DeleteStudioSessionMappingInputSchema,
  IdentityTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDeletestudiosessionmappingModel } from './model'

export const xAmzTargetElasticmapreduceDeletestudiosessionmapping = new Elysia()
  .model({
    DeleteStudioSessionMappingInput: DeleteStudioSessionMappingInputSchema,
    IdentityType: IdentityTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceDeletestudiosessionmappingModel.DeleteStudioSessionMappingHeaders,
    body: 'DeleteStudioSessionMappingInput',
    response: { 200: t.Void(), 480: 'InternalServerError', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description: 'Removes a user or group from an Amazon EMR Studio.',
      operationId: 'DeleteStudioSessionMapping',
    },
  })
