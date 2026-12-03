import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  FilterSchema,
  FilterValuesSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ListWorldsResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  ThrottlingExceptionSchema,
  WorldSummariesSchema,
  WorldSummarySchema,
} from '../../components/schemas'
import { ListworldsModel } from './model'

export const listworlds = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListWorldsResponse: ListWorldsResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorldSummaries: WorldSummariesSchema,
    WorldSummary: WorldSummarySchema,
  })
  .post('/listWorlds', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListworldsModel.ListWorldsQuery,
    headers: ListworldsModel.ListWorldsHeaders,
    body: ListworldsModel.ListWorldsBody,
    response: {
      200: 'ListWorldsResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: { tags: [], description: 'Lists worlds.', operationId: 'ListWorlds' },
  })
