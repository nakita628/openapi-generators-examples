import { Elysia } from 'elysia'
import {
  ContainerNotFoundExceptionSchema,
  ContentTypeSchema,
  DeleteObjectResponseSchema,
  DescribeObjectResponseSchema,
  ETagSchema,
  GetObjectResponseSchema,
  InternalServerErrorSchema,
  ItemSchema,
  ItemListSchema,
  ItemNameSchema,
  ItemTypeSchema,
  ListItemsResponseSchema,
  NonNegativeLongSchema,
  ObjectNotFoundExceptionSchema,
  PaginationTokenSchema,
  PayloadBlobSchema,
  PutObjectResponseSchema,
  RequestedRangeNotSatisfiableExceptionSchema,
  SHA256HashSchema,
  StorageClassSchema,
  TimeStampSchema,
  StatusCodeSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    ContentType: ContentTypeSchema,
    DeleteObjectResponse: DeleteObjectResponseSchema,
    DescribeObjectResponse: DescribeObjectResponseSchema,
    ETag: ETagSchema,
    GetObjectResponse: GetObjectResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    Item: ItemSchema,
    ItemList: ItemListSchema,
    ItemName: ItemNameSchema,
    ItemType: ItemTypeSchema,
    ListItemsResponse: ListItemsResponseSchema,
    NonNegativeLong: NonNegativeLongSchema,
    ObjectNotFoundException: ObjectNotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    PayloadBlob: PayloadBlobSchema,
    PutObjectResponse: PutObjectResponseSchema,
    RequestedRangeNotSatisfiableException: RequestedRangeNotSatisfiableExceptionSchema,
    SHA256Hash: SHA256HashSchema,
    StorageClass: StorageClassSchema,
    TimeStamp: TimeStampSchema,
    StatusCode: StatusCodeSchema,
  })
  .get('/:Path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.GetObjectParams,
    headers: RootModel.GetObjectHeaders,
    response: {
      200: 'GetObjectResponse',
      480: 'ContainerNotFoundException',
      481: 'ObjectNotFoundException',
      482: 'RequestedRangeNotSatisfiableException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Downloads the object at the specified path. If the object’s upload availability is set to <code>streaming</code>, AWS Elemental MediaStore downloads the object even if it’s still uploading the object.',
      operationId: 'GetObject',
    },
  })
  .put('/:Path', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.PutObjectParams,
    headers: RootModel.PutObjectHeaders,
    body: RootModel.PutObjectBody,
    response: {
      200: 'PutObjectResponse',
      480: 'ContainerNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Uploads an object to the specified path. Object sizes are limited to 25 MB for standard upload availability and 10 MB for streaming upload availability.',
      operationId: 'PutObject',
    },
  })
  .delete('/:Path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.DeleteObjectParams,
    headers: RootModel.DeleteObjectHeaders,
    response: {
      200: 'DeleteObjectResponse',
      480: 'ContainerNotFoundException',
      481: 'ObjectNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Deletes an object at the specified path.',
      operationId: 'DeleteObject',
    },
  })
  .head('/:Path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RootModel.DescribeObjectParams,
    headers: RootModel.DescribeObjectHeaders,
    response: {
      200: 'DescribeObjectResponse',
      480: 'ContainerNotFoundException',
      481: 'ObjectNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Gets the headers for an object at the specified path.',
      operationId: 'DescribeObject',
    },
  })
  .get('/', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RootModel.ListItemsQuery,
    headers: RootModel.ListItemsHeaders,
    response: {
      200: 'ListItemsResponse',
      480: 'ContainerNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Provides a list of metadata entries about folders and objects in the specified folder.',
      operationId: 'ListItems',
    },
  })
