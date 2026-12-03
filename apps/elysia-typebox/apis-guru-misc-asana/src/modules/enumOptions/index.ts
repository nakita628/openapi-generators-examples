import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  EnumOptionSchema,
  EnumOptionRequestSchema,
  ErrorSchema,
  ErrorResponseSchema,
} from '../../components/schemas'
import { EnumOptionsModel } from './model'

export const enumOptions = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    EnumOption: EnumOptionSchema,
    EnumOptionRequest: EnumOptionRequestSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
  })
  .put('/enum_options/:enum_option_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: EnumOptionsModel.updateEnumOptionParams,
    query: EnumOptionsModel.updateEnumOptionQuery,
    body: EnumOptionsModel.updateEnumOptionBody,
    response: {
      200: EnumOptionsModel.updateEnumOptionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: 'Update an enum option',
      description:
        'Updates an existing enum option. Enum custom fields require at least one enabled enum option.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the full record of the updated enum option.',
      operationId: 'updateEnumOption',
    },
  })
