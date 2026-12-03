import { Elysia } from 'elysia'
import {
  AssetShallowSchema,
  CreateAssetResponseSchema,
  DeleteAssetResponseSchema,
  DescribeAssetResponseSchema,
  EgressEndpointSchema,
  ForbiddenExceptionSchema,
  InternalServerErrorExceptionSchema,
  ListAssetsResponseSchema,
  NotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagsSchema,
  TooManyRequestsExceptionSchema,
  UnprocessableEntityExceptionSchema,
  ListOfAssetShallowSchema,
  ListOfEgressEndpointSchema,
  StringSchema,
} from '../../components/schemas'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .model({
    AssetShallow: AssetShallowSchema,
    CreateAssetResponse: CreateAssetResponseSchema,
    DeleteAssetResponse: DeleteAssetResponseSchema,
    DescribeAssetResponse: DescribeAssetResponseSchema,
    EgressEndpoint: EgressEndpointSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListAssetsResponse: ListAssetsResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tags: TagsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnprocessableEntityException: UnprocessableEntityExceptionSchema,
    ListOfAssetShallow: ListOfAssetShallowSchema,
    ListOfEgressEndpoint: ListOfEgressEndpointSchema,
    String: StringSchema,
  })
  .get('/assets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssetsModel.ListAssetsQuery,
    headers: AssetsModel.ListAssetsHeaders,
    response: {
      200: 'ListAssetsResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a collection of MediaPackage VOD Asset resources.',
      operationId: 'ListAssets',
    },
  })
  .post('/assets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssetsModel.CreateAssetHeaders,
    body: AssetsModel.CreateAssetBody,
    response: {
      200: 'CreateAssetResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a new MediaPackage VOD Asset resource.',
      operationId: 'CreateAsset',
    },
  })
  .get('/assets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.DescribeAssetParams,
    headers: AssetsModel.DescribeAssetHeaders,
    response: {
      200: 'DescribeAssetResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a description of a MediaPackage VOD Asset resource.',
      operationId: 'DescribeAsset',
    },
  })
  .delete('/assets/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.DeleteAssetParams,
    headers: AssetsModel.DeleteAssetHeaders,
    response: {
      202: 'DeleteAssetResponse',
      480: 'UnprocessableEntityException',
      481: 'InternalServerErrorException',
      482: 'ForbiddenException',
      483: 'NotFoundException',
      484: 'ServiceUnavailableException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing MediaPackage VOD Asset resource.',
      operationId: 'DeleteAsset',
    },
  })
