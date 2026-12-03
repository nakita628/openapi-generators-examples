import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const _400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type({
            'issue?': "'INVALID_STRING_LENGTH'",
            'description?': "'the value of a field is either too short or too long'",
          }),
        ).or(
          type({
            'issue?': "'INVALID_PARAMETER_SYNTAX'",
            'description?': "'the value of a field does not conform to the expected format'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_PARAMETER_VALUE'",
          'description?': "'the value of a field is invalid'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_ARRAY_LENGTH'",
        'description?': "'the number of items in an array parameter is too small or too large'",
      }),
    ),
  ).array(),
}).configure({ ref: '400' })

export type _400 = typeof _400Schema.infer

export const _401Schema = type({
  'details?': type(
    type({
      'issue?': "'AUTHORIZATION_ERROR'",
      'description?': "'This API call is not authorized'",
    }),
  ).array(),
}).configure({ ref: '401' })

export type _401 = typeof _401Schema.infer

export const _403Schema = type({
  'details?': type(
    type({
      'issue?': "'PERMISSION_DENIED'",
      'description?':
        "'You do not have permission to access or perform operations on this resource.'",
    }),
  ).array(),
}).configure({ ref: '403' })

export type _403 = typeof _403Schema.infer

export const _422Schema = type({
  'details?': type(
    type(
      type(
        type({
          'issue?': "'USER_NOT_FOUND'",
          'description?': "'Account for this Partner ID does not exist.'",
        }),
      ).or(type({ 'issue?': "'ACCOUNT_STATUS_ERROR'", 'description?': 'string' })),
    ).or(
      type({
        'issue?': "'PRODUCT_PPCP_UNAUTHORIZED'",
        'description?': "'Account has not been configured to use PayPal Complete Payments'",
      }),
    ),
  ).array(),
}).configure({ ref: '422' })

export type _422 = typeof _422Schema.infer

export const NameSchema = type({
  'prefix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The prefix, or title, to the party's name."),
  'given_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("When the party is a person, the party's given, or first, name."),
  'surname?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    ),
  'middle_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    ),
  'suffix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The suffix for the party's name."),
  'full_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("When the party is a person, the party's full name."),
})
  .describe('The name of the party.')
  .configure({ ref: 'name' })

export type Name = typeof NameSchema.infer

export const PersonNameTypeSchema = type("'LEGAL'")
  .describe("The person's name type.")
  .configure({ ref: 'person_name_type' })

export type PersonNameType = typeof PersonNameTypeSchema.infer

export const PersonNameSchema = type(
  type(NameSchema).and(
    type({
      'type?': PersonNameTypeSchema.describe(
        'The type of name. Currently supported values are: `LEGAL`.',
      ),
    }),
  ),
)
  .and(type({ type: 'unknown' }).describe('The name of the person.'))
  .configure({ ref: 'person_name' })

export type PersonName = typeof PersonNameSchema.infer

export const PersonNameListSchema = type(type(PersonNameSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('The name of the person.')
  .configure({ ref: 'person_name_list' })

export type PersonNameList = typeof PersonNameListSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/docs/api/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )
  .configure({ ref: 'country_code' })

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressDetailsSchema = type({
  'street_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street number.'),
  'street_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street name. Just `Drury` in `Drury Lane`.'),
  'street_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street type. For example, avenue, boulevard, road, or expressway.'),
  'delivery_service?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The delivery service. Post office box, bag number, or post office name.'),
  'building_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
    ),
  'sub_building?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
    ),
})
  .describe(
    'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  )
  .configure({ ref: 'address_details' })

export type AddressDetails = typeof AddressDetailsSchema.infer

export const AddressPortableSchema = type({
  'address_line_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
    ),
  'address_line_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The second line of the address. For example, suite or apartment number.'),
  'address_line_3?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
    ),
  'admin_area_4?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
    ),
  'admin_area_3?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
    ),
  'admin_area_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
  'admin_area_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
    ),
  'postal_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    ),
  country_code: CountryCodeSchema,
  'address_details?': AddressDetailsSchema,
})
  .describe(
    'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  )
  .configure({ ref: 'address_portable' })

export type AddressPortable = typeof AddressPortableSchema.infer

export const PersonAddressTypeSchema = type("'HOME'")
  .describe('The address type under which the provided address is tagged.')
  .configure({ ref: 'person_address_type' })

export type PersonAddressType = typeof PersonAddressTypeSchema.infer

export const PersonAddressDetailSchema = type(
  type(AddressPortableSchema).and(
    type({
      'type?': PersonAddressTypeSchema.describe('The address type under which this is classified.'),
    }),
  ),
)
  .and(type({ type: 'unknown' }).describe('A simple postal address with coarse-grained fields.'))
  .configure({ ref: 'person_address_detail' })

export type PersonAddressDetail = typeof PersonAddressDetailSchema.infer

export const PersonAddressDetailListSchema = type(type(PersonAddressDetailSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('The list of addresses associated with the person.')
  .configure({ ref: 'person_address_detail_list' })

export type PersonAddressDetailList = typeof PersonAddressDetailListSchema.infer

export const PhoneSchema = type({
  country_code: type('string')
    .and(/^[0-9]{1,3}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  national_number: type('string')
    .and(/^[0-9]{1,14}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  'extension_number?': type('string')
    .and(/^[0-9]{1,15}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The extension number.'),
})
  .describe(
    'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  )
  .configure({ ref: 'phone' })

export type Phone = typeof PhoneSchema.infer

export const PhoneTypeSchema = type("'FAX' | 'HOME' | 'MOBILE' | 'OTHER' | 'PAGER'")
  .describe('The phone type.')
  .configure({ ref: 'phone_type' })

export type PhoneType = typeof PhoneTypeSchema.infer

export const PersonPhoneDetailSchema = type(
  type(PhoneSchema).and(
    type({
      'type?': PhoneTypeSchema.describe(
        'The type of phone number provided. For example, home, work, or mobile.',
      ),
    }),
  ),
)
  .and(
    type({ type: 'unknown' }).describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  )
  .configure({ ref: 'person_phone_detail' })

export type PersonPhoneDetail = typeof PersonPhoneDetailSchema.infer

export const PersonPhoneDetailListSchema = type(type(PersonPhoneDetailSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('The list of phone numbers associated with the person.')
  .configure({ ref: 'person_phone_detail_list' })

export type PersonPhoneDetailList = typeof PersonPhoneDetailListSchema.infer

export const DateNoTimeSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
  .describe(
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  )
  .configure({ ref: 'date_no_time' })

export type DateNoTime = typeof DateNoTimeSchema.infer

export const BirthDetailsSchema = type({
  date_of_birth: DateNoTimeSchema.describe(
    'date of birth, fomrat [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
})
  .describe('Date of birth data provided by the user')
  .configure({ ref: 'birth_details' })

export type BirthDetails = typeof BirthDetailsSchema.infer

export const LabelsSchema = type('string')
  .describe('A document label.')
  .configure({ ref: 'labels' })

export type Labels = typeof LabelsSchema.infer

export const LabelsListSchema = type(type(LabelsSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe(
    'The document labels. A document could be classfied to multiple categories. For example, a bill document can be classfified as `BILL DOCUMENT` and `UTILITY DOCUMENT`.',
  )
  .configure({ ref: 'labels_list' })

export type LabelsList = typeof LabelsListSchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )
  .configure({ ref: 'date_time' })

export type DateTime = typeof DateTimeSchema.infer

export const FileReferenceSchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID of the referenced file.'),
  'reference_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The reference URL for the file.'),
  'content_type?': type('string').describe(
    'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
  ),
  'create_time?': DateTimeSchema.describe(
    'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'size?': type('string')
    .and(/^[0-9]+$/)
    .describe('The size of the file, in bytes.'),
})
  .describe(
    'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or another custom store.',
  )
  .configure({ ref: 'file_reference' })

export type FileReference = typeof FileReferenceSchema.infer

export const FileReferenceListSchema = type(type(FileReferenceSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe(
    'The files contained in the document. For example, a document could be represented by a front page file and a back page file, etc.',
  )
  .configure({ ref: 'file_reference_list' })

export type FileReferenceList = typeof FileReferenceListSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
})
  .describe(
    'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  )
  .configure({ ref: 'link_description' })

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const LinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('The HATEOAS links.')
  .configure({ ref: 'link_description_list' })

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const DocumentSchema = type({
  'id?': type('string')
    .and(/^[0-9A-Z]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The encrypted identifier for the document.'),
  'labels?': LabelsListSchema,
  'name?': type('string')
    .and(/^[0-9A-Za-z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The file name.'),
  'identification_number?': type('string')
    .and(/^[a-zA-Z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The number for the document. It is the ID number if the document is `ID CARD`, the passport number if the document is `PASSPORT`, etc.',
    ),
  'issue_date?': DateNoTimeSchema.describe('The issue date of the document.'),
  'expiry_date?': DateNoTimeSchema.describe('The expire data of the document.'),
  'issuing_country_code?': CountryCodeSchema.describe('The country code of the document.'),
  'files?': FileReferenceListSchema,
  'links?': LinkDescriptionListSchema,
})
  .describe('The document object.')
  .configure({ ref: 'document' })

export type Document = typeof DocumentSchema.infer

export const PersonDocumentTypeSchema = type(
  "'SOCIAL_SECURITY_NUMBER' | 'EMPLOYMENT_IDENTIFICATION_NUMBER' | 'TAX_IDENTIFICATION_NUMBER' | 'PASSPORT_NUMBER' | 'PENSION_FUND_ID' | 'MEDICAL_INSURANCE_ID' | 'CNPJ' | 'CPF' | 'PAN' | 'NATIONAL_ID_CARD'",
)
  .describe('The type of documents.')
  .configure({ ref: 'person_document_type' })

export type PersonDocumentType = typeof PersonDocumentTypeSchema.infer

export const PersonDocumentSchema = type(
  type(DocumentSchema).and(
    type({
      'type?': PersonDocumentTypeSchema.describe(
        'The actual type of the document. It could be `ID_CARD`, `PASSPORT`, etc.',
      ),
    }),
  ),
)
  .and(type('unknown').describe('The documents associated with the person.'))
  .configure({ ref: 'person_document' })

export type PersonDocument = typeof PersonDocumentSchema.infer

export const PersonDocumentListSchema = type(type(PersonDocumentSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .describe(
    "A person's or party's related document data collected from the customer. For example SSN, ITIN, or business registration number collected from the user. <blockquote><strong>Note:</strong> This field is not applicable for POST [/v2/customer/partner-referrals](/docs/api/partner-referrals/v2/#partner-referrals_create) API calls.</blockquote>",
  )
  .configure({ ref: 'person_document_list' })

export type PersonDocumentList = typeof PersonDocumentListSchema.infer

export const PersonSchema = type({
  'id?': type('string')
    .and(/^[0-9A-Z]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The encrypted party ID.'),
  'names?': PersonNameListSchema,
  'citizenship?': CountryCodeSchema.describe('The citizenship country code of the person.'),
  'addresses?': PersonAddressDetailListSchema,
  'phones?': PersonPhoneDetailListSchema,
  'birth_details?': BirthDetailsSchema.describe("The person's birth details."),
  'documents?': PersonDocumentListSchema,
})
  .describe('Details of the person or party.')
  .configure({ ref: 'person' })

export type Person = typeof PersonSchema.infer

export const IndividualOwnerTypeSchema = type("'PRIMARY'")
  .describe('Role of the person party played in the account.')
  .configure({ ref: 'individual_owner_type' })

export type IndividualOwnerType = typeof IndividualOwnerTypeSchema.infer

export const IndividualOwnerSchema = type(
  type(PersonSchema).and(
    type({
      'type?': IndividualOwnerTypeSchema.describe(
        'The actual role of this user on the account, PRIMARY/SECONDARY.',
      ),
    }),
  ),
)
  .and(type('unknown').describe('The individual owner of the account.'))
  .configure({ ref: 'individual_owner' })

export type IndividualOwner = typeof IndividualOwnerSchema.infer

export const IndividualOwnerListSchema = type(type(IndividualOwnerSchema).array())
  .and(type('0 <= unknown[] <= 2'))
  .describe(
    'List of owners in the account. There should be only one primary account owner which is mentioned in their role_type.',
  )
  .configure({ ref: 'individual_owner_list' })

export type IndividualOwnerList = typeof IndividualOwnerListSchema.infer

export const BusinessTypeSchema = type
  .enumerated(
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
  )
  .describe('The business types classified')
  .configure({ ref: 'business_type' })

export type BusinessType = typeof BusinessTypeSchema.infer

export const BusinessSubTypeSchema = type(
  "'ASSO_TYPE_INCORPORATED' | 'ASSO_TYPE_NON_INCORPORATED' | 'GOVT_TYPE_ENTITY' | 'GOVT_TYPE_EMANATION' | 'GOVT_TYPE_ESTD_COMM' | 'GOVT_TYPE_ESTD_FC' | 'GOVT_TYPE_ESTD_ST_TR'",
)
  .describe('Sub classification of the business type')
  .configure({ ref: 'business_sub_type' })

export type BusinessSubType = typeof BusinessSubTypeSchema.infer

export const BusinessTypeInfoSchema = type({
  'type?': BusinessTypeSchema.describe(
    'Type of business entity like corporation, sole prop, governmental.',
  ),
  'subtype?': BusinessSubTypeSchema.describe('The sub classification of the business type.'),
})
  .describe('The type and subtype of the business.')
  .configure({ ref: 'business_type_info' })

export type BusinessTypeInfo = typeof BusinessTypeInfoSchema.infer

export const BusinessIndustrySchema = type({
  category: type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The customer's business category code. PayPal uses industry standard seller category codes.",
    ),
  mcc_code: type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The customer's business seller category code. PayPal uses industry standard seller category codes.",
    ),
  subcategory: type('string')
    .and(/^\d+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The customer's business subcategory code. PayPal uses industry standard seller subcategory codes.",
    ),
})
  .describe('The category, subcategory and MCC code of the business.')
  .configure({ ref: 'business_industry' })

export type BusinessIndustry = typeof BusinessIndustrySchema.infer

export const BusinessNameSchema = type({
  'business_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Required. The business name of the party.'),
})
  .describe('The business name of the party.')
  .configure({ ref: 'business_name' })

export type BusinessName = typeof BusinessNameSchema.infer

export const BusinessNameTypeSchema = type("'DOING_BUSINESS_AS' | 'LEGAL_NAME'")
  .describe('Business name type')
  .configure({ ref: 'business_name_type' })

export type BusinessNameType = typeof BusinessNameTypeSchema.infer

export const BusinessNameDetailSchema = type(
  type(BusinessNameSchema).and(
    type({
      'type?': BusinessNameTypeSchema.describe(
        'The type of business name. For example, trading name.',
      ),
    }),
  ),
)
  .and(type({ type: 'unknown' }).describe('Name of the business provided.'))
  .configure({ ref: 'business_name_detail' })

export type BusinessNameDetail = typeof BusinessNameDetailSchema.infer

export const BusinessNameDetailListSchema = type(type(BusinessNameDetailSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('Name of the business.')
  .configure({ ref: 'business_name_detail_list' })

export type BusinessNameDetailList = typeof BusinessNameDetailListSchema.infer

export const EmailAddressSchema = type('string')
  .and(/^.+@[^"\-].+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )
  .configure({ ref: 'email_address' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const EmailSchema = type({
  type: type("'CUSTOMER_SERVICE'").describe('The role of the email address.'),
  email: EmailAddressSchema,
})
  .describe('An email address at which the person or business can be contacted.')
  .configure({ ref: 'email' })

export type Email = typeof EmailSchema.infer

export const EmailListSchema = type(type(EmailSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('Email addresses of the business.')
  .configure({ ref: 'email_list' })

export type EmailList = typeof EmailListSchema.infer

export const BusinessAddressTypeSchema = type("'WORK'")
  .describe('Address type under which the provided address is tagged')
  .configure({ ref: 'business_address_type' })

export type BusinessAddressType = typeof BusinessAddressTypeSchema.infer

export const BusinessAddressDetailSchema = type(
  type(AddressPortableSchema).and(
    type({
      'type?': BusinessAddressTypeSchema.describe(
        'The address type under which this is classified. For example, shipping or dropoff.',
      ),
    }),
  ),
)
  .and(type({ type: 'unknown' }).describe('A simple postal address with coarse-grained fields.'))
  .configure({ ref: 'business_address_detail' })

export type BusinessAddressDetail = typeof BusinessAddressDetailSchema.infer

export const BusinessAddressDetailListSchema = type(type(BusinessAddressDetailSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('List of addresses associated with the business entity.')
  .configure({ ref: 'business_address_detail_list' })

export type BusinessAddressDetailList = typeof BusinessAddressDetailListSchema.infer

export const BusinessPhoneTypeSchema = type("'CUSTOMER_SERVICE' | 'BUSINESS'")
  .describe('The type of phone number provided. For example, home, work, or mobile.')
  .configure({ ref: 'business_phone_type' })

export type BusinessPhoneType = typeof BusinessPhoneTypeSchema.infer

export const BusinessPhoneDetailSchema = type(
  type(PhoneSchema).and(
    type({
      'type?': BusinessPhoneTypeSchema.describe(
        'The type of phone number provided. For example, home, work, or mobile.',
      ),
    }),
  ),
)
  .and(
    type({ type: 'unknown' }).describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  )
  .configure({ ref: 'business_phone_detail' })

export type BusinessPhoneDetail = typeof BusinessPhoneDetailSchema.infer

export const BusinessPhoneDetailListSchema = type(type(BusinessPhoneDetailSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('List of phone number associated with the business.')
  .configure({ ref: 'business_phone_detail_list' })

export type BusinessPhoneDetailList = typeof BusinessPhoneDetailListSchema.infer

export const BusinessDocumentTypeSchema = type(
  "'SOCIAL_SECURITY_NUMBER' | 'EMPLOYMENT_IDENTIFICATION_NUMBER' | 'TAX_IDENTIFICATION_NUMBER' | 'PASSPORT_NUMBER' | 'PENSION_FUND_ID' | 'MEDICAL_INSURANCE_ID' | 'CNPJ' | 'CPF' | 'PAN' | 'BUSINESS_REGISTRATION'",
)
  .describe('The type of documents.')
  .configure({ ref: 'business_document_type' })

export type BusinessDocumentType = typeof BusinessDocumentTypeSchema.infer

export const BusinessDocumentSchema = type(
  type(DocumentSchema).and(
    type({ 'type?': BusinessDocumentTypeSchema.describe('The actual type of the document.') }),
  ),
)
  .and(type('unknown').describe('The documents associated with the business.'))
  .configure({ ref: 'business_document' })

export type BusinessDocument = typeof BusinessDocumentSchema.infer

export const BusinessDocumentListSchema = type(type(BusinessDocumentSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .describe(
    'Business Party related Document data collected from the customer.. For example SSN, ITIN, Business registration number that were collected from the user.',
  )
  .configure({ ref: 'business_document_list' })

export type BusinessDocumentList = typeof BusinessDocumentListSchema.infer

export const BusinessSchema = type({
  'business_type?': BusinessTypeInfoSchema.describe(
    'Information related to the business like the nature of business, started date etc.',
  ),
  'business_industry?': BusinessIndustrySchema.describe(
    'Information related to the business like the nature of business, started date etc.',
  ),
  'business_incorporation?': type({
    'incorporation_country_code?': CountryCodeSchema.describe('The incorporation country code.'),
    'incorporation_date?': DateNoTimeSchema.describe('date of incorporation'),
  }).describe('Business incorporation information.'),
  'names?': BusinessNameDetailListSchema,
  'emails?': EmailListSchema,
  'website?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Website of the business.'),
  'addresses?': BusinessAddressDetailListSchema,
  'phones?': BusinessPhoneDetailListSchema,
  'documents?': BusinessDocumentListSchema,
}).configure({ ref: 'business' })

export type Business = typeof BusinessSchema.infer

export const PercentageSchema = type('string')
  .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .describe(
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  )
  .configure({ ref: 'percentage' })

export type Percentage = typeof PercentageSchema.infer

export const IndividualBeneficialOwnerSchema = type(
  type(PersonSchema).and(
    type({
      'percentage_of_ownership?': PercentageSchema.describe(
        'The percentage of shares this person owns in the company.',
      ),
    }),
  ),
)
  .and(type('unknown').describe('The individual owner of the account.'))
  .configure({ ref: 'individual_beneficial_owner' })

export type IndividualBeneficialOwner = typeof IndividualBeneficialOwnerSchema.infer

export const IndividualBeneficialOwnerListSchema = type(
  type(IndividualBeneficialOwnerSchema).array(),
)
  .and(type('0 <= unknown[] <= 5'))
  .describe('Individual beneficial owners.')
  .configure({ ref: 'individual_beneficial_owner_list' })

export type IndividualBeneficialOwnerList = typeof IndividualBeneficialOwnerListSchema.infer

export const BusinessBeneficialOwnerSchema = type(
  type(BusinessSchema).and(
    type({
      'percentage_of_ownership?': PercentageSchema.describe(
        'The percentage of shares this person owns in the company.',
      ),
    }),
  ),
)
  .and(type('unknown').describe('The business beneficial owner of the account.'))
  .configure({ ref: 'business_beneficial_owner' })

export type BusinessBeneficialOwner = typeof BusinessBeneficialOwnerSchema.infer

export const BusinessBeneficialOwnerListSchema = type(type(BusinessBeneficialOwnerSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('Business beneficial owners.')
  .configure({ ref: 'business_beneficial_owner_list' })

export type BusinessBeneficialOwnerList = typeof BusinessBeneficialOwnerListSchema.infer

export const BeneficialOwnersSchema = type({
  'individual_beneficial_owners?': IndividualBeneficialOwnerListSchema,
  'business_beneficial_owners?': BusinessBeneficialOwnerListSchema,
})
  .describe('Beneficial owners of the entity.')
  .configure({ ref: 'beneficial_owners' })

export type BeneficialOwners = typeof BeneficialOwnersSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  )
  .configure({ ref: 'currency_code' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    ),
})
  .describe(
    'The currency and amount for a financial transaction, such as a balance or payment due.',
  )
  .configure({ ref: 'money' })

export type Money = typeof MoneySchema.infer

export const CurrencyRangeSchema = type({
  'minimum_amount?': MoneySchema.describe('The minimum inclusive amount for the range.'),
  'maximum_amount?': MoneySchema.describe('The maximum inclusive amount for the range.'),
  '+': 'reject',
})
  .describe(
    'The currency range, from the minimum inclusive amount to the maximum inclusive amount.',
  )
  .configure({ ref: 'currency_range' })

export type CurrencyRange = typeof CurrencyRangeSchema.infer

export const PurposeCodeEnumSchema = type(
  "'P0104' | 'P0301' | 'P0801' | 'P0802' | 'P0803' | 'P0805' | 'P0806' | 'P0902' | 'P1004' | 'P1005' | 'P1006' | 'P1007' | 'P1008' | 'P1009'",
)
  .describe(
    'The purpose code. Required only for India. For more information, see the Reserve Bank Of India web site. Value is:<ul><li><code>P0104</code>. Cross border delivery of goods and services.</li><li><code>P0301</code>. Business related travel purchase.</li><li><code>P0801</code>. Hardware consulting.</li><li><code>P0802</code>. Software consulting.</li><li><code>P0803</code>. Data processing consulting.</li><li><code>P0805</code>. Freelance journalism.</li><li><code>P0806</code>. Other information services.</li><li><code>P0902</code>. Licensing revenues.</li><li><code>P1004</code>. Legal.</li><li><code>P1005</code>. Accounting and tax.</li><li><code>P1006</code>. Business and management consultancy.</li><li><code>P1007</code>. Advertising and market research.</li><li><code>P1008</code>. Research and development.</li><li><code>P1009</code>. Architectural services.</li></ul>',
  )
  .configure({ ref: 'purpose_code_enum' })

export type PurposeCodeEnum = typeof PurposeCodeEnumSchema.infer

export const BusinessEntitySchema = type(
  type(
    type(BusinessSchema.describe('Common business information section.')).and(
      type('unknown').describe('Common business information section.'),
    ),
  ).and(
    type({
      'beneficial_owners?': BeneficialOwnersSchema.describe(
        'List of beneficial owners part of the entity. They can be either a Person or a business entity.',
      ),
      'annual_sales_volume_range?': CurrencyRangeSchema.describe(
        'The range for the total annual sales volume of the business.',
      ),
      'average_monthly_volume_range?': CurrencyRangeSchema.describe(
        'The range for the average monthly volume of the business.',
      ),
      'purpose_code?': type('unknown').describe("The account's purpose code."),
      'business_description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The business goals description. For example, a mission statement.'),
    }).describe('Additional business information section.'),
  ),
)
  .and(type('unknown').describe('The business entity of the account.'))
  .configure({ ref: 'business_entity' })

export type BusinessEntity = typeof BusinessEntitySchema.infer

export const AccountSchema = type({
  'individual_owners?': IndividualOwnerListSchema,
  'business_entity?': BusinessEntitySchema.describe('Business entity of the account.'),
})
  .describe('Common account object to hold the account related details of the customer.')
  .configure({ ref: 'account' })

export type Account = typeof AccountSchema.infer

export const IdentifierSchema = type({
  'type?': type(
    "'BANK_CODE' | 'BI_CODE' | 'BRANCH_CODE' | 'ROUTING_NUMBER_1' | 'ROUTING_NUMBER_2' | 'ROUTING_NUMBER_3' | 'SWIFT_CODE' | 'BRANCH_CODE' | 'INTERMEDIARY_SWIFT_CODE' | 'BBAN' | 'BBAN_ENCRYPTED' | 'BBAN_HMAC' | 'AGGREGATOR_YODLEE'",
  ).describe('The bank account ID type.'),
  'value?': type('string')
    .and(/^[A-Za-z0-9-_.+\/ =]+/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 125 || ctx.mustBe('at most 125 characters'))
    .describe('The value of account identifier.'),
  '+': 'reject',
})
  .describe('The bank account ID. An ID with `ROUTING_NUMBER_1` is required.')
  .configure({ ref: 'identifier' })

export type Identifier = typeof IdentifierSchema.infer

export const IdentifierListSchema = type(type(IdentifierSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .describe(
    'An array of instrument institute attributes. Used with the account number to uniquely identify the instrument. Value is:<ul><li>For banks with IBAN information, the IBAN number.</li><li>For banks with BBAN information, the BBAN number.</li><li>For banks with both IBAN and BBAN information, the IBAN number.</li></ul>',
  )
  .configure({ ref: 'identifier_list' })

export type IdentifierList = typeof IdentifierListSchema.infer

export const CountryCode2Schema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )
  .configure({ ref: 'country_code-2' })

export type CountryCode2 = typeof CountryCode2Schema.infer

export const MandateSchema = type({
  accepted: type('boolean').describe('Whether mandate was accepted or not.'),
  '+': 'reject',
})
  .describe('Seller’s consent to operate on this financial instrument.')
  .configure({ ref: 'mandate' })

export type Mandate = typeof MandateSchema.infer

export const BankSchema = type({
  'nick_name?': type('string')
    .and(/^[0-9A-Za-z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The user-provided short name for the user's bank account."),
  account_number: type('string')
    .and(/\d+/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The bank account number.'),
  account_type: type("'CHECKING' | 'SAVINGS'").describe('The type of bank account.'),
  'currency_code?': CurrencyCodeSchema.describe('The primary currency code of the bank account.'),
  'identifiers?': IdentifierListSchema,
  'branch_location?': type({
    'address_line_1?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe(
        'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      ),
    'address_line_2?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe('The second line of the address. For example, suite or apartment number.'),
    'admin_area_2?': type('string')
      .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
      .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
    'admin_area_1?': type('string')
      .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
      .describe(
        'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      ),
    'postal_code?': type('string')
      .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
      .describe(
        'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      ),
    country_code: CountryCode2Schema,
  }).describe(
    'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  ),
  'mandate?': MandateSchema.describe('Mandate for this bank account.'),
  '+': 'reject',
})
  .describe('The bank account information.')
  .configure({ ref: 'bank' })

export type Bank = typeof BankSchema.infer

export const BankListSchema = type(type(BankSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('An array of banks attached to this managed account.')
  .configure({ ref: 'bank_list' })

export type BankList = typeof BankListSchema.infer

export const BillingExperiencePreferenceSchema = type({
  'experience_id?': type('string')
    .and(/^[a-zA-Z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The ID of the payment web experience profile.'),
  'billing_context_set?': type('boolean').describe(
    'Indicates whether the partner has already displayed the billing context to the seller.',
  ),
  '+': 'reject',
})
  .describe('The preference that customizes the billing experience of the customer.')
  .configure({ ref: 'billing_experience_preference' })

export type BillingExperiencePreference = typeof BillingExperiencePreferenceSchema.infer

export const BillingAgreementSchema = type({
  'description?': type('string')
    .and(/^.+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 125 || ctx.mustBe('at most 125 characters'))
    .describe('The billing agreement description.'),
  'billing_experience_preference?': BillingExperiencePreferenceSchema,
  'merchant_custom_data?': type('string')
    .and(/^[a-zA-Z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 125 || ctx.mustBe('at most 125 characters'))
    .describe('The custom data for the billing agreement.'),
  'approval_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 125 || ctx.mustBe('at most 125 characters'))
    .describe('The URL to which to redirect seller to accept the billing agreement.'),
  'ec_token?': type('string')
    .and(/^[0-9A-Z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The billing agreement token for the agreement.'),
  '+': 'reject',
})
  .describe('The details of the billing agreement between the partner and a seller.')
  .configure({ ref: 'billing_agreement' })

export type BillingAgreement = typeof BillingAgreementSchema.infer

export const CapabilitiesSchema = type(
  "'PAYPAL_WALLET_VAULTING_ADVANCED' | 'PAY_UPON_INVOICE' | 'APPLE_PAY' | 'GOOGLE_PAY'",
)
  .describe(
    'Optional capabilities of the selected PayPal product for which the customer is being onboarded.',
  )
  .configure({ ref: 'capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const CapabilitiesListSchema = type(type(CapabilitiesSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .describe(
    'An array of capabilities which the partner wants to enable for the selected products. Supported only when products are specified.',
  )
  .configure({ ref: 'capabilities_list' })

export type CapabilitiesList = typeof CapabilitiesListSchema.infer

export const ClassicApiIntegrationSchema = type({ '+': 'reject' })
  .describe('The integration details for PayPal CLASSIC endpoints.')
  .configure({ ref: 'classic_api_integration' })

export type ClassicApiIntegration = typeof ClassicApiIntegrationSchema.infer

export const CurrencyCode2Schema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/docs/api/reference/currency-codes/) that identifies the currency.',
  )
  .configure({ ref: 'currency_code-2' })

export type CurrencyCode2 = typeof CurrencyCode2Schema.infer

export const CurrencyCodeListSchema = type(type(CurrencyCode2Schema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe('Requested Currencies for a Transfer Method.')
  .configure({ ref: 'currency_code_list' })

export type CurrencyCodeList = typeof CurrencyCodeListSchema.infer

export const TransferMethodSchema = type({
  'transfer_method_type?': type("'BANK_ACCOUNT' | 'PAYPAL' | 'VENMO' | 'WIRE_ACCOUNT'").describe(
    'Transfer Method type.',
  ),
  'currencies?': CurrencyCodeListSchema,
  '+': 'reject',
})
  .describe('Requested transfer method and currency for a country.')
  .configure({ ref: 'transfer_method' })

export type TransferMethod = typeof TransferMethodSchema.infer

export const TransferMethodListSchema = type(type(TransferMethodSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe('Requested transfer method and currency for a country.')
  .configure({ ref: 'transfer_method_list' })

export type TransferMethodList = typeof TransferMethodListSchema.infer

export const CountryTransferMethodCurrencySelectionSchema = type({
  'country?': CountryCodeSchema.describe('Country.'),
  'transfer_methods?': TransferMethodListSchema,
  '+': 'reject',
})
  .describe('Requested country, transfer method and currency.')
  .configure({ ref: 'country_transfer_method_currency_selection' })

export type CountryTransferMethodCurrencySelection =
  typeof CountryTransferMethodCurrencySelectionSchema.infer

export const CountryTransferMethodCurrencySelectionListSchema = type(
  type(CountryTransferMethodCurrencySelectionSchema).array(),
)
  .and(type('1 <= unknown[] <= 50'))
  .describe('Requested country, transfer method and currency.')
  .configure({ ref: 'country_transfer_method_currency_selection_list' })

export type CountryTransferMethodCurrencySelectionList =
  typeof CountryTransferMethodCurrencySelectionListSchema.infer

export const DefinitionsLinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .describe('An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).')
  .configure({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = typeof DefinitionsLinkDescriptionListSchema.infer

export const CreateReferralDataResponseSchema = type({
  'links?': DefinitionsLinkDescriptionListSchema,
})
  .describe('The shared referral data.')
  .configure({ ref: 'create_referral_data_response' })

export type CreateReferralDataResponse = typeof CreateReferralDataResponseSchema.infer

export const DependentProcessSchema = type('unknown').configure({ ref: 'dependent_process' })

export type DependentProcess = typeof DependentProcessSchema.infer

export const DependentProcessListSchema = type(type(DependentProcessSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .describe('An array of dependent processes.')
  .configure({ ref: 'dependent_process_list' })

export type DependentProcessList = typeof DependentProcessListSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'")
  .describe('The location of the field that caused the error. Value is `body`, `path`, or `query`.')
  .configure({ ref: 'error_location' })

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
})
  .describe('The error details. Required for client-side `4XX` errors.')
  .configure({ ref: 'error_details' })

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
})
  .describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')
  .configure({ ref: 'error_link_description' })

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe('Request is not well-formed, syntactically incorrect, or violates schema.')
  .configure({ ref: 'error_400' })

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  )
  .configure({ ref: 'error_401' })

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The client is not authorized to access this resource, although it may have valid credentials. ',
  )
  .configure({ ref: 'error_403' })

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  )
  .configure({ ref: 'error_404' })

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe('The server has detected a conflict while processing this request.')
  .configure({ ref: 'error_409' })

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe("The server does not support the request payload's media type.")
  .configure({ ref: 'error_415' })

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  )
  .configure({ ref: 'error_422' })

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  )
  .configure({ ref: 'error_500' })

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
})
  .describe(
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  )
  .configure({ ref: 'error_503' })

export type Error503 = typeof Error503Schema.infer

export const ErrorDefaultSchema = type(
  type(
    type(
      type(
        type(
          type(type(type(Error400Schema).or(Error401Schema)).or(Error403Schema)).or(Error404Schema),
        ).or(Error409Schema),
      ).or(Error415Schema),
    ).or(Error422Schema),
  ).or(Error500Schema),
)
  .or(Error503Schema)
  .describe('The default error response.')
  .configure({ ref: 'error_default' })

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const FinancialInstrumentsSchema = type({ 'banks?': BankListSchema, '+': 'reject' })
  .describe('Financial instruments attached to this account.')
  .configure({ ref: 'financial_instruments' })

export type FinancialInstruments = typeof FinancialInstrumentsSchema.infer

export const RestEndpointFeaturesEnumSchema = type
  .enumerated(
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
  )
  .describe('The REST endpoint.')
  .configure({ ref: 'rest_endpoint_features_enum' })

export type RestEndpointFeaturesEnum = typeof RestEndpointFeaturesEnumSchema.infer

export const RestEndpointFeaturesEnumListSchema = type(RestEndpointFeaturesEnumSchema)
  .array()
  .describe(
    'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  )
  .configure({ ref: 'rest_endpoint_features_enum_list' })

export type RestEndpointFeaturesEnumList = typeof RestEndpointFeaturesEnumListSchema.infer

export const FirstPartyDetailsSchema = type({
  features: RestEndpointFeaturesEnumListSchema,
  seller_nonce: type('string')
    .and(/^[a-zA-Z0-9-_:]+$/)
    .narrow((data, ctx) => [...data].length >= 44 || ctx.mustBe('at least 44 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'S256 - The code verifier must be high-entropy cryptographic random string with a byte length of 43-128 range.',
    ),
})
  .describe('The integration details for PayPal first party REST endpoints.')
  .configure({ ref: 'first_party_details' })

export type FirstPartyDetails = typeof FirstPartyDetailsSchema.infer

export const RestApiIntegrationRestEndpointFeaturesEnumListSchema = type(
  type(RestEndpointFeaturesEnumSchema).array(),
)
  .and(type('0 <= unknown[] <= 20'))
  .describe(
    'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  )
  .configure({ ref: 'rest_api_integration_rest_endpoint_features_enum_list' })

export type RestApiIntegrationRestEndpointFeaturesEnumList =
  typeof RestApiIntegrationRestEndpointFeaturesEnumListSchema.infer

export const SignupModeSchema = type("'VERIFY_WITH_PAYPAL'")
  .describe('Signup Mode to be used for sellers for third party integration.')
  .configure({ ref: 'signup_mode' })

export type SignupMode = typeof SignupModeSchema.infer

export const ThirdPartyDetailsSchema = type({
  'features?': RestApiIntegrationRestEndpointFeaturesEnumListSchema,
  'signup_mode?': SignupModeSchema,
  'organization?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The organization to which the account will belong in the partner’s hierarchy, as a path.',
    ),
})
  .describe('The integration details for PayPal REST endpoints.')
  .configure({ ref: 'third_party_details' })

export type ThirdPartyDetails = typeof ThirdPartyDetailsSchema.infer

export const RestApiIntegrationSchema = type({
  'integration_method?': type("'BRAINTREE' | 'PAYPAL' | 'SDK'").describe(
    'The REST-credential integration method.',
  ),
  integration_type: type("'FIRST_PARTY' | 'THIRD_PARTY'").describe(
    'The type of REST-endpoint integration. To integrate with Braintree v.zero for PayPal REST endpoints, specify `third_party_details`.',
  ),
  'first_party_details?': FirstPartyDetailsSchema,
  'third_party_details?': ThirdPartyDetailsSchema,
})
  .describe('The integration details for PayPal REST endpoints.')
  .configure({ ref: 'rest_api_integration' })

export type RestApiIntegration = typeof RestApiIntegrationSchema.infer

export const IntegrationDetailsSchema = type({
  'classic_api_integration?': ClassicApiIntegrationSchema,
  'rest_api_integration?': RestApiIntegrationSchema,
})
  .describe(
    'The integration details for the partner and customer relationship. Required if `operation` is `API_INTEGRATION`.',
  )
  .configure({ ref: 'integration_details' })

export type IntegrationDetails = typeof IntegrationDetailsSchema.infer

export const LanguageSchema = type('string')
  .and(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
  )
  .configure({ ref: 'language' })

export type Language = typeof LanguageSchema.infer

export const LegalConsentSchema = type({
  type: type("'SHARE_DATA_CONSENT'").describe(
    "The type of consent. `SHARE_DATA_CONSENT` gives consent to you to share your customer's data with PayPal.",
  ),
  granted: type('boolean').describe(
    'Indicates whether the customer agreed to share this type of data. To give consent, specify `true`. To withhold consent, specify `false`.',
  ),
})
  .describe('The customer-provided consent.')
  .configure({ ref: 'legal_consent' })

export type LegalConsent = typeof LegalConsentSchema.infer

export const LegalConsentListSchema = type(type(LegalConsentSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .describe(
    'An array of all consents that the partner has received from this seller. If `SHARE_DATA_CONSENT` is not granted, PayPal does not store customer data.',
  )
  .configure({ ref: 'legal_consent_list' })

export type LegalConsentList = typeof LegalConsentListSchema.infer

export const OfflineOnboardingPreferenceSchema = type({})
  .describe('The preference details for offline onboarding without UI.')
  .configure({ ref: 'offline_onboarding_preference' })

export type OfflineOnboardingPreference = typeof OfflineOnboardingPreferenceSchema.infer

export const OperationSchema = type({
  operation: type(
    "'API_INTEGRATION' | 'BANK_ADDITION' | 'BILLING_AGREEMENT' | 'CONTEXTUAL_MARKETING_CONSENT' | 'OFFLINE_ONBOARDING' | 'SALESFORCE_REFERRAL'",
  ).describe(
    'The operation to enable for the customer. To enable the collection of the API permissions that you require to integrate with the customer, specify `API_INTEGRATION`. `BANK_ADDITION` is supported only for the US.',
  ),
  'api_integration_preference?': IntegrationDetailsSchema,
  'offline_onboarding_preference?': OfflineOnboardingPreferenceSchema,
  'billing_agreement?': BillingAgreementSchema,
})
  .describe('The required operation to share data.')
  .configure({ ref: 'operation' })

export type Operation = typeof OperationSchema.infer

export const OperationListSchema = type(type(OperationSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .describe('An array of operations to perform for the customer while they share their data.')
  .configure({ ref: 'operation_list' })

export type OperationList = typeof OperationListSchema.infer

export const PartnerConfigOverrideSchema = type({
  'return_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The URL to which to redirect the customer upon completion of the onboarding process.',
    ),
  'return_url_description?': type('string')
    .and(/^.+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The description of the return URL.'),
  'show_add_credit_card?': type('boolean').describe(
    'Indicates whether to show an add credit card page.',
  ),
  '+': 'reject',
})
  .describe(
    "The preference to customize the web experience of the customer by overriding that is set at the Partner's Account.",
  )
  .configure({ ref: 'partner_config_override' })

export type PartnerConfigOverride = typeof PartnerConfigOverrideSchema.infer

export const PayoutAttributesSchema = type({
  'marketplace?': type('boolean').describe(
    'If `true`, specifies that the merchant or platform is offering goods or services on behalf of 3rd party sellers.',
  ),
  'kyc_required?': type('boolean').describe(
    'If `true`, specifies that the Kyc is required for the merchant.',
  ),
  'country_transfer_method_currency_selection?': CountryTransferMethodCurrencySelectionListSchema,
  '+': 'reject',
})
  .describe('Payout specific attributes.')
  .configure({ ref: 'payout_attributes' })

export type PayoutAttributes = typeof PayoutAttributesSchema.infer

export const ProductSchema = type
  .enumerated(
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
  )
  .describe('The PayPal product for which the customer is onboarded.')
  .configure({ ref: 'product' })

export type Product = typeof ProductSchema.infer

export const ProductListSchema = type(type(ProductSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .describe('An array of PayPal products to which the partner wants to onboard the customer.')
  .configure({ ref: 'product_list' })

export type ProductList = typeof ProductListSchema.infer

export const ReferralDataSchema = type(
  AccountSchema.describe('The common account model representing the basic account structure.'),
)
  .and(
    type({
      'email?': EmailAddressSchema.describe(
        'Email address of the customer used to create the account.',
      ),
      'preferred_language_code?': LanguageSchema.describe(
        'The preferred [locale code](/docs/api/reference/locale-codes/) to use in the onboarding flow for the customer.',
      ),
      'tracking_id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
        .describe(
          "The partner's unique identifier for this customer in their system which can be used to track user in PayPal.",
        ),
      'partner_config_override?': PartnerConfigOverrideSchema.describe(
        'The configuration property that the partner intends to override for this onboarding request.',
      ),
      'financial_instruments?': FinancialInstrumentsSchema.describe(
        "Array of financial instruments attached to the customer's account.",
      ),
      'operations?': OperationListSchema,
      'products?': ProductListSchema,
      'capabilities?': CapabilitiesListSchema,
      'outside_process_dependencies?': DependentProcessListSchema,
      'legal_consents?': LegalConsentListSchema,
      'payout_attributes?': PayoutAttributesSchema.describe('Payout specific attributes.'),
      'legal_country_code?': CountryCodeSchema.describe('Legal Country Code.'),
    }),
  )
  .describe("The customer's referral data that partners share with PayPal.")
  .configure({ ref: 'referral_data' })

export type ReferralData = typeof ReferralDataSchema.infer

export const ReferralDataResponseDefinitionsLinkDescriptionListSchema = type(
  type(LinkDescriptionSchema).array(),
)
  .and(type('0 <= unknown[] <= 2'))
  .describe('An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).')
  .configure({ ref: 'referral_data_response_definitions-link_description_list' })

export type ReferralDataResponseDefinitionsLinkDescriptionList =
  typeof ReferralDataResponseDefinitionsLinkDescriptionListSchema.infer

export const ReferralDataResponseSchema = type({
  'partner_referral_id?': type('string')
    .and(/^[A-Za-z0-9+\/=]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("The ID to access the customer's data shared by the partner with PayPal."),
  'submitter_payer_id?': type('string')
    .and(/^[0-9A-Z]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The payer ID of the partner who shared the referral data.'),
  'submitter_client_id?': type('string')
    .and(/^[a-zA-Z0-9-_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The client ID of the partner who shared the referral data. This cliend ID will be returned only when the caller is determined as an internal partner, which means the scope of the caller\'s security context only have "https://uri.paypal.com/services/customer/partner-referrals", For more information, see <a href="https://github.paypal.com/Customers-R/partnselleronbnodeserv/blob/b0a631c43e80a4dd43d34c01f479c272b3287796/src/helpers/securityContextHelpers.js#L143">Api Actor type in Typhoon service</a>.',
    ),
  'referral_data?': ReferralDataSchema,
  'links?': ReferralDataResponseDefinitionsLinkDescriptionListSchema,
})
  .describe('The share referral data response.')
  .configure({ ref: 'referral_data_response' })

export type ReferralDataResponse = typeof ReferralDataResponseSchema.infer

export const PartnerReferralIdParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/customer/partner': 'Manage seller resources.',
        'https://uri.paypal.com/services/customer/partner-referrals/readwrite':
          'Manage external referral data with PayPal',
        'https://uri.paypal.com/services/customer/partner-referrals':
          'Manage referral data shared by Partner with PayPal. To be used by only internal apps',
      },
    },
  },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: { 'application/json': { schema: resolver(ErrorDefaultSchema) } },
}
