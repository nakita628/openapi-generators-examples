import { Elysia } from 'elysia'
import {
  DateSchema,
  GetStudioSessionMappingInputSchema,
  GetStudioSessionMappingOutputSchema,
  IdentityTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  SessionMappingDetailSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceGetstudiosessionmappingModel } from './model'

export const xAmzTargetElasticmapreduceGetstudiosessionmapping = new Elysia()
  .model({
    Date: DateSchema,
    GetStudioSessionMappingInput: GetStudioSessionMappingInputSchema,
    GetStudioSessionMappingOutput: GetStudioSessionMappingOutputSchema,
    IdentityType: IdentityTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    SessionMappingDetail: SessionMappingDetailSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceGetstudiosessionmappingModel.GetStudioSessionMappingHeaders,
    body: 'GetStudioSessionMappingInput',
    response: {
      200: 'GetStudioSessionMappingOutput',
      480: 'InternalServerError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).',
      operationId: 'GetStudioSessionMapping',
    },
  })
