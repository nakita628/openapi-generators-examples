import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListMaxResultsSchema,
  ListReturnedArnListSchema,
  ListRulesPackagesRequestSchema,
  ListRulesPackagesResponseSchema,
  PaginationTokenSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceListrulespackagesModel } from './model'

export const xAmzTargetInspectorserviceListrulespackages = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListMaxResults: ListMaxResultsSchema,
    ListReturnedArnList: ListReturnedArnListSchema,
    ListRulesPackagesRequest: ListRulesPackagesRequestSchema,
    ListRulesPackagesResponse: ListRulesPackagesResponseSchema,
    PaginationToken: PaginationTokenSchema,
  })
  .post('/#X-Amz-Target=InspectorService.ListRulesPackages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetInspectorserviceListrulespackagesModel.ListRulesPackagesQuery,
    headers: XAmzTargetInspectorserviceListrulespackagesModel.ListRulesPackagesHeaders,
    body: 'ListRulesPackagesRequest',
    response: {
      200: 'ListRulesPackagesResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists all available Amazon Inspector rules packages.',
      operationId: 'ListRulesPackages',
    },
  })
