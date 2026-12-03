import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  ErrorSchema,
  PolicySchema,
} from '../../components/schemas'
import { DataattributesUpdateModel } from './model'

export const dataattributesUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    DataAttribute: DataAttributeSchema,
    DataAttributeDataType: DataAttributeDataTypeSchema,
    DataAttributeOptions: DataAttributeOptionsSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
  })
  .post('/dataAttributes.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: DataattributesUpdateModel.dataAttributesUpdateBody,
    response: {
      200: DataattributesUpdateModel.dataAttributesUpdateResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DataattributesUpdateModel.dataAttributesUpdateResponse429,
    },
    detail: {
      tags: ['DataAttributes'],
      summary: 'Update a data attribute',
      description:
        'Update an existing data attribute. Only admins can update data attributes. Note that the dataType cannot be changed after creation.',
      operationId: 'dataAttributesUpdate',
    },
  })
