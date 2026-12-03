import { Elysia, t } from 'elysia'
import {
  IdentityTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  UpdateStudioSessionMappingInputSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceUpdatestudiosessionmappingModel } from './model'

export const xAmzTargetElasticmapreduceUpdatestudiosessionmapping = new Elysia()
  .model({
    IdentityType: IdentityTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    UpdateStudioSessionMappingInput: UpdateStudioSessionMappingInputSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceUpdatestudiosessionmappingModel.UpdateStudioSessionMappingHeaders,
    body: 'UpdateStudioSessionMappingInput',
    response: { 200: t.Void(), 480: 'InternalServerError', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description:
        'Updates the session policy attached to the user or group for the specified Amazon EMR Studio.',
      operationId: 'UpdateStudioSessionMapping',
    },
  })
