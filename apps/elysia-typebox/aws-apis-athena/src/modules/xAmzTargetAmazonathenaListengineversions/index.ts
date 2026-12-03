import { Elysia } from 'elysia'
import {
  EngineVersionSchema,
  EngineVersionsListSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListEngineVersionsInputSchema,
  ListEngineVersionsOutputSchema,
  MaxEngineVersionsCountSchema,
  NameStringSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListengineversionsModel } from './model'

export const xAmzTargetAmazonathenaListengineversions = new Elysia()
  .model({
    EngineVersion: EngineVersionSchema,
    EngineVersionsList: EngineVersionsListSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListEngineVersionsInput: ListEngineVersionsInputSchema,
    ListEngineVersionsOutput: ListEngineVersionsOutputSchema,
    MaxEngineVersionsCount: MaxEngineVersionsCountSchema,
    NameString: NameStringSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListEngineVersions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListengineversionsModel.ListEngineVersionsQuery,
    headers: XAmzTargetAmazonathenaListengineversionsModel.ListEngineVersionsHeaders,
    body: 'ListEngineVersionsInput',
    response: {
      200: 'ListEngineVersionsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of engine versions that are available to choose from, including the Auto option.',
      operationId: 'ListEngineVersions',
    },
  })
