import { Elysia, t } from 'elysia'
import { SchemasModel } from './model'

export const schemas = new Elysia()
  .get('/schemas/registrations', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Registration Schemas'],
      summary: 'Retrieve a list of Registration Schemas',
      description:
        'Retrieve a paginated list of all active Registration Schemas. Registration Schemas describe the supplemental questions that accompany a registration. Registration Schemas are read-only for API users.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of 10 Registration Schemas. Each resource in the array is a separate Registration Schemas object.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'registration_schemas_list',
    },
  })
  .get('/schemas/registrations/:registration_schema_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemasModel.registration_schema_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Registration Schemas'],
      summary: 'Retrieve a Registration Schema',
      description:
        'Retrieves the details of a given Registration Schema. Registration Schemas defines the desired supplemental information that should accompany be included in a Registration. Registration Schemas are Read-only to API users.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'registration_schema_read',
    },
  })
