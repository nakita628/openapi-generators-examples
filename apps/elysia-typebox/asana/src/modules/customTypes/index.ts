import { Elysia } from 'elysia'
import {
  CustomTypeCompactSchema,
  CustomTypeResponseSchema,
  CustomTypeStatusOptionCompactSchema,
  CustomTypeStatusOptionResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
} from '../../components/schemas'
import { CustomTypesModel } from './model'

export const customTypes = new Elysia()
  .model({
    CustomTypeCompact: CustomTypeCompactSchema,
    CustomTypeResponse: CustomTypeResponseSchema,
    CustomTypeStatusOptionCompact: CustomTypeStatusOptionCompactSchema,
    CustomTypeStatusOptionResponse: CustomTypeStatusOptionResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
  })
  .get('/custom_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomTypesModel.getCustomTypesQuery,
    response: {
      200: CustomTypesModel.getCustomTypesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom types'],
      summary: 'Get all custom types associated with an object',
      description:
        '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns a list of all of the custom types associated with an object. Exactly one of `project` or `workspace` must be provided as a query parameter. When `workspace` is provided, all custom types in the workspace are listed, including types created by Asana products. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      operationId: 'getCustomTypes',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_types:read'] }],
    },
  })
  .get('/custom_types/:custom_type_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CustomTypesModel.getCustomTypeParams,
    query: CustomTypesModel.getCustomTypeQuery,
    response: {
      200: CustomTypesModel.getCustomTypeResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom types'],
      summary: 'Get a custom type',
      description:
        '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns the complete custom type record for a single custom type.',
      operationId: 'getCustomType',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_types:read'] }],
    },
  })
