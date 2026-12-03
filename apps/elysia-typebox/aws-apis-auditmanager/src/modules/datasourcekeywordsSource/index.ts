import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  KeywordValueSchema,
  KeywordsSchema,
  ListKeywordsForDataSourceResponseSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DatasourcekeywordsSourceModel } from './model'

export const datasourcekeywordsSource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    KeywordValue: KeywordValueSchema,
    Keywords: KeywordsSchema,
    ListKeywordsForDataSourceResponse: ListKeywordsForDataSourceResponseSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/dataSourceKeywords#source', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DatasourcekeywordsSourceModel.ListKeywordsForDataSourceQuery,
    headers: DatasourcekeywordsSourceModel.ListKeywordsForDataSourceHeaders,
    response: {
      200: 'ListKeywordsForDataSourceResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of keywords that are pre-mapped to the specified control data source. ',
      operationId: 'ListKeywordsForDataSource',
    },
  })
