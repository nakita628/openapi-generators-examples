import { Elysia, t } from 'elysia'
import { SchemaResponsesModel } from './model'

export const schemaResponses = new Elysia()
  .get('/schema_responses', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Schema Responses'],
      summary: 'List all Schema Responses',
      description:
        'This retrieves a paginated list of all active Schema Responses that are public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys. The `data` key contains an array of 10 Schema Responses. Each resource in the array is a separate Registration Schemas object. The `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'schema_responses_list',
    },
  })
  .post('/schema_responses', ({ body }) => { throw new Error('Not implemented') }, {
    body: SchemaResponsesModel.schema_response_ppostBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Schema Responses'],
      summary: 'Create a new Schema Response',
      description:
        'This endpoint creates a new Schema Response with an `in_progress` state. A new response can only be created if the current schema response is in an `approved` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_ppost',
    },
  })
  .get('/schema_responses/:schema_response_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemaResponsesModel.schema_responses_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schema Responses'],
      summary: 'Retrieve a Schema Response',
      description:
        "This retrieves a single Schema response using it's id.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
      operationId: 'schema_responses_read',
    },
  })
  .delete('/schema_responses/:schema_response_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemaResponsesModel.schema_response_deleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Schema Responses'],
      summary: 'Delete a Incomplete Schema Response',
      description:
        'This endpoint deletes a new Schema Response. Schema Responses can only be deleted in the `in_progress` state. Once a Schema Response is transitioned to an `approved` it is immutable and another Schema Response must be created to update the Schema Response for that registration.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_delete',
    },
  })
  .patch('/schema_responses/:schema_response_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SchemaResponsesModel.schema_response_patchParams,
    body: SchemaResponsesModel.schema_response_patchBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Schema Responses'],
      summary: "Update a Registration's Schema Response",
      description:
        'Patching to this endpoint allows one to directly edit the revision responses on the Schema Response of a Registration if that Schema Response is in an `in_progress` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_patch',
    },
  })
  .get('/schema_responses/:schema_response_id/actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemaResponsesModel.schema_response_action_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Schema Response Actions'],
      summary: 'Retrieve a list of Schema Response Actions for a Schema Response',
      description:
        'This retrieves a paginated list of all Schema Response Actions created for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_action_read',
    },
  })
  .post('/schema_responses/:schema_response_id/actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemaResponsesModel.postSchema_responsesBySchema_response_idActionsParams,
    response: { 201: t.Void() },
    detail: {
      tags: ['Schema Response Actions'],
      summary: 'Create a new Schema Response Action',
      description:
        'This creates a new Schema Response Action in order to trigger a state transition for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'postSchema_responsesBySchema_response_idActions',
    },
  })
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SchemaResponsesModel.getSchema_responsesBySchema_response_idActionsBySchema_response_action_idParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Schema Response Actions'],
        summary: 'A Schema Response Action from a Schema Response',
        description:
          "Retrieves a Schema Response Action by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
        operationId: 'getSchema_responsesBySchema_response_idActionsBySchema_response_action_id',
      },
    },
  )
  .get('/schema_responses/:schema_response_id/schema_blocks', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemaResponsesModel.schema_response_blocks_readParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Registration Schema Blocks'],
      summary: 'Retrieve a list of Registration Schema Blocks for a Schema Response',
      description:
        'This returns a list of all the Registration Schema Blocks are contained in Registration Schema.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'schema_response_blocks_read',
    },
  })
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SchemaResponsesModel.getSchema_responsesBySchema_response_idSchema_blocksBySchema_response_block_idParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Registration Schema Blocks'],
        summary: 'Retrieve a Registration Schema Block',
        description:
          "This returns a Registration Schema Block by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
        operationId:
          'getSchema_responsesBySchema_response_idSchema_blocksBySchema_response_block_id',
      },
    },
  )
