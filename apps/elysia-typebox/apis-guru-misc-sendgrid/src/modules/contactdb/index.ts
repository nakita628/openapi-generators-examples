import { Elysia, t } from 'elysia'
import {
  ContactdbCustomFieldSchema,
  ContactdbCustomFieldWithIdSchema,
  ContactdbCustomFieldWithIdValueSchema,
  ContactdbListSchema,
  ContactdbRecipientSchema,
  ContactdbRecipientCountSchema,
  ContactdbRecipientResponseSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsConditionsSchema,
  ContactdbSegmentsWithIdSchema,
  GlobalErrorResponseSchemaSchema,
} from '../../components/schemas'
import { ContactdbModel } from './model'

export const contactdb = new Elysia()
  .model({
    ContactdbCustomField: ContactdbCustomFieldSchema,
    ContactdbCustomFieldWithId: ContactdbCustomFieldWithIdSchema,
    ContactdbCustomFieldWithIdValue: ContactdbCustomFieldWithIdValueSchema,
    ContactdbList: ContactdbListSchema,
    ContactdbRecipient: ContactdbRecipientSchema,
    ContactdbRecipientCount: ContactdbRecipientCountSchema,
    ContactdbRecipientResponse: ContactdbRecipientResponseSchema,
    ContactdbSegments: ContactdbSegmentsSchema,
    ContactdbSegmentsConditions: ContactdbSegmentsConditionsSchema,
    ContactdbSegmentsWithId: ContactdbSegmentsWithIdSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
  })
  .get('/contactdb/custom_fields', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbCustomFieldsHeaders,
    response: {
      200: ContactdbModel.GETContactdbCustomFieldsResponse200,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Custom Fields'],
      summary: 'Retrieve all custom fields',
      description: '**This endpoint allows you to retrieve all custom fields.**',
      operationId: 'GET_contactdb-custom_fields',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/custom_fields', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.POSTContactdbCustomFieldsHeaders,
    body: ContactdbModel.POSTContactdbCustomFieldsBody,
    response: { 201: 'ContactdbCustomFieldWithId', 400: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Contacts API - Custom Fields'],
      summary: 'Create a Custom Field',
      description:
        '**This endpoint allows you to create a custom field.**\n\n**You can create up to 120 custom fields.**',
      operationId: 'POST_contactdb-custom_fields',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/custom_fields/:custom_field_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbCustomFieldsCustomFieldIdParams,
    headers: ContactdbModel.GETContactdbCustomFieldsCustomFieldIdHeaders,
    response: {
      200: 'ContactdbCustomFieldWithId',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Custom Fields'],
      summary: 'Retrieve a Custom Field',
      description: '**This endpoint allows you to retrieve a custom field by ID.**',
      operationId: 'GET_contactdb-custom_fields-custom_field_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/contactdb/custom_fields/:custom_field_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.DELETEContactdbCustomFieldsCustomFieldIdParams,
    headers: ContactdbModel.DELETEContactdbCustomFieldsCustomFieldIdHeaders,
    response: {
      202: 'GlobalErrorResponseSchema',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Custom Fields'],
      summary: 'Delete a Custom Field',
      description: '**This endpoint allows you to delete a custom field by ID.**',
      operationId: 'DELETE_contactdb-custom_fields-custom_field_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/lists', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbListsHeaders,
    response: { 200: ContactdbModel.GETContactdbListsResponse200 },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Retrieve all lists',
      description:
        "**This endpoint allows you to retrieve all of your recipient lists. If you don't have any lists, an empty array will be returned.**",
      operationId: 'GET_contactdb-lists',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/lists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.POSTContactdbListsHeaders,
    body: ContactdbModel.POSTContactdbListsBody,
    response: {
      201: 'ContactdbList',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Create a List',
      description: '**This endpoint allows you to create a list for your recipients.**',
      operationId: 'POST_contactdb-lists',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/contactdb/lists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.DELETEContactdbListsHeaders,
    body: ContactdbModel.DELETEContactdbListsBody,
    response: {
      204: ContactdbModel.DELETEContactdbListsResponse204,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Delete Multiple lists',
      description: '**This endpoint allows you to delete multiple recipient lists.**',
      operationId: 'DELETE_contactdb-lists',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/lists/:list_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbListsListIdParams,
    query: ContactdbModel.GETContactdbListsListIdQuery,
    headers: ContactdbModel.GETContactdbListsListIdHeaders,
    response: {
      200: 'ContactdbList',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Retrieve a single list',
      description: '**This endpoint allows you to retrieve a single recipient list.**',
      operationId: 'GET_contactdb-lists-list_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/contactdb/lists/:list_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.DELETEContactdbListsListIdParams,
    query: ContactdbModel.DELETEContactdbListsListIdQuery,
    headers: ContactdbModel.DELETEContactdbListsListIdHeaders,
    body: ContactdbModel.DELETEContactdbListsListIdBody,
    response: {
      202: ContactdbModel.DELETEContactdbListsListIdResponse202,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Delete a List',
      description:
        '**This endpoint allows you to delete a specific recipient list with the given ID.**',
      operationId: 'DELETE_contactdb-lists-list_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/contactdb/lists/:list_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.PATCHContactdbListsListIdParams,
    query: ContactdbModel.PATCHContactdbListsListIdQuery,
    headers: ContactdbModel.PATCHContactdbListsListIdHeaders,
    body: ContactdbModel.PATCHContactdbListsListIdBody,
    response: {
      200: ContactdbModel.PATCHContactdbListsListIdResponse200,
      400: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Update a List',
      description:
        '**This endpoint allows you to update the name of one of your recipient lists.**',
      operationId: 'PATCH_contactdb-lists-list_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/lists/:list_id/recipients', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbListsListIdRecipientsParams,
    query: ContactdbModel.GETContactdbListsListIdRecipientsQuery,
    headers: ContactdbModel.GETContactdbListsListIdRecipientsHeaders,
    response: {
      200: ContactdbModel.GETContactdbListsListIdRecipientsResponse200,
      400: 'GlobalErrorResponseSchema',
      404: ContactdbModel.GETContactdbListsListIdRecipientsResponse404,
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Retrieve all recipients on a List',
      description:
        '**This endpoint allows you to retrieve all recipients on the list with the given ID.**',
      operationId: 'GET_contactdb-lists-list_id-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/lists/:list_id/recipients', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.POSTContactdbListsListIdRecipientsParams,
    headers: ContactdbModel.POSTContactdbListsListIdRecipientsHeaders,
    body: ContactdbModel.POSTContactdbListsListIdRecipientsBody,
    response: {
      201: ContactdbModel.POSTContactdbListsListIdRecipientsResponse201,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Add Multiple Recipients to a List',
      description:
        '**This endpoint allows you to add multiple recipients to a list.**\n\nAdds existing recipients to a list, passing in the recipient IDs to add. Recipient IDs should be passed exactly as they are returned from recipient endpoints.',
      operationId: 'POST_contactdb-lists-list_id-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/lists/:list_id/recipients/:recipient_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.POSTContactdbListsListIdRecipientsRecipientIdParams,
    headers: ContactdbModel.POSTContactdbListsListIdRecipientsRecipientIdHeaders,
    response: {
      201: ContactdbModel.POSTContactdbListsListIdRecipientsRecipientIdResponse201,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Lists'],
      summary: 'Add a Single Recipient to a List',
      description: '**This endpoint allows you to add a single recipient to a list.**',
      operationId: 'POST_contactdb-lists-list_id-recipients-recipient_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ContactdbModel.DELETEContactdbListsListIdRecipientsRecipientIdParams,
      query: ContactdbModel.DELETEContactdbListsListIdRecipientsRecipientIdQuery,
      headers: ContactdbModel.DELETEContactdbListsListIdRecipientsRecipientIdHeaders,
      body: ContactdbModel.DELETEContactdbListsListIdRecipientsRecipientIdBody,
      response: {
        204: ContactdbModel.DELETEContactdbListsListIdRecipientsRecipientIdResponse204,
        400: 'GlobalErrorResponseSchema',
        401: 'GlobalErrorResponseSchema',
        404: 'GlobalErrorResponseSchema',
      },
      detail: {
        tags: ['Contacts API - Lists'],
        summary: 'Delete a Single Recipient from a Single List',
        description: '**This endpoint allows you to delete a single recipient from a list.**',
        operationId: 'DELETE_contactdb-lists-list_id-recipients-recipient_id',
        security: [{ Authorization: [] }],
      },
    },
  )
  .get('/contactdb/recipients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ContactdbModel.GETContactdbRecipientsQuery,
    headers: ContactdbModel.GETContactdbRecipientsHeaders,
    response: {
      200: ContactdbModel.GETContactdbRecipientsResponse200,
      400: ContactdbModel.GETContactdbRecipientsResponse400,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve recipients',
      description:
        '**This endpoint allows you to retrieve all of your Marketing Campaigns recipients.**\n\nBatch deletion of a page makes it possible to receive an empty page of recipients before reaching the end of\nthe list of recipients. To avoid this issue; iterate over pages until a 404 is retrieved.',
      operationId: 'GET_contactdb-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/recipients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.POSTContactdbRecipientsHeaders,
    body: ContactdbModel.POSTContactdbRecipientsBody,
    response: {
      201: 'ContactdbRecipientResponse',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Add recipients',
      description:
        '**This endpoint allows you to add a Marketing Campaigns recipient.**\n\nYou can add custom field data as a parameter on this endpoint. We have provided an example using some of the default custom fields SendGrid provides.\n\nThe rate limit is three requests every 2 seconds. You can upload 1000  contacts per request. So the maximum upload rate is 1500 recipients per second.',
      operationId: 'POST_contactdb-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/contactdb/recipients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.DELETEContactdbRecipientsHeaders,
    body: ContactdbModel.DELETEContactdbRecipientsBody,
    response: {
      200: ContactdbModel.DELETEContactdbRecipientsResponse200,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Delete Recipients',
      description:
        '**This endpoint allows you to deletes one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of recipient IDs of the recipients you want to delete.',
      operationId: 'DELETE_contactdb-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/contactdb/recipients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.PATCHContactdbRecipientsHeaders,
    body: ContactdbModel.PATCHContactdbRecipientsBody,
    response: {
      201: 'ContactdbRecipientResponse',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Update Recipient',
      description:
        '**This endpoint allows you to update one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of one or more recipient objects.\n\nIt is of note that you can add custom field data as parameters on recipient objects. We have provided an example using some of the default custom fields SendGrid provides.',
      operationId: 'PATCH_contactdb-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/recipients/billable_count', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbRecipientsBillableCountHeaders,
    response: { 200: 'ContactdbRecipientCount', 401: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve the count of billable recipients',
      description:
        '**This endpoint allows you to retrieve the number of Marketing Campaigns recipients that you will be billed for.**\n\nYou are billed for marketing campaigns based on the highest number of recipients you have had in your account at one time. This endpoint will allow you to know the current billable count value.',
      operationId: 'GET_contactdb-recipients-billable_count',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/recipients/count', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbRecipientsCountHeaders,
    response: { 200: 'ContactdbRecipientCount', 401: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve a Count of Recipients',
      description:
        '**This endpoint allows you to retrieve the total number of Marketing Campaigns recipients.**',
      operationId: 'GET_contactdb-recipients-count',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/recipients/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ContactdbModel.GETContactdbRecipientsSearchQuery,
    headers: ContactdbModel.GETContactdbRecipientsSearchHeaders,
    response: {
      200: ContactdbModel.GETContactdbRecipientsSearchResponse200,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Search recipients',
      description:
        "**This endpoint allows you to perform a search on all of your Marketing Campaigns recipients.**\n\nfield_name:\n\n* is a variable that is substituted for your actual custom field name from your recipient.\n* Text fields must be url-encoded. Date fields are searchable only by unix timestamp (e.g. 2/2/2015 becomes 1422835200)\n* If field_name is a 'reserved' date field, such as created_at or updated_at, the system will internally convert\nyour epoch time to a date range encompassing the entire day. For example, an epoch time of 1422835600 converts to\nMon, 02 Feb 2015 00:06:40 GMT, but internally the system will search from Mon, 02 Feb 2015 00:00:00 GMT through\nMon, 02 Feb 2015 23:59:59 GMT.",
      operationId: 'GET_contactdb-recipients-search',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/recipients/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactdbModel.POSTContactdbRecipientsSearchBody,
    response: { 200: ContactdbModel.POSTContactdbRecipientsSearchResponse200, 400: t.Void() },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Search recipients',
      description:
        '<p>\n  Search using segment conditions without actually creating a segment.\n  Body contains a JSON object with <code>conditions</code>, a list of conditions as described below, and an optional <code>list_id</code>, which is a valid list ID for a list to limit the search on.\n</p>\n\n<p>\n  Valid operators for create and update depend on the type of the field for which you are searching.\n</p>\n\n<ul>\n  <li>Dates:\n    <ul>\n      <li>"eq", "ne", "lt" (before), "gt" (after)\n        <ul>\n          <li>You may use MM/DD/YYYY for day granularity or an epoch for second granularity.</li>\n        </ul>\n      </li>\n      <li>"empty", "not_empty"</li>\n      <li>"is within"\n        <ul>\n          <li>You may use an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 date format</a> or the # of days.</li>\n        </ul>\n      </li>\n    </ul>\n  </li>\n  <li>Text: "contains", "eq" (is - matches the full field), "ne" (is not - matches any field where the entire field is not the condition value), "empty", "not_empty"</li>\n  <li>Numbers: "eq", "lt", "gt", "empty", "not_empty"</li>\n  <li>Email Clicks and Opens: "eq" (opened), "ne" (not opened)</li>\n</ul>\n\n<p>\n  Field values must all be a string.\n</p>\n\n<p>\n  Search conditions using "eq" or "ne" for email clicks and opens should provide a "field" of either <code>clicks.campaign_identifier</code> or <code>opens.campaign_identifier</code>.\n  The condition value should be a string containing the id of a completed campaign.\n</p>\n\n<p>\n  Search conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n  The first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".\n</p>',
      operationId: 'POST_contactdb-recipients-search',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/recipients/:recipient_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbRecipientsRecipientIdParams,
    headers: ContactdbModel.GETContactdbRecipientsRecipientIdHeaders,
    response: {
      200: 'ContactdbRecipient',
      400: ContactdbModel.GETContactdbRecipientsRecipientIdResponse400,
      401: 'GlobalErrorResponseSchema',
      404: ContactdbModel.GETContactdbRecipientsRecipientIdResponse404,
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve a single recipient',
      description:
        '**This endpoint allows you to retrieve a single recipient by ID from your contact database.**',
      operationId: 'GET_contactdb-recipients-recipient_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/contactdb/recipients/:recipient_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.DELETEContactdbRecipientsRecipientIdParams,
    headers: ContactdbModel.DELETEContactdbRecipientsRecipientIdHeaders,
    response: {
      204: ContactdbModel.DELETEContactdbRecipientsRecipientIdResponse204,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Delete a Recipient',
      description:
        '**This endpoint allows you to delete a single recipient with the given ID from your contact database.**\n\n> Use this to permanently delete your recipients from all of your contact lists and all segments if required by applicable law.',
      operationId: 'DELETE_contactdb-recipients-recipient_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/recipients/:recipient_id/lists', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbRecipientsRecipientIdListsParams,
    headers: ContactdbModel.GETContactdbRecipientsRecipientIdListsHeaders,
    response: {
      200: ContactdbModel.GETContactdbRecipientsRecipientIdListsResponse200,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Retrieve the lists that a recipient is on',
      description:
        '**This endpoint allows you to retrieve the lists that a given recipient belongs to.**\n\nEach recipient can be on many lists. This endpoint gives you all of the lists that any one recipient has been added to.',
      operationId: 'GET_contactdb-recipients-recipient_id-lists',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/reserved_fields', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbReservedFieldsHeaders,
    response: {
      200: ContactdbModel.GETContactdbReservedFieldsResponse200,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Custom Fields'],
      summary: 'Retrieve reserved fields',
      description:
        "**This endpoint allows you to list all fields that are reserved and can't be used for custom field names.**",
      operationId: 'GET_contactdb-reserved_fields',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/segments', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbSegmentsHeaders,
    response: {
      200: ContactdbModel.GETContactdbSegmentsResponse200,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Segments'],
      summary: 'Retrieve all segments',
      description: '**This endpoint allows you to retrieve all of your segments.**',
      operationId: 'GET_contactdb-segments',
      security: [{ Authorization: [] }],
    },
  })
  .post('/contactdb/segments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.POSTContactdbSegmentsHeaders,
    body: 'ContactdbSegments',
    response: {
      200: 'ContactdbSegmentsWithId',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Segments'],
      summary: 'Create a Segment',
      description:
        '**This endpoint allows you to create a new segment.**\n\n\n  Valid operators for create and update depend on the type of the field for which you are searching.\n\n**Dates**\n- "eq", "ne", "lt" (before), "gt" (after)\n    - You may use MM/DD/YYYY for day granularity or an epoch for second granularity.\n- "empty", "not_empty"\n- "is within"\n    - You may use an [ISO 8601 date format](https://en.wikipedia.org/wiki/ISO_8601) or the # of days.\n\n**Text**\n- "contains"\n- "eq" (is/equals - matches the full field)\n- "ne" (is not/not equals - matches any field where the entire field is not the condition value)\n- "empty"\n- "not_empty"\n\n**Numbers**\n- "eq" (is/equals)\n- "lt" (is less than)\n- "gt" (is greater than)\n- "empty"\n- "not_empty"\n\n**Email Clicks and Opens**\n- "eq" (opened)\n- "ne" (not opened)\n\nAll field values must be a string.\n\n\nConditions using "eq" or "ne" for email clicks and opens should provide a "field" of either `clicks.campaign_identifier` or `opens.campaign_identifier`.\nThe condition value should be a string containing the id of a completed campaign.\n\n\nThe conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n\nThe first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".',
      operationId: 'POST_contactdb-segments',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/segments/:segment_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbSegmentsSegmentIdParams,
    query: ContactdbModel.GETContactdbSegmentsSegmentIdQuery,
    headers: ContactdbModel.GETContactdbSegmentsSegmentIdHeaders,
    response: {
      200: 'ContactdbSegments',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Segments'],
      summary: 'Retrieve a segment',
      description: '**This endpoint allows you to retrieve a single segment with the given ID.**',
      operationId: 'GET_contactdb-segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/contactdb/segments/:segment_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.DELETEContactdbSegmentsSegmentIdParams,
    query: ContactdbModel.DELETEContactdbSegmentsSegmentIdQuery,
    headers: ContactdbModel.DELETEContactdbSegmentsSegmentIdHeaders,
    body: ContactdbModel.DELETEContactdbSegmentsSegmentIdBody,
    response: {
      204: ContactdbModel.DELETEContactdbSegmentsSegmentIdResponse204,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Segments'],
      summary: 'Delete a segment',
      description:
        '**This endpoint allows you to delete a segment from your recipients database.**\n\nYou also have the option to delete all the contacts from your Marketing Campaigns recipient database who were in this segment.',
      operationId: 'DELETE_contactdb-segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/contactdb/segments/:segment_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.PATCHContactdbSegmentsSegmentIdParams,
    query: ContactdbModel.PATCHContactdbSegmentsSegmentIdQuery,
    headers: ContactdbModel.PATCHContactdbSegmentsSegmentIdHeaders,
    body: ContactdbModel.PATCHContactdbSegmentsSegmentIdBody,
    response: {
      200: 'ContactdbSegments',
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Contacts API - Segments'],
      summary: 'Update a segment',
      description: '**This endpoint allows you to update a segment.**',
      operationId: 'PATCH_contactdb-segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/segments/:segment_id/recipients', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContactdbModel.GETContactdbSegmentsSegmentIdRecipientsParams,
    query: ContactdbModel.GETContactdbSegmentsSegmentIdRecipientsQuery,
    headers: ContactdbModel.GETContactdbSegmentsSegmentIdRecipientsHeaders,
    response: {
      200: ContactdbModel.GETContactdbSegmentsSegmentIdRecipientsResponse200,
      400: ContactdbModel.GETContactdbSegmentsSegmentIdRecipientsResponse400,
      401: 'GlobalErrorResponseSchema',
      404: ContactdbModel.GETContactdbSegmentsSegmentIdRecipientsResponse404,
    },
    detail: {
      tags: ['Contacts API - Segments'],
      summary: 'Retrieve recipients on a segment',
      description:
        '**This endpoint allows you to retrieve all of the recipients in a segment with the given ID.**',
      operationId: 'GET_contactdb-segments-segment_id-recipients',
      security: [{ Authorization: [] }],
    },
  })
  .get('/contactdb/status', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ContactdbModel.GETContactdbStatusHeaders,
    response: { 200: ContactdbModel.GETContactdbStatusResponse200 },
    detail: {
      tags: ['Contacts API - Recipients'],
      summary: 'Get Recipient Upload Status',
      description:
        '**This endpoint allows you to check the upload status of a Marketing Campaigns recipient.**',
      operationId: 'GET_contactdb-status',
      security: [{ Authorization: [] }],
    },
  })
