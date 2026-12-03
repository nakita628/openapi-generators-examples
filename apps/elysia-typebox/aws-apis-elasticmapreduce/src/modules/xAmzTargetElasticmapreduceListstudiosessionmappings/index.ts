import { Elysia } from 'elysia'
import {
  DateSchema,
  IdentityTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ListStudioSessionMappingsInputSchema,
  ListStudioSessionMappingsOutputSchema,
  MarkerSchema,
  SessionMappingSummarySchema,
  SessionMappingSummaryListSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceListstudiosessionmappingsModel } from './model'

export const xAmzTargetElasticmapreduceListstudiosessionmappings = new Elysia()
  .model({
    Date: DateSchema,
    IdentityType: IdentityTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListStudioSessionMappingsInput: ListStudioSessionMappingsInputSchema,
    ListStudioSessionMappingsOutput: ListStudioSessionMappingsOutputSchema,
    Marker: MarkerSchema,
    SessionMappingSummary: SessionMappingSummarySchema,
    SessionMappingSummaryList: SessionMappingSummaryListSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post(
    '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetElasticmapreduceListstudiosessionmappingsModel.ListStudioSessionMappingsQuery,
      headers:
        XAmzTargetElasticmapreduceListstudiosessionmappingsModel.ListStudioSessionMappingsHeaders,
      body: 'ListStudioSessionMappingsInput',
      response: {
        200: 'ListStudioSessionMappingsOutput',
        480: 'InternalServerError',
        481: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of all user or group session mappings for the Amazon EMR Studio specified by <code>StudioId</code>.',
        operationId: 'ListStudioSessionMappings',
      },
    },
  )
