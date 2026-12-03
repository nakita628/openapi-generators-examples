import { Elysia, t } from 'elysia'
import {
  ConsentGroupSchema,
  ConsentGroupItemSchema,
  ConsentGroupsListResponseSchema,
  CreateConsentGroupRequestSchema,
  UpdateConsentGroupRequestSchema,
  ContactErrorModelSchema,
  CreateUpdateFolderSchema,
  ErrorModelSchema,
  GetCampaignStatsSchema,
  GetContactDetailsSchema,
  GetContactsSchema,
  GetFolderSchema,
  GetListSchema,
  PostContactInfoSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    ConsentGroup: ConsentGroupSchema,
    ConsentGroupItem: ConsentGroupItemSchema,
    ConsentGroupsListResponse: ConsentGroupsListResponseSchema,
    CreateConsentGroupRequest: CreateConsentGroupRequestSchema,
    UpdateConsentGroupRequest: UpdateConsentGroupRequestSchema,
    ContactErrorModel: ContactErrorModelSchema,
    CreateUpdateFolder: CreateUpdateFolderSchema,
    ErrorModel: ErrorModelSchema,
    GetCampaignStats: GetCampaignStatsSchema,
    GetContactDetails: GetContactDetailsSchema,
    GetContacts: GetContactsSchema,
    GetFolder: GetFolderSchema,
    GetList: GetListSchema,
    PostContactInfo: PostContactInfoSchema,
  })
  .get('/contacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getContactsQuery,
    response: { 200: 'GetContacts', 400: ContactsModel.getContactsResponse400, 429: 'ErrorModel' },
    detail: {
      tags: ['Contacts'],
      summary: 'Get all the contacts',
      description:
        'Retrieve all contacts from your Brevo account with support for pagination, filtering, and sorting. Results default to 50 contacts per page (maximum 1000) sorted in descending order of creation, and can be filtered by modification date, creation date, contact IDs (up to 20), list IDs, segment ID, or contact attributes using the equals operator. Note that either listIds or segmentId can be passed but not both simultaneously.',
      operationId: 'getContacts',
    },
  })
  .post('/contacts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.createContactBody,
    response: {
      201: ContactsModel.createContactResponse201,
      204: t.Void(),
      400: 'ContactErrorModel',
      425: 'ContactErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Create a contact',
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nCreates new contacts on Brevo. Contacts can be created by passing either - <br><br> 1. email address of the contact (email_id),  <br> 2. phone number of the contact (to be passed as "SMS" field in "attributes" along with proper country code), For example- {"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"} <br> 3. ext_id <br>',
      operationId: 'createContact',
    },
  })
  .get('/contacts/attributes', () => { throw new Error('Not implemented') }, {
    response: {
      200: ContactsModel.getAttributesResponse200,
      400: ContactsModel.getAttributesResponse400,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'List all attributes',
      description:
        'Retrieve all contact attributes defined in your Brevo account, grouped by category (normal, transactional, category, calculated, global). Each attribute includes its name, type, and category, along with enumeration values for category-type attributes and options for multiple-choice-type attributes.',
      operationId: 'getAttributes',
    },
  })
  .put(
    '/contacts/attributes/:attributeCategory/:multipleChoiceAttribute',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ContactsModel.updateAttributeParams,
      body: ContactsModel.updateAttributeBody,
      response: {
        204: t.Void(),
        400: ContactsModel.updateAttributeResponse400,
        404: ContactsModel.updateAttributeResponse404,
      },
      detail: {
        tags: ['Contacts'],
        summary: 'Update contact attribute',
        description:
          'Update an existing contact attribute identified by its category and name. For category-type attributes, you can update the enumeration values; for calculated or global attributes, update the computed value formula; and for normal multiple-choice attributes, update the multicategory options. None of the category or multicategory option values can exceed 200 characters.',
        operationId: 'updateAttribute',
      },
    },
  )
  .post(
    '/contacts/attributes/:attributeCategory/:multipleChoiceAttribute',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ContactsModel.createAttributeParams,
      body: ContactsModel.createAttributeBody,
      response: { 201: t.Void(), 400: ContactsModel.createAttributeResponse400 },
      detail: {
        tags: ['Contacts'],
        summary: 'Create contact attribute',
        description:
          'Create a new contact attribute under the specified category and name. The required body properties depend on the category: use "type" for normal, transactional, or category attributes; use "value" for calculated or global attributes; use "enumeration" for category attributes; and use "multiCategoryOptions" for normal multiple-choice attributes. None of the category or multicategory option values can exceed 200 characters.',
        operationId: 'createAttribute',
      },
    },
  )
  .delete('/contacts/attributes/:attributeCategory/:multipleChoiceAttribute', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.deleteAttributeParams,
    response: {
      204: t.Void(),
      400: ContactsModel.deleteAttributeResponse400,
      404: ContactsModel.deleteAttributeResponse404,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete an attribute',
      description:
        'Permanently delete an existing contact attribute by its category and name. The attribute must exist in the specified category (normal, transactional, category, calculated, or global), otherwise a 404 error is returned.',
      operationId: 'deleteAttribute',
    },
  })
  .delete(
    '/contacts/attributes/:attributeCategory/:multipleChoiceAttribute/:multipleChoiceAttributeOption',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ContactsModel.deleteMultiAttributeOptionsParams,
      response: {
        204: t.Void(),
        400: ContactsModel.deleteMultiAttributeOptionsResponse400,
        404: ContactsModel.deleteMultiAttributeOptionsResponse404,
      },
      detail: {
        tags: ['Contacts'],
        summary: 'Delete a multiple-choice attribute option',
        description:
          'Delete a specific option from an existing multiple-choice contact attribute. The attribute type must be "multiple-choice", and both the attribute name and the option to delete must already exist in your account.',
        operationId: 'deleteMultiAttributeOptions',
      },
    },
  )
  .post('/contacts/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.updateBatchContactsBody,
    response: { 204: t.Void(), 400: ContactsModel.updateBatchContactsResponse400 },
    detail: {
      tags: ['Contacts'],
      summary: 'Update multiple contacts',
      description:
        'Update multiple contacts in a single API call by passing an array of contact objects. Each contact in the array must be identified by one of: email, id, or sms (only one identifier per contact). You can update attributes, blacklist status, list memberships, ext_id, and transactional email forbidden senders for each contact in the batch.',
      operationId: 'updateBatchContacts',
    },
  })
  .post('/contacts/doubleOptinConfirmation', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.createDoiContactBody,
    response: { 201: t.Void(), 204: t.Void(), 400: ContactsModel.createDoiContactResponse400 },
    detail: {
      tags: ['Contacts'],
      summary: 'Create Contact via DOI (Double-Opt-In) Flow',
      description:
        '<Note title="How to use attributes param?">attributes param in this endpoint is an object containing key-value pairs where values can be either a string, integer, array, or boolean. You can create key-value pairs with these four datatypes. When a value is an array, it should be an array of strings.</Note>',
      operationId: 'createDoiContact',
    },
  })
  .post('/contacts/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.requestContactExportBody,
    response: {
      202: ContactsModel.requestContactExportResponse202,
      400: ContactsModel.requestContactExportResponse400,
      429: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Export contacts',
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input. File will be available in csv.\n\nWhen no contact matches the filter, no export process is created: the endpoint answers `200` with an empty object instead of `202` with a processId. A recurring export should treat that as "nothing to do" rather than as a failure, and must not assume a processId is always present.',
      operationId: 'requestContactExport',
    },
  })
  .get('/contacts/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getFoldersQuery,
    response: {
      200: ContactsModel.getFoldersResponse200,
      400: ContactsModel.getFoldersResponse400,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get all folders',
      description:
        "<Note>Ongoing changes for this endpoint\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes.\nThe default value for the attributes will be 0.\nThe uniqueSubscribers field is deprecated</Note>",
      operationId: 'getFolders',
    },
  })
  .post('/contacts/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUpdateFolder',
    response: {
      201: ContactsModel.createFolderResponse201,
      400: ContactsModel.createFolderResponse400,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Create a folder',
      description:
        'Create a new folder to organize your contact lists. Folders serve as containers for grouping related lists together. The folder name is required and must be provided in the request body.',
      operationId: 'createFolder',
    },
  })
  .get('/contacts/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getFolderParams,
    response: { 200: 'GetFolder', 400: ContactsModel.getFolderResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Contacts'],
      summary: "Returns a folder's details",
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      operationId: 'getFolder',
    },
  })
  .put('/contacts/folders/:folderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.updateFolderParams,
    body: 'CreateUpdateFolder',
    response: { 204: t.Void(), 400: ContactsModel.updateFolderResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Contacts'],
      summary: 'Update a folder',
      description:
        'Update the name of an existing folder identified by its ID. The new folder name must be provided in the request body. Returns a 404 error if the folder ID does not exist.',
      operationId: 'updateFolder',
    },
  })
  .delete('/contacts/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.deleteFolderParams,
    response: { 204: t.Void(), 400: ContactsModel.deleteFolderResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete a folder (and all its lists)',
      description:
        'Permanently delete a folder identified by its ID. Deleting a folder will also delete all the contact lists contained within it. This action cannot be undone.',
      operationId: 'deleteFolder',
    },
  })
  .get('/contacts/folders/:folderId/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getFolderListsParams,
    query: ContactsModel.getFolderListsQuery,
    response: {
      200: ContactsModel.getFolderListsResponse200,
      400: ContactsModel.getFolderListsResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get lists in a folder',
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      operationId: 'getFolderLists',
    },
  })
  .post('/contacts/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.importContactsBody,
    response: {
      202: ContactsModel.importContactsResponse202,
      400: ContactsModel.importContactsResponse400,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Import contacts',
      description:
        "It returns the background process ID which on completion calls the notify URL that you have set in the input. **Note**: - Any contact attribute that doesn't exist in your account will be ignored at import end.\n",
      operationId: 'importContacts',
    },
  })
  .get('/contacts/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getListsQuery,
    response: { 200: ContactsModel.getListsResponse200, 400: ContactsModel.getListsResponse400 },
    detail: {
      tags: ['Contacts'],
      summary: 'Get all the lists',
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      operationId: 'getLists',
    },
  })
  .post('/contacts/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ContactsModel.createListBody,
    response: {
      201: ContactsModel.createListResponse201,
      400: ContactsModel.createListResponse400,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Create a list',
      description:
        'Create a new contact list inside a specified folder. Both the list name and the parent folder ID are required. The newly created list will be empty and ready to receive contacts via the add contacts endpoint.',
      operationId: 'createList',
    },
  })
  .get('/contacts/lists/:listId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getListParams,
    query: ContactsModel.getListQuery,
    response: {
      200: ContactsModel.getListResponse200,
      400: ContactsModel.getListResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: "Get a list's details",
      description:
        'Retrieve the details of a specific contact list by its ID, including its name, folder ID, creation date, subscriber counts, and campaign statistics. You can optionally filter campaign statistics by providing startDate and endDate parameters (both must be used together in YYYY-MM-DD format).',
      operationId: 'getList',
    },
  })
  .put('/contacts/lists/:listId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.updateListParams,
    body: ContactsModel.updateListBody,
    response: { 204: t.Void(), 400: ContactsModel.updateListResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Contacts'],
      summary: 'Update a list',
      description:
        'Update an existing contact list identified by its ID. You can update the list name, move it to a different folder by providing a new folderId, or both. Only one of the two parameters (name, folderId) needs to be provided per request.',
      operationId: 'updateList',
    },
  })
  .delete('/contacts/lists/:listId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.deleteListParams,
    response: { 204: t.Void(), 400: ContactsModel.deleteListResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete a list',
      description:
        'Permanently delete a contact list identified by its ID. The contacts in the list are not deleted; they are only removed from this list. Returns a 404 error if the list ID does not exist.',
      operationId: 'deleteList',
    },
  })
  .get('/contacts/lists/:listId/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactsFromListParams,
    query: ContactsModel.getContactsFromListQuery,
    response: {
      200: 'GetContacts',
      400: ContactsModel.getContactsFromListResponse400,
      404: 'ErrorModel',
      429: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get contacts in a list',
      description:
        'Retrieve all contacts belonging to a specific list, identified by its list ID. Results are paginated with a default of 50 contacts per page (maximum 500) and sorted in descending order of creation. You can optionally filter contacts by their modification date using the modifiedSince parameter.',
      operationId: 'getContactsFromList',
    },
  })
  .post('/contacts/lists/:listId/contacts/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.addContactToListParams,
    body: ContactsModel.addContactToListBody,
    response: {
      201: 'PostContactInfo',
      400: ContactsModel.addContactToListResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Add existing contacts to a list',
      operationId: 'addContactToList',
    },
  })
  .post('/contacts/lists/:listId/contacts/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.removeContactFromListParams,
    body: ContactsModel.removeContactFromListBody,
    response: {
      201: 'PostContactInfo',
      400: ContactsModel.removeContactFromListResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete a contact from a list',
      operationId: 'removeContactFromList',
    },
  })
  .get('/contacts/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getSegmentsQuery,
    response: {
      200: ContactsModel.getSegmentsResponse200,
      400: ContactsModel.getSegmentsResponse400,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get all the segments',
      description:
        'Retrieve all contact segments defined in your Brevo account with support for pagination and sorting. Results default to 10 segments per page (maximum 50) sorted in descending order of creation. Each segment includes its ID, name, category name, and last update timestamp.',
      operationId: 'getSegments',
    },
  })
  .get('/contacts/consent-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.getConsentGroupsQuery,
    response: {
      200: 'ConsentGroupsListResponse',
      400: 'ErrorModel',
      403: 'ErrorModel',
      429: 'ErrorModel',
    },
    detail: {
      tags: ['ConsentGroups'],
      summary: 'List all consent groups',
      description:
        'Returns a paginated list of consent groups for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account. Returns `403` if the feature is not activated.</Note>',
      operationId: 'getConsentGroups',
    },
  })
  .post('/contacts/consent-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateConsentGroupRequest',
    response: { 201: 'ConsentGroup', 400: 'ErrorModel', 403: 'ErrorModel', 409: 'ErrorModel' },
    detail: {
      tags: ['ConsentGroups'],
      summary: 'Create a consent group',
      description:
        'Creates a new consent group for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      operationId: 'createConsentGroup',
    },
  })
  .get('/contacts/consent-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getConsentGroupParams,
    response: { 200: 'ConsentGroup', 400: 'ErrorModel', 403: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['ConsentGroups'],
      summary: 'Get a consent group',
      description:
        'Returns a single consent group by ID for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      operationId: 'getConsentGroup',
    },
  })
  .put('/contacts/consent-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.updateConsentGroupParams,
    body: 'UpdateConsentGroupRequest',
    response: {
      200: 'ConsentGroup',
      400: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
    },
    detail: {
      tags: ['ConsentGroups'],
      summary: 'Update a consent group',
      description:
        'Updates name, description, or signupMode of a consent group. At least one field must be provided.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      operationId: 'updateConsentGroup',
    },
  })
  .delete('/contacts/consent-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.deleteConsentGroupParams,
    response: { 204: t.Void(), 400: 'ErrorModel', 403: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['ConsentGroups'],
      summary: 'Delete a consent group',
      description:
        'Deletes a consent group by ID and removes it from all associated contacts.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      operationId: 'deleteConsentGroup',
    },
  })
  .get('/contacts/:identifier', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactInfoParams,
    query: ContactsModel.getContactInfoQuery,
    response: {
      200: ContactsModel.getContactInfoResponse200,
      400: ContactsModel.getContactInfoResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: "Get a contact's details",
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to get a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL), phone_id (for SMS) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL, SMS and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute <br><br>Along with the contact details, this endpoint will show the statistics of contact for the recent 90 days by default. To fetch the earlier statistics, please use Get contact campaign stats ``https://developers.brevo.com/reference/contacts-7#getcontactstats`` endpoint with the appropriate date ranges.',
      operationId: 'getContactInfo',
    },
  })
  .put('/contacts/:identifier', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.updateContactParams,
    query: ContactsModel.updateContactQuery,
    body: ContactsModel.updateContactBody,
    response: {
      204: t.Void(),
      400: 'ContactErrorModel',
      404: 'ContactErrorModel',
      425: 'ContactErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Update a contact',
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to update a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute',
      operationId: 'updateContact',
    },
  })
  .delete('/contacts/:identifier', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.deleteContactParams,
    query: ContactsModel.deleteContactQuery,
    response: {
      204: t.Void(),
      400: ContactsModel.deleteContactResponse400,
      404: 'ErrorModel',
      405: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete a contact',
      description:
        'There are 2 ways to delete a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute.',
      operationId: 'deleteContact',
    },
  })
  .get('/contacts/:identifier/campaignStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.getContactStatsParams,
    query: ContactsModel.getContactStatsQuery,
    response: {
      200: ContactsModel.getContactStatsResponse200,
      400: ContactsModel.getContactStatsResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Contacts'],
      summary: "Get email campaigns' statistics for a contact",
      description:
        'Retrieve email campaign statistics for a specific contact identified by email address or numeric ID. Statistics include messages sent, opens, clicks, hard/soft bounces, deliveries, unsubscriptions, complaints, and transactional attributes. By default, data covers the last 90 days; use startDate and endDate parameters (YYYY-MM-DD) to specify a custom range with a maximum span of 90 days.',
      operationId: 'getContactStats',
    },
  })
