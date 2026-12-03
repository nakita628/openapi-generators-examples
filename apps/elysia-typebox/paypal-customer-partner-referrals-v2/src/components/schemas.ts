import { t } from 'elysia'

export const _400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('the value of a field is either too short or too long'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('the value of a field does not conform to the expected format'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_VALUE')),
            description: t.Optional(t.Literal('the value of a field is invalid')),
          },
          { title: 'INVALID_PARAMETER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_ARRAY_LENGTH')),
            description: t.Optional(
              t.Literal('the number of items in an array parameter is too small or too large'),
            ),
          },
          { title: 'INVALID_ARRAY_LENGTH' },
        ),
      ]),
    ),
  ),
})

export const _401Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('AUTHORIZATION_ERROR')),
          description: t.Optional(t.Literal('This API call is not authorized')),
        },
        { title: 'AUTHORIZATION_ERROR' },
      ),
    ),
  ),
})

export const _403Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('PERMISSION_DENIED')),
          description: t.Optional(
            t.Literal(
              'You do not have permission to access or perform operations on this resource.',
            ),
          ),
        },
        { title: 'PERMISSION_DENIED' },
      ),
    ),
  ),
})

export const _422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_NOT_FOUND')),
            description: t.Optional(t.Literal('Account for this Partner ID does not exist.')),
          },
          { title: 'USER_NOT_FOUND' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('ACCOUNT_STATUS_ERROR')),
            description: t.Optional(t.String()),
          },
          { title: 'ACCOUNT_STATUS_ERROR' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('PRODUCT_PPCP_UNAUTHORIZED')),
            description: t.Optional(
              t.Literal('Account has not been configured to use PayPal Complete Payments'),
            ),
          },
          { title: 'PRODUCT_PPCP_UNAUTHORIZED' },
        ),
      ]),
    ),
  ),
})

export const NameSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
    given_name: t.Optional(
      t.String({
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: t.Optional(
      t.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    full_name: t.Optional(
      t.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { title: 'Name', description: 'The name of the party.' },
)

export const PersonNameTypeSchema = t.Literal('LEGAL', {
  title: 'Person name type',
  description: "The person's name type.",
})

export const PersonNameSchema = t.Intersect([
  NameSchema,
  t.Object({ type: t.Optional(PersonNameTypeSchema) }),
  t.Object({}, { title: 'Person name', description: 'The name of the person.' }),
])

export const PersonNameListSchema = t.Array(PersonNameSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'The name of the person.',
})

export const CountryCodeSchema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/docs/api/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const AddressDetailsSchema = t.Object(
  {
    street_number: t.Optional(t.String({ maxLength: 100, description: 'The street number.' })),
    street_name: t.Optional(
      t.String({ maxLength: 100, description: 'The street name. Just `Drury` in `Drury Lane`.' }),
    ),
    street_type: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      }),
    ),
    delivery_service: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The delivery service. Post office box, bag number, or post office name.',
      }),
    ),
    building_name: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      }),
    ),
    sub_building: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      }),
    ),
  },
  {
    title: 'Address Details',
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  },
)

export const AddressPortableSchema = t.Object(
  {
    address_line_1: t.Optional(
      t.String({
        maxLength: 300,
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      }),
    ),
    address_line_2: t.Optional(
      t.String({
        maxLength: 300,
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    address_line_3: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      }),
    ),
    admin_area_2: t.Optional(
      t.String({
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: t.Optional(
      t.String({
        maxLength: 300,
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      }),
    ),
    postal_code: t.Optional(
      t.String({
        maxLength: 60,
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: t.Optional(AddressDetailsSchema),
  },
  {
    title: 'Portable Postal Address (Medium-Grained)',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export const PersonAddressTypeSchema = t.Literal('HOME', {
  title: 'Person address type',
  description: 'The address type under which the provided address is tagged.',
})

export const PersonAddressDetailSchema = t.Intersect([
  AddressPortableSchema,
  t.Object({ type: t.Optional(PersonAddressTypeSchema) }),
  t.Object(
    {},
    {
      title: 'Person address detail',
      description: 'A simple postal address with coarse-grained fields.',
    },
  ),
])

export const PersonAddressDetailListSchema = t.Array(PersonAddressDetailSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'The list of addresses associated with the person.',
})

export const PhoneSchema = t.Object(
  {
    country_code: t.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: t.Optional(
      t.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    title: 'Phone',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const PhoneTypeSchema = t.UnionEnum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'], {
  title: 'Phone Type',
  description: 'The phone type.',
  default: undefined,
})

export const PersonPhoneDetailSchema = t.Intersect([
  PhoneSchema,
  t.Object({ type: t.Optional(PhoneTypeSchema) }),
  t.Object(
    {},
    {
      title: 'Phone details',
      description:
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    },
  ),
])

export const PersonPhoneDetailListSchema = t.Array(PersonPhoneDetailSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'The list of phone numbers associated with the person.',
})

export const DateNoTimeSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export const BirthDetailsSchema = t.Object(
  { date_of_birth: DateNoTimeSchema },
  { title: 'Birth details', description: 'Date of birth data provided by the user' },
)

export const LabelsSchema = t.String({ description: 'A document label.' })

export const LabelsListSchema = t.Array(LabelsSchema, {
  minItems: 1,
  maxItems: 50,
  description:
    'The document labels. A document could be classfied to multiple categories. For example, a bill document can be classfified as `BILL DOCUMENT` and `UTILITY DOCUMENT`.',
})

export const DateTimeSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export const FileReferenceSchema = t.Object(
  {
    id: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The ID of the referenced file.' }),
    ),
    reference_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The reference URL for the file.',
      }),
    ),
    content_type: t.Optional(
      t.String({
        description:
          'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
      }),
    ),
    create_time: t.Optional(DateTimeSchema),
    size: t.Optional(
      t.String({ pattern: '^[0-9]+$', description: 'The size of the file, in bytes.' }),
    ),
  },
  {
    title: 'File Reference',
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or another custom store.',
  },
)

export const FileReferenceListSchema = t.Array(FileReferenceSchema, {
  minItems: 1,
  maxItems: 50,
  description:
    'The files contained in the document. For example, a document could be represented by a front page file and a back page file, etc.',
})

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  },
)

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 10,
  description: 'The HATEOAS links.',
  readOnly: true,
})

export const DocumentSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9A-Z]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The encrypted identifier for the document.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(LabelsListSchema),
    name: t.Optional(
      t.String({
        pattern: '^[0-9A-Za-z_-]+$',
        minLength: 1,
        maxLength: 100,
        description: 'The file name.',
      }),
    ),
    identification_number: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 100,
        description:
          'The number for the document. It is the ID number if the document is `ID CARD`, the passport number if the document is `PASSPORT`, etc.',
      }),
    ),
    issue_date: t.Optional(DateNoTimeSchema),
    expiry_date: t.Optional(DateNoTimeSchema),
    issuing_country_code: t.Optional(CountryCodeSchema),
    files: t.Optional(FileReferenceListSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  { title: 'Document', description: 'The document object.' },
)

export const PersonDocumentTypeSchema = t.UnionEnum(
  [
    'SOCIAL_SECURITY_NUMBER',
    'EMPLOYMENT_IDENTIFICATION_NUMBER',
    'TAX_IDENTIFICATION_NUMBER',
    'PASSPORT_NUMBER',
    'PENSION_FUND_ID',
    'MEDICAL_INSURANCE_ID',
    'CNPJ',
    'CPF',
    'PAN',
    'NATIONAL_ID_CARD',
  ],
  { title: 'Document type', description: 'The type of documents.', default: undefined },
)

export const PersonDocumentSchema = t.Intersect([
  DocumentSchema,
  t.Object({ type: t.Optional(PersonDocumentTypeSchema) }),
  t.Unknown(),
])

export const PersonDocumentListSchema = t.Array(PersonDocumentSchema, {
  minItems: 0,
  maxItems: 20,
  description:
    "A person's or party's related document data collected from the customer. For example SSN, ITIN, or business registration number collected from the user. <blockquote><strong>Note:</strong> This field is not applicable for POST [/v2/customer/partner-referrals](/docs/api/partner-referrals/v2/#partner-referrals_create) API calls.</blockquote>",
})

export const PersonSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9A-Z]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The encrypted party ID.',
        readOnly: true,
      }),
    ),
    names: t.Optional(PersonNameListSchema),
    citizenship: t.Optional(CountryCodeSchema),
    addresses: t.Optional(PersonAddressDetailListSchema),
    phones: t.Optional(PersonPhoneDetailListSchema),
    birth_details: t.Optional(BirthDetailsSchema),
    documents: t.Optional(PersonDocumentListSchema),
  },
  { title: 'Person', description: 'Details of the person or party.' },
)

export const IndividualOwnerTypeSchema = t.Literal('PRIMARY', {
  title: 'Individual owner role type',
  description: 'Role of the person party played in the account.',
})

export const IndividualOwnerSchema = t.Intersect([
  PersonSchema,
  t.Object({ type: t.Optional(IndividualOwnerTypeSchema) }),
  t.Unknown(),
])

export const IndividualOwnerListSchema = t.Array(IndividualOwnerSchema, {
  minItems: 0,
  maxItems: 2,
  description:
    'List of owners in the account. There should be only one primary account owner which is mentioned in their role_type.',
})

export const BusinessTypeSchema = t.UnionEnum(
  [
    'ANY_OTHER_BUSINESS_ENTITY',
    'ASSOCIATION',
    'CORPORATION',
    'GENERAL_PARTNERSHIP',
    'GOVERNMENT',
    'INDIVIDUAL',
    'LIMITED_LIABILITY_PARTNERSHIP',
    'LIMITED_LIABILITY_PROPRIETORS',
    'LIMITED_LIABILITY_PRIVATE_CORPORATION',
    'LIMITED_PARTNERSHIP',
    'LIMITED_PARTNERSHIP_PRIVATE_CORPORATION',
    'NONPROFIT',
    'ONLY_BUY_OR_SEND_MONEY',
    'OTHER_CORPORATE_BODY',
    'PARTNERSHIP',
    'PRIVATE_PARTNERSHIP',
    'PROPRIETORSHIP',
    'PROPRIETORSHIP_CRAFTSMAN',
    'PROPRIETORY_COMPANY',
    'PRIVATE_CORPORATION',
    'PUBLIC_COMPANY',
    'PUBLIC_CORPORATION',
    'PUBLIC_PARTNERSHIP',
    'REGISTERED_COOPERATIVE',
  ],
  { title: 'Business type', description: 'The business types classified', default: undefined },
)

export const BusinessSubTypeSchema = t.UnionEnum(
  [
    'ASSO_TYPE_INCORPORATED',
    'ASSO_TYPE_NON_INCORPORATED',
    'GOVT_TYPE_ENTITY',
    'GOVT_TYPE_EMANATION',
    'GOVT_TYPE_ESTD_COMM',
    'GOVT_TYPE_ESTD_FC',
    'GOVT_TYPE_ESTD_ST_TR',
  ],
  {
    title: 'The business sub type.',
    description: 'Sub classification of the business type',
    default: undefined,
  },
)

export const BusinessTypeInfoSchema = t.Object(
  { type: t.Optional(BusinessTypeSchema), subtype: t.Optional(BusinessSubTypeSchema) },
  { title: 'Business type information', description: 'The type and subtype of the business.' },
)

export const BusinessIndustrySchema = t.Object(
  {
    category: t.String({
      pattern: '^\\d+$',
      minLength: 1,
      maxLength: 20,
      description:
        "The customer's business category code. PayPal uses industry standard seller category codes.",
    }),
    mcc_code: t.String({
      pattern: '^\\d+$',
      minLength: 1,
      maxLength: 20,
      description:
        "The customer's business seller category code. PayPal uses industry standard seller category codes.",
    }),
    subcategory: t.String({
      pattern: '^\\d+$',
      minLength: 1,
      maxLength: 20,
      description:
        "The customer's business subcategory code. PayPal uses industry standard seller subcategory codes.",
    }),
  },
  {
    title: 'Business industry',
    description: 'The category, subcategory and MCC code of the business.',
  },
)

export const BusinessNameSchema = t.Object(
  {
    business_name: t.Optional(
      t.String({ maxLength: 300, description: 'Required. The business name of the party.' }),
    ),
  },
  { title: 'Business Name', description: 'The business name of the party.' },
)

export const BusinessNameTypeSchema = t.UnionEnum(['DOING_BUSINESS_AS', 'LEGAL_NAME'], {
  title: 'The business name type.',
  description: 'Business name type',
  default: undefined,
})

export const BusinessNameDetailSchema = t.Intersect([
  BusinessNameSchema,
  t.Object({ type: t.Optional(BusinessNameTypeSchema) }),
  t.Object({}, { title: 'Business name', description: 'Name of the business provided.' }),
])

export const BusinessNameDetailListSchema = t.Array(BusinessNameDetailSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'Name of the business.',
})

export const EmailAddressSchema = t.String({
  pattern: '^.+@[^"\\-].+$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const EmailSchema = t.Object(
  {
    type: t.Literal('CUSTOMER_SERVICE', { description: 'The role of the email address.' }),
    email: EmailAddressSchema,
  },
  {
    title: 'Email of a person orbusiness',
    description: 'An email address at which the person or business can be contacted.',
  },
)

export const EmailListSchema = t.Array(EmailSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'Email addresses of the business.',
})

export const BusinessAddressTypeSchema = t.Literal('WORK', {
  title: 'Business address type',
  description: 'Address type under which the provided address is tagged',
})

export const BusinessAddressDetailSchema = t.Intersect([
  AddressPortableSchema,
  t.Object({ type: t.Optional(BusinessAddressTypeSchema) }),
  t.Object(
    {},
    {
      title: 'Business_address_detail',
      description: 'A simple postal address with coarse-grained fields.',
    },
  ),
])

export const BusinessAddressDetailListSchema = t.Array(BusinessAddressDetailSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'List of addresses associated with the business entity.',
})

export const BusinessPhoneTypeSchema = t.UnionEnum(['CUSTOMER_SERVICE', 'BUSINESS'], {
  title: 'Phone type',
  description: 'The type of phone number provided. For example, home, work, or mobile.',
  default: undefined,
})

export const BusinessPhoneDetailSchema = t.Intersect([
  PhoneSchema,
  t.Object({ type: t.Optional(BusinessPhoneTypeSchema) }),
  t.Object(
    {},
    {
      title: 'Phone details',
      description:
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    },
  ),
])

export const BusinessPhoneDetailListSchema = t.Array(BusinessPhoneDetailSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'List of phone number associated with the business.',
})

export const BusinessDocumentTypeSchema = t.UnionEnum(
  [
    'SOCIAL_SECURITY_NUMBER',
    'EMPLOYMENT_IDENTIFICATION_NUMBER',
    'TAX_IDENTIFICATION_NUMBER',
    'PASSPORT_NUMBER',
    'PENSION_FUND_ID',
    'MEDICAL_INSURANCE_ID',
    'CNPJ',
    'CPF',
    'PAN',
    'BUSINESS_REGISTRATION',
  ],
  { title: 'Document type', description: 'The type of documents.', default: undefined },
)

export const BusinessDocumentSchema = t.Intersect([
  DocumentSchema,
  t.Object({ type: t.Optional(BusinessDocumentTypeSchema) }),
  t.Unknown(),
])

export const BusinessDocumentListSchema = t.Array(BusinessDocumentSchema, {
  minItems: 0,
  maxItems: 20,
  description:
    'Business Party related Document data collected from the customer.. For example SSN, ITIN, Business registration number that were collected from the user.',
})

export const BusinessSchema = t.Object({
  business_type: t.Optional(BusinessTypeInfoSchema),
  business_industry: t.Optional(BusinessIndustrySchema),
  business_incorporation: t.Optional(
    t.Object(
      {
        incorporation_country_code: t.Optional(CountryCodeSchema),
        incorporation_date: t.Optional(DateNoTimeSchema),
      },
      { title: 'Business_incorporation', description: 'Business incorporation information.' },
    ),
  ),
  names: t.Optional(BusinessNameDetailListSchema),
  emails: t.Optional(EmailListSchema),
  website: t.Optional(
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 50,
      description: 'Website of the business.',
    }),
  ),
  addresses: t.Optional(BusinessAddressDetailListSchema),
  phones: t.Optional(BusinessPhoneDetailListSchema),
  documents: t.Optional(BusinessDocumentListSchema),
})

export const PercentageSchema = t.String({
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export const IndividualBeneficialOwnerSchema = t.Intersect([
  PersonSchema,
  t.Object({ percentage_of_ownership: t.Optional(PercentageSchema) }),
  t.Unknown(),
])

export const IndividualBeneficialOwnerListSchema = t.Array(IndividualBeneficialOwnerSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'Individual beneficial owners.',
})

export const BusinessBeneficialOwnerSchema = t.Intersect([
  BusinessSchema,
  t.Object({ percentage_of_ownership: t.Optional(PercentageSchema) }),
  t.Unknown(),
])

export const BusinessBeneficialOwnerListSchema = t.Array(BusinessBeneficialOwnerSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'Business beneficial owners.',
})

export const BeneficialOwnersSchema = t.Object(
  {
    individual_beneficial_owners: t.Optional(IndividualBeneficialOwnerListSchema),
    business_beneficial_owners: t.Optional(BusinessBeneficialOwnerListSchema),
  },
  { title: 'Beneficial_owners', description: 'Beneficial owners of the entity.' },
)

export const CurrencyCodeSchema = t.String({
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
})

export const MoneySchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: t.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    }),
  },
  {
    title: 'Money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export const CurrencyRangeSchema = t.Object(
  { minimum_amount: t.Optional(MoneySchema), maximum_amount: t.Optional(MoneySchema) },
  {
    additionalProperties: false,
    title: 'Currency Range',
    description:
      'The currency range, from the minimum inclusive amount to the maximum inclusive amount.',
  },
)

export const PurposeCodeEnumSchema = t.UnionEnum(
  [
    'P0104',
    'P0301',
    'P0801',
    'P0802',
    'P0803',
    'P0805',
    'P0806',
    'P0902',
    'P1004',
    'P1005',
    'P1006',
    'P1007',
    'P1008',
    'P1009',
  ],
  {
    title: 'Purpose Code',
    description:
      'The purpose code. Required only for India. For more information, see the Reserve Bank Of India web site. Value is:<ul><li><code>P0104</code>. Cross border delivery of goods and services.</li><li><code>P0301</code>. Business related travel purchase.</li><li><code>P0801</code>. Hardware consulting.</li><li><code>P0802</code>. Software consulting.</li><li><code>P0803</code>. Data processing consulting.</li><li><code>P0805</code>. Freelance journalism.</li><li><code>P0806</code>. Other information services.</li><li><code>P0902</code>. Licensing revenues.</li><li><code>P1004</code>. Legal.</li><li><code>P1005</code>. Accounting and tax.</li><li><code>P1006</code>. Business and management consultancy.</li><li><code>P1007</code>. Advertising and market research.</li><li><code>P1008</code>. Research and development.</li><li><code>P1009</code>. Architectural services.</li></ul>',
    default: undefined,
  },
)

export const BusinessEntitySchema = t.Intersect([
  BusinessSchema,
  t.Unknown(),
  t.Object(
    {
      beneficial_owners: t.Optional(BeneficialOwnersSchema),
      annual_sales_volume_range: t.Optional(CurrencyRangeSchema),
      average_monthly_volume_range: t.Optional(CurrencyRangeSchema),
      purpose_code: t.Optional(
        t.Array(PurposeCodeEnumSchema, { description: "The account's purpose code." }),
      ),
      business_description: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 256,
          description: 'The business goals description. For example, a mission statement.',
        }),
      ),
    },
    { description: 'Additional business information section.' },
  ),
  t.Unknown(),
])

export const AccountSchema = t.Object(
  {
    individual_owners: t.Optional(IndividualOwnerListSchema),
    business_entity: t.Optional(BusinessEntitySchema),
  },
  {
    title: 'Account',
    description: 'Common account object to hold the account related details of the customer.',
  },
)

export const IdentifierSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'BANK_CODE',
          'BI_CODE',
          'BRANCH_CODE',
          'ROUTING_NUMBER_1',
          'ROUTING_NUMBER_2',
          'ROUTING_NUMBER_3',
          'SWIFT_CODE',
          'BRANCH_CODE',
          'INTERMEDIARY_SWIFT_CODE',
          'BBAN',
          'BBAN_ENCRYPTED',
          'BBAN_HMAC',
          'AGGREGATOR_YODLEE',
        ],
        { description: 'The bank account ID type.', default: undefined },
      ),
    ),
    value: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-_.+/ =]+',
        minLength: 1,
        maxLength: 125,
        description: 'The value of account identifier.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Bank Account Identifier',
    description: 'The bank account ID. An ID with `ROUTING_NUMBER_1` is required.',
  },
)

export const IdentifierListSchema = t.Array(IdentifierSchema, {
  minItems: 0,
  maxItems: 20,
  description:
    'An array of instrument institute attributes. Used with the account number to uniquely identify the instrument. Value is:<ul><li>For banks with IBAN information, the IBAN number.</li><li>For banks with BBAN information, the BBAN number.</li><li>For banks with both IBAN and BBAN information, the IBAN number.</li></ul>',
})

export const CountryCode2Schema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const MandateSchema = t.Object(
  { accepted: t.Boolean({ description: 'Whether mandate was accepted or not.' }) },
  {
    additionalProperties: false,
    title: 'Mandate',
    description: 'Seller’s consent to operate on this financial instrument.',
  },
)

export const BankSchema = t.Object(
  {
    nick_name: t.Optional(
      t.String({
        pattern: '^[0-9A-Za-z_-]+$',
        minLength: 1,
        maxLength: 50,
        description: "The user-provided short name for the user's bank account.",
      }),
    ),
    account_number: t.String({
      pattern: '\\d+',
      minLength: 1,
      maxLength: 50,
      description: 'The bank account number.',
    }),
    account_type: t.UnionEnum(['CHECKING', 'SAVINGS'], {
      description: 'The type of bank account.',
      default: undefined,
    }),
    currency_code: t.Optional(CurrencyCodeSchema),
    identifiers: t.Optional(IdentifierListSchema),
    branch_location: t.Optional(
      t.Object(
        {
          address_line_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
            }),
          ),
          address_line_2: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The second line of the address. For example, suite or apartment number.',
            }),
          ),
          admin_area_2: t.Optional(
            t.String({
              maxLength: 120,
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: t.Optional(
            t.String({
              maxLength: 300,
              description:
                'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
            }),
          ),
          postal_code: t.Optional(
            t.String({
              maxLength: 60,
              description:
                'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCode2Schema,
        },
        {
          title: 'Portable Postal Address (Medium-Grained)',
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        },
      ),
    ),
    mandate: t.Optional(MandateSchema),
  },
  {
    additionalProperties: false,
    title: 'Bank Account',
    description: 'The bank account information.',
  },
)

export const BankListSchema = t.Array(BankSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'An array of banks attached to this managed account.',
})

export const BillingExperiencePreferenceSchema = t.Object(
  {
    experience_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The ID of the payment web experience profile.',
      }),
    ),
    billing_context_set: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the partner has already displayed the billing context to the seller.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Billing Experience Preference',
    description: 'The preference that customizes the billing experience of the customer.',
  },
)

export const BillingAgreementSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        pattern: '^.+$',
        minLength: 1,
        maxLength: 125,
        description: 'The billing agreement description.',
      }),
    ),
    billing_experience_preference: t.Optional(BillingExperiencePreferenceSchema),
    merchant_custom_data: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 125,
        description: 'The custom data for the billing agreement.',
      }),
    ),
    approval_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 125,
        description: 'The URL to which to redirect seller to accept the billing agreement.',
      }),
    ),
    ec_token: t.Optional(
      t.String({
        pattern: '^[0-9A-Z_-]+$',
        minLength: 1,
        maxLength: 50,
        description: 'The billing agreement token for the agreement.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Billing Agreement',
    description: 'The details of the billing agreement between the partner and a seller.',
  },
)

export const CapabilitiesSchema = t.UnionEnum(
  ['PAYPAL_WALLET_VAULTING_ADVANCED', 'PAY_UPON_INVOICE', 'APPLE_PAY', 'GOOGLE_PAY'],
  {
    title: 'Capability',
    description:
      'Optional capabilities of the selected PayPal product for which the customer is being onboarded.',
    default: undefined,
  },
)

export const CapabilitiesListSchema = t.Array(CapabilitiesSchema, {
  minItems: 1,
  maxItems: 5,
  description:
    'An array of capabilities which the partner wants to enable for the selected products. Supported only when products are specified.',
})

export const ClassicApiIntegrationSchema = t.Object(
  {},
  {
    additionalProperties: false,
    title: 'CLASSIC API integration',
    description: 'The integration details for PayPal CLASSIC endpoints.',
  },
)

export const CurrencyCode2Schema = t.String({
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/docs/api/reference/currency-codes/) that identifies the currency.',
})

export const CurrencyCodeListSchema = t.Array(CurrencyCode2Schema, {
  minItems: 1,
  maxItems: 50,
  description: 'Requested Currencies for a Transfer Method.',
})

export const TransferMethodSchema = t.Object(
  {
    transfer_method_type: t.Optional(
      t.UnionEnum(['BANK_ACCOUNT', 'PAYPAL', 'VENMO', 'WIRE_ACCOUNT'], {
        description: 'Transfer Method type.',
        default: undefined,
      }),
    ),
    currencies: t.Optional(CurrencyCodeListSchema),
  },
  {
    additionalProperties: false,
    title: 'Requested transfer method and currency for a country',
    description: 'Requested transfer method and currency for a country.',
  },
)

export const TransferMethodListSchema = t.Array(TransferMethodSchema, {
  minItems: 1,
  maxItems: 50,
  description: 'Requested transfer method and currency for a country.',
})

export const CountryTransferMethodCurrencySelectionSchema = t.Object(
  {
    country: t.Optional(CountryCodeSchema),
    transfer_methods: t.Optional(TransferMethodListSchema),
  },
  {
    additionalProperties: false,
    title: 'Requested country, transfer method and currency',
    description: 'Requested country, transfer method and currency.',
  },
)

export const CountryTransferMethodCurrencySelectionListSchema = t.Array(
  CountryTransferMethodCurrencySelectionSchema,
  { minItems: 1, maxItems: 50, description: 'Requested country, transfer method and currency.' },
)

export const DefinitionsLinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 1,
  maxItems: 10,
  title: 'Links',
  description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
  readOnly: true,
})

export const CreateReferralDataResponseSchema = t.Object(
  { links: t.Optional(DefinitionsLinkDescriptionListSchema) },
  { title: 'Create Referral Data Response', description: 'The shared referral data.' },
)

export const DependentProcessSchema = t.Unknown()

export const DependentProcessListSchema = t.Array(DependentProcessSchema, {
  minItems: 1,
  maxItems: 5,
  description: 'An array of dependent processes.',
})

export const ErrorLocationSchema = t.UnionEnum(['body', 'path', 'query'], {
  description:
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  default: 'body',
})

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(ErrorLocationSchema),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorLinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const Error400Schema = t.Object(
  {
    name: t.Optional(t.Literal('INVALID_REQUEST')),
    message: t.Optional(
      t.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Bad Request Error',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export const Error401Schema = t.Object(
  {
    name: t.Optional(t.Literal('AUTHENTICATION_FAILURE')),
    message: t.Optional(
      t.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unauthorized Error',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export const Error403Schema = t.Object(
  {
    name: t.Optional(t.Literal('NOT_AUTHORIZED')),
    message: t.Optional(t.Literal('Authorization failed due to insufficient permissions.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not Authorized Error',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export const Error404Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_NOT_FOUND')),
    message: t.Optional(t.Literal('The specified resource does not exist.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not found Error',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export const Error409Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_CONFLICT')),
    message: t.Optional(
      t.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Resource Conflict Error',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export const Error415Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: t.Optional(t.Literal("The server does not support the request payload's media type.")),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unsupported Media Type Error',
    description: "The server does not support the request payload's media type.",
  },
)

export const Error422Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNPROCESSABLE_ENTITY')),
    message: t.Optional(
      t.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unprocessable Entity Error',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export const Error500Schema = t.Object(
  {
    name: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
    message: t.Optional(t.Literal('An internal server error occurred.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'INTERNAL_SERVER_ERROR',
      message: 'An internal server error occurred.',
      debug_id: '90957fca61718',
      links: [
        {
          href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
          rel: 'information_link',
        },
      ],
    },
    title: 'Internal Server Error',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  },
)

export const Error503Schema = t.Object(
  {
    name: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
    message: t.Optional(t.Literal('Service Unavailable.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
    title: 'Service Unavailable Error',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  },
)

export const ErrorDefaultSchema = t.Union(
  [
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ],
  { description: 'The default error response.' },
)

export const FinancialInstrumentsSchema = t.Object(
  { banks: t.Optional(BankListSchema) },
  {
    additionalProperties: false,
    title: 'Financial instrument.',
    description: 'Financial instruments attached to this account.',
  },
)

export const RestEndpointFeaturesEnumSchema = t.UnionEnum(
  [
    'PAYOUTS',
    'PAYMENT',
    'REFUND',
    'FUTURE_PAYMENT',
    'DIRECT_PAYMENT',
    'PARTNER_FEE',
    'DELAY_FUNDS_DISBURSEMENT',
    'READ_SELLER_DISPUTE',
    'UPDATE_SELLER_DISPUTE',
    'ADVANCED_TRANSACTIONS_SEARCH',
    'SWEEP_FUNDS_EXTERNAL_SINK',
    'ACCESS_MERCHANT_INFORMATION',
    'TRACKING_SHIPMENT_READWRITE',
    'INVOICE_READ_WRITE',
    'DISPUTE_READ_BUYER',
    'UPDATE_CUSTOMER_DISPUTES',
    'VAULT',
    'BILLING_AGREEMENT',
    'WITHDRAWALS',
    'LINKED_FINANCIAL_INSTRUMENTS',
    'USER_PROFILE',
    'TRANSACTION_RISK_DATA',
    'PAYPAL_BALANCE',
    'EXCHANGE_CURRENCY',
  ],
  { title: 'REST Endpoint Features', description: 'The REST endpoint.', default: undefined },
)

export const RestEndpointFeaturesEnumListSchema = t.Array(RestEndpointFeaturesEnumSchema, {
  description:
    'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
})

export const FirstPartyDetailsSchema = t.Object(
  {
    features: RestEndpointFeaturesEnumListSchema,
    seller_nonce: t.String({
      pattern: '^[a-zA-Z0-9-_:]+$',
      minLength: 44,
      maxLength: 128,
      description:
        'S256 - The code verifier must be high-entropy cryptographic random string with a byte length of 43-128 range.',
    }),
  },
  {
    title: 'REST First-Party Details',
    description: 'The integration details for PayPal first party REST endpoints.',
  },
)

export const RestApiIntegrationRestEndpointFeaturesEnumListSchema = t.Array(
  RestEndpointFeaturesEnumSchema,
  {
    minItems: 0,
    maxItems: 20,
    description:
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  },
)

export const SignupModeSchema = t.Literal('VERIFY_WITH_PAYPAL', {
  title: 'Signup Mode',
  description: 'Signup Mode to be used for sellers for third party integration.',
})

export const ThirdPartyDetailsSchema = t.Object(
  {
    features: t.Optional(RestApiIntegrationRestEndpointFeaturesEnumListSchema),
    signup_mode: t.Optional(SignupModeSchema),
    organization: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The organization to which the account will belong in the partner’s hierarchy, as a path.',
      }),
    ),
  },
  {
    title: 'REST Third-Party Details',
    description: 'The integration details for PayPal REST endpoints.',
  },
)

export const RestApiIntegrationSchema = t.Object(
  {
    integration_method: t.Optional(
      t.UnionEnum(['BRAINTREE', 'PAYPAL', 'SDK'], {
        description: 'The REST-credential integration method.',
        default: 'PAYPAL',
      }),
    ),
    integration_type: t.UnionEnum(['FIRST_PARTY', 'THIRD_PARTY'], {
      title: 'Integration Type',
      description:
        'The type of REST-endpoint integration. To integrate with Braintree v.zero for PayPal REST endpoints, specify `third_party_details`.',
      default: undefined,
    }),
    first_party_details: t.Optional(FirstPartyDetailsSchema),
    third_party_details: t.Optional(ThirdPartyDetailsSchema),
  },
  {
    title: 'REST API Integration',
    description: 'The integration details for PayPal REST endpoints.',
  },
)

export const IntegrationDetailsSchema = t.Object(
  {
    classic_api_integration: t.Optional(ClassicApiIntegrationSchema),
    rest_api_integration: t.Optional(RestApiIntegrationSchema),
  },
  {
    title: 'Integration Details',
    description:
      'The integration details for the partner and customer relationship. Required if `operation` is `API_INTEGRATION`.',
  },
)

export const LanguageSchema = t.String({
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
})

export const LegalConsentSchema = t.Object(
  {
    type: t.Literal('SHARE_DATA_CONSENT', {
      description:
        "The type of consent. `SHARE_DATA_CONSENT` gives consent to you to share your customer's data with PayPal.",
    }),
    granted: t.Boolean({
      description:
        'Indicates whether the customer agreed to share this type of data. To give consent, specify `true`. To withhold consent, specify `false`.',
    }),
  },
  { title: 'Legal Consent', description: 'The customer-provided consent.' },
)

export const LegalConsentListSchema = t.Array(LegalConsentSchema, {
  minItems: 1,
  maxItems: 5,
  description:
    'An array of all consents that the partner has received from this seller. If `SHARE_DATA_CONSENT` is not granted, PayPal does not store customer data.',
})

export const OfflineOnboardingPreferenceSchema = t.Object(
  {},
  {
    title: 'Offline Oboarding Preference',
    description: 'The preference details for offline onboarding without UI.',
  },
)

export const OperationSchema = t.Object(
  {
    operation: t.UnionEnum(
      [
        'API_INTEGRATION',
        'BANK_ADDITION',
        'BILLING_AGREEMENT',
        'CONTEXTUAL_MARKETING_CONSENT',
        'OFFLINE_ONBOARDING',
        'SALESFORCE_REFERRAL',
      ],
      {
        description:
          'The operation to enable for the customer. To enable the collection of the API permissions that you require to integrate with the customer, specify `API_INTEGRATION`. `BANK_ADDITION` is supported only for the US.',
        default: undefined,
      },
    ),
    api_integration_preference: t.Optional(IntegrationDetailsSchema),
    offline_onboarding_preference: t.Optional(OfflineOnboardingPreferenceSchema),
    billing_agreement: t.Optional(BillingAgreementSchema),
  },
  { title: 'Operation', description: 'The required operation to share data.' },
)

export const OperationListSchema = t.Array(OperationSchema, {
  minItems: 1,
  maxItems: 5,
  description: 'An array of operations to perform for the customer while they share their data.',
})

export const PartnerConfigOverrideSchema = t.Object(
  {
    return_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 127,
        description:
          'The URL to which to redirect the customer upon completion of the onboarding process.',
      }),
    ),
    return_url_description: t.Optional(
      t.String({
        pattern: '^.+$',
        minLength: 1,
        maxLength: 127,
        description: 'The description of the return URL.',
      }),
    ),
    show_add_credit_card: t.Optional(
      t.Boolean({ description: 'Indicates whether to show an add credit card page.' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Partner Configuration Override',
    description:
      "The preference to customize the web experience of the customer by overriding that is set at the Partner's Account.",
  },
)

export const PayoutAttributesSchema = t.Object(
  {
    marketplace: t.Optional(
      t.Boolean({
        description:
          'If `true`, specifies that the merchant or platform is offering goods or services on behalf of 3rd party sellers.',
      }),
    ),
    kyc_required: t.Optional(
      t.Boolean({ description: 'If `true`, specifies that the Kyc is required for the merchant.' }),
    ),
    country_transfer_method_currency_selection: t.Optional(
      CountryTransferMethodCurrencySelectionListSchema,
    ),
  },
  {
    additionalProperties: false,
    title: 'Payout Attributes',
    description: 'Payout specific attributes.',
  },
)

export const ProductSchema = t.UnionEnum(
  [
    'ALIPAY',
    'BANCONTACT',
    'BLIK',
    'EPS',
    'PPCP',
    'EXPRESS_CHECKOUT',
    'PAYMENT_METHODS',
    'ADVANCED_VAULTING',
    'IDEAL',
    'MB_WAY',
    'MULTIBANCO',
    'PAYPAL_COMMERCE_PLATFORM_BUSINESS',
    'PPPLUS',
    'PRZELEWY24',
    'SATISPAY',
    'TRUSTLY',
    'WECHAT_PAY',
    'WEBSITE_PAYMENT_PRO',
    'ZETTLE',
    'PAYPAL_COMMERCE_PLATFORM_BUSINESS',
    'HYPERWALLET_PAYOUTS',
  ],
  {
    title: 'Product Name',
    description: 'The PayPal product for which the customer is onboarded.',
    default: undefined,
  },
)

export const ProductListSchema = t.Array(ProductSchema, {
  minItems: 1,
  maxItems: 5,
  description: 'An array of PayPal products to which the partner wants to onboard the customer.',
})

export const ReferralDataSchema = t.Intersect(
  [
    AccountSchema,
    t.Object({
      email: t.Optional(EmailAddressSchema),
      preferred_language_code: t.Optional(LanguageSchema),
      tracking_id: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 127,
          description:
            "The partner's unique identifier for this customer in their system which can be used to track user in PayPal.",
        }),
      ),
      partner_config_override: t.Optional(PartnerConfigOverrideSchema),
      financial_instruments: t.Optional(FinancialInstrumentsSchema),
      operations: t.Optional(OperationListSchema),
      products: t.Optional(ProductListSchema),
      capabilities: t.Optional(CapabilitiesListSchema),
      outside_process_dependencies: t.Optional(DependentProcessListSchema),
      legal_consents: t.Optional(LegalConsentListSchema),
      payout_attributes: t.Optional(PayoutAttributesSchema),
      legal_country_code: t.Optional(CountryCodeSchema),
    }),
  ],
  {
    title: 'Customer Data',
    description: "The customer's referral data that partners share with PayPal.",
  },
)

export const ReferralDataResponseDefinitionsLinkDescriptionListSchema = t.Array(
  LinkDescriptionSchema,
  {
    minItems: 0,
    maxItems: 2,
    title: 'Links',
    description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    readOnly: true,
  },
)

export const ReferralDataResponseSchema = t.Object(
  {
    partner_referral_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[A-Za-z0-9+/=]+$',
        minLength: 1,
        maxLength: 255,
        description: "The ID to access the customer's data shared by the partner with PayPal.",
        readOnly: true,
      }),
    ),
    submitter_payer_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9A-Z]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The payer ID of the partner who shared the referral data.',
        readOnly: true,
      }),
    ),
    submitter_client_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 255,
        description:
          'The client ID of the partner who shared the referral data. This cliend ID will be returned only when the caller is determined as an internal partner, which means the scope of the caller\'s security context only have "https://uri.paypal.com/services/customer/partner-referrals", For more information, see <a href="https://github.paypal.com/Customers-R/partnselleronbnodeserv/blob/b0a631c43e80a4dd43d34c01f479c272b3287796/src/helpers/securityContextHelpers.js#L143">Api Actor type in Typhoon service</a>.',
        readOnly: true,
      }),
    ),
    referral_data: t.Optional(ReferralDataSchema),
    links: t.Optional(ReferralDataResponseDefinitionsLinkDescriptionListSchema),
  },
  { title: 'Referral Data Response', description: 'The share referral data response.' },
)
