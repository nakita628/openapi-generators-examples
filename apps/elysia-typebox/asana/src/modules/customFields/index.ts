import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  ErrorSchema,
  ErrorResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { CustomFieldsModel } from './model'

export const customFields = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldCreateRequest: CustomFieldCreateRequestSchema,
    CustomFieldRequest: CustomFieldRequestSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    EnumOptionInsertRequest: EnumOptionInsertRequestSchema,
    EnumOptionRequest: EnumOptionRequestSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .post('/custom_fields', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CustomFieldsModel.createCustomFieldQuery,
    body: CustomFieldsModel.createCustomFieldBody,
    response: {
      201: CustomFieldsModel.createCustomFieldResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: 'Create a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nCreates a new custom field in a workspace. Every custom field is required\nto be created in a specific workspace, and this workspace cannot be\nchanged once set.\n\nA custom field’s name must be unique within a workspace and not conflict\nwith names of existing task properties such as `Due Date` or `Assignee`.\nA custom field’s type must be one of `text`, `enum`, `multi_enum`, `number`,\n`date`, or `people`.\n\nReturns the full record of the newly created custom field.',
      operationId: 'createCustomField',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    },
  })
  .get('/custom_fields/:custom_field_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.getCustomFieldParams,
    query: CustomFieldsModel.getCustomFieldQuery,
    response: {
      200: CustomFieldsModel.getCustomFieldResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: 'Get a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:read</code>\n\nGet the complete definition of a custom field’s metadata.\n\nSince custom fields can be defined for one of a number of types, and\nthese types have different data and behaviors, there are fields that are\nrelevant to a particular type. For instance, as noted above, enum_options\nis only relevant for the enum type and defines the set of choices that\nthe enum could represent. The examples below show some of these\ntype-specific custom field definitions.',
      operationId: 'getCustomField',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:read'] }],
    },
  })
  .put('/custom_fields/:custom_field_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.updateCustomFieldParams,
    query: CustomFieldsModel.updateCustomFieldQuery,
    body: CustomFieldsModel.updateCustomFieldBody,
    response: {
      200: CustomFieldsModel.updateCustomFieldResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: 'Update a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nA specific, existing custom field can be updated by making a PUT request on the URL for that custom field. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged\nWhen using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the custom field.\nA custom field’s `type` cannot be updated.\nAn enum custom field’s `enum_options` cannot be updated with this endpoint. Instead see “Work With Enum Options” for information on how to update `enum_options`.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the complete updated custom field record.',
      operationId: 'updateCustomField',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    },
  })
  .delete('/custom_fields/:custom_field_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.deleteCustomFieldParams,
    query: CustomFieldsModel.deleteCustomFieldQuery,
    response: {
      200: CustomFieldsModel.deleteCustomFieldResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: 'Delete a custom field',
      description:
        'A specific, existing custom field can be deleted by making a DELETE request on the URL for that custom field.\nLocked custom fields can only be deleted by the user who locked the field.\nReturns an empty data record.',
      operationId: 'deleteCustomField',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/custom_fields/:custom_field_gid/enum_options', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.createEnumOptionForCustomFieldParams,
    query: CustomFieldsModel.createEnumOptionForCustomFieldQuery,
    body: CustomFieldsModel.createEnumOptionForCustomFieldBody,
    response: {
      201: CustomFieldsModel.createEnumOptionForCustomFieldResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: 'Create an enum option',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nCreates an enum option and adds it to this custom field’s list of enum options. A custom field can have at most 500 enum options (including disabled options). By default new enum options are inserted at the end of a custom field’s list.\nLocked custom fields can only have enum options added by the user who locked the field.\nReturns the full record of the newly created enum option.',
      operationId: 'createEnumOptionForCustomField',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    },
  })
  .post('/custom_fields/:custom_field_gid/enum_options/insert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.insertEnumOptionForCustomFieldParams,
    query: CustomFieldsModel.insertEnumOptionForCustomFieldQuery,
    body: CustomFieldsModel.insertEnumOptionForCustomFieldBody,
    response: {
      200: CustomFieldsModel.insertEnumOptionForCustomFieldResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: "Reorder a custom field's enum",
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nMoves a particular enum option to be either before or after another specified enum option in the custom field.\nLocked custom fields can only be reordered by the user who locked the field.',
      operationId: 'insertEnumOptionForCustomField',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
    },
  })
