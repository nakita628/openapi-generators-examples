import { Elysia } from 'elysia'
import {
  AuthModeSchema,
  DateSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListStudiosInputSchema,
  ListStudiosOutputSchema,
  MarkerSchema,
  StudioSummarySchema,
  StudioSummaryListSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceListstudiosModel } from './model'

export const xAmzTargetElasticmapreduceListstudios = new Elysia()
  .model({
    AuthMode: AuthModeSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListStudiosInput: ListStudiosInputSchema,
    ListStudiosOutput: ListStudiosOutputSchema,
    Marker: MarkerSchema,
    StudioSummary: StudioSummarySchema,
    StudioSummaryList: StudioSummaryListSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.ListStudios', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetElasticmapreduceListstudiosModel.ListStudiosQuery,
    headers: XAmzTargetElasticmapreduceListstudiosModel.ListStudiosHeaders,
    body: 'ListStudiosInput',
    response: {
      200: 'ListStudiosOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio.',
      operationId: 'ListStudios',
    },
  })
