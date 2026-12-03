import { Elysia } from 'elysia'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeSchema,
  DataAttributeListSchema,
  ErrorSchema,
  UpdateDataAttributeRequestSchema,
} from '../../components/schemas'
import { DataAttributesModel } from './model'

export const dataAttributes = new Elysia()
  .model({
    CreateDataAttributeRequest: CreateDataAttributeRequestSchema,
    DataAttribute: DataAttributeSchema,
    DataAttributeList: DataAttributeListSchema,
    Error: ErrorSchema,
    UpdateDataAttributeRequest: UpdateDataAttributeRequestSchema,
  })
  .get('/data_attributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DataAttributesModel.lisDataAttributesQuery,
    headers: DataAttributesModel.lisDataAttributesHeaders,
    response: { 200: 'DataAttributeList', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Data Attributes'],
      summary: 'List all data attributes',
      description:
        'You can fetch a list of all data attributes belonging to a workspace for contacts or companies.\n\n{% admonition type="warning" %}\nConversation attributes are no longer returned by this endpoint. Calling without a `model` parameter no longer includes them, and `model=conversation` returns a `422` error. Use `GET /conversations/attributes` instead.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      operationId: 'lisDataAttributes',
    },
  })
  .post('/data_attributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DataAttributesModel.createDataAttributeHeaders,
    body: 'CreateDataAttributeRequest',
    response: { 200: 'DataAttribute', 400: 'Error', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Data Attributes'],
      summary: 'Create a data attribute',
      description:
        'You can create a data attributes for a `contact` or a `company`.\n\nRequires the `write_attributes` OAuth scope.\n',
      operationId: 'createDataAttribute',
    },
  })
  .put('/data_attributes/:data_attribute_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DataAttributesModel.updateDataAttributeParams,
    headers: DataAttributesModel.updateDataAttributeHeaders,
    body: 'UpdateDataAttributeRequest',
    response: { 200: 'DataAttribute', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Data Attributes'],
      summary: 'Update a data attribute',
      description:
        "\nYou can update a data attribute.\n\n> 🚧 Updating the data type is not possible\n>\n> It is currently a dangerous action to execute changing a data attribute's type via the API. You will need to update the type via the UI instead.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `write_attributes` OAuth scope.\n",
      operationId: 'updateDataAttribute',
    },
  })
