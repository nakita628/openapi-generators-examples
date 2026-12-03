import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RowVersionSchema = type('string | null').describe(
  'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
)

export type RowVersion = typeof RowVersionSchema.infer

export const AddressSchema = type({
  'city?': type('string | null').describe('Name of city.'),
  'contact_name?': 'string | null',
  'country?': type('string | null').describe('country code according to ISO 3166-1 alpha-2.'),
  'county?': type('string | null').describe(
    'Address field that holds a sublocality, such as a county',
  ),
  'email?': 'string | null',
  'fax?': 'string | null',
  'id?': 'string | null',
  'latitude?': 'string | null',
  'line1?': type('string | null').describe(
    'Line 1 of the address e.g. number, street, suite, apt #, etc.',
  ),
  'line2?': type('string | null').describe('Line 2 of the address'),
  'line3?': type('string | null').describe('Line 3 of the address'),
  'line4?': type('string | null').describe('Line 4 of the address'),
  'longitude?': 'string | null',
  'name?': 'string | null',
  'phone_number?': 'string | null',
  'postal_code?': type('string | null').describe('Zip code or equivalent.'),
  'row_version?': RowVersionSchema,
  'salutation?': 'string | null',
  'state?': type('string | null').describe('Name of state'),
  'street_number?': type('string | null').describe('Street number'),
  'string?': 'string | null',
  'type?': "'primary' | 'secondary' | 'home' | 'office' | 'shipping' | 'billing' | 'other'",
  'website?': 'string | null',
  '+': 'reject',
})

export type Address = typeof AddressSchema.infer

export const AssigneeSchema = type({
  id: type('string').describe('A unique identifier for an object.'),
  'username?': 'string',
  '+': 'reject',
})

export type Assignee = typeof AssigneeSchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time when the object was created.')

export type CreatedAt = typeof CreatedAtSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type Id = typeof IdSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const CollectionSchema = type({
  'created_at?': CreatedAtSchema,
  'description?': type('string').describe('Description of the collection'),
  id: IdSchema,
  'name?': type('string').describe('Name of the collection'),
  'parent_id?': type('string').describe("The collections's parent ID"),
  'type?': type('string').describe("The collections's type"),
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type Collection = typeof CollectionSchema.infer

export const CollectionTagSchema = type({
  id: type('string').describe('A unique identifier for an object.'),
  'name?': 'string',
  '+': 'reject',
})

export type CollectionTag = typeof CollectionTagSchema.infer

export const CreatedBySchema = type('string | null').describe('The user who created the object.')

export type CreatedBy = typeof CreatedBySchema.infer

export const CollectionTicketCommentSchema = type({
  'body?': type('string').describe('Body of the comment'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'id?': IdSchema,
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type CollectionTicketComment = typeof CollectionTicketCommentSchema.infer

export const PhotoUrlSchema = type('string | null').describe('The URL of the photo of a person.')

export type PhotoUrl = typeof PhotoUrlSchema.infer

export const CollectionUserSchema = type({
  'created_at?': CreatedAtSchema,
  'email?': 'string | null',
  'first_name?': 'string | null',
  'id?': IdSchema,
  'last_name?': 'string | null',
  'name?': 'string',
  'photo_url?': PhotoUrlSchema,
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type CollectionUser = typeof CollectionUserSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'").describe(
  'The direction in which to sort the results',
)

export type SortDirection = typeof SortDirectionSchema.infer

export const CollectionsSortSchema = type({
  'by?': type("'name' | 'created_at' | 'updated_at'").describe(
    'The field on which to sort the Collections',
  ),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type CollectionsSort = typeof CollectionsSortSchema.infer

export const CommentsSortSchema = type({
  'by?': type("'created_at' | 'updated_at'").describe('The field on which to sort the Comments'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type CommentsSort = typeof CommentsSortSchema.infer

export const CompanyIdSchema = type('string | null').describe(
  'The unique identifier of the company.',
)

export type CompanyId = typeof CompanyIdSchema.infer

export const CompanyNameSchema = type('string | null').describe('The name of the company.')

export type CompanyName = typeof CompanyNameSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateCommentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateCommentResponse = typeof CreateCommentResponseSchema.infer

export const CreateTicketResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateTicketResponse = typeof CreateTicketResponseSchema.infer

export const CurrencySchema = type(
  type.enumerated(
    'UNKNOWN_CURRENCY',
    'AED',
    'AFN',
    'ALL',
    'AMD',
    'ANG',
    'AOA',
    'ARS',
    'AUD',
    'AWG',
    'AZN',
    'BAM',
    'BBD',
    'BDT',
    'BGN',
    'BHD',
    'BIF',
    'BMD',
    'BND',
    'BOB',
    'BOV',
    'BRL',
    'BSD',
    'BTN',
    'BWP',
    'BYR',
    'BZD',
    'CAD',
    'CDF',
    'CHE',
    'CHF',
    'CHW',
    'CLF',
    'CLP',
    'CNY',
    'COP',
    'COU',
    'CRC',
    'CUC',
    'CUP',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
    'EGP',
    'ERN',
    'ETB',
    'EUR',
    'FJD',
    'FKP',
    'GBP',
    'GEL',
    'GHS',
    'GIP',
    'GMD',
    'GNF',
    'GTQ',
    'GYD',
    'HKD',
    'HNL',
    'HRK',
    'HTG',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'IQD',
    'IRR',
    'ISK',
    'JMD',
    'JOD',
    'JPY',
    'KES',
    'KGS',
    'KHR',
    'KMF',
    'KPW',
    'KRW',
    'KWD',
    'KYD',
    'KZT',
    'LAK',
    'LBP',
    'LKR',
    'LRD',
    'LSL',
    'LTL',
    'LVL',
    'LYD',
    'MAD',
    'MDL',
    'MGA',
    'MKD',
    'MMK',
    'MNT',
    'MOP',
    'MRO',
    'MUR',
    'MVR',
    'MWK',
    'MXN',
    'MXV',
    'MYR',
    'MZN',
    'NAD',
    'NGN',
    'NIO',
    'NOK',
    'NPR',
    'NZD',
    'OMR',
    'PAB',
    'PEN',
    'PGK',
    'PHP',
    'PKR',
    'PLN',
    'PYG',
    'QAR',
    'RON',
    'RSD',
    'RUB',
    'RWF',
    'SAR',
    'SBD',
    'SCR',
    'SDG',
    'SEK',
    'SGD',
    'SHP',
    'SLL',
    'SOS',
    'SRD',
    'SSP',
    'STD',
    'SVC',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TMT',
    'TND',
    'TOP',
    'TRC',
    'TRY',
    'TTD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'USN',
    'USS',
    'UYI',
    'UYU',
    'UZS',
    'VEF',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XAG',
    'XAU',
    'XBA',
    'XBB',
    'XBC',
    'XBD',
    'XCD',
    'XDR',
    'XOF',
    'XPD',
    'XPF',
    'XPT',
    'XTS',
    'XXX',
    'YER',
    'ZAR',
    'ZMK',
    'ZMW',
    'BTC',
    'ETH',
  ),
)
  .or('null')
  .describe(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  )

export type Currency = typeof CurrencySchema.infer

export const CustomFieldSchema = type({
  'description?': type('string').describe('More information about the custom field'),
  id: 'string',
  'name?': type('string').describe('Name of the custom field.'),
  'value?': 'string | null | number | null | boolean | null | string[]',
  '+': 'reject',
})

export type CustomField = typeof CustomFieldSchema.infer

export const DeleteCommentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteCommentResponse = typeof DeleteCommentResponseSchema.infer

export const DeleteTicketResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteTicketResponse = typeof DeleteTicketResponseSchema.infer

export const UpdatedBySchema = type('string | null').describe(
  'The user who last updated the object.',
)

export type UpdatedBy = typeof UpdatedBySchema.infer

export const DepartmentSchema = type({
  'code?': 'string | null',
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': 'string | null',
  'id?': IdSchema,
  'name?': type('string | null').describe('Department name'),
  'parent_id?': type('string').describe('Parent ID'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type Department = typeof DepartmentSchema.infer

export const DescriptionSchema = type('string | null').describe('A description of the object.')

export type Description = typeof DescriptionSchema.infer

export const DivisionSchema = type('string | null').describe(
  'The division the person is currently in. Usually a collection of departments or teams or regions.',
)

export type Division = typeof DivisionSchema.infer

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
})

export type Email = typeof EmailSchema.infer

export const FirstNameSchema = type('string | null').describe('The first name of the person.')

export type FirstName = typeof FirstNameSchema.infer

export const GenderSchema = type(
  "'male' | 'female' | 'unisex' | 'other' | 'not_specified' | null",
).describe('The gender represents the gender identity of a person.')

export type Gender = typeof GenderSchema.infer

export const GetCollectionResponseSchema = type({
  data: CollectionSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionResponse = typeof GetCollectionResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type Meta = typeof MetaSchema.infer

export const GetCollectionTagsResponseSchema = type({
  data: type(CollectionTagSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionTagsResponse = typeof GetCollectionTagsResponseSchema.infer

export const GetCollectionUserResponseSchema = type({
  data: CollectionUserSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionUserResponse = typeof GetCollectionUserResponseSchema.infer

export const GetCollectionUsersResponseSchema = type({
  data: type(CollectionUserSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionUsersResponse = typeof GetCollectionUsersResponseSchema.infer

export const GetCollectionsResponseSchema = type({
  data: type(CollectionSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionsResponse = typeof GetCollectionsResponseSchema.infer

export const GetCommentResponseSchema = type({
  data: CollectionTicketCommentSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCommentResponse = typeof GetCommentResponseSchema.infer

export const GetCommentsResponseSchema = type({
  data: type(CollectionTicketCommentSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCommentsResponse = typeof GetCommentsResponseSchema.infer

export const TicketSchema = type({
  'assignees?': type(AssigneeSchema).array(),
  'collection_id?': type('string').describe("The ticket's collection ID"),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the ticket was completed'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string').describe(
    "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
  ),
  'due_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Due date of the ticket'),
  id: IdSchema,
  'parent_id?': type('string').describe("The ticket's parent ID"),
  'priority?': type("'low' | 'normal' | 'high' | 'urgent'").describe('Priority of the ticket'),
  'status?': type('string | null').describe(
    'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
  ),
  'subject?': type('string').describe('Subject of the ticket'),
  'tags?': type(CollectionTagSchema).array(),
  'type?': type('string').describe("The ticket's type"),
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type Ticket = typeof TicketSchema.infer

export const GetTicketResponseSchema = type({
  data: TicketSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetTicketResponse = typeof GetTicketResponseSchema.infer

export const GetTicketsResponseSchema = type({
  data: type(TicketSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetTicketsResponse = typeof GetTicketsResponseSchema.infer

export const IssueTrackingEventTypeSchema = type(
  "'*' | 'issue-tracking.ticket.created' | 'issue-tracking.ticket.updated' | 'issue-tracking.ticket.deleted'",
)

export type IssueTrackingEventType = typeof IssueTrackingEventTypeSchema.infer

export const IssueTrackingWebhookEventSchema = type(
  type({
    'entity_id?': type('string').describe(
      "The service provider's ID of the entity that triggered this event",
    ),
    'entity_type?': type('string').describe('The type entity that triggered this event'),
    'entity_url?': type('string').describe('The url to retrieve entity detail.'),
    'event_id?': type('string').describe('Unique reference to this request event'),
    'execution_attempt?': type('number').describe(
      'The current count this request event has been attempted',
    ),
    'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
    'service_id?': type('string').describe('Service provider identifier'),
  }),
).and(type({ 'event_type?': IssueTrackingEventTypeSchema }))

export type IssueTrackingWebhookEvent = typeof IssueTrackingWebhookEventSchema.infer

export const IssuesFilterSchema = type({
  'assignee_id?': type('string').describe('Only return tickets assigned to a specific user'),
  'since?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Only return tickets since a specific date'),
  'status?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
    ),
  '+': 'reject',
})

export type IssuesFilter = typeof IssuesFilterSchema.infer

export const LanguageSchema = type('string | null').describe(
  'language code according to ISO 639-1. For the United States - EN',
)

export type Language = typeof LanguageSchema.infer

export const LastNameSchema = type('string | null').describe('The last name of the person.')

export type LastName = typeof LastNameSchema.infer

export const MiddleNameSchema = type('string | null').describe('Middle name of the person.')

export type MiddleName = typeof MiddleNameSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotImplementedResponse = typeof NotImplementedResponseSchema.infer

export const PassThroughQuerySchema = type({
  'example_downstream_property?': type('string').describe(
    'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
  ),
  '+': 'delete',
})

export type PassThroughQuery = typeof PassThroughQuerySchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const PaymentUnitSchema = type("'hour' | 'week' | 'month' | 'year' | 'paycheck'").describe(
  'Unit of measurement for employee compensation.',
)

export type PaymentUnit = typeof PaymentUnitSchema.infer

export const PhoneNumberSchema = type({
  'area_code?': 'string | null',
  'country_code?': 'string | null',
  'extension?': 'string | null',
  'id?': 'string | null',
  number: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?':
    "'primary' | 'secondary' | 'home' | 'work' | 'office' | 'mobile' | 'assistant' | 'fax' | 'direct-dial-in' | 'personal' | 'other'",
  '+': 'reject',
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const TicketsSortSchema = type({
  'by?': type("'created_at' | 'updated_at'").describe('The field on which to sort the Tickets'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type TicketsSort = typeof TicketsSortSchema.infer

export const TitleSchema = type('string | null').describe('The job title of the person.')

export type Title = typeof TitleSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type TooManyRequestsResponse = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnexpectedErrorResponse = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateCommentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateCommentResponse = typeof UpdateCommentResponseSchema.infer

export const UpdateTicketResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateTicketResponse = typeof UpdateTicketResponseSchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type Website = typeof WebsiteSchema.infer

export const ApplicationIdParamsSchema = type('string')
export const CollectionIdParamsSchema = type('string')
export const CollectionsSortParamsSchema = CollectionsSortSchema
export const CommentsSortParamsSchema = CommentsSortSchema
export const ConsumerIdParamsSchema = type('string')
export const CursorParamsSchema = type('string | null')
export const FieldsParamsSchema = type('string | null')
export const IdParamsSchema = type('string')
export const IssuesFilterParamsSchema = IssuesFilterSchema
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const RawParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ServiceIdParamsSchema = type('string')
export const TicketIdParamsSchema = type('string')
export const TicketsSortParamsSchema = TicketsSortSchema

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CreateCommentResponseResponse = {
  content: { 'application/json': { schema: CreateCommentResponseSchema } },
  description: 'Create a Comment',
}
export const CreateTicketResponseResponse = {
  content: { 'application/json': { schema: CreateTicketResponseSchema } },
  description: 'Create a Ticket',
}
export const DeleteCommentResponseResponse = {
  content: { 'application/json': { schema: DeleteCommentResponseSchema } },
  description: 'Delete a Comment',
}
export const DeleteTicketResponseResponse = {
  content: { 'application/json': { schema: DeleteTicketResponseSchema } },
  description: 'Delete a Ticket',
}
export const GetCollectionResponseResponse = {
  content: { 'application/json': { schema: GetCollectionResponseSchema } },
  description: 'Get a Collection',
}
export const GetCollectionTagsResponseResponse = {
  content: { 'application/json': { schema: GetCollectionTagsResponseSchema } },
  description: 'List Tags',
}
export const GetCollectionUserResponseResponse = {
  content: { 'application/json': { schema: GetCollectionUserResponseSchema } },
  description: 'User',
}
export const GetCollectionUsersResponseResponse = {
  content: { 'application/json': { schema: GetCollectionUsersResponseSchema } },
  description: 'Users',
}
export const GetCollectionsResponseResponse = {
  content: { 'application/json': { schema: GetCollectionsResponseSchema } },
  description: 'List Collections',
}
export const GetCommentResponseResponse = {
  content: { 'application/json': { schema: GetCommentResponseSchema } },
  description: 'Get a Comment',
}
export const GetCommentsResponseResponse = {
  content: { 'application/json': { schema: GetCommentsResponseSchema } },
  description: 'List Comments',
}
export const GetTicketResponseResponse = {
  content: { 'application/json': { schema: GetTicketResponseSchema } },
  description: 'Get a Ticket',
}
export const GetTicketsResponseResponse = {
  content: { 'application/json': { schema: GetTicketsResponseSchema } },
  description: 'List Tickets',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: UnprocessableResponseSchema } },
  description: 'Unprocessable',
}
export const UpdateCommentResponseResponse = {
  content: { 'application/json': { schema: UpdateCommentResponseSchema } },
  description: 'Update a Comment',
}
export const UpdateTicketResponseResponse = {
  content: { 'application/json': { schema: UpdateTicketResponseSchema } },
  description: 'Update a Ticket',
}

export const getIssueTrackingCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': CollectionsSortSchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCollectionsResponseSchema['~standard'] },
})

export const getIssueTrackingCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCollectionResponseSchema['~standard'] },
})

export const getIssueTrackingCollectionsCollectionIdTagsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCollectionTagsResponseSchema['~standard'] },
})

export const getIssueTrackingCollectionsCollectionIdTicketsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': TicketsSortSchema,
      'filter?': type({
        'assignee_id?': type('string').describe('Only return tickets assigned to a specific user'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Only return tickets since a specific date'),
        'status?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
          ),
        '+': 'reject',
      }),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTicketsResponseSchema['~standard'] },
})

export const postIssueTrackingCollectionsCollectionIdTicketsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': TicketSchema['~standard'] },
  response: { '~standard': CreateTicketResponseSchema['~standard'] },
})

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string', collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTicketResponseSchema['~standard'] },
})

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string', collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteTicketResponseSchema['~standard'] },
})

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticket_id: 'string', collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': TicketSchema['~standard'] },
  response: { '~standard': UpdateTicketResponseSchema['~standard'] },
})

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string', ticket_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': CommentsSortSchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCommentsResponseSchema['~standard'] },
})

export const postIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler = defineHandler(
  {
    param: { '~standard': type({ collection_id: 'string', ticket_id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      })['~standard'],
    },
    json: { '~standard': CollectionTicketCommentSchema['~standard'] },
    response: { '~standard': CreateCommentResponseSchema['~standard'] },
  },
)

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', collection_id: 'string', ticket_id: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': 'string | null',
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetCommentResponseSchema['~standard'] },
  })

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', collection_id: 'string', ticket_id: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      })['~standard'],
    },
    response: { '~standard': DeleteCommentResponseSchema['~standard'] },
  })

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', collection_id: 'string', ticket_id: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      })['~standard'],
    },
    json: { '~standard': CollectionTicketCommentSchema['~standard'] },
    response: { '~standard': UpdateCommentResponseSchema['~standard'] },
  })

export const getIssueTrackingCollectionsCollectionIdUsersHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCollectionUsersResponseSchema['~standard'] },
})

export const getIssueTrackingCollectionsCollectionIdUsersIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCollectionUserResponseSchema['~standard'] },
})
