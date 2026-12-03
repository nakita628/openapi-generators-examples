import { Elysia, t } from 'elysia'
import {
  Metadata2Schema,
  MetadataSchema,
  AbtestSummarySchema,
  AllSegmentsResponseSchema,
  AutomationsLinkStatsResponseSchema,
  AutomationsResponseSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactExportSchema,
  ContactImportSchema,
  ContactRequestSchema,
  ContactResponseSchema,
  CustomFieldsByIdSchema,
  CustomFieldDefinitionsResponseSchema,
  ErrorSchema,
  ErrorsSegV2Schema,
  FullSegmentSchema,
  GlobalErrorResponseSchemaSchema,
  LinkTrackingMetadataSchema,
  ListSchema,
  MetricsSchema,
  ReservedFieldDefinitionsResponseSchema,
  SegmentResponseSchema,
  SegmentStatusResponseSchema,
  SegmentSummarySchema,
  SegmentUpdateSchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SenderIdRequestSchema,
  SenderIDSchema,
  SinglesendRequestSchema,
  SinglesendResponseSchema,
  SinglesendResponseShortSchema,
  SinglesendScheduleSchema,
  SinglesendSearchSchema,
  SinglesendsLinkStatsResponseSchema,
  SinglesendsResponseSchema,
} from '../../components/schemas'
import { MarketingModel } from './model'

export const marketing = new Elysia()
  .model({
    Metadata2: Metadata2Schema,
    Metadata: MetadataSchema,
    AbtestSummary: AbtestSummarySchema,
    AllSegmentsResponse: AllSegmentsResponseSchema,
    AutomationsLinkStatsResponse: AutomationsLinkStatsResponseSchema,
    AutomationsResponse: AutomationsResponseSchema,
    ContactDetails2: ContactDetails2Schema,
    ContactDetails3: ContactDetails3Schema,
    ContactExport: ContactExportSchema,
    ContactImport: ContactImportSchema,
    ContactRequest: ContactRequestSchema,
    ContactResponse: ContactResponseSchema,
    CustomFieldsById: CustomFieldsByIdSchema,
    CustomFieldDefinitionsResponse: CustomFieldDefinitionsResponseSchema,
    Error: ErrorSchema,
    ErrorsSegV2: ErrorsSegV2Schema,
    FullSegment: FullSegmentSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    LinkTrackingMetadata: LinkTrackingMetadataSchema,
    List: ListSchema,
    Metrics: MetricsSchema,
    ReservedFieldDefinitionsResponse: ReservedFieldDefinitionsResponseSchema,
    SegmentResponse: SegmentResponseSchema,
    SegmentStatusResponse: SegmentStatusResponseSchema,
    SegmentSummary: SegmentSummarySchema,
    SegmentUpdate: SegmentUpdateSchema,
    SegmentWriteV2: SegmentWriteV2Schema,
    Selfmetadata: SelfmetadataSchema,
    SenderIdRequest: SenderIdRequestSchema,
    SenderID: SenderIDSchema,
    SinglesendRequest: SinglesendRequestSchema,
    SinglesendResponse: SinglesendResponseSchema,
    SinglesendResponseShort: SinglesendResponseShortSchema,
    SinglesendSchedule: SinglesendScheduleSchema,
    SinglesendSearch: SinglesendSearchSchema,
    SinglesendsLinkStatsResponse: SinglesendsLinkStatsResponseSchema,
    SinglesendsResponse: SinglesendsResponseSchema,
  })
  .get('/marketing/contacts', () => { throw new Error('Not implemented') }, {
    response: {
      200: MarketingModel.GETMcContatsResponse200,
      400: MarketingModel.GETMcContatsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: MarketingModel.GETMcContatsResponse404,
      500: MarketingModel.GETMcContatsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get Sample Contacts',
      description:
        '**This endpoint will return up to 50 of the most recent contacts uploaded or attached to a list**. \n\nThis list will then be sorted by email address.\n\nThe full contact count is also returned.\n\nPlease note that pagination of the contacts has been deprecated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contats',
      security: [{ Authorization: [] }],
    },
  })
  .put('/marketing/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.PUTMcContactsBody,
    response: {
      202: MarketingModel.PUTMcContactsResponse202,
      400: MarketingModel.PUTMcContactsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.PUTMcContactsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Add or Update a Contact',
      description:
        '**This endpoint allows the [upsert](https://en.wiktionary.org/wiki/upsert) (insert or update) of up to 30,000 contacts, or 6MB of data, whichever is lower**. \n\nBecause the creation and update of contacts is an asynchronous process, the response will not contain immediate feedback on the processing of your upserted contacts. Rather, it will contain an HTTP 202 response indicating the contacts are queued for processing or an HTTP 4XX error containing validation errors. Should you wish to get the resulting contact\'s ID or confirm your contacts have been updated or added, you can use the "Get Contacts by Emails" endpoint. \n\nPlease note that custom fields need to have been already created if you wish to set their values for the contacts being upserted. To do this, please use the "Create Custom Field Definition" endpoint.\n\nYou will see a `job_id` in the response to your request. This can be used to check the status of your upsert job. To do so, please use the "Import Contacts Status" endpoint.\n\nIf the contact already exists in the system, any entries submitted via this endpoint will update the existing contact. The contact to update will be determined only by the `email` field and any fields omitted from the request will remain as they were. A contact\'s ID cannot be used to update the contact.\n\nThe email field will be changed to all lower-case. If a contact is added with an email that exists but contains capital letters, the existing contact with the all lower-case email will be updated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'PUT_mc-contacts',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.DELETEMcContactsQuery,
    response: {
      202: MarketingModel.DELETEMcContactsResponse202,
      400: MarketingModel.DELETEMcContactsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.DELETEMcContactsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete Contacts',
      description:
        '**This endpoint can be used to delete one or more contacts**.\n\nThe query parameter `ids` must set to a comma-separated list of contact IDs for bulk contact deletion.\n\nThe query parameter `delete_all_contacts` must be set to `"true"` to delete **all** contacts. \n\nYou must set either `ids` or `delete_all_contacts`.\n\nDeletion jobs are processed asynchronously.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'DELETE_mc-contacts',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/contacts/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMarketingContactsBatchBody,
    response: {
      200: MarketingModel.POSTMarketingContactsBatchResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: MarketingModel.POSTMarketingContactsBatchResponse404,
      500: MarketingModel.POSTMarketingContactsBatchResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get Batched Contacts by IDs',
      description:
        '**This endpoint is used to retrieve a set of contacts identified by their IDs.**\n\nThis can be more efficient endpoint to get contacts than making a series of individual `GET` requests to the "Get a Contact by ID" endpoint.\n\nYou can supply up to 100 IDs. Pass them into the `ids` field in your request body as an array or one or more strings.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'POST_marketing-contacts-batch',
    },
  })
  .get('/marketing/contacts/count', () => { throw new Error('Not implemented') }, {
    response: {
      200: MarketingModel.GETMcContactsCountResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.GETMcContactsCountResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get Total Contact Count',
      description:
        '**This endpoint returns the total number of contacts you have stored.**\n\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contacts-count',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/contacts/exports', () => { throw new Error('Not implemented') }, {
    response: {
      200: MarketingModel.GETMarketingContactsExportsResponse200,
      400: MarketingModel.GETMarketingContactsExportsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.GETMarketingContactsExportsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get All Existing Exports',
      description:
        '**Use this endpoint to retrieve details of all current exported jobs**.\n\nIt will return an array of objects, each of which records an export job in flight or recently completed. \n\nEach object\'s `export_type` field will tell you which kind of export it is and its `status` field will indicate what stage of processing it has reached. Exports which are `ready` will be accompanied by a `urls` field which lists the URLs of the export\'s downloadable files — there will be more than one if you specified a maximum file size in your initial export request.\n\nUse this endpoint if you have exports in flight but do not know their IDs, which are required for the "Export Contacts Status" endpoint.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_marketing-contacts-exports',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/contacts/exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMcContactsExportsBody,
    response: {
      202: MarketingModel.POSTMcContactsExportsResponse202,
      400: MarketingModel.POSTMcContactsExportsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.POSTMcContactsExportsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Export Contacts',
      description:
        '**Use this endpoint to export lists or segments of contacts**.\n\nIf you would just like to have a link to the exported list sent to your email set the `notifications.email` option to `true` in the `POST` payload.\n\nIf you would like to download the list, take the `id` that is returned and use the "Export Contacts Status" endpoint to get the `urls`. Once you have the list of URLs, make a `GET` request to each URL provided to download your CSV file(s).\n\nYou specify the segements and or/contact lists you wish to export by providing the relevant IDs in, respectively, the `segment_ids` and `list_ids` fields in the request body.\n\nThe lists will be provided in either JSON or CSV files. To specify which of these you would required, set the request body `file_type` field to `json` or `csv`.\n\nYou can also specify a maximum file size (in MB). If the export file is larger than this, it will be split into multiple files.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'POST_mc-contacts-exports',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/contacts/exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMcContactsExportsIdParams,
    response: {
      200: 'ContactExport',
      400: MarketingModel.GETMcContactsExportsIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.GETMcContactsExportsIdResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Export Contacts Status',
      description:
        '**This endpoint can be used to check the status of a contact export job**. \n\nTo use this call, you will need the `id` from the "Export Contacts" call.\n\nIf you would like to download a list, take the `id` that is returned from the "Export Contacts" endpoint and make an API request here to get the `urls`. Once you have the list of URLs, make a `GET` request on each URL to download your CSV file(s).\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contacts-exports-id',
      security: [{ Authorization: [] }],
    },
  })
  .put('/marketing/contacts/imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.PUTMcContactsImportsBody,
    response: {
      200: MarketingModel.PUTMcContactsImportsResponse200,
      400: MarketingModel.PUTMcContactsImportsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: MarketingModel.PUTMcContactsImportsResponse404,
      500: MarketingModel.PUTMcContactsImportsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Import Contacts',
      description:
        '**This endpoint allows a CSV upload containing up to one million contacts or 5GB of data, whichever is smaller.**\n\nImports take place asynchronously: the endpoint returns a URL (`upload_uri`) and HTTP headers (`upload_headers`) which can subsequently be used to `PUT` a file of contacts to be  imported into our system.\n\nUploaded CSV files may also be [gzip-compressed](https://en.wikipedia.org/wiki/Gzip).\n\nIn either case, you must include the field `file_type` with the value `csv` in your request body.\n\nThe `field_mappings` paramter is a respective list of field definition IDs to map the uploaded CSV columns to. It allows you to use CSVs where one or more columns are skipped (`null`) or remapped to the contact field. \n\nFor example, if `field_mappings` is set to `[null, "w1", "_rf1"]`, this means skip column 0, map column 1 to the custom field with the ID `w1`, and map column 2 to the reserved field with the ID `_rf1`. See the "Get All Field Definitions" endpoint to fetch your custom and reserved field IDs to use with `field_mappings`.\n\nOnce you recieve the response body you can then initiate a **second** API call where you use the supplied URL and HTTP header to upload your file. For example:\n\n`curl --upload-file "file/path.csv" "URL_GIVEN" -H \'HEADER_GIVEN\'`\n\nIf you\'d like to monitor the status of your import job, use the `job_id` and the "Import Contacts Status" endpoint.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'PUT_mc-contacts-imports',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/contacts/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMarketingContactsImportsIdParams,
    response: {
      200: 'ContactImport',
      400: MarketingModel.GETMarketingContactsImportsIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.GETMarketingContactsImportsIdResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Import Contacts Status',
      description:
        '**This endpoint can be used to check the status of a contact import job**. \n\nUse the `job_id` from the "Import Contacts," "Add or Update a Contact," or "Delete Contacts" endpoints as the `id` in the path parameter.\n\nIf there is an error with your `PUT` request, download the `errors_url` file and open it to view more details.\n\nThe job `status` field indicates whether the job is `pending`, `completed`, `errored`, or `failed`. \n\nPending means not started. Completed means finished without any errors. Errored means finished with some errors. Failed means finshed with all errors, or the job was entirely unprocessable: for example, if you attempt to import file format we do not support.\n\nThe `results` object will have fields depending on the job type.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_marketing-contacts-imports-id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/contacts/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMcContactsSearchBody,
    response: {
      200: MarketingModel.POSTMcContactsSearchResponse200,
      400: MarketingModel.POSTMcContactsSearchResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      408: t.Void(),
      500: MarketingModel.POSTMcContactsSearchResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Search Contacts',
      description:
        "**Use this endpoint to locate contacts**.\n\nThe request body's `query` field accepts valid [SGQL](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) for searching for a contact.\n\nBecause contact emails are stored in lower case, using SGQL to search by email address requires the provided email address to be in lower case. The SGQL `lower()` function can be used for this.\n\nOnly the first 50 contacts that meet the search criteria will be returned.\n\nIf the query takes longer than 20 seconds, a `408 Request Timeout` status will be returned.\n\nFormatting the `created_at` and `updated_at` values as Unix timestamps is deprecated. Instead they are returned as ISO format as string.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.",
      operationId: 'POST_mc-contacts-search',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/contacts/search/emails', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMarketingContactsSearchEmailsBody,
    response: {
      200: MarketingModel.POSTMarketingContactsSearchEmailsResponse200,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.POSTMarketingContactsSearchEmailsResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get Contacts by Emails',
      description:
        '**This endpoint allows you to retrieve up to 100 contacts matching the searched `email` address(es), including any `alternate_emails`.** \n\nEmail addresses are unique to a contact, meaning this endpoint can treat an email address as a primary key to search by. The contact object associated with the address, whether it is their `email` or one of their `alternate_emails` will be returned if matched.\n\nEmail addresses in the search request do not need to match the case in which they\'re stored, but the email addresses in the result will be all lower case. Empty strings are excluded from the search and will not be returned.\n\nThis endpoint should be used in place of the "Search Contacts" endpoint when you can provide exact email addresses and do not need to include other [Segmentation Query Language (SGQL)](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) filters when searching.\n\nIf you need to access a large percentage of your contacts, we recommend exporting your contacts with the "Export Contacts" endpoint and filtering the results client side.\n\nThis endpoint returns a `200` status code when any contacts match the address(es) you supplied. When searching multiple addresses in a single request, it is possible that some addresses will match a contact while others will not. When a partially successful search like this is made, the matching contacts are returned in an object and an error message is returned for the email address(es) that are not found. \n\nThis endpoint returns a `404` status code when no contacts are found for the provided email address(es).\n\nA `400` status code is returned if any searched addresses are invalid.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'POST_marketing-contacts-search-emails',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/contacts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMcContactsIdParams,
    response: {
      200: 'ContactDetails3',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: t.Void(),
      500: MarketingModel.GETMcContactsIdResponse500,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get a Contact by ID',
      description:
        '**This endpoint returns the full details and all fields for the specified contact**.\n\nThe "Get Contacts by Emails" endpoint can be used to get the ID of a contact.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contacts-id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/field_definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: MarketingModel.GETMcFieldDefinitionsResponse200 },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Get All Field Definitions',
      description: '**This endpoint retrieves all defined Custom Fields and Reserved Fields.**',
      operationId: 'GET_mc-field_definitions',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/field_definitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMcFieldDefinitionsBody,
    response: {
      200: MarketingModel.POSTMcFieldDefinitionsResponse200,
      400: MarketingModel.POSTMcFieldDefinitionsResponse400,
    },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Create Custom Field Definition',
      description:
        '**This endpoint creates a new custom field definition.**\n\nCustom field definitions are created with the given `name` and `field_type`. Although field names are stored in a case-sensitive manner, all field names must be case-insensitively unique. This means you may create a field named `CamelCase` or `camelcase`, but not both. Additionally, a Custom Field name cannot collide with any Reserved Field names. You should save the returned `id` value in order to update or delete the field at a later date. You can have up to 120 custom fields.\n\nThe custom field name should be created using only alphanumeric characters (A-Z and 0-9) and underscores (\\_). Custom fields can only begin with letters  A-Z or underscores (_). The field type can be date, text, or number fields. The field type is important for creating segments from your contact database.\n\n**Note: Creating a custom field that begins with a number will cause issues with sending in Marketing Campaigns.**',
      operationId: 'POST_mc-field_definitions',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/field_definitions/:custom_field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETEMcFieldDefinitionsCustomFieldIdParams,
    response: {
      204: t.Void(),
      404: MarketingModel.DELETEMcFieldDefinitionsCustomFieldIdResponse404,
    },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Delete Custom Field Definition',
      description:
        '**This endpoint deletes a defined Custom Field.**\n\nYou cand delete only Custom Fields; Reserved Fields cannot be deleted.',
      operationId: 'DELETE_mc-field_definitions-custom_field_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/marketing/field_definitions/:custom_field_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.PATCHMcFieldDefinitionsCustomFieldIdParams,
    body: MarketingModel.PATCHMcFieldDefinitionsCustomFieldIdBody,
    response: {
      200: MarketingModel.PATCHMcFieldDefinitionsCustomFieldIdResponse200,
      400: MarketingModel.PATCHMcFieldDefinitionsCustomFieldIdResponse400,
      404: MarketingModel.PATCHMcFieldDefinitionsCustomFieldIdResponse404,
    },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Update Custom Field Definition',
      description:
        '**This endopoint allows you to update a defined Custom Field.**\n\nOnly your Custom fields can be modified; Reserved Fields cannot be updated.',
      operationId: 'PATCH_mc-field_definitions-custom_field_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.GETMcListsQuery,
    response: { 200: MarketingModel.GETMcListsResponse200 },
    detail: {
      tags: ['Lists'],
      summary: 'Get All Lists',
      description: '**This endpoint returns an array of all of your contact lists.**',
      operationId: 'GET_mc-lists',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMcListsBody,
    response: { 200: 'List', 400: MarketingModel.POSTMcListsResponse400 },
    detail: {
      tags: ['Lists'],
      summary: 'Create List',
      description:
        '**This endpoint creates a new contacts list.**\n\nOnce you create a list, you can use the UI to [trigger an automation](https://sendgrid.com/docs/ui/sending-email/getting-started-with-automation/#create-an-automation) every time you add a new contact to the list.\n\nA link to the newly created object is in `_metadata`.',
      operationId: 'POST_mc-lists',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMcListsIdParams,
    query: MarketingModel.GETMcListsIdQuery,
    response: {
      200: MarketingModel.GETMcListsIdResponse200,
      404: MarketingModel.GETMcListsIdResponse404,
    },
    detail: {
      tags: ['Lists'],
      summary: 'Get a List by ID',
      description:
        '**This endpoint returns data about a specific list.**\n\nSetting the optional parameter `contact_sample=true` returns the `contact_sample` in the response body. Up to fifty of the most recent contacts uploaded or attached to a list will be returned, sorted alphabetically, by email address.\n\nThe full contact count is also returned.',
      operationId: 'GET_mc-lists-id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETEListsIdParams,
    query: MarketingModel.DELETEListsIdQuery,
    response: {
      200: MarketingModel.DELETEListsIdResponse200,
      204: MarketingModel.DELETEListsIdResponse204,
      404: MarketingModel.DELETEListsIdResponse404,
    },
    detail: {
      tags: ['Lists'],
      summary: 'Delete a list',
      description:
        '**This endpoint allows you to deletes a specific list.**\n\nOptionally, you can also delete contacts associated to the list. The query parameter, `delete_contacts=true`, will delete the list and start an asynchronous job to delete associated contacts.',
      operationId: 'DELETE_lists-id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/marketing/lists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.PATCHMcListsIdParams,
    body: MarketingModel.PATCHMcListsIdBody,
    response: {
      200: 'List',
      400: MarketingModel.PATCHMcListsIdResponse400,
      404: MarketingModel.PATCHMcListsIdResponse404,
    },
    detail: {
      tags: ['Lists'],
      summary: 'Update List',
      description: '**This endpoint updates the name of a list.**',
      operationId: 'PATCH_mc-lists-id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/lists/:id/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETEMcListsIdContactsParams,
    query: MarketingModel.DELETEMcListsIdContactsQuery,
    response: {
      202: MarketingModel.DELETEMcListsIdContactsResponse202,
      400: 'Error',
      404: MarketingModel.DELETEMcListsIdContactsResponse404,
    },
    detail: {
      tags: ['Lists'],
      summary: 'Remove Contacts from a List',
      description:
        '**This endpoint allows you to remove contacts from a given list.**\n\nThe contacts will not be deleted. Only their list membership will be changed.',
      operationId: 'DELETE_mc-lists-id-contacts',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/lists/:id/contacts/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMcListsIdContactsCountParams,
    response: {
      200: MarketingModel.GETMcListsIdContactsCountResponse200,
      404: MarketingModel.GETMcListsIdContactsCountResponse404,
    },
    detail: {
      tags: ['Lists'],
      summary: 'Get List Contact Count',
      description: '**This endpoint returns the number of contacts on a specific list.**',
      operationId: 'GET_mc-lists-id-contacts-count',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.GETMarketingSegmentsQuery,
    response: {
      200: MarketingModel.GETMarketingSegmentsResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.GETMarketingSegmentsResponse500,
    },
    detail: {
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Get List of Segments',
      description:
        '**This endpoint allows you to retrieve a list of segments.**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids',
      operationId: 'GET_marketing-segments',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/segments', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMarketingSegmentsBody,
    response: {
      201: 'FullSegment',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.POSTMarketingSegmentsResponse500,
    },
    detail: {
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Create Segment',
      description: '**This endpoint allows you to create a segment.**',
      operationId: 'POST_marketing-segments',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/segments/2.0', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.GET_segmentsQuery,
    response: { 200: 'AllSegmentsResponse', 400: 'ErrorsSegV2', 404: t.Void(), 500: 'ErrorsSegV2' },
    detail: {
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Get List of Segments',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids",
      operationId: 'GET_segments',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/segments/2.0', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SegmentWriteV2',
    response: {
      201: 'SegmentResponse',
      400: 'ErrorsSegV2',
      404: t.Void(),
      429: t.Void(),
      500: 'ErrorsSegV2',
    },
    detail: {
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Create Segment',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
      operationId: 'POST_segments',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/segments/2.0/:segment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETSegmentsSegmentIdParams,
    query: MarketingModel.GETSegmentsSegmentIdQuery,
    response: { 200: 'SegmentResponse', 400: 'ErrorsSegV2', 500: 'ErrorsSegV2' },
    detail: {
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Get Segment by ID',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
      operationId: 'GET_segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/segments/2.0/:segment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETESegmentsSegmentIdParams,
    response: { 202: t.Void(), 400: 'ErrorsSegV2', 404: t.Void(), 500: 'ErrorsSegV2' },
    detail: {
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Delete segment',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
      operationId: 'DELETE_segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/marketing/segments/2.0/:segment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.PATCHSegmentsSegmentIdParams,
    body: 'SegmentUpdate',
    response: { 200: 'SegmentResponse', 400: 'ErrorsSegV2', 429: t.Void(), 500: 'ErrorsSegV2' },
    detail: {
      tags: ['Segmenting Contacts V2 - Beta'],
      summary: 'Update Segment',
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
      operationId: 'PATCH_segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/segments/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMarketingSegmentsDeleteBody,
    response: {
      200: MarketingModel.POSTMarketingSegmentsDeleteResponse200,
      202: MarketingModel.POSTMarketingSegmentsDeleteResponse202,
      400: MarketingModel.POSTMarketingSegmentsDeleteResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.POSTMarketingSegmentsDeleteResponse500,
    },
    detail: {
      tags: ['Segmenting Contacts'],
      summary: 'Bulk Delete Segments',
      description:
        'This endpoint allows you to delete segments in bulk.\n\nIf the segments are used by automations or the segments do not exist in the database, the segment IDs that could not be deleted along with automation IDs that are associated to those segments will be returned.',
      operationId: 'POST_marketing-segments-delete',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/segments/:segment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMarketingSegmentsSegmentIdParams,
    query: MarketingModel.GETMarketingSegmentsSegmentIdQuery,
    response: {
      200: 'FullSegment',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: MarketingModel.GETMarketingSegmentsSegmentIdResponse404,
      500: MarketingModel.GETMarketingSegmentsSegmentIdResponse500,
    },
    detail: {
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Get Segment by ID',
      description: '**This endpoint allows you to retrieve a single segment by ID.**',
      operationId: 'GET_marketing-segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/segments/:segment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETEMarketingSegmentsSegmentIdParams,
    response: {
      202: MarketingModel.DELETEMarketingSegmentsSegmentIdResponse202,
      400: 'GlobalErrorResponseSchema',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: MarketingModel.DELETEMarketingSegmentsSegmentIdResponse404,
      500: MarketingModel.DELETEMarketingSegmentsSegmentIdResponse500,
    },
    detail: {
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Delete Segment',
      description:
        '**This endpoint allows you to delete a segment by `segment_id`.**\n\nNote that deleting a segment does not delete the contacts associated with the segment by default. Contacts associated with a deleted segment will remain in your list of all contacts and any other segments they belong to.',
      operationId: 'DELETE_marketing-segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/marketing/segments/:segment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.PATCHMarketingSegmentsSegmentIdParams,
    body: 'SegmentWriteV2',
    response: {
      200: 'FullSegment',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: MarketingModel.PATCHMarketingSegmentsSegmentIdResponse404,
      500: MarketingModel.PATCHMarketingSegmentsSegmentIdResponse500,
    },
    detail: {
      tags: ['segmenting contacts', 'Segmenting Contacts'],
      summary: 'Update Segment',
      description:
        '**This endpoint allows you to update a segment.**\n\nSegment `name` needs to be unique. A user can not update a segment name to an existing one.',
      operationId: 'PATCH_marketing-segments-segment_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/senders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MarketingModel.POSTMarketingSendersHeaders,
    body: MarketingModel.POSTMarketingSendersBody,
    response: {
      201: 'SenderID',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: MarketingModel.POSTMarketingSendersResponse500,
    },
    detail: {
      tags: ['Senders'],
      summary: 'Create a Sender Identity',
      description:
        '**This endpoint allows you to create a new sender identity.**\n\n*You may create up to 100 unique sender identities.*\n\nSender identities are required to be verified before use. If your domain has been authenticated, a new sender identity will auto verify on creation. Otherwise an email will be sent to the `from.email`.',
      operationId: 'POST_marketing-senders',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/singlesends', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.GETMarketingSinglesendsQuery,
    response: {
      200: MarketingModel.GETMarketingSinglesendsResponse200,
      500: MarketingModel.GETMarketingSinglesendsResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Get All Single Sends',
      description:
        "**This endpoint allows you to retrieve all your Single Sends.**\n\nReturns all of your Single Sends with condensed details about each, including the Single Sends' IDs. For more details about an individual Single Send, pass the Single Send's ID to the `/marketing/singlesends/{id}` endpoint.",
      operationId: 'GET_marketing-singlesends',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/singlesends', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SinglesendRequest',
    response: {
      201: 'SinglesendResponse',
      400: MarketingModel.POSTMarketingSinglesendsResponse400,
      500: MarketingModel.POSTMarketingSinglesendsResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Create Single Send',
      description:
        '**This endpoint allows you to create a new Single Send.**\n\nPlease note that if you are migrating from the previous version of Single Sends, you no longer need to pass a template ID with your request to this endpoint. Instead, you will pass all template data in the `email_config` object.',
      operationId: 'POST_marketing-singlesends',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/singlesends', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.DELETEMarketingSinglesendsQuery,
    response: {
      204: t.Void(),
      404: MarketingModel.DELETEMarketingSinglesendsResponse404,
      500: MarketingModel.DELETEMarketingSinglesendsResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Bulk Delete Single Sends',
      description:
        "**This endpoint allows you to delete multiple Single Sends using an array of Single Sends IDs.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a DELETE request is permanent, and your Single Sends will not be recoverable after deletion.",
      operationId: 'DELETE_marketing-singlesends',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/singlesends/categories', () => { throw new Error('Not implemented') }, {
    response: {
      200: MarketingModel.GETMarketingSinglesendsCategoriesResponse200,
      500: MarketingModel.GETMarketingSinglesendsCategoriesResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Get All Categories',
      description:
        '**This endpoint allows you to retrieve all the categories associated with your Single Sends.**\n\nThis endpoint will return your latest 1,000 categories.',
      operationId: 'GET_marketing-singlesends-categories',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/singlesends/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.POSTMarketingSinglesendsSearchQuery,
    body: 'SinglesendSearch',
    response: {
      200: MarketingModel.POSTMarketingSinglesendsSearchResponse200,
      404: MarketingModel.POSTMarketingSinglesendsSearchResponse404,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Get Single Sends Search',
      description:
        '**This endpoint allows you to search for Single Sends based on specified criteria.**\n\nYou can search for Single Sends by passing a combination of values using the `name`, `status`, and `categories` request body fields.\n\nFor example, if you want to search for all Single Sends that are "drafts" or "scheduled" and also associated with the category "shoes," your request body may look like the example below.\n\n```javascript\n{\n  "status": [\n    "draft",\n    "scheduled"\n  ],\n  "categories": [\n    "shoes"\n  ],\n}\n```',
      operationId: 'POST_marketing-singlesends-search',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/singlesends/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.GETMarketingSinglesendsIdParams,
    response: {
      200: 'SinglesendResponse',
      404: MarketingModel.GETMarketingSinglesendsIdResponse404,
      500: MarketingModel.GETMarketingSinglesendsIdResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Get Single Send by ID',
      description:
        '**This endpoint allows you to retrieve details about one Single Send using a Single Send ID.**\n\nYou can retrieve all of your Single Sends by making a GET request to the `/marketing/singlesends` endpoint.',
      operationId: 'GET_marketing-singlesends-id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/singlesends/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.POSTMarketingSinglesendsIdParams,
    body: MarketingModel.POSTMarketingSinglesendsIdBody,
    response: {
      201: 'SinglesendResponse',
      404: MarketingModel.POSTMarketingSinglesendsIdResponse404,
      500: MarketingModel.POSTMarketingSinglesendsIdResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Duplicate Single Send',
      description:
        "**This endpoint allows you to duplicate an existing Single Send using its Single Send ID.**\n\nDuplicating a Single Send is useful when you want to create a Single Send but don't want to start from scratch. Once duplicated, you can update or edit the Single Send by making a PATCH request to the `/marketing/singlesends/{id}` endpoint.\n \nIf you leave the `name` field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text “Copy of ” prepended to it. The `name` field length is limited to 100 characters, so the end of the new Single Send name, including “Copy of ”, will be trimmed if the name exceeds this limit.",
      operationId: 'POST_marketing-singlesends-id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/singlesends/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETEMarketingSinglesendsIdParams,
    response: {
      204: t.Void(),
      404: MarketingModel.DELETEMarketingSinglesendsIdResponse404,
      500: MarketingModel.DELETEMarketingSinglesendsIdResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Delete Single Send by ID',
      description:
        "**This endpoint allows you to delete one Single Send using a Single Send ID.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a `DELETE` request is permanent, and your Single Send will not be recoverable after deletion.",
      operationId: 'DELETE_marketing-singlesends-id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/marketing/singlesends/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.PATCHMarketingSinglesendsIdParams,
    body: 'SinglesendRequest',
    response: {
      202: 'SinglesendResponse',
      400: MarketingModel.PATCHMarketingSinglesendsIdResponse400,
      404: MarketingModel.PATCHMarketingSinglesendsIdResponse404,
      500: MarketingModel.PATCHMarketingSinglesendsIdResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Update Single Send',
      description:
        '**This endpoint allows you to update a Single Send using a Single Send ID.**\n\nYou only need to pass the fields you want to update. Any blank/missing fields will remain unaltered.',
      operationId: 'PATCH_marketing-singlesends-id',
      security: [{ Authorization: [] }],
    },
  })
  .put('/marketing/singlesends/:id/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.PUTMarketingSinglesendsIdScheduleParams,
    body: MarketingModel.PUTMarketingSinglesendsIdScheduleBody,
    response: {
      201: MarketingModel.PUTMarketingSinglesendsIdScheduleResponse201,
      404: MarketingModel.PUTMarketingSinglesendsIdScheduleResponse404,
      500: MarketingModel.PUTMarketingSinglesendsIdScheduleResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Schedule Single Send',
      description:
        '**This endpoint allows you to schedule a Single Send for future delivery using a Single Send ID.**\n\nTo schedule a Single Send, you must pass a date string in ISO 8601 time format (yyyy-MM-ddTHH:mm:ssZ)  using the required `send_at` field. For example, the ISO 8601 format for 9:00 AM UTC on May 6, 2020 would be `2020-05-06T09:00:00Z`. You may also pass the string `"now"` to send the Single Send immediately.',
      operationId: 'PUT_marketing-singlesends-id-schedule',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/marketing/singlesends/:id/schedule', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.DELETEMarketingSinglesendsIdScheduleParams,
    response: {
      200: 'SinglesendSchedule',
      404: MarketingModel.DELETEMarketingSinglesendsIdScheduleResponse404,
      500: MarketingModel.DELETEMarketingSinglesendsIdScheduleResponse500,
    },
    detail: {
      tags: ['Single Sends'],
      summary: 'Delete Single Send Schedule',
      description:
        '**This endpoint allows you to cancel a scheduled Single Send using a Single Send ID.**\n\nMaking a DELETE request to this endpoint will cancel the scheduled sending of a Single Send. The request will not delete the Single Send itself. Deleting a Single Send can be done by passing a DELETE request to `/marketing/singlesends/{id}`.',
      operationId: 'DELETE_marketing-singlesends-id-schedule',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/automations', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getallAutomationStatsQuery,
    response: { 200: 'AutomationsResponse', 400: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get All Automation Stats',
      description:
        '**This endpoint allows you to retrieve stats for all your Automations.**\n\nBy default, all of your Automations will be returned, but you can specify a selection by passing in a comma-separated list of Automation IDs as the value of the query string parameter `automation_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'getall-automation-stats',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/automations/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getAutomationsStatsExportQuery,
    response: {
      200: MarketingModel.getAutomationsStatsExportResponse200,
      400: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Export Automation Stats',
      description:
        '**This endpoint allows you to export Automation stats as CSV data**.\n\nYou can specify one Automation or many: include as many Automation IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a `.csv` file.',
      operationId: 'get-automations-stats-export',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/automations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getAutomationStatParams,
    query: MarketingModel.getAutomationStatQuery,
    response: { 200: 'AutomationsResponse', 400: 'GlobalErrorResponseSchema', 404: t.Void() },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Automation Stats by ID',
      description:
        '**This endpoint allows you to retrieve stats for a single Automation using its ID.**\n\nMultiple Automation IDs can be retrieved using the "Get All Automation Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the single automation specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
      operationId: 'get-automation-stat',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/automations/:id/links', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getAutomationLinkStatParams,
    query: MarketingModel.getAutomationLinkStatQuery,
    response: {
      200: 'AutomationsLinkStatsResponse',
      400: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Automation Click Tracking Stats by ID',
      description:
        '**This endpoint lets you retrieve click-tracking stats for a single Automation**.\n\nThe stats returned list the URLs embedded in your Automation and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'get-automation-link-stat',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/singlesends', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getallSinglesendStatsQuery,
    response: { 200: 'SinglesendsResponse', 400: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get All Single Sends Stats',
      description:
        '**This endpoint allows you to retrieve stats for all your Single Sends.**\n\nBy default, all of your Single Sends will be returned, but you can specify a selection by passing in a comma-separated list of Single Send IDs as the value of the query string parameter `singlesend_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'getall-singlesend-stats',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/singlesends/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getSinglesendStatsExportQuery,
    response: { 200: MarketingModel.getSinglesendStatsExportResponse200, 400: t.Void() },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Export Single Send Stats',
      description:
        '**This endpoint allows you to export Single Send stats as .CSV data**.\n\nYou can specify one Single Send or many: include as many Single Send IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in .CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a .csv file.',
      operationId: 'get-singlesend-stats-export',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/singlesends/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getSinglesendStatParams,
    query: MarketingModel.getSinglesendStatQuery,
    response: { 200: 'SinglesendsResponse', 400: 'GlobalErrorResponseSchema', 404: t.Void() },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Single Send Stats by ID',
      description:
        '**This endpoint allows you to retrieve stats for an individual Single Send using a Single Send ID.**\n\nMultiple Single Send IDs can be retrieved using the "Get All Single Sends Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the Single Send specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
      operationId: 'get-singlesend-stat',
      security: [{ Authorization: [] }],
    },
  })
  .get('/marketing/stats/singlesends/:id/links', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getSinglesendLinkStatParams,
    query: MarketingModel.getSinglesendLinkStatQuery,
    response: {
      200: 'SinglesendsLinkStatsResponse',
      400: 'GlobalErrorResponseSchema',
      404: MarketingModel.getSinglesendLinkStatResponse404,
    },
    detail: {
      tags: ['Marketing Campaigns Stats'],
      summary: 'Get Single Send Click Tracking Stats by ID',
      description:
        '**This endpoint lets you retrieve click-tracking stats for one Single Send**.\n\nThe stats returned list the URLs embedded in the specified Single Send and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'get-singlesend-link-stat',
      security: [{ Authorization: [] }],
    },
  })
  .post('/marketing/test/send_email', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketingModel.POSTMarketingTestSendEmailBody,
    response: {
      202: MarketingModel.POSTMarketingTestSendEmailResponse202,
      400: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Send Test Email'],
      summary: 'Send a Test Marketing Email',
      description:
        '**This endpoint allows you to send a test marketing email to a list of email addresses**.\n\nBefore sending a marketing message, you can test it using this endpoint. You may specify up to **10 contacts** in the `emails` request body field. You must also specify a `template_id` and include either a `from_address` or `sender_id`. You can manage your templates with the [Twilio SendGrid App](https://mc.sendgrid.com/dynamic-templates) or the [Transactional Templates API](https://sendgrid.api-docs.io/v3.0/transactional-templates).\n\n> Please note that this endpoint works with Dynamic Transactional Templates only. Legacy Transactional Templates will not be delivered.\n\nFor more information about managing Dynamic Transactional Templates, see [How to Send Email with Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nYou can also test your Single Sends in the [Twilio SendGrid Marketing Campaigns UI](https://mc.sendgrid.com/single-sends).',
      operationId: 'POST_marketing-test-send_email',
      security: [{ Authorization: [] }],
    },
  })
