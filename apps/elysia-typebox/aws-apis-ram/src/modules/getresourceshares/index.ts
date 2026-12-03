import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  GetResourceSharesResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  ResourceShareSchema,
  ResourceShareFeatureSetSchema,
  ResourceShareListSchema,
  ResourceShareStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  TagSchema,
  TagFilterSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TagValueListSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { GetresourcesharesModel } from './model'

export const getresourceshares = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    GetResourceSharesResponse: GetResourceSharesResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    ResourceShare: ResourceShareSchema,
    ResourceShareFeatureSet: ResourceShareFeatureSetSchema,
    ResourceShareList: ResourceShareListSchema,
    ResourceShareStatus: ResourceShareStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagFilter: TagFilterSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TagValueList: TagValueListSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/getresourceshares', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetresourcesharesModel.GetResourceSharesQuery,
    headers: GetresourcesharesModel.GetResourceSharesHeaders,
    body: GetresourcesharesModel.GetResourceSharesBody,
    response: {
      200: 'GetResourceSharesResponse',
      480: 'UnknownResourceException',
      481: 'MalformedArnException',
      482: 'InvalidNextTokenException',
      483: 'InvalidParameterException',
      484: 'ServerInternalException',
      485: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details about the resource shares that you own or that are shared with you.',
      operationId: 'GetResourceShares',
    },
  })
