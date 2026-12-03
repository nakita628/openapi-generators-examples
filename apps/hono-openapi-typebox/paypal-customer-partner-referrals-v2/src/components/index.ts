import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const _400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('the value of a field is either too short or too long'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('the value of a field does not conform to the expected format'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_VALUE')),
            description: Type.Optional(Type.Literal('the value of a field is invalid')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_ARRAY_LENGTH')),
            description: Type.Optional(
              Type.Literal('the number of items in an array parameter is too small or too large'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '400' },
)

export type _400 = Static<typeof _400Schema>

export const _401Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('AUTHORIZATION_ERROR')),
            description: Type.Optional(Type.Literal('This API call is not authorized')),
          }),
        ]),
      ),
    ),
  },
  { ref: '401' },
)

export type _401 = Static<typeof _401Schema>

export const _403Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PERMISSION_DENIED')),
            description: Type.Optional(
              Type.Literal(
                'You do not have permission to access or perform operations on this resource.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '403' },
)

export type _403 = Static<typeof _403Schema>

export const _422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_NOT_FOUND')),
            description: Type.Optional(Type.Literal('Account for this Partner ID does not exist.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('ACCOUNT_STATUS_ERROR')),
            description: Type.Optional(Type.String()),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('PRODUCT_PPCP_UNAUTHORIZED')),
            description: Type.Optional(
              Type.Literal('Account has not been configured to use PayPal Complete Payments'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '422' },
)

export type _422 = Static<typeof _422Schema>

export const NameSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
    given_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: Type.Optional(
      Type.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    full_name: Type.Optional(
      Type.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { ref: 'name', description: 'The name of the party.' },
)

export type Name = Static<typeof NameSchema>

export const PersonNameTypeSchema = Type.Literal('LEGAL', {
  ref: 'person_name_type',
  description: "The person's name type.",
})

export type PersonNameType = Static<typeof PersonNameTypeSchema>

export const PersonNameSchema = Type.Intersect(
  [
    NameSchema,
    Type.Object({ type: Type.Optional(PersonNameTypeSchema) }),
    Type.Object({}, { required: ['type'], description: 'The name of the person.' }),
  ],
  { ref: 'person_name' },
)

export type PersonName = Static<typeof PersonNameSchema>

export const PersonNameListSchema = Type.Array(PersonNameSchema, {
  ref: 'person_name_list',
  minItems: 0,
  maxItems: 5,
  description: 'The name of the person.',
})

export type PersonNameList = Static<typeof PersonNameListSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/docs/api/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const AddressDetailsSchema = Type.Object(
  {
    street_number: Type.Optional(
      Type.String({ maxLength: 100, description: 'The street number.' }),
    ),
    street_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The street name. Just `Drury` in `Drury Lane`.',
      }),
    ),
    street_type: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      }),
    ),
    delivery_service: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The delivery service. Post office box, bag number, or post office name.',
      }),
    ),
    building_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      }),
    ),
    sub_building: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      }),
    ),
  },
  {
    ref: 'address_details',
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  },
)

export type AddressDetails = Static<typeof AddressDetailsSchema>

export const AddressPortableSchema = Type.Object(
  {
    address_line_1: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      }),
    ),
    address_line_2: Type.Optional(
      Type.String({
        maxLength: 300,
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    address_line_3: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      }),
    ),
    admin_area_2: Type.Optional(
      Type.String({
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        maxLength: 60,
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: Type.Optional(AddressDetailsSchema),
  },
  {
    ref: 'address_portable',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export type AddressPortable = Static<typeof AddressPortableSchema>

export const PersonAddressTypeSchema = Type.Literal('HOME', {
  ref: 'person_address_type',
  description: 'The address type under which the provided address is tagged.',
})

export type PersonAddressType = Static<typeof PersonAddressTypeSchema>

export const PersonAddressDetailSchema = Type.Intersect(
  [
    AddressPortableSchema,
    Type.Object({ type: Type.Optional(PersonAddressTypeSchema) }),
    Type.Object(
      {},
      { required: ['type'], description: 'A simple postal address with coarse-grained fields.' },
    ),
  ],
  { ref: 'person_address_detail' },
)

export type PersonAddressDetail = Static<typeof PersonAddressDetailSchema>

export const PersonAddressDetailListSchema = Type.Array(PersonAddressDetailSchema, {
  ref: 'person_address_detail_list',
  minItems: 0,
  maxItems: 5,
  description: 'The list of addresses associated with the person.',
})

export type PersonAddressDetailList = Static<typeof PersonAddressDetailListSchema>

export const PhoneSchema = Type.Object(
  {
    country_code: Type.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    ref: 'phone',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone = Static<typeof PhoneSchema>

export const PhoneTypeSchema = Type.Union(
  [
    Type.Literal('FAX'),
    Type.Literal('HOME'),
    Type.Literal('MOBILE'),
    Type.Literal('OTHER'),
    Type.Literal('PAGER'),
  ],
  { ref: 'phone_type', description: 'The phone type.' },
)

export type PhoneType = Static<typeof PhoneTypeSchema>

export const PersonPhoneDetailSchema = Type.Intersect(
  [
    PhoneSchema,
    Type.Object({ type: Type.Optional(PhoneTypeSchema) }),
    Type.Object(
      {},
      {
        required: ['type'],
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      },
    ),
  ],
  { ref: 'person_phone_detail' },
)

export type PersonPhoneDetail = Static<typeof PersonPhoneDetailSchema>

export const PersonPhoneDetailListSchema = Type.Array(PersonPhoneDetailSchema, {
  ref: 'person_phone_detail_list',
  minItems: 0,
  maxItems: 5,
  description: 'The list of phone numbers associated with the person.',
})

export type PersonPhoneDetailList = Static<typeof PersonPhoneDetailListSchema>

export const DateNoTimeSchema = Type.String({
  ref: 'date_no_time',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Static<typeof DateNoTimeSchema>

export const BirthDetailsSchema = Type.Object(
  { date_of_birth: DateNoTimeSchema },
  { ref: 'birth_details', description: 'Date of birth data provided by the user' },
)

export type BirthDetails = Static<typeof BirthDetailsSchema>

export const LabelsSchema = Type.String({ ref: 'labels', description: 'A document label.' })

export type Labels = Static<typeof LabelsSchema>

export const LabelsListSchema = Type.Array(LabelsSchema, {
  ref: 'labels_list',
  minItems: 1,
  maxItems: 50,
  description:
    'The document labels. A document could be classfied to multiple categories. For example, a bill document can be classfified as `BILL DOCUMENT` and `UTILITY DOCUMENT`.',
})

export type LabelsList = Static<typeof LabelsListSchema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Static<typeof DateTimeSchema>

export const FileReferenceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'The ID of the referenced file.' }),
    ),
    reference_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The reference URL for the file.',
      }),
    ),
    content_type: Type.Optional(
      Type.String({
        description:
          'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    size: Type.Optional(
      Type.String({ pattern: '^[0-9]+$', description: 'The size of the file, in bytes.' }),
    ),
  },
  {
    ref: 'file_reference',
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or another custom store.',
  },
)

export type FileReference = Static<typeof FileReferenceSchema>

export const FileReferenceListSchema = Type.Array(FileReferenceSchema, {
  ref: 'file_reference_list',
  minItems: 1,
  maxItems: 50,
  description:
    'The files contained in the document. For example, a document could be represented by a front page file and a back page file, etc.',
})

export type FileReferenceList = Static<typeof FileReferenceListSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  minItems: 1,
  maxItems: 10,
  description: 'The HATEOAS links.',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const DocumentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Z]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The encrypted identifier for the document.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(LabelsListSchema),
    name: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Za-z_-]+$',
        minLength: 1,
        maxLength: 100,
        description: 'The file name.',
      }),
    ),
    identification_number: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 100,
        description:
          'The number for the document. It is the ID number if the document is `ID CARD`, the passport number if the document is `PASSPORT`, etc.',
      }),
    ),
    issue_date: Type.Optional(DateNoTimeSchema),
    expiry_date: Type.Optional(DateNoTimeSchema),
    issuing_country_code: Type.Optional(CountryCodeSchema),
    files: Type.Optional(FileReferenceListSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  { ref: 'document', description: 'The document object.' },
)

export type Document = Static<typeof DocumentSchema>

export const PersonDocumentTypeSchema = Type.Union(
  [
    Type.Literal('SOCIAL_SECURITY_NUMBER'),
    Type.Literal('EMPLOYMENT_IDENTIFICATION_NUMBER'),
    Type.Literal('TAX_IDENTIFICATION_NUMBER'),
    Type.Literal('PASSPORT_NUMBER'),
    Type.Literal('PENSION_FUND_ID'),
    Type.Literal('MEDICAL_INSURANCE_ID'),
    Type.Literal('CNPJ'),
    Type.Literal('CPF'),
    Type.Literal('PAN'),
    Type.Literal('NATIONAL_ID_CARD'),
  ],
  { ref: 'person_document_type', description: 'The type of documents.' },
)

export type PersonDocumentType = Static<typeof PersonDocumentTypeSchema>

export const PersonDocumentSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({ type: Type.Optional(PersonDocumentTypeSchema) }),
    Type.Any({ description: 'The documents associated with the person.' }),
  ],
  { ref: 'person_document' },
)

export type PersonDocument = Static<typeof PersonDocumentSchema>

export const PersonDocumentListSchema = Type.Array(PersonDocumentSchema, {
  ref: 'person_document_list',
  minItems: 0,
  maxItems: 20,
  description:
    "A person's or party's related document data collected from the customer. For example SSN, ITIN, or business registration number collected from the user. <blockquote><strong>Note:</strong> This field is not applicable for POST [/v2/customer/partner-referrals](/docs/api/partner-referrals/v2/#partner-referrals_create) API calls.</blockquote>",
})

export type PersonDocumentList = Static<typeof PersonDocumentListSchema>

export const PersonSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Z]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The encrypted party ID.',
        readOnly: true,
      }),
    ),
    names: Type.Optional(PersonNameListSchema),
    citizenship: Type.Optional(CountryCodeSchema),
    addresses: Type.Optional(PersonAddressDetailListSchema),
    phones: Type.Optional(PersonPhoneDetailListSchema),
    birth_details: Type.Optional(BirthDetailsSchema),
    documents: Type.Optional(PersonDocumentListSchema),
  },
  { ref: 'person', description: 'Details of the person or party.' },
)

export type Person = Static<typeof PersonSchema>

export const IndividualOwnerTypeSchema = Type.Literal('PRIMARY', {
  ref: 'individual_owner_type',
  description: 'Role of the person party played in the account.',
})

export type IndividualOwnerType = Static<typeof IndividualOwnerTypeSchema>

export const IndividualOwnerSchema = Type.Intersect(
  [
    PersonSchema,
    Type.Object({ type: Type.Optional(IndividualOwnerTypeSchema) }),
    Type.Any({ description: 'The individual owner of the account.' }),
  ],
  { ref: 'individual_owner' },
)

export type IndividualOwner = Static<typeof IndividualOwnerSchema>

export const IndividualOwnerListSchema = Type.Array(IndividualOwnerSchema, {
  ref: 'individual_owner_list',
  minItems: 0,
  maxItems: 2,
  description:
    'List of owners in the account. There should be only one primary account owner which is mentioned in their role_type.',
})

export type IndividualOwnerList = Static<typeof IndividualOwnerListSchema>

export const BusinessTypeSchema = Type.Union(
  [
    Type.Literal('ANY_OTHER_BUSINESS_ENTITY'),
    Type.Literal('ASSOCIATION'),
    Type.Literal('CORPORATION'),
    Type.Literal('GENERAL_PARTNERSHIP'),
    Type.Literal('GOVERNMENT'),
    Type.Literal('INDIVIDUAL'),
    Type.Literal('LIMITED_LIABILITY_PARTNERSHIP'),
    Type.Literal('LIMITED_LIABILITY_PROPRIETORS'),
    Type.Literal('LIMITED_LIABILITY_PRIVATE_CORPORATION'),
    Type.Literal('LIMITED_PARTNERSHIP'),
    Type.Literal('LIMITED_PARTNERSHIP_PRIVATE_CORPORATION'),
    Type.Literal('NONPROFIT'),
    Type.Literal('ONLY_BUY_OR_SEND_MONEY'),
    Type.Literal('OTHER_CORPORATE_BODY'),
    Type.Literal('PARTNERSHIP'),
    Type.Literal('PRIVATE_PARTNERSHIP'),
    Type.Literal('PROPRIETORSHIP'),
    Type.Literal('PROPRIETORSHIP_CRAFTSMAN'),
    Type.Literal('PROPRIETORY_COMPANY'),
    Type.Literal('PRIVATE_CORPORATION'),
    Type.Literal('PUBLIC_COMPANY'),
    Type.Literal('PUBLIC_CORPORATION'),
    Type.Literal('PUBLIC_PARTNERSHIP'),
    Type.Literal('REGISTERED_COOPERATIVE'),
  ],
  { ref: 'business_type', description: 'The business types classified' },
)

export type BusinessType = Static<typeof BusinessTypeSchema>

export const BusinessSubTypeSchema = Type.Union(
  [
    Type.Literal('ASSO_TYPE_INCORPORATED'),
    Type.Literal('ASSO_TYPE_NON_INCORPORATED'),
    Type.Literal('GOVT_TYPE_ENTITY'),
    Type.Literal('GOVT_TYPE_EMANATION'),
    Type.Literal('GOVT_TYPE_ESTD_COMM'),
    Type.Literal('GOVT_TYPE_ESTD_FC'),
    Type.Literal('GOVT_TYPE_ESTD_ST_TR'),
  ],
  { ref: 'business_sub_type', description: 'Sub classification of the business type' },
)

export type BusinessSubType = Static<typeof BusinessSubTypeSchema>

export const BusinessTypeInfoSchema = Type.Object(
  { type: Type.Optional(BusinessTypeSchema), subtype: Type.Optional(BusinessSubTypeSchema) },
  { ref: 'business_type_info', description: 'The type and subtype of the business.' },
)

export type BusinessTypeInfo = Static<typeof BusinessTypeInfoSchema>

export const BusinessIndustrySchema = Type.Object(
  {
    category: Type.String({
      pattern: '^\\d+$',
      minLength: 1,
      maxLength: 20,
      description:
        "The customer's business category code. PayPal uses industry standard seller category codes.",
    }),
    mcc_code: Type.String({
      pattern: '^\\d+$',
      minLength: 1,
      maxLength: 20,
      description:
        "The customer's business seller category code. PayPal uses industry standard seller category codes.",
    }),
    subcategory: Type.String({
      pattern: '^\\d+$',
      minLength: 1,
      maxLength: 20,
      description:
        "The customer's business subcategory code. PayPal uses industry standard seller subcategory codes.",
    }),
  },
  {
    ref: 'business_industry',
    description: 'The category, subcategory and MCC code of the business.',
  },
)

export type BusinessIndustry = Static<typeof BusinessIndustrySchema>

export const BusinessNameSchema = Type.Object(
  {
    business_name: Type.Optional(
      Type.String({ maxLength: 300, description: 'Required. The business name of the party.' }),
    ),
  },
  { ref: 'business_name', description: 'The business name of the party.' },
)

export type BusinessName = Static<typeof BusinessNameSchema>

export const BusinessNameTypeSchema = Type.Union(
  [Type.Literal('DOING_BUSINESS_AS'), Type.Literal('LEGAL_NAME')],
  { ref: 'business_name_type', description: 'Business name type' },
)

export type BusinessNameType = Static<typeof BusinessNameTypeSchema>

export const BusinessNameDetailSchema = Type.Intersect(
  [
    BusinessNameSchema,
    Type.Object({ type: Type.Optional(BusinessNameTypeSchema) }),
    Type.Object({}, { required: ['type'], description: 'Name of the business provided.' }),
  ],
  { ref: 'business_name_detail' },
)

export type BusinessNameDetail = Static<typeof BusinessNameDetailSchema>

export const BusinessNameDetailListSchema = Type.Array(BusinessNameDetailSchema, {
  ref: 'business_name_detail_list',
  minItems: 0,
  maxItems: 5,
  description: 'Name of the business.',
})

export type BusinessNameDetailList = Static<typeof BusinessNameDetailListSchema>

export const EmailAddressSchema = Type.String({
  ref: 'email_address',
  pattern: '^.+@[^"\\-].+$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const EmailSchema = Type.Object(
  {
    type: Type.Literal('CUSTOMER_SERVICE', { description: 'The role of the email address.' }),
    email: EmailAddressSchema,
  },
  {
    ref: 'email',
    description: 'An email address at which the person or business can be contacted.',
  },
)

export type Email = Static<typeof EmailSchema>

export const EmailListSchema = Type.Array(EmailSchema, {
  ref: 'email_list',
  minItems: 0,
  maxItems: 5,
  description: 'Email addresses of the business.',
})

export type EmailList = Static<typeof EmailListSchema>

export const BusinessAddressTypeSchema = Type.Literal('WORK', {
  ref: 'business_address_type',
  description: 'Address type under which the provided address is tagged',
})

export type BusinessAddressType = Static<typeof BusinessAddressTypeSchema>

export const BusinessAddressDetailSchema = Type.Intersect(
  [
    AddressPortableSchema,
    Type.Object({ type: Type.Optional(BusinessAddressTypeSchema) }),
    Type.Object(
      {},
      { required: ['type'], description: 'A simple postal address with coarse-grained fields.' },
    ),
  ],
  { ref: 'business_address_detail' },
)

export type BusinessAddressDetail = Static<typeof BusinessAddressDetailSchema>

export const BusinessAddressDetailListSchema = Type.Array(BusinessAddressDetailSchema, {
  ref: 'business_address_detail_list',
  minItems: 0,
  maxItems: 5,
  description: 'List of addresses associated with the business entity.',
})

export type BusinessAddressDetailList = Static<typeof BusinessAddressDetailListSchema>

export const BusinessPhoneTypeSchema = Type.Union(
  [Type.Literal('CUSTOMER_SERVICE'), Type.Literal('BUSINESS')],
  {
    ref: 'business_phone_type',
    description: 'The type of phone number provided. For example, home, work, or mobile.',
  },
)

export type BusinessPhoneType = Static<typeof BusinessPhoneTypeSchema>

export const BusinessPhoneDetailSchema = Type.Intersect(
  [
    PhoneSchema,
    Type.Object({ type: Type.Optional(BusinessPhoneTypeSchema) }),
    Type.Object(
      {},
      {
        required: ['type'],
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      },
    ),
  ],
  { ref: 'business_phone_detail' },
)

export type BusinessPhoneDetail = Static<typeof BusinessPhoneDetailSchema>

export const BusinessPhoneDetailListSchema = Type.Array(BusinessPhoneDetailSchema, {
  ref: 'business_phone_detail_list',
  minItems: 0,
  maxItems: 5,
  description: 'List of phone number associated with the business.',
})

export type BusinessPhoneDetailList = Static<typeof BusinessPhoneDetailListSchema>

export const BusinessDocumentTypeSchema = Type.Union(
  [
    Type.Literal('SOCIAL_SECURITY_NUMBER'),
    Type.Literal('EMPLOYMENT_IDENTIFICATION_NUMBER'),
    Type.Literal('TAX_IDENTIFICATION_NUMBER'),
    Type.Literal('PASSPORT_NUMBER'),
    Type.Literal('PENSION_FUND_ID'),
    Type.Literal('MEDICAL_INSURANCE_ID'),
    Type.Literal('CNPJ'),
    Type.Literal('CPF'),
    Type.Literal('PAN'),
    Type.Literal('BUSINESS_REGISTRATION'),
  ],
  { ref: 'business_document_type', description: 'The type of documents.' },
)

export type BusinessDocumentType = Static<typeof BusinessDocumentTypeSchema>

export const BusinessDocumentSchema = Type.Intersect(
  [
    DocumentSchema,
    Type.Object({ type: Type.Optional(BusinessDocumentTypeSchema) }),
    Type.Any({ description: 'The documents associated with the business.' }),
  ],
  { ref: 'business_document' },
)

export type BusinessDocument = Static<typeof BusinessDocumentSchema>

export const BusinessDocumentListSchema = Type.Array(BusinessDocumentSchema, {
  ref: 'business_document_list',
  minItems: 0,
  maxItems: 20,
  description:
    'Business Party related Document data collected from the customer.. For example SSN, ITIN, Business registration number that were collected from the user.',
})

export type BusinessDocumentList = Static<typeof BusinessDocumentListSchema>

export const BusinessSchema = Type.Object(
  {
    business_type: Type.Optional(BusinessTypeInfoSchema),
    business_industry: Type.Optional(BusinessIndustrySchema),
    business_incorporation: Type.Optional(
      Type.Object(
        {
          incorporation_country_code: Type.Optional(CountryCodeSchema),
          incorporation_date: Type.Optional(DateNoTimeSchema),
        },
        { description: 'Business incorporation information.' },
      ),
    ),
    names: Type.Optional(BusinessNameDetailListSchema),
    emails: Type.Optional(EmailListSchema),
    website: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 50,
        description: 'Website of the business.',
      }),
    ),
    addresses: Type.Optional(BusinessAddressDetailListSchema),
    phones: Type.Optional(BusinessPhoneDetailListSchema),
    documents: Type.Optional(BusinessDocumentListSchema),
  },
  { ref: 'business' },
)

export type Business = Static<typeof BusinessSchema>

export const PercentageSchema = Type.String({
  ref: 'percentage',
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export type Percentage = Static<typeof PercentageSchema>

export const IndividualBeneficialOwnerSchema = Type.Intersect(
  [
    PersonSchema,
    Type.Object({ percentage_of_ownership: Type.Optional(PercentageSchema) }),
    Type.Any({ description: 'The individual owner of the account.' }),
  ],
  { ref: 'individual_beneficial_owner' },
)

export type IndividualBeneficialOwner = Static<typeof IndividualBeneficialOwnerSchema>

export const IndividualBeneficialOwnerListSchema = Type.Array(IndividualBeneficialOwnerSchema, {
  ref: 'individual_beneficial_owner_list',
  minItems: 0,
  maxItems: 5,
  description: 'Individual beneficial owners.',
})

export type IndividualBeneficialOwnerList = Static<typeof IndividualBeneficialOwnerListSchema>

export const BusinessBeneficialOwnerSchema = Type.Intersect(
  [
    BusinessSchema,
    Type.Object({ percentage_of_ownership: Type.Optional(PercentageSchema) }),
    Type.Any({ description: 'The business beneficial owner of the account.' }),
  ],
  { ref: 'business_beneficial_owner' },
)

export type BusinessBeneficialOwner = Static<typeof BusinessBeneficialOwnerSchema>

export const BusinessBeneficialOwnerListSchema = Type.Array(BusinessBeneficialOwnerSchema, {
  ref: 'business_beneficial_owner_list',
  minItems: 0,
  maxItems: 5,
  description: 'Business beneficial owners.',
})

export type BusinessBeneficialOwnerList = Static<typeof BusinessBeneficialOwnerListSchema>

export const BeneficialOwnersSchema = Type.Object(
  {
    individual_beneficial_owners: Type.Optional(IndividualBeneficialOwnerListSchema),
    business_beneficial_owners: Type.Optional(BusinessBeneficialOwnerListSchema),
  },
  { ref: 'beneficial_owners', description: 'Beneficial owners of the entity.' },
)

export type BeneficialOwners = Static<typeof BeneficialOwnersSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currency_code',
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const MoneySchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: Type.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    }),
  },
  {
    ref: 'money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export type Money = Static<typeof MoneySchema>

export const CurrencyRangeSchema = Type.Object(
  { minimum_amount: Type.Optional(MoneySchema), maximum_amount: Type.Optional(MoneySchema) },
  {
    ref: 'currency_range',
    additionalProperties: false,
    description:
      'The currency range, from the minimum inclusive amount to the maximum inclusive amount.',
  },
)

export type CurrencyRange = Static<typeof CurrencyRangeSchema>

export const PurposeCodeEnumSchema = Type.Union(
  [
    Type.Literal('P0104'),
    Type.Literal('P0301'),
    Type.Literal('P0801'),
    Type.Literal('P0802'),
    Type.Literal('P0803'),
    Type.Literal('P0805'),
    Type.Literal('P0806'),
    Type.Literal('P0902'),
    Type.Literal('P1004'),
    Type.Literal('P1005'),
    Type.Literal('P1006'),
    Type.Literal('P1007'),
    Type.Literal('P1008'),
    Type.Literal('P1009'),
  ],
  {
    ref: 'purpose_code_enum',
    description:
      'The purpose code. Required only for India. For more information, see the Reserve Bank Of India web site. Value is:<ul><li><code>P0104</code>. Cross border delivery of goods and services.</li><li><code>P0301</code>. Business related travel purchase.</li><li><code>P0801</code>. Hardware consulting.</li><li><code>P0802</code>. Software consulting.</li><li><code>P0803</code>. Data processing consulting.</li><li><code>P0805</code>. Freelance journalism.</li><li><code>P0806</code>. Other information services.</li><li><code>P0902</code>. Licensing revenues.</li><li><code>P1004</code>. Legal.</li><li><code>P1005</code>. Accounting and tax.</li><li><code>P1006</code>. Business and management consultancy.</li><li><code>P1007</code>. Advertising and market research.</li><li><code>P1008</code>. Research and development.</li><li><code>P1009</code>. Architectural services.</li></ul>',
  },
)

export type PurposeCodeEnum = Static<typeof PurposeCodeEnumSchema>

export const BusinessEntitySchema = Type.Intersect(
  [
    BusinessSchema,
    Type.Any({ description: 'Common business information section.' }),
    Type.Object(
      {
        beneficial_owners: Type.Optional(BeneficialOwnersSchema),
        annual_sales_volume_range: Type.Optional(CurrencyRangeSchema),
        average_monthly_volume_range: Type.Optional(CurrencyRangeSchema),
        purpose_code: Type.Optional(Type.Any({ description: "The account's purpose code." })),
        business_description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description: 'The business goals description. For example, a mission statement.',
          }),
        ),
      },
      { description: 'Additional business information section.' },
    ),
    Type.Any({ description: 'The business entity of the account.' }),
  ],
  { ref: 'business_entity' },
)

export type BusinessEntity = Static<typeof BusinessEntitySchema>

export const AccountSchema = Type.Object(
  {
    individual_owners: Type.Optional(IndividualOwnerListSchema),
    business_entity: Type.Optional(BusinessEntitySchema),
  },
  {
    ref: 'account',
    description: 'Common account object to hold the account related details of the customer.',
  },
)

export type Account = Static<typeof AccountSchema>

export const IdentifierSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANK_CODE'),
          Type.Literal('BI_CODE'),
          Type.Literal('BRANCH_CODE'),
          Type.Literal('ROUTING_NUMBER_1'),
          Type.Literal('ROUTING_NUMBER_2'),
          Type.Literal('ROUTING_NUMBER_3'),
          Type.Literal('SWIFT_CODE'),
          Type.Literal('BRANCH_CODE'),
          Type.Literal('INTERMEDIARY_SWIFT_CODE'),
          Type.Literal('BBAN'),
          Type.Literal('BBAN_ENCRYPTED'),
          Type.Literal('BBAN_HMAC'),
          Type.Literal('AGGREGATOR_YODLEE'),
        ],
        { description: 'The bank account ID type.' },
      ),
    ),
    value: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9-_.+/ =]+',
        minLength: 1,
        maxLength: 125,
        description: 'The value of account identifier.',
      }),
    ),
  },
  {
    ref: 'identifier',
    additionalProperties: false,
    description: 'The bank account ID. An ID with `ROUTING_NUMBER_1` is required.',
  },
)

export type Identifier = Static<typeof IdentifierSchema>

export const IdentifierListSchema = Type.Array(IdentifierSchema, {
  ref: 'identifier_list',
  minItems: 0,
  maxItems: 20,
  description:
    'An array of instrument institute attributes. Used with the account number to uniquely identify the instrument. Value is:<ul><li>For banks with IBAN information, the IBAN number.</li><li>For banks with BBAN information, the BBAN number.</li><li>For banks with both IBAN and BBAN information, the IBAN number.</li></ul>',
})

export type IdentifierList = Static<typeof IdentifierListSchema>

export const CountryCode2Schema = Type.String({
  ref: 'country_code-2',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Static<typeof CountryCode2Schema>

export const MandateSchema = Type.Object(
  { accepted: Type.Boolean({ description: 'Whether mandate was accepted or not.' }) },
  {
    ref: 'mandate',
    additionalProperties: false,
    description: 'Seller’s consent to operate on this financial instrument.',
  },
)

export type Mandate = Static<typeof MandateSchema>

export const BankSchema = Type.Object(
  {
    nick_name: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Za-z_-]+$',
        minLength: 1,
        maxLength: 50,
        description: "The user-provided short name for the user's bank account.",
      }),
    ),
    account_number: Type.String({
      pattern: '\\d+',
      minLength: 1,
      maxLength: 50,
      description: 'The bank account number.',
    }),
    account_type: Type.Union([Type.Literal('CHECKING'), Type.Literal('SAVINGS')], {
      description: 'The type of bank account.',
    }),
    currency_code: Type.Optional(CurrencyCodeSchema),
    identifiers: Type.Optional(IdentifierListSchema),
    branch_location: Type.Optional(
      Type.Object(
        {
          address_line_1: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
            }),
          ),
          address_line_2: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'The second line of the address. For example, suite or apartment number.',
            }),
          ),
          admin_area_2: Type.Optional(
            Type.String({
              maxLength: 120,
              description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
            }),
          ),
          admin_area_1: Type.Optional(
            Type.String({
              maxLength: 300,
              description:
                'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
            }),
          ),
          postal_code: Type.Optional(
            Type.String({
              maxLength: 60,
              description:
                'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
            }),
          ),
          country_code: CountryCode2Schema,
        },
        {
          description:
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
        },
      ),
    ),
    mandate: Type.Optional(MandateSchema),
  },
  { ref: 'bank', additionalProperties: false, description: 'The bank account information.' },
)

export type Bank = Static<typeof BankSchema>

export const BankListSchema = Type.Array(BankSchema, {
  ref: 'bank_list',
  minItems: 0,
  maxItems: 5,
  description: 'An array of banks attached to this managed account.',
})

export type BankList = Static<typeof BankListSchema>

export const BillingExperiencePreferenceSchema = Type.Object(
  {
    experience_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The ID of the payment web experience profile.',
      }),
    ),
    billing_context_set: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the partner has already displayed the billing context to the seller.',
      }),
    ),
  },
  {
    ref: 'billing_experience_preference',
    additionalProperties: false,
    description: 'The preference that customizes the billing experience of the customer.',
  },
)

export type BillingExperiencePreference = Static<typeof BillingExperiencePreferenceSchema>

export const BillingAgreementSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        pattern: '^.+$',
        minLength: 1,
        maxLength: 125,
        description: 'The billing agreement description.',
      }),
    ),
    billing_experience_preference: Type.Optional(BillingExperiencePreferenceSchema),
    merchant_custom_data: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 125,
        description: 'The custom data for the billing agreement.',
      }),
    ),
    approval_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 125,
        description: 'The URL to which to redirect seller to accept the billing agreement.',
      }),
    ),
    ec_token: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Z_-]+$',
        minLength: 1,
        maxLength: 50,
        description: 'The billing agreement token for the agreement.',
      }),
    ),
  },
  {
    ref: 'billing_agreement',
    additionalProperties: false,
    description: 'The details of the billing agreement between the partner and a seller.',
  },
)

export type BillingAgreement = Static<typeof BillingAgreementSchema>

export const CapabilitiesSchema = Type.Union(
  [
    Type.Literal('PAYPAL_WALLET_VAULTING_ADVANCED'),
    Type.Literal('PAY_UPON_INVOICE'),
    Type.Literal('APPLE_PAY'),
    Type.Literal('GOOGLE_PAY'),
  ],
  {
    ref: 'capabilities',
    description:
      'Optional capabilities of the selected PayPal product for which the customer is being onboarded.',
  },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const CapabilitiesListSchema = Type.Array(CapabilitiesSchema, {
  ref: 'capabilities_list',
  minItems: 1,
  maxItems: 5,
  description:
    'An array of capabilities which the partner wants to enable for the selected products. Supported only when products are specified.',
})

export type CapabilitiesList = Static<typeof CapabilitiesListSchema>

export const ClassicApiIntegrationSchema = Type.Object(
  {},
  {
    ref: 'classic_api_integration',
    additionalProperties: false,
    description: 'The integration details for PayPal CLASSIC endpoints.',
  },
)

export type ClassicApiIntegration = Static<typeof ClassicApiIntegrationSchema>

export const CurrencyCode2Schema = Type.String({
  ref: 'currency_code-2',
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/docs/api/reference/currency-codes/) that identifies the currency.',
})

export type CurrencyCode2 = Static<typeof CurrencyCode2Schema>

export const CurrencyCodeListSchema = Type.Array(CurrencyCode2Schema, {
  ref: 'currency_code_list',
  minItems: 1,
  maxItems: 50,
  description: 'Requested Currencies for a Transfer Method.',
})

export type CurrencyCodeList = Static<typeof CurrencyCodeListSchema>

export const TransferMethodSchema = Type.Object(
  {
    transfer_method_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANK_ACCOUNT'),
          Type.Literal('PAYPAL'),
          Type.Literal('VENMO'),
          Type.Literal('WIRE_ACCOUNT'),
        ],
        { description: 'Transfer Method type.' },
      ),
    ),
    currencies: Type.Optional(CurrencyCodeListSchema),
  },
  {
    ref: 'transfer_method',
    additionalProperties: false,
    description: 'Requested transfer method and currency for a country.',
  },
)

export type TransferMethod = Static<typeof TransferMethodSchema>

export const TransferMethodListSchema = Type.Array(TransferMethodSchema, {
  ref: 'transfer_method_list',
  minItems: 1,
  maxItems: 50,
  description: 'Requested transfer method and currency for a country.',
})

export type TransferMethodList = Static<typeof TransferMethodListSchema>

export const CountryTransferMethodCurrencySelectionSchema = Type.Object(
  {
    country: Type.Optional(CountryCodeSchema),
    transfer_methods: Type.Optional(TransferMethodListSchema),
  },
  {
    ref: 'country_transfer_method_currency_selection',
    additionalProperties: false,
    description: 'Requested country, transfer method and currency.',
  },
)

export type CountryTransferMethodCurrencySelection = Static<
  typeof CountryTransferMethodCurrencySelectionSchema
>

export const CountryTransferMethodCurrencySelectionListSchema = Type.Array(
  CountryTransferMethodCurrencySelectionSchema,
  {
    ref: 'country_transfer_method_currency_selection_list',
    minItems: 1,
    maxItems: 50,
    description: 'Requested country, transfer method and currency.',
  },
)

export type CountryTransferMethodCurrencySelectionList = Static<
  typeof CountryTransferMethodCurrencySelectionListSchema
>

export const DefinitionsLinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'definitions-link_description_list',
  minItems: 1,
  maxItems: 10,
  description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
  readOnly: true,
})

export type DefinitionsLinkDescriptionList = Static<typeof DefinitionsLinkDescriptionListSchema>

export const CreateReferralDataResponseSchema = Type.Object(
  { links: Type.Optional(DefinitionsLinkDescriptionListSchema) },
  { ref: 'create_referral_data_response', description: 'The shared referral data.' },
)

export type CreateReferralDataResponse = Static<typeof CreateReferralDataResponseSchema>

export const DependentProcessSchema = Type.Any({ ref: 'dependent_process' })

export type DependentProcess = Static<typeof DependentProcessSchema>

export const DependentProcessListSchema = Type.Array(DependentProcessSchema, {
  ref: 'dependent_process_list',
  minItems: 1,
  maxItems: 5,
  description: 'An array of dependent processes.',
})

export type DependentProcessList = Static<typeof DependentProcessListSchema>

export const ErrorLocationSchema = Type.Optional(
  Type.Union([Type.Literal('body'), Type.Literal('path'), Type.Literal('query')], {
    ref: 'error_location',
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    default: 'body',
  }),
)

export type ErrorLocation = Static<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(ErrorLocationSchema),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'error_link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type ErrorLinkDescription = Static<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INVALID_REQUEST')),
    message: Type.Optional(
      Type.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_400',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('AUTHENTICATION_FAILURE')),
    message: Type.Optional(
      Type.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_401',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export type Error401 = Static<typeof Error401Schema>

export const Error403Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('NOT_AUTHORIZED')),
    message: Type.Optional(Type.Literal('Authorization failed due to insufficient permissions.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_403',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export type Error403 = Static<typeof Error403Schema>

export const Error404Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_NOT_FOUND')),
    message: Type.Optional(Type.Literal('The specified resource does not exist.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_404',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export type Error404 = Static<typeof Error404Schema>

export const Error409Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_CONFLICT')),
    message: Type.Optional(
      Type.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_409',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export type Error409 = Static<typeof Error409Schema>

export const Error415Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: Type.Optional(
      Type.Literal("The server does not support the request payload's media type."),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_415',
    description: "The server does not support the request payload's media type.",
  },
)

export type Error415 = Static<typeof Error415Schema>

export const Error422Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNPROCESSABLE_ENTITY')),
    message: Type.Optional(
      Type.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_422',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export type Error422 = Static<typeof Error422Schema>

export const Error500Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INTERNAL_SERVER_ERROR')),
    message: Type.Optional(Type.Literal('An internal server error occurred.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_500',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    examples: [
      {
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
    ],
  },
)

export type Error500 = Static<typeof Error500Schema>

export const Error503Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('SERVICE_UNAVAILABLE')),
    message: Type.Optional(Type.Literal('Service Unavailable.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_503',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  },
)

export type Error503 = Static<typeof Error503Schema>

export const ErrorDefaultSchema = Type.Union(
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
  { ref: 'error_default', description: 'The default error response.' },
)

export type ErrorDefault = Static<typeof ErrorDefaultSchema>

export const FinancialInstrumentsSchema = Type.Object(
  { banks: Type.Optional(BankListSchema) },
  {
    ref: 'financial_instruments',
    additionalProperties: false,
    description: 'Financial instruments attached to this account.',
  },
)

export type FinancialInstruments = Static<typeof FinancialInstrumentsSchema>

export const RestEndpointFeaturesEnumSchema = Type.Union(
  [
    Type.Literal('PAYOUTS'),
    Type.Literal('PAYMENT'),
    Type.Literal('REFUND'),
    Type.Literal('FUTURE_PAYMENT'),
    Type.Literal('DIRECT_PAYMENT'),
    Type.Literal('PARTNER_FEE'),
    Type.Literal('DELAY_FUNDS_DISBURSEMENT'),
    Type.Literal('READ_SELLER_DISPUTE'),
    Type.Literal('UPDATE_SELLER_DISPUTE'),
    Type.Literal('ADVANCED_TRANSACTIONS_SEARCH'),
    Type.Literal('SWEEP_FUNDS_EXTERNAL_SINK'),
    Type.Literal('ACCESS_MERCHANT_INFORMATION'),
    Type.Literal('TRACKING_SHIPMENT_READWRITE'),
    Type.Literal('INVOICE_READ_WRITE'),
    Type.Literal('DISPUTE_READ_BUYER'),
    Type.Literal('UPDATE_CUSTOMER_DISPUTES'),
    Type.Literal('VAULT'),
    Type.Literal('BILLING_AGREEMENT'),
    Type.Literal('WITHDRAWALS'),
    Type.Literal('LINKED_FINANCIAL_INSTRUMENTS'),
    Type.Literal('USER_PROFILE'),
    Type.Literal('TRANSACTION_RISK_DATA'),
    Type.Literal('PAYPAL_BALANCE'),
    Type.Literal('EXCHANGE_CURRENCY'),
  ],
  { ref: 'rest_endpoint_features_enum', description: 'The REST endpoint.' },
)

export type RestEndpointFeaturesEnum = Static<typeof RestEndpointFeaturesEnumSchema>

export const RestEndpointFeaturesEnumListSchema = Type.Array(RestEndpointFeaturesEnumSchema, {
  ref: 'rest_endpoint_features_enum_list',
  description:
    'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
})

export type RestEndpointFeaturesEnumList = Static<typeof RestEndpointFeaturesEnumListSchema>

export const FirstPartyDetailsSchema = Type.Object(
  {
    features: RestEndpointFeaturesEnumListSchema,
    seller_nonce: Type.String({
      pattern: '^[a-zA-Z0-9-_:]+$',
      minLength: 44,
      maxLength: 128,
      description:
        'S256 - The code verifier must be high-entropy cryptographic random string with a byte length of 43-128 range.',
    }),
  },
  {
    ref: 'first_party_details',
    description: 'The integration details for PayPal first party REST endpoints.',
  },
)

export type FirstPartyDetails = Static<typeof FirstPartyDetailsSchema>

export const RestApiIntegrationRestEndpointFeaturesEnumListSchema = Type.Array(
  RestEndpointFeaturesEnumSchema,
  {
    ref: 'rest_api_integration_rest_endpoint_features_enum_list',
    minItems: 0,
    maxItems: 20,
    description:
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  },
)

export type RestApiIntegrationRestEndpointFeaturesEnumList = Static<
  typeof RestApiIntegrationRestEndpointFeaturesEnumListSchema
>

export const SignupModeSchema = Type.Literal('VERIFY_WITH_PAYPAL', {
  ref: 'signup_mode',
  description: 'Signup Mode to be used for sellers for third party integration.',
})

export type SignupMode = Static<typeof SignupModeSchema>

export const ThirdPartyDetailsSchema = Type.Object(
  {
    features: Type.Optional(RestApiIntegrationRestEndpointFeaturesEnumListSchema),
    signup_mode: Type.Optional(SignupModeSchema),
    organization: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The organization to which the account will belong in the partner’s hierarchy, as a path.',
      }),
    ),
  },
  { ref: 'third_party_details', description: 'The integration details for PayPal REST endpoints.' },
)

export type ThirdPartyDetails = Static<typeof ThirdPartyDetailsSchema>

export const RestApiIntegrationSchema = Type.Object(
  {
    integration_method: Type.Optional(
      Type.Union([Type.Literal('BRAINTREE'), Type.Literal('PAYPAL'), Type.Literal('SDK')], {
        description: 'The REST-credential integration method.',
        default: 'PAYPAL',
      }),
    ),
    integration_type: Type.Union([Type.Literal('FIRST_PARTY'), Type.Literal('THIRD_PARTY')], {
      description:
        'The type of REST-endpoint integration. To integrate with Braintree v.zero for PayPal REST endpoints, specify `third_party_details`.',
    }),
    first_party_details: Type.Optional(FirstPartyDetailsSchema),
    third_party_details: Type.Optional(ThirdPartyDetailsSchema),
  },
  {
    ref: 'rest_api_integration',
    description: 'The integration details for PayPal REST endpoints.',
  },
)

export type RestApiIntegration = Static<typeof RestApiIntegrationSchema>

export const IntegrationDetailsSchema = Type.Object(
  {
    classic_api_integration: Type.Optional(ClassicApiIntegrationSchema),
    rest_api_integration: Type.Optional(RestApiIntegrationSchema),
  },
  {
    ref: 'integration_details',
    description:
      'The integration details for the partner and customer relationship. Required if `operation` is `API_INTEGRATION`.',
  },
)

export type IntegrationDetails = Static<typeof IntegrationDetailsSchema>

export const LanguageSchema = Type.String({
  ref: 'language',
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
})

export type Language = Static<typeof LanguageSchema>

export const LegalConsentSchema = Type.Object(
  {
    type: Type.Literal('SHARE_DATA_CONSENT', {
      description:
        "The type of consent. `SHARE_DATA_CONSENT` gives consent to you to share your customer's data with PayPal.",
    }),
    granted: Type.Boolean({
      description:
        'Indicates whether the customer agreed to share this type of data. To give consent, specify `true`. To withhold consent, specify `false`.',
    }),
  },
  { ref: 'legal_consent', description: 'The customer-provided consent.' },
)

export type LegalConsent = Static<typeof LegalConsentSchema>

export const LegalConsentListSchema = Type.Array(LegalConsentSchema, {
  ref: 'legal_consent_list',
  minItems: 1,
  maxItems: 5,
  description:
    'An array of all consents that the partner has received from this seller. If `SHARE_DATA_CONSENT` is not granted, PayPal does not store customer data.',
})

export type LegalConsentList = Static<typeof LegalConsentListSchema>

export const OfflineOnboardingPreferenceSchema = Type.Object(
  {},
  {
    ref: 'offline_onboarding_preference',
    description: 'The preference details for offline onboarding without UI.',
  },
)

export type OfflineOnboardingPreference = Static<typeof OfflineOnboardingPreferenceSchema>

export const OperationSchema = Type.Object(
  {
    operation: Type.Union(
      [
        Type.Literal('API_INTEGRATION'),
        Type.Literal('BANK_ADDITION'),
        Type.Literal('BILLING_AGREEMENT'),
        Type.Literal('CONTEXTUAL_MARKETING_CONSENT'),
        Type.Literal('OFFLINE_ONBOARDING'),
        Type.Literal('SALESFORCE_REFERRAL'),
      ],
      {
        description:
          'The operation to enable for the customer. To enable the collection of the API permissions that you require to integrate with the customer, specify `API_INTEGRATION`. `BANK_ADDITION` is supported only for the US.',
      },
    ),
    api_integration_preference: Type.Optional(IntegrationDetailsSchema),
    offline_onboarding_preference: Type.Optional(OfflineOnboardingPreferenceSchema),
    billing_agreement: Type.Optional(BillingAgreementSchema),
  },
  { ref: 'operation', description: 'The required operation to share data.' },
)

export type Operation = Static<typeof OperationSchema>

export const OperationListSchema = Type.Array(OperationSchema, {
  ref: 'operation_list',
  minItems: 1,
  maxItems: 5,
  description: 'An array of operations to perform for the customer while they share their data.',
})

export type OperationList = Static<typeof OperationListSchema>

export const PartnerConfigOverrideSchema = Type.Object(
  {
    return_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 127,
        description:
          'The URL to which to redirect the customer upon completion of the onboarding process.',
      }),
    ),
    return_url_description: Type.Optional(
      Type.String({
        pattern: '^.+$',
        minLength: 1,
        maxLength: 127,
        description: 'The description of the return URL.',
      }),
    ),
    show_add_credit_card: Type.Optional(
      Type.Boolean({ description: 'Indicates whether to show an add credit card page.' }),
    ),
  },
  {
    ref: 'partner_config_override',
    additionalProperties: false,
    description:
      "The preference to customize the web experience of the customer by overriding that is set at the Partner's Account.",
  },
)

export type PartnerConfigOverride = Static<typeof PartnerConfigOverrideSchema>

export const PayoutAttributesSchema = Type.Object(
  {
    marketplace: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, specifies that the merchant or platform is offering goods or services on behalf of 3rd party sellers.',
      }),
    ),
    kyc_required: Type.Optional(
      Type.Boolean({
        description: 'If `true`, specifies that the Kyc is required for the merchant.',
      }),
    ),
    country_transfer_method_currency_selection: Type.Optional(
      CountryTransferMethodCurrencySelectionListSchema,
    ),
  },
  {
    ref: 'payout_attributes',
    additionalProperties: false,
    description: 'Payout specific attributes.',
  },
)

export type PayoutAttributes = Static<typeof PayoutAttributesSchema>

export const ProductSchema = Type.Union(
  [
    Type.Literal('ALIPAY'),
    Type.Literal('BANCONTACT'),
    Type.Literal('BLIK'),
    Type.Literal('EPS'),
    Type.Literal('PPCP'),
    Type.Literal('EXPRESS_CHECKOUT'),
    Type.Literal('PAYMENT_METHODS'),
    Type.Literal('ADVANCED_VAULTING'),
    Type.Literal('IDEAL'),
    Type.Literal('MB_WAY'),
    Type.Literal('MULTIBANCO'),
    Type.Literal('PAYPAL_COMMERCE_PLATFORM_BUSINESS'),
    Type.Literal('PPPLUS'),
    Type.Literal('PRZELEWY24'),
    Type.Literal('SATISPAY'),
    Type.Literal('TRUSTLY'),
    Type.Literal('WECHAT_PAY'),
    Type.Literal('WEBSITE_PAYMENT_PRO'),
    Type.Literal('ZETTLE'),
    Type.Literal('PAYPAL_COMMERCE_PLATFORM_BUSINESS'),
    Type.Literal('HYPERWALLET_PAYOUTS'),
  ],
  { ref: 'product', description: 'The PayPal product for which the customer is onboarded.' },
)

export type Product = Static<typeof ProductSchema>

export const ProductListSchema = Type.Array(ProductSchema, {
  ref: 'product_list',
  minItems: 1,
  maxItems: 5,
  description: 'An array of PayPal products to which the partner wants to onboard the customer.',
})

export type ProductList = Static<typeof ProductListSchema>

export const ReferralDataSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object({
      email: Type.Optional(EmailAddressSchema),
      preferred_language_code: Type.Optional(LanguageSchema),
      tracking_id: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 127,
          description:
            "The partner's unique identifier for this customer in their system which can be used to track user in PayPal.",
        }),
      ),
      partner_config_override: Type.Optional(PartnerConfigOverrideSchema),
      financial_instruments: Type.Optional(FinancialInstrumentsSchema),
      operations: Type.Optional(OperationListSchema),
      products: Type.Optional(ProductListSchema),
      capabilities: Type.Optional(CapabilitiesListSchema),
      outside_process_dependencies: Type.Optional(DependentProcessListSchema),
      legal_consents: Type.Optional(LegalConsentListSchema),
      payout_attributes: Type.Optional(PayoutAttributesSchema),
      legal_country_code: Type.Optional(CountryCodeSchema),
    }),
  ],
  {
    ref: 'referral_data',
    description: "The customer's referral data that partners share with PayPal.",
  },
)

export type ReferralData = Static<typeof ReferralDataSchema>

export const ReferralDataResponseDefinitionsLinkDescriptionListSchema = Type.Array(
  LinkDescriptionSchema,
  {
    ref: 'referral_data_response_definitions-link_description_list',
    minItems: 0,
    maxItems: 2,
    description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    readOnly: true,
  },
)

export type ReferralDataResponseDefinitionsLinkDescriptionList = Static<
  typeof ReferralDataResponseDefinitionsLinkDescriptionListSchema
>

export const ReferralDataResponseSchema = Type.Object(
  {
    partner_referral_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9+/=]+$',
        minLength: 1,
        maxLength: 255,
        description: "The ID to access the customer's data shared by the partner with PayPal.",
        readOnly: true,
      }),
    ),
    submitter_payer_id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Z]+$',
        minLength: 1,
        maxLength: 20,
        description: 'The payer ID of the partner who shared the referral data.',
        readOnly: true,
      }),
    ),
    submitter_client_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 255,
        description:
          'The client ID of the partner who shared the referral data. This cliend ID will be returned only when the caller is determined as an internal partner, which means the scope of the caller\'s security context only have "https://uri.paypal.com/services/customer/partner-referrals", For more information, see <a href="https://github.paypal.com/Customers-R/partnselleronbnodeserv/blob/b0a631c43e80a4dd43d34c01f479c272b3287796/src/helpers/securityContextHelpers.js#L143">Api Actor type in Typhoon service</a>.',
        readOnly: true,
      }),
    ),
    referral_data: Type.Optional(ReferralDataSchema),
    links: Type.Optional(ReferralDataResponseDefinitionsLinkDescriptionListSchema),
  },
  { ref: 'referral_data_response', description: 'The share referral data response.' },
)

export type ReferralDataResponse = Static<typeof ReferralDataResponseSchema>

export const PartnerReferralIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDefaultSchema)) } },
}
