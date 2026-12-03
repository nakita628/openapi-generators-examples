import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListReleaseLabelsInputSchema,
  ListReleaseLabelsOutputSchema,
  MaxResultsNumberSchema,
  ReleaseLabelFilterSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceListreleaselabelsModel } from './model'

export const xAmzTargetElasticmapreduceListreleaselabels = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListReleaseLabelsInput: ListReleaseLabelsInputSchema,
    ListReleaseLabelsOutput: ListReleaseLabelsOutputSchema,
    MaxResultsNumber: MaxResultsNumberSchema,
    ReleaseLabelFilter: ReleaseLabelFilterSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetElasticmapreduceListreleaselabelsModel.ListReleaseLabelsQuery,
    headers: XAmzTargetElasticmapreduceListreleaselabelsModel.ListReleaseLabelsHeaders,
    body: 'ListReleaseLabelsInput',
    response: {
      200: 'ListReleaseLabelsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves release labels of EMR services in the region where the API is called.',
      operationId: 'ListReleaseLabels',
    },
  })
