import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RowVersionSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  ),
  v.metadata({ examples: ['1-12345'] }),
)

export type RowVersion = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.partial(
  v.strictObject({
    city: v.pipe(
      v.nullable(v.string()),
      v.description('Name of city.'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    contact_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon Musk'] })),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('country code according to ISO 3166-1 alpha-2.'),
      v.metadata({ examples: ['US'] }),
    ),
    county: v.pipe(
      v.nullable(v.string()),
      v.description('Address field that holds a sublocality, such as a county'),
      v.metadata({ examples: ['Santa Clara'] }),
    ),
    email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
    fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['122-111-1111'] })),
    id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123'] })),
    latitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['40.759211'] })),
    line1: v.pipe(
      v.nullable(v.string()),
      v.description('Line 1 of the address e.g. number, street, suite, apt #, etc.'),
      v.metadata({ examples: ['Main street'] }),
    ),
    line2: v.pipe(
      v.nullable(v.string()),
      v.description('Line 2 of the address'),
      v.metadata({ examples: ['apt #'] }),
    ),
    line3: v.pipe(
      v.nullable(v.string()),
      v.description('Line 3 of the address'),
      v.metadata({ examples: ['Suite #'] }),
    ),
    line4: v.pipe(
      v.nullable(v.string()),
      v.description('Line 4 of the address'),
      v.metadata({ examples: ['delivery instructions'] }),
    ),
    longitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-73.984638'] })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })),
    phone_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['111-111-1111'] })),
    postal_code: v.pipe(
      v.nullable(v.string()),
      v.description('Zip code or equivalent.'),
      v.metadata({ examples: ['94104'] }),
    ),
    row_version: RowVersionSchema,
    salutation: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr'] })),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('Name of state'),
      v.metadata({ examples: ['CA'] }),
    ),
    street_number: v.pipe(
      v.nullable(v.string()),
      v.description('Street number'),
      v.metadata({ examples: ['25'] }),
    ),
    string: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
    ),
    type: v.pipe(
      v.picklist(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
    website: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://elonmusk.com'] })),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AssigneeSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('A unique identifier for an object.'),
    v.metadata({ examples: ['12345'] }),
  ),
  username: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Cocoa'], readOnly: true }))),
})

export type Assignee = v.InferOutput<typeof AssigneeSchema>

export const BadRequestResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
        v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestValidationError'] }),
    ),
  }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The date and time when the object was created.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier for an object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const UpdatedAtSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  v.description('The date and time when the object was last updated.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const CollectionSchema = v.strictObject({
  created_at: v.optional(CreatedAtSchema),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Description of the collection'),
      v.metadata({ examples: ['IT Issues'] }),
    ),
  ),
  id: IdSchema,
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the collection'),
      v.metadata({ examples: ['Main IT Issues'] }),
    ),
  ),
  parent_id: v.optional(
    v.pipe(
      v.string(),
      v.description("The collections's parent ID"),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description("The collections's type"),
      v.metadata({ examples: ['Technical'] }),
    ),
  ),
  updated_at: v.optional(UpdatedAtSchema),
})

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionTagSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('A unique identifier for an object.'),
    v.metadata({ examples: ['12345'] }),
  ),
  name: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['User Experience'], readOnly: true })),
  ),
})

export type CollectionTag = v.InferOutput<typeof CollectionTagSchema>

export const CreatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who created the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const CollectionTicketCommentSchema = v.partial(
  v.strictObject({
    body: v.pipe(
      v.string(),
      v.description('Body of the comment'),
      v.metadata({ examples: ['What internet provider do you use?'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    id: IdSchema,
    updated_at: UpdatedAtSchema,
  }),
)

export type CollectionTicketComment = v.InferOutput<typeof CollectionTicketCommentSchema>

export const PhotoUrlSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The URL of the photo of a person.'),
  v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
)

export type PhotoUrl = v.InferOutput<typeof PhotoUrlSchema>

export const CollectionUserSchema = v.partial(
  v.strictObject({
    created_at: CreatedAtSchema,
    email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
    first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
    id: IdSchema,
    last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Elon Musk'] })),
    photo_url: PhotoUrlSchema,
    updated_at: UpdatedAtSchema,
  }),
)

export type CollectionUser = v.InferOutput<typeof CollectionUserSchema>

export const SortDirectionSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'asc'),
  v.description('The direction in which to sort the results'),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const CollectionsSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['name', 'created_at', 'updated_at']),
        v.description('The field on which to sort the Collections'),
        v.metadata({ examples: ['name'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'name', direction: 'desc' }] }),
)

export type CollectionsSort = v.InferOutput<typeof CollectionsSortSchema>

export const CommentsSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['created_at', 'updated_at']),
        v.description('The field on which to sort the Comments'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type CommentsSort = v.InferOutput<typeof CommentsSortSchema>

export const CompanyIdSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The unique identifier of the company.'),
  v.metadata({ examples: ['23456'] }),
)

export type CompanyId = v.InferOutput<typeof CompanyIdSchema>

export const CompanyNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The name of the company.'),
  v.metadata({ examples: ['SpaceX'] }),
)

export type CompanyName = v.InferOutput<typeof CompanyNameSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateCommentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateCommentResponse = v.InferOutput<typeof CreateCommentResponseSchema>

export const CreateTicketResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateTicketResponse = v.InferOutput<typeof CreateTicketResponseSchema>

export const CurrencySchema = v.pipe(
  v.nullable(
    v.picklist([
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
    ]),
  ),
  v.description(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CustomFieldSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('More information about the custom field'),
      v.metadata({ examples: ['Employee Level'] }),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: ['2389328923893298'] })),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the custom field.'),
      v.metadata({ examples: ['employee_level'] }),
    ),
  ),
  value: v.optional(
    v.union([
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Uses Salesforce and Marketo'] })),
      v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
      v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      v.array(v.string()),
    ]),
  ),
})

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const DeleteCommentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteCommentResponse = v.InferOutput<typeof DeleteCommentResponseSchema>

export const DeleteTicketResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteTicketResponse = v.InferOutput<typeof DeleteTicketResponseSchema>

export const UpdatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who last updated the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const DepartmentSchema = v.partial(
  v.strictObject({
    code: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] })),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    description: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['R&D'] })),
    id: IdSchema,
    name: v.pipe(
      v.nullable(v.string()),
      v.description('Department name'),
      v.metadata({ examples: ['R&D'] }),
    ),
    parent_id: v.pipe(
      v.string(),
      v.description('Parent ID'),
      v.metadata({ examples: ['22345'], readOnly: true }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const DescriptionSchema = v.pipe(
  v.nullable(v.string()),
  v.description('A description of the object.'),
  v.metadata({ examples: ['A description'] }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DivisionSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The division the person is currently in. Usually a collection of departments or teams or regions.',
  ),
  v.metadata({ examples: ['Europe'] }),
)

export type Division = v.InferOutput<typeof DivisionSchema>

export const EmailSchema = v.strictObject({
  email: v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    v.metadata({ examples: ['elon@musk.com'] }),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type Email = v.InferOutput<typeof EmailSchema>

export const FirstNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The first name of the person.'),
  v.metadata({ examples: ['Elon'] }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const GenderSchema = v.pipe(
  v.nullable(v.picklist(['male', 'female', 'unisex', 'other', 'not_specified'])),
  v.description('The gender represents the gender identity of a person.'),
  v.metadata({ examples: ['male'] }),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const GetCollectionResponseSchema = v.object({
  data: CollectionSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionResponse = v.InferOutput<typeof GetCollectionResponseSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(
        v.string(),
        v.description('Link to navigate to the current page through the API'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
      ),
      next: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
      ),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
      ),
    }),
  ),
  v.description('Links to navigate to previous or next pages through the API'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the current page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the next page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
            ),
            previous: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the previous page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
            ),
          }),
        ),
        v.description('Cursors to navigate to previous or next pages through the API'),
      ),
      items_on_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items returned in the data property of the response'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.description('Response metadata'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetCollectionTagsResponseSchema = v.object({
  data: v.array(CollectionTagSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionTagsResponse = v.InferOutput<typeof GetCollectionTagsResponseSchema>

export const GetCollectionUserResponseSchema = v.object({
  data: CollectionUserSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionUserResponse = v.InferOutput<typeof GetCollectionUserResponseSchema>

export const GetCollectionUsersResponseSchema = v.object({
  data: v.array(CollectionUserSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionUsersResponse = v.InferOutput<typeof GetCollectionUsersResponseSchema>

export const GetCollectionsResponseSchema = v.object({
  data: v.array(CollectionSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionsResponse = v.InferOutput<typeof GetCollectionsResponseSchema>

export const GetCommentResponseSchema = v.object({
  data: CollectionTicketCommentSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCommentResponse = v.InferOutput<typeof GetCommentResponseSchema>

export const GetCommentsResponseSchema = v.object({
  data: v.array(CollectionTicketCommentSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCommentsResponse = v.InferOutput<typeof GetCommentsResponseSchema>

export const TicketSchema = v.strictObject({
  assignees: v.optional(v.array(AssigneeSchema)),
  collection_id: v.optional(
    v.pipe(
      v.string(),
      v.description("The ticket's collection ID"),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the ticket was completed'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
      ),
      v.metadata({ examples: ['I am facing issues with my internet connection'] }),
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Due date of the ticket'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
    ),
  ),
  id: IdSchema,
  parent_id: v.optional(
    v.pipe(
      v.string(),
      v.description("The ticket's parent ID"),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.picklist(['low', 'normal', 'high', 'urgent']),
      v.description('Priority of the ticket'),
      v.metadata({ examples: ['high'] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
      ),
      v.metadata({ examples: ['open'] }),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.string(),
      v.description('Subject of the ticket'),
      v.metadata({ examples: ['Technical Support Request'] }),
    ),
  ),
  tags: v.optional(v.array(CollectionTagSchema)),
  type: v.optional(
    v.pipe(v.string(), v.description("The ticket's type"), v.metadata({ examples: ['Technical'] })),
  ),
  updated_at: v.optional(UpdatedAtSchema),
})

export type Ticket = v.InferOutput<typeof TicketSchema>

export const GetTicketResponseSchema = v.object({
  data: TicketSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['sage-hr'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTicketResponse = v.InferOutput<typeof GetTicketResponseSchema>

export const GetTicketsResponseSchema = v.object({
  data: v.array(TicketSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['jira'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTicketsResponse = v.InferOutput<typeof GetTicketsResponseSchema>

export const IssueTrackingEventTypeSchema = v.picklist([
  '*',
  'issue-tracking.ticket.created',
  'issue-tracking.ticket.updated',
  'issue-tracking.ticket.deleted',
])

export type IssueTrackingEventType = v.InferOutput<typeof IssueTrackingEventTypeSchema>

export const IssueTrackingWebhookEventSchema = v.intersect([
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description("The service provider's ID of the entity that triggered this event"),
        v.metadata({ examples: ['123456ASDF'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('The type entity that triggered this event'),
        v.metadata({ examples: ['Company'] }),
      ),
      entity_url: v.pipe(
        v.string(),
        v.description('The url to retrieve entity detail.'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Unique reference to this request event'),
        v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
      ),
      execution_attempt: v.pipe(
        v.number(),
        v.description('The current count this request event has been attempted'),
        v.metadata({ examples: [2] }),
      ),
      occurred_at: v.pipe(
        v.string(),
        v.description('ISO Datetime for when the original event occurred'),
        v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('Service provider identifier'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
  ),
  v.partial(v.object({ event_type: IssueTrackingEventTypeSchema })),
])

export type IssueTrackingWebhookEvent = v.InferOutput<typeof IssueTrackingWebhookEventSchema>

export const IssuesFilterSchema = v.pipe(
  v.strictObject({
    assignee_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Only return tickets assigned to a specific user'),
        v.metadata({ examples: ['2332bd9c2eaaa5dcfa14721c'] }),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Only return tickets since a specific date'),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
      ),
    ),
    status: v.pipe(
      v.optional(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        [],
      ),
      v.description(
        'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
      ),
      v.metadata({ examples: [['closed']] }),
    ),
  }),
  v.metadata({ examples: [{ status: ['open'] }] }),
)

export type IssuesFilter = v.InferOutput<typeof IssuesFilterSchema>

export const LanguageSchema = v.pipe(
  v.nullable(v.string()),
  v.description('language code according to ISO 639-1. For the United States - EN'),
  v.metadata({ examples: ['EN'] }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LastNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The last name of the person.'),
  v.metadata({ examples: ['Musk'] }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const MiddleNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Middle name of the person.'),
  v.metadata({ examples: ['D.'] }),
)

export type MiddleName = v.InferOutput<typeof MiddleNameSchema>

export const NotFoundResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Found'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unknown Widget'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [404] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['EntityNotFoundError'] }),
    ),
  }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        ),
        v.object({}),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Implemented'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unmapped Attribute'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [501] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['MappingError'] }),
    ),
  }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = v.partial(
  v.looseObject({
    example_downstream_property: v.pipe(
      v.string(),
      v.description(
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
      ),
    ),
  }),
)

export type PassThroughQuery = v.InferOutput<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({ examples: ['You have reached your limit of 2000'] }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Payment Required'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Request Limit Reached'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [402] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestLimitError'] }),
    ),
  }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const PaymentUnitSchema = v.pipe(
  v.picklist(['hour', 'week', 'month', 'year', 'paycheck']),
  v.description('Unit of measurement for employee compensation.'),
  v.metadata({ examples: ['year'] }),
)

export type PaymentUnit = v.InferOutput<typeof PaymentUnitSchema>

export const PhoneNumberSchema = v.strictObject({
  area_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['323'] }))),
  country_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
  extension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['105'] }))),
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  number: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['111-111-1111'] }),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'primary',
        'secondary',
        'home',
        'work',
        'office',
        'mobile',
        'assistant',
        'fax',
        'direct-dial-in',
        'personal',
        'other',
      ]),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const TicketsSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['created_at', 'updated_at']),
        v.description('The field on which to sort the Tickets'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type TicketsSort = v.InferOutput<typeof TicketsSortSchema>

export const TitleSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The job title of the person.'),
  v.metadata({ examples: ['CEO'] }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const TooManyRequestsResponseSchema = v.partial(
  v.object({
    detail: v.partial(v.object({ context: v.string(), error: v.any() })),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      ),
      v.metadata({ examples: ['Too Many Requests'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Connector Rate Limit Error'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [429] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['ConnectorRateLimitError'] }),
    ),
  }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unauthorized'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unauthorized Request'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [401] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['UnauthorizedError'] }),
    ),
  }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestHeadersValidationError'] }),
    ),
  }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unprocessable Entity'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid State'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [422] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['InvalidStateError'] }),
    ),
  }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateCommentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['github'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateCommentResponse = v.InferOutput<typeof UpdateCommentResponseSchema>

export const UpdateTicketResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tickets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['github'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateTicketResponse = v.InferOutput<typeof UpdateTicketResponseSchema>

export const WebsiteSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['http://example.com'] }),
  ),
})

export type Website = v.InferOutput<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = v.string()
export const CollectionIdParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] }))
export const CollectionsSortParamsSchema = CollectionsSortSchema
export const CommentsSortParamsSchema = CommentsSortSchema
export const ConsumerIdParamsSchema = v.string()
export const CursorParamsSchema = v.nullable(v.string())
export const FieldsParamsSchema = v.nullable(v.string())
export const IdParamsSchema = v.string()
export const IssuesFilterParamsSchema = IssuesFilterSchema
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(200),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const ServiceIdParamsSchema = v.string()
export const TicketIdParamsSchema = v.string()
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
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(CollectionsSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCollectionsResponseSchema,
})

export const getIssueTrackingCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCollectionResponseSchema,
})

export const getIssueTrackingCollectionsCollectionIdTagsHandler = defineHandler({
  param: v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCollectionTagsResponseSchema,
})

export const getIssueTrackingCollectionsCollectionIdTicketsHandler = defineHandler({
  param: v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(TicketsSortSchema),
    filter: v.optional(
      v.pipe(
        v.strictObject({
          assignee_id: v.optional(
            v.pipe(
              v.string(),
              v.description('Only return tickets assigned to a specific user'),
              v.metadata({ examples: ['2332bd9c2eaaa5dcfa14721c'] }),
            ),
          ),
          since: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Only return tickets since a specific date'),
              v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
            ),
          ),
          status: v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
              [],
            ),
            v.description(
              'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
            ),
            v.metadata({ examples: [['closed']] }),
          ),
        }),
        v.metadata({ examples: [{ status: ['open'] }] }),
      ),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTicketsResponseSchema,
})

export const postIssueTrackingCollectionsCollectionIdTicketsHandler = defineHandler({
  param: v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: TicketSchema,
  response: CreateTicketResponseSchema,
})

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: v.object({
    ticket_id: v.string(),
    collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTicketResponseSchema,
})

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: v.object({
    ticket_id: v.string(),
    collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteTicketResponseSchema,
})

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: v.object({
    ticket_id: v.string(),
    collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: TicketSchema,
  response: UpdateTicketResponseSchema,
})

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler = defineHandler({
  param: v.object({
    collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
    ticket_id: v.string(),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(CommentsSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCommentsResponseSchema,
})

export const postIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler = defineHandler(
  {
    param: v.object({
      collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      ticket_id: v.string(),
    }),
    query: v.object({
      raw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    header: v.object({
      'x-apideck-consumer-id': v.string(),
      'x-apideck-app-id': v.string(),
      'x-apideck-service-id': v.optional(v.string()),
    }),
    json: CollectionTicketCommentSchema,
    response: CreateCommentResponseSchema,
  },
)

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      ticket_id: v.string(),
    }),
    query: v.object({
      raw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      fields: v.optional(v.nullable(v.string())),
    }),
    header: v.object({
      'x-apideck-consumer-id': v.string(),
      'x-apideck-app-id': v.string(),
      'x-apideck-service-id': v.optional(v.string()),
    }),
    response: GetCommentResponseSchema,
  })

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      ticket_id: v.string(),
    }),
    query: v.object({
      raw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    header: v.object({
      'x-apideck-consumer-id': v.string(),
      'x-apideck-app-id': v.string(),
      'x-apideck-service-id': v.optional(v.string()),
    }),
    response: DeleteCommentResponseSchema,
  })

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: v.object({
      id: v.string(),
      collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      ticket_id: v.string(),
    }),
    query: v.object({
      raw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    header: v.object({
      'x-apideck-consumer-id': v.string(),
      'x-apideck-app-id': v.string(),
      'x-apideck-service-id': v.optional(v.string()),
    }),
    json: CollectionTicketCommentSchema,
    response: UpdateCommentResponseSchema,
  })

export const getIssueTrackingCollectionsCollectionIdUsersHandler = defineHandler({
  param: v.object({ collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })) }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCollectionUsersResponseSchema,
})

export const getIssueTrackingCollectionsCollectionIdUsersIdHandler = defineHandler({
  param: v.object({
    collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
    id: v.string(),
  }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCollectionUserResponseSchema,
})
