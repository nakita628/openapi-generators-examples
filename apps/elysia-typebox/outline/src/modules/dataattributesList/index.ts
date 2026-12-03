import { Elysia } from 'elysia'
import {
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  ErrorSchema,
  PaginationSchema,
  SortingSchema,
} from '../../components/schemas'
import { DataattributesListModel } from './model'

export const dataattributesList = new Elysia()
  .model({
    DataAttribute: DataAttributeSchema,
    DataAttributeDataType: DataAttributeDataTypeSchema,
    DataAttributeOptions: DataAttributeOptionsSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Sorting: SortingSchema,
  })
  .post('/dataAttributes.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: DataattributesListModel.dataAttributesListBody,
    response: {
      200: DataattributesListModel.dataAttributesListResponse200,
      401: 'Error',
      403: 'Error',
      429: DataattributesListModel.dataAttributesListResponse429,
    },
    detail: {
      tags: ['DataAttributes'],
      summary: 'List all data attributes',
      description: 'List all data attributes.',
      operationId: 'dataAttributesList',
    },
  })
