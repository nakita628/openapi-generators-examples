import { Elysia } from 'elysia'
import {
  AddressableListSchema,
  AdminSchema,
  CompanySchema,
  CompanyAttachedContactsSchema,
  CompanyAttachedSegmentsSchema,
  CompanyDataSchema,
  CompanyListSchema,
  CompanyNoteSchema,
  CompanyScrollSchema,
  CompanySearchRequestSchema,
  CompanySearchResponseSchema,
  CompanyUserListSchema,
  ContactSchema,
  ContactCompaniesSchema,
  ContactLocationSchema,
  ContactNotesSchema,
  ContactSocialProfilesSchema,
  ContactSubscriptionTypesSchema,
  ContactTagsSchema,
  CreateOrUpdateCompanyRequestSchema,
  CursorPagesSchema,
  DeletedCompanyObjectSchema,
  ErrorSchema,
  MergeHistoryItemSchema,
  MultipleFilterSearchRequestSchema,
  NoteSchema,
  NoteListSchema,
  PagesLinkSchema,
  SegmentSchema,
  SingleFilterSearchRequestSchema,
  SocialProfileSchema,
  StartingAfterPagingSchema,
  TagBasicSchema,
  TeamPriorityLevelSchema,
  UpdateCompanyRequestSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    AddressableList: AddressableListSchema,
    Admin: AdminSchema,
    Company: CompanySchema,
    CompanyAttachedContacts: CompanyAttachedContactsSchema,
    CompanyAttachedSegments: CompanyAttachedSegmentsSchema,
    CompanyData: CompanyDataSchema,
    CompanyList: CompanyListSchema,
    CompanyNote: CompanyNoteSchema,
    CompanyScroll: CompanyScrollSchema,
    CompanySearchRequest: CompanySearchRequestSchema,
    CompanySearchResponse: CompanySearchResponseSchema,
    CompanyUserList: CompanyUserListSchema,
    Contact: ContactSchema,
    ContactCompanies: ContactCompaniesSchema,
    ContactLocation: ContactLocationSchema,
    ContactNotes: ContactNotesSchema,
    ContactSocialProfiles: ContactSocialProfilesSchema,
    ContactSubscriptionTypes: ContactSubscriptionTypesSchema,
    ContactTags: ContactTagsSchema,
    CreateOrUpdateCompanyRequest: CreateOrUpdateCompanyRequestSchema,
    CursorPages: CursorPagesSchema,
    DeletedCompanyObject: DeletedCompanyObjectSchema,
    Error: ErrorSchema,
    MergeHistoryItem: MergeHistoryItemSchema,
    MultipleFilterSearchRequest: MultipleFilterSearchRequestSchema,
    Note: NoteSchema,
    NoteList: NoteListSchema,
    PagesLink: PagesLinkSchema,
    Segment: SegmentSchema,
    SingleFilterSearchRequest: SingleFilterSearchRequestSchema,
    SocialProfile: SocialProfileSchema,
    StartingAfterPaging: StartingAfterPagingSchema,
    TagBasic: TagBasicSchema,
    TeamPriorityLevel: TeamPriorityLevelSchema,
    UpdateCompanyRequest: UpdateCompanyRequestSchema,
  })
  .get('/companies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompaniesModel.retrieveCompanyQuery,
    headers: CompaniesModel.retrieveCompanyHeaders,
    response: {
      200: CompaniesModel.retrieveCompanyResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Companies'],
      summary: 'Retrieve companies',
      description:
        'You can fetch a single company by passing in `company_id` or `name`.\n\n  `https://api.intercom.io/companies?name={name}`\n\n  `https://api.intercom.io/companies?company_id={company_id}`\n\nYou can fetch all companies and filter by `segment_id` or `tag_id` as a query parameter.\n\n  `https://api.intercom.io/companies?tag_id={tag_id}`\n\n  `https://api.intercom.io/companies?segment_id={segment_id}`\n\nThe list is paged by page number. There is a limit of 10,000 companies; beyond that the request returns a `400` error and you should use the scroll endpoint instead.\n',
      operationId: 'retrieveCompany',
    },
  })
  .post('/companies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompaniesModel.createOrUpdateCompanyHeaders,
    body: 'CreateOrUpdateCompanyRequest',
    response: { 200: 'Company', 400: 'Error', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'Create or Update a company',
      description:
        'You can create or update a company.\n\nCompanies will be only visible in Intercom when there is at least one associated user.\n\nCompanies are looked up via `company_id` in a `POST` request, if not found via `company_id`, the new company will be created, if found, that company will be updated.\n\nYou must send either `company_id` or `id`. A request with neither returns a `400` error.\n\nEvery custom attribute you send must already exist in your workspace. Sending one that doesn\'t returns a `400` error.\n\n{% admonition type="warning" name="Using `company_id`" %}\n  You can set a unique `company_id` value when creating a company. However, it is not possible to update `company_id`. Be sure to set a unique value once upon creation of the company.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      operationId: 'createOrUpdateCompany',
    },
  })
  .get('/companies/:company_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.RetrieveACompanyByIdParams,
    query: CompaniesModel.RetrieveACompanyByIdQuery,
    headers: CompaniesModel.RetrieveACompanyByIdHeaders,
    response: {
      200: CompaniesModel.RetrieveACompanyByIdResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Companies'],
      summary: 'Retrieve a company by ID',
      description: 'You can fetch a single company.',
      operationId: 'RetrieveACompanyById',
    },
  })
  .put('/companies/:company_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.UpdateCompanyParams,
    headers: CompaniesModel.UpdateCompanyHeaders,
    body: 'UpdateCompanyRequest',
    response: { 200: 'Company', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'Update a company',
      description:
        'You can update a single company using the Intercom provisioned `id`.\n\nEvery custom attribute you send must already exist in your workspace. Sending one that doesn\'t returns a `400` error.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n{% admonition type="warning" name="Using `company_id`" %}\n  When updating a company it is not possible to update `company_id`. This can only be set once upon creation of the company.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      operationId: 'UpdateCompany',
    },
  })
  .delete('/companies/:company_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.deleteCompanyParams,
    headers: CompaniesModel.deleteCompanyHeaders,
    response: { 200: 'DeletedCompanyObject', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'Delete a company',
      description:
        'Delete a single company.\n\nThe company record is kept in your workspace, but all contacts are detached. The contacts themselves are not deleted. Detaching contacts is permanent and can\'t be reversed. These changes may take some time to be reflected in your workspace.\n\nThe response returns `"deleted": true` as soon as the request is accepted; the contacts are detached in the background. A `company.deleted` webhook is sent after that work finishes, so it arrives some time after the response. No webhook is sent for a company that has no contacts attached, because there is nothing to detach.\n\n{% admonition type="warning" %}\nThird-party integrations that sync companies into Intercom (for example, Salesforce or Chargebee) will recreate any company deleted through this endpoint on their next sync. To prevent recreation, remove or filter the company at the source integration before deleting it via the API.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      operationId: 'deleteCompany',
    },
  })
  .get('/companies/:company_id/contacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.ListAttachedContactsParams,
    query: CompaniesModel.ListAttachedContactsQuery,
    headers: CompaniesModel.ListAttachedContactsHeaders,
    response: { 200: 'CompanyAttachedContacts', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Companies', 'Contacts'],
      summary: 'List attached contacts',
      description:
        'You can fetch a list of all contacts that belong to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      operationId: 'ListAttachedContacts',
    },
  })
  .get('/companies/:company_id/segments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.ListAttachedSegmentsForCompaniesParams,
    headers: CompaniesModel.ListAttachedSegmentsForCompaniesHeaders,
    response: { 200: 'CompanyAttachedSegments', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'List attached segments for companies',
      description:
        'You can fetch a list of all segments that belong to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      operationId: 'ListAttachedSegmentsForCompanies',
    },
  })
  .get('/companies/:company_id/notes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listCompanyNotesParams,
    query: CompaniesModel.listCompanyNotesQuery,
    headers: CompaniesModel.listCompanyNotesHeaders,
    response: { 200: 'NoteList', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Notes', 'Companies'],
      summary: 'List all company notes',
      description:
        'You can fetch a list of notes that are associated to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      operationId: 'listCompanyNotes',
    },
  })
  .post('/companies/:company_id/notes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.createCompanyNoteParams,
    headers: CompaniesModel.createCompanyNoteHeaders,
    body: CompaniesModel.createCompanyNoteBody,
    response: { 200: 'Note', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Notes', 'Companies'],
      summary: 'Create a company note',
      description:
        'You can add a note to a single company.\n\nRequires the `write_users_companies` OAuth scope.\n',
      operationId: 'createCompanyNote',
    },
  })
  .post('/companies/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CompaniesModel.searchCompaniesHeaders,
    body: 'CompanySearchRequest',
    response: { 200: 'CompanySearchResponse', 400: 'Error', 401: 'Error', 503: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'Search companies',
      description:
        "You can search for companies by the value of their attributes in order to fetch exactly the companies you want.\n\nTo search for companies, send a `POST` request to `https://api.intercom.io/companies/search`, with a query object in the body defining your filters.\n\nNote that the API does not include companies who have no associated users in search results.\n\n{% admonition type=\"warning\" name=\"Optimizing search queries\" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `15` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple's there can be:\n* There's a limit of max 2 nested filters\n* There's a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed as part of the Companies Model are searchable. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `\"foobar\"`).\n\n| Field                              | Type                           |\n| ---------------------------------- | ------------------------------ |\n| company_id                         | String                         |\n| name                               | String                         |\n| created_at                         | Date (UNIX Timestamp)          |\n| updated_at                         | Date (UNIX Timestamp)          |\n| remote_created_at                  | Date (UNIX Timestamp)          |\n| last_request_at                    | Date (UNIX Timestamp)          |\n| monthly_spend                      | Integer                        |\n| session_count                      | Integer                        |\n| user_count                         | Integer                        |\n| tag_id                             | String                         |\n| custom_attributes.{attribute_name} | String                         |\n\nThe `plan.id` and `plan.name` fields are not searchable and return a `400` error with code `invalid_field`.\n\n### Accepted Operators\n\nThe table below shows the operators you can use to define how you want to search for the value. The operator should be put in as a string (`\"=\"`). The operator has to be compatible with the field's type (eg. you cannot search with `>` for a given string value as it's only compatible for integer's and dates). Searching by `tag_id` supports only the `=` and `!=` operators. The `IN` and `NIN` operators are not supported for Date fields.\n\n| Operator | Valid Types                      | Description                                                      |\n| :------- | :------------------------------- | :--------------------------------------------------------------- |\n| =        | All                              | Equals                                                           |\n| !=       | All                              | Doesn't Equal                                                    |\n| IN       | All except Date and tag_id       | In<br>Shortcut for `OR` queries<br>Values must be in Array       |\n| NIN      | All except Date and tag_id       | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array |\n| >        | Integer<br>Date (UNIX Timestamp) | Greater than                                                     |\n| <       | Integer<br>Date (UNIX Timestamp) | Lower than                                                       |\n| ~        | String                           | Contains                                                         |\n| !~       | String                           | Doesn't Contain                                                  |\n| ^        | String                           | Starts With                                                      |\n| $        | String                           | Ends With                                                        |\n\n### Sorting\n\nPass an optional `sort` object with a `field` and an `order` (`ascending` or `descending`; defaults to `descending`) to order the results. An invalid `order` returns a `400` error with code `invalid_sort_order`. `tag_id` can be used as a filter but not as a sort field.\n\n### Pagination\n\nPass an optional `pagination` object with `per_page` and `starting_after`. `per_page` defaults to 15 and must be between 1 and 150; anything else returns a `400` error with code `invalid_per_page`. Take `starting_after` from `pages.next` in the previous response, and send it with the same `sort` you used for that response. A cursor from a sort on a text field such as `name`, sent with a sort on a number or date field (or the other way round), returns a `400` error with code `client_error`. Leaving out `sort` sorts by `last_request_at`, a date. A cursor sent with a different sort of the same kind is accepted, but the page it returns doesn't follow on from the previous one.\n\nRequires the `read_users_companies` OAuth scope.\n",
      operationId: 'searchCompanies',
    },
  })
  .post('/companies/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompaniesModel.listAllCompaniesQuery,
    headers: CompaniesModel.listAllCompaniesHeaders,
    response: { 200: 'CompanyList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'List all companies',
      description:
        'You can list companies. The company list is sorted by the `last_request_at` field and by default is ordered descending, most recently requested first.\n\nNote that the API does not include companies who have no associated users in list responses.\n\nWhen using the Companies endpoint and the pages object to iterate through the returned companies, there is a limit of 10,000 Companies that can be returned. If you need to list or iterate on more than 10,000 Companies, please use the [Scroll API](https://developers.intercom.com/reference#iterating-over-all-companies). Going past that limit returns a `400` error with code `bad_request`.\n{% admonition type="warning" name="Pagination" %}\n  This endpoint pages by page number, not by cursor. Use the `page` and `per_page` query parameters, and the `page`, `total_pages` and `next` values in the `pages` object of the response. The default is `15` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details.\n{% /admonition %}\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      operationId: 'listAllCompanies',
    },
  })
  .get('/companies/scroll', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CompaniesModel.scrollOverAllCompaniesQuery,
    headers: CompaniesModel.scrollOverAllCompaniesHeaders,
    response: { 200: 'CompanyScroll', 400: 'Error', 401: 'Error', 404: 'Error', 503: 'Error' },
    detail: {
      tags: ['Companies'],
      summary: 'Scroll over all companies',
      description:
        '      The `list all companies` functionality does not work well for huge datasets, and can result in errors and performance problems when paging deeply. The Scroll API provides an efficient mechanism for iterating over all companies in a dataset.\n\n- Each app can only have 1 scroll open at a time. Starting a second one returns a `400` error with code `scroll_exists`.\n- If the scroll isn\'t used for 1 minute, it expires and calls with that scroll param return a `404` error with code `not_found`.\n- If the end of the scroll is reached, `data` will be empty and the scroll parameter will expire.\n\nThe response always has `pages` and `total_count` set to `null`. Use `scroll_param` to fetch the next page.\n\n{% admonition type="info" name="Scroll Parameter" %}\n  You can get the first page of companies by simply sending a GET request to the scroll endpoint.\n  For subsequent requests you will need to use the scroll parameter from the response.\n{% /admonition %}\n{% admonition type="danger" name="Scroll network timeouts" %}\n  Since scroll is often used on large datasets network errors such as timeouts can be encountered. When this occurs you will see a HTTP 500 error with the following message:\n  "Request failed due to an internal network error. Please restart the scroll operation."\n  If this happens, you will need to restart your scroll query: It is not possible to continue from a specific point when using scroll.\n{% /admonition %}\n\nRequires the `read_users_companies` OAuth scope.\n',
      operationId: 'scrollOverAllCompanies',
    },
  })
