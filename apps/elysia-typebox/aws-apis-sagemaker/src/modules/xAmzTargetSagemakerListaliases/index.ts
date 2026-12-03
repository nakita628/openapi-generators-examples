import { Elysia } from 'elysia'
import {
  ImageNameSchema,
  ImageVersionNumberSchema,
  ListAliasesRequestSchema,
  ListAliasesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SageMakerImageVersionAliasSchema,
  SageMakerImageVersionAliasesSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListaliasesModel } from './model'

export const xAmzTargetSagemakerListaliases = new Elysia()
  .model({
    ImageName: ImageNameSchema,
    ImageVersionNumber: ImageVersionNumberSchema,
    ListAliasesRequest: ListAliasesRequestSchema,
    ListAliasesResponse: ListAliasesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SageMakerImageVersionAlias: SageMakerImageVersionAliasSchema,
    SageMakerImageVersionAliases: SageMakerImageVersionAliasesSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListAliases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListaliasesModel.ListAliasesQuery,
    headers: XAmzTargetSagemakerListaliasesModel.ListAliasesHeaders,
    body: 'ListAliasesRequest',
    response: { 200: 'ListAliasesResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Lists the aliases of a specified image or image version.',
      operationId: 'ListAliases',
    },
  })
