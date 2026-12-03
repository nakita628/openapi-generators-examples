import { Elysia } from 'elysia'
import {
  ListManagedDataIdentifiersResponseSchema,
  ManagedDataIdentifierSummarySchema,
  SensitiveDataItemCategorySchema,
  ListOfManagedDataIdentifierSummarySchema,
  StringSchema,
} from '../../components/schemas'
import { ManagedDataIdentifiersModel } from './model'

export const managedDataIdentifiers = new Elysia()
  .model({
    ListManagedDataIdentifiersResponse: ListManagedDataIdentifiersResponseSchema,
    ManagedDataIdentifierSummary: ManagedDataIdentifierSummarySchema,
    SensitiveDataItemCategory: SensitiveDataItemCategorySchema,
    ListOfManagedDataIdentifierSummary: ListOfManagedDataIdentifierSummarySchema,
    String: StringSchema,
  })
  .post('/managed-data-identifiers/list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ManagedDataIdentifiersModel.ListManagedDataIdentifiersQuery,
    headers: ManagedDataIdentifiersModel.ListManagedDataIdentifiersHeaders,
    body: ManagedDataIdentifiersModel.ListManagedDataIdentifiersBody,
    response: { 200: 'ListManagedDataIdentifiersResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves information about all the managed data identifiers that Amazon Macie currently provides.',
      operationId: 'ListManagedDataIdentifiers',
    },
  })
