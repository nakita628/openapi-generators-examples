import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  ErrorSchema,
  PolicySchema,
} from '../../components/schemas'
import { DataattributesCreateModel } from './model'

export const dataattributesCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    DataAttribute: DataAttributeSchema,
    DataAttributeDataType: DataAttributeDataTypeSchema,
    DataAttributeOptions: DataAttributeOptionsSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
  })
  .post('/dataAttributes.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: DataattributesCreateModel.dataAttributesCreateBody,
    response: {
      200: DataattributesCreateModel.dataAttributesCreateResponse200,
      401: 'Error',
      403: 'Error',
      429: DataattributesCreateModel.dataAttributesCreateResponse429,
    },
    detail: {
      tags: ['DataAttributes'],
      summary: 'Create a data attribute',
      description: 'Create a new data attribute. Only admins can create data attributes.',
      operationId: 'dataAttributesCreate',
    },
  })
