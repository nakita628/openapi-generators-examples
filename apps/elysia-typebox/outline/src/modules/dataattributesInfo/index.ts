import { Elysia } from 'elysia'
import {
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DataattributesInfoModel } from './model'

export const dataattributesInfo = new Elysia()
  .model({
    DataAttribute: DataAttributeSchema,
    DataAttributeDataType: DataAttributeDataTypeSchema,
    DataAttributeOptions: DataAttributeOptionsSchema,
    Error: ErrorSchema,
  })
  .post('/dataAttributes.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: DataattributesInfoModel.dataAttributesInfoBody,
    response: {
      200: DataattributesInfoModel.dataAttributesInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DataattributesInfoModel.dataAttributesInfoResponse429,
    },
    detail: {
      tags: ['DataAttributes'],
      summary: 'Retrieve a data attribute',
      description: 'Retrieve a data attribute by its unique identifier.',
      operationId: 'dataAttributesInfo',
    },
  })
