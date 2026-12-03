import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const _400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('the value of a field is either too short or too long'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'the value of a field does not conform to the expected format',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_VALUE'),
              description: v.literal('the value of a field is invalid'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_ARRAY_LENGTH'),
              description: v.literal(
                'the number of items in an array parameter is too small or too large',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '400' }),
)

export type _400 = v.InferOutput<typeof _400Schema>

export const _401Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('AUTHORIZATION_ERROR'),
              description: v.literal('This API call is not authorized'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '401' }),
)

export type _401 = v.InferOutput<typeof _401Schema>

export const _403Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PERMISSION_DENIED'),
              description: v.literal(
                'You do not have permission to access or perform operations on this resource.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '403' }),
)

export type _403 = v.InferOutput<typeof _403Schema>

export const _422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_NOT_FOUND'),
              description: v.literal('Account for this Partner ID does not exist.'),
            }),
          ),
          v.partial(
            v.object({ issue: v.literal('ACCOUNT_STATUS_ERROR'), description: v.string() }),
          ),
          v.partial(
            v.object({
              issue: v.literal('PRODUCT_PPCP_UNAUTHORIZED'),
              description: v.literal(
                'Account has not been configured to use PayPal Complete Payments',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '422' }),
)

export type _422 = v.InferOutput<typeof _422Schema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The prefix, or title, to the party's name."),
        ),
        given_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("When the party is a person, the party's given, or first, name."),
        ),
        surname: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
          ),
        ),
        middle_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
          ),
        ),
        suffix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The suffix for the party's name."),
        ),
        full_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description("When the party is a person, the party's full name."),
        ),
      }),
    ),
    v.description('The name of the party.'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PersonNameTypeSchema = v.pipe(
  v.pipe(v.literal('LEGAL'), v.description("The person's name type.")),
  v.metadata({ ref: 'person_name_type' }),
)

export type PersonNameType = v.InferOutput<typeof PersonNameTypeSchema>

export const PersonNameSchema = v.pipe(
  v.intersect([
    NameSchema,
    v.partial(
      v.object({
        type: v.pipe(
          PersonNameTypeSchema,
          v.description('The type of name. Currently supported values are: `LEGAL`.'),
        ),
      }),
    ),
    v.pipe(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['type'].every((key) => key in input)),
      ),
      v.description('The name of the person.'),
    ),
  ]),
  v.metadata({ ref: 'person_name' }),
)

export type PersonName = v.InferOutput<typeof PersonNameSchema>

export const PersonNameListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PersonNameSchema), v.minLength(0), v.maxLength(5)),
    v.description('The name of the person.'),
  ),
  v.metadata({ ref: 'person_name_list' }),
)

export type PersonNameList = v.InferOutput<typeof PersonNameListSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/docs/api/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const AddressDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        street_number: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street number.'),
        ),
        street_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street name. Just `Drury` in `Drury Lane`.'),
        ),
        street_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street type. For example, avenue, boulevard, road, or expressway.'),
        ),
        delivery_service: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The delivery service. Post office box, bag number, or post office name.'),
        ),
        building_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
          ),
        ),
        sub_building: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
          ),
        ),
      }),
    ),
    v.description(
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
    ),
  ),
  v.metadata({ ref: 'address_details' }),
)

export type AddressDetails = v.InferOutput<typeof AddressDetailsSchema>

export const AddressPortableSchema = v.pipe(
  v.pipe(
    v.object({
      address_line_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
          ),
        ),
      ),
      address_line_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('The second line of the address. For example, suite or apartment number.'),
        ),
      ),
      address_line_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
          ),
        ),
      ),
      admin_area_4: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
          ),
        ),
      ),
      admin_area_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
          ),
        ),
      ),
      admin_area_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(120)),
          v.description('A city, town, or village. Smaller than `admin_area_level_1`.'),
        ),
      ),
      admin_area_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
          ),
        ),
      ),
      postal_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(60)),
          v.description(
            'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        ),
      ),
      country_code: CountryCodeSchema,
      address_details: v.optional(AddressDetailsSchema),
    }),
    v.description(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
  ),
  v.metadata({ ref: 'address_portable' }),
)

export type AddressPortable = v.InferOutput<typeof AddressPortableSchema>

export const PersonAddressTypeSchema = v.pipe(
  v.pipe(
    v.literal('HOME'),
    v.description('The address type under which the provided address is tagged.'),
  ),
  v.metadata({ ref: 'person_address_type' }),
)

export type PersonAddressType = v.InferOutput<typeof PersonAddressTypeSchema>

export const PersonAddressDetailSchema = v.pipe(
  v.intersect([
    AddressPortableSchema,
    v.partial(
      v.object({
        type: v.pipe(
          PersonAddressTypeSchema,
          v.description('The address type under which this is classified.'),
        ),
      }),
    ),
    v.pipe(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['type'].every((key) => key in input)),
      ),
      v.description('A simple postal address with coarse-grained fields.'),
    ),
  ]),
  v.metadata({ ref: 'person_address_detail' }),
)

export type PersonAddressDetail = v.InferOutput<typeof PersonAddressDetailSchema>

export const PersonAddressDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PersonAddressDetailSchema), v.minLength(0), v.maxLength(5)),
    v.description('The list of addresses associated with the person.'),
  ),
  v.metadata({ ref: 'person_address_detail_list' }),
)

export type PersonAddressDetailList = v.InferOutput<typeof PersonAddressDetailListSchema>

export const PhoneSchema = v.pipe(
  v.pipe(
    v.object({
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,3}?$/), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,15}?$/), v.minCodePoints(1), v.maxCodePoints(15)),
          v.description('The extension number.'),
        ),
      ),
    }),
    v.description(
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PhoneTypeSchema = v.pipe(
  v.pipe(v.picklist(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER']), v.description('The phone type.')),
  v.metadata({ ref: 'phone_type' }),
)

export type PhoneType = v.InferOutput<typeof PhoneTypeSchema>

export const PersonPhoneDetailSchema = v.pipe(
  v.intersect([
    PhoneSchema,
    v.partial(
      v.object({
        type: v.pipe(
          PhoneTypeSchema,
          v.description('The type of phone number provided. For example, home, work, or mobile.'),
        ),
      }),
    ),
    v.pipe(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['type'].every((key) => key in input)),
      ),
      v.description(
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      ),
    ),
  ]),
  v.metadata({ ref: 'person_phone_detail' }),
)

export type PersonPhoneDetail = v.InferOutput<typeof PersonPhoneDetailSchema>

export const PersonPhoneDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PersonPhoneDetailSchema), v.minLength(0), v.maxLength(5)),
    v.description('The list of phone numbers associated with the person.'),
  ),
  v.metadata({ ref: 'person_phone_detail_list' }),
)

export type PersonPhoneDetailList = v.InferOutput<typeof PersonPhoneDetailListSchema>

export const DateNoTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
      v.codePoints(10),
    ),
    v.description(
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
    ),
  ),
  v.metadata({ ref: 'date_no_time' }),
)

export type DateNoTime = v.InferOutput<typeof DateNoTimeSchema>

export const BirthDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      date_of_birth: v.pipe(
        DateNoTimeSchema,
        v.description(
          'date of birth, fomrat [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
      ),
    }),
    v.description('Date of birth data provided by the user'),
  ),
  v.metadata({ ref: 'birth_details' }),
)

export type BirthDetails = v.InferOutput<typeof BirthDetailsSchema>

export const LabelsSchema = v.pipe(
  v.pipe(v.string(), v.description('A document label.')),
  v.metadata({ ref: 'labels' }),
)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const LabelsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LabelsSchema), v.minLength(1), v.maxLength(50)),
    v.description(
      'The document labels. A document could be classfied to multiple categories. For example, a bill document can be classfified as `BILL DOCUMENT` and `UTILITY DOCUMENT`.',
    ),
  ),
  v.metadata({ ref: 'labels_list' }),
)

export type LabelsList = v.InferOutput<typeof LabelsListSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(64),
    ),
    v.description(
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'date_time' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const FileReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the referenced file.'),
        ),
        reference_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The reference URL for the file.'),
        ),
        content_type: v.pipe(
          v.string(),
          v.description(
            'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
          ),
        ),
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        size: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('The size of the file, in bytes.'),
        ),
      }),
    ),
    v.description(
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or another custom store.',
    ),
  ),
  v.metadata({ ref: 'file_reference' }),
)

export type FileReference = v.InferOutput<typeof FileReferenceSchema>

export const FileReferenceListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FileReferenceSchema), v.minLength(1), v.maxLength(50)),
    v.description(
      'The files contained in the document. For example, a document could be represented by a front page file and a back page file, etc.',
    ),
  ),
  v.metadata({ ref: 'file_reference_list' }),
)

export type FileReferenceList = v.InferOutput<typeof FileReferenceListSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.string(),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.string(),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(10)),
    v.description('The HATEOAS links.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const DocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Z]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('The encrypted identifier for the document.'),
          v.metadata({ readOnly: true }),
        ),
        labels: LabelsListSchema,
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The file name.'),
        ),
        identification_number: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The number for the document. It is the ID number if the document is `ID CARD`, the passport number if the document is `PASSPORT`, etc.',
          ),
        ),
        issue_date: v.pipe(DateNoTimeSchema, v.description('The issue date of the document.')),
        expiry_date: v.pipe(DateNoTimeSchema, v.description('The expire data of the document.')),
        issuing_country_code: v.pipe(
          CountryCodeSchema,
          v.description('The country code of the document.'),
        ),
        files: FileReferenceListSchema,
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The document object.'),
  ),
  v.metadata({ ref: 'document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const PersonDocumentTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of documents.'),
  ),
  v.metadata({ ref: 'person_document_type' }),
)

export type PersonDocumentType = v.InferOutput<typeof PersonDocumentTypeSchema>

export const PersonDocumentSchema = v.pipe(
  v.intersect([
    DocumentSchema,
    v.partial(
      v.object({
        type: v.pipe(
          PersonDocumentTypeSchema,
          v.description('The actual type of the document. It could be `ID_CARD`, `PASSPORT`, etc.'),
        ),
      }),
    ),
    v.pipe(v.any(), v.description('The documents associated with the person.')),
  ]),
  v.metadata({ ref: 'person_document' }),
)

export type PersonDocument = v.InferOutput<typeof PersonDocumentSchema>

export const PersonDocumentListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PersonDocumentSchema), v.minLength(0), v.maxLength(20)),
    v.description(
      "A person's or party's related document data collected from the customer. For example SSN, ITIN, or business registration number collected from the user. <blockquote><strong>Note:</strong> This field is not applicable for POST [/v2/customer/partner-referrals](/docs/api/partner-referrals/v2/#partner-referrals_create) API calls.</blockquote>",
    ),
  ),
  v.metadata({ ref: 'person_document_list' }),
)

export type PersonDocumentList = v.InferOutput<typeof PersonDocumentListSchema>

export const PersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Z]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('The encrypted party ID.'),
          v.metadata({ readOnly: true }),
        ),
        names: PersonNameListSchema,
        citizenship: v.pipe(
          CountryCodeSchema,
          v.description('The citizenship country code of the person.'),
        ),
        addresses: PersonAddressDetailListSchema,
        phones: PersonPhoneDetailListSchema,
        birth_details: v.pipe(BirthDetailsSchema, v.description("The person's birth details.")),
        documents: PersonDocumentListSchema,
      }),
    ),
    v.description('Details of the person or party.'),
  ),
  v.metadata({ ref: 'person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const IndividualOwnerTypeSchema = v.pipe(
  v.pipe(v.literal('PRIMARY'), v.description('Role of the person party played in the account.')),
  v.metadata({ ref: 'individual_owner_type' }),
)

export type IndividualOwnerType = v.InferOutput<typeof IndividualOwnerTypeSchema>

export const IndividualOwnerSchema = v.pipe(
  v.intersect([
    PersonSchema,
    v.partial(
      v.object({
        type: v.pipe(
          IndividualOwnerTypeSchema,
          v.description('The actual role of this user on the account, PRIMARY/SECONDARY.'),
        ),
      }),
    ),
    v.pipe(v.any(), v.description('The individual owner of the account.')),
  ]),
  v.metadata({ ref: 'individual_owner' }),
)

export type IndividualOwner = v.InferOutput<typeof IndividualOwnerSchema>

export const IndividualOwnerListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(IndividualOwnerSchema), v.minLength(0), v.maxLength(2)),
    v.description(
      'List of owners in the account. There should be only one primary account owner which is mentioned in their role_type.',
    ),
  ),
  v.metadata({ ref: 'individual_owner_list' }),
)

export type IndividualOwnerList = v.InferOutput<typeof IndividualOwnerListSchema>

export const BusinessTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The business types classified'),
  ),
  v.metadata({ ref: 'business_type' }),
)

export type BusinessType = v.InferOutput<typeof BusinessTypeSchema>

export const BusinessSubTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'ASSO_TYPE_INCORPORATED',
      'ASSO_TYPE_NON_INCORPORATED',
      'GOVT_TYPE_ENTITY',
      'GOVT_TYPE_EMANATION',
      'GOVT_TYPE_ESTD_COMM',
      'GOVT_TYPE_ESTD_FC',
      'GOVT_TYPE_ESTD_ST_TR',
    ]),
    v.description('Sub classification of the business type'),
  ),
  v.metadata({ ref: 'business_sub_type' }),
)

export type BusinessSubType = v.InferOutput<typeof BusinessSubTypeSchema>

export const BusinessTypeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          BusinessTypeSchema,
          v.description('Type of business entity like corporation, sole prop, governmental.'),
        ),
        subtype: v.pipe(
          BusinessSubTypeSchema,
          v.description('The sub classification of the business type.'),
        ),
      }),
    ),
    v.description('The type and subtype of the business.'),
  ),
  v.metadata({ ref: 'business_type_info' }),
)

export type BusinessTypeInfo = v.InferOutput<typeof BusinessTypeInfoSchema>

export const BusinessIndustrySchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description(
          "The customer's business category code. PayPal uses industry standard seller category codes.",
        ),
      ),
      mcc_code: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description(
          "The customer's business seller category code. PayPal uses industry standard seller category codes.",
        ),
      ),
      subcategory: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        v.description(
          "The customer's business subcategory code. PayPal uses industry standard seller subcategory codes.",
        ),
      ),
    }),
    v.description('The category, subcategory and MCC code of the business.'),
  ),
  v.metadata({ ref: 'business_industry' }),
)

export type BusinessIndustry = v.InferOutput<typeof BusinessIndustrySchema>

export const BusinessNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        business_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Required. The business name of the party.'),
        ),
      }),
    ),
    v.description('The business name of the party.'),
  ),
  v.metadata({ ref: 'business_name' }),
)

export type BusinessName = v.InferOutput<typeof BusinessNameSchema>

export const BusinessNameTypeSchema = v.pipe(
  v.pipe(v.picklist(['DOING_BUSINESS_AS', 'LEGAL_NAME']), v.description('Business name type')),
  v.metadata({ ref: 'business_name_type' }),
)

export type BusinessNameType = v.InferOutput<typeof BusinessNameTypeSchema>

export const BusinessNameDetailSchema = v.pipe(
  v.intersect([
    BusinessNameSchema,
    v.partial(
      v.object({
        type: v.pipe(
          BusinessNameTypeSchema,
          v.description('The type of business name. For example, trading name.'),
        ),
      }),
    ),
    v.pipe(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['type'].every((key) => key in input)),
      ),
      v.description('Name of the business provided.'),
    ),
  ]),
  v.metadata({ ref: 'business_name_detail' }),
)

export type BusinessNameDetail = v.InferOutput<typeof BusinessNameDetailSchema>

export const BusinessNameDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BusinessNameDetailSchema), v.minLength(0), v.maxLength(5)),
    v.description('Name of the business.'),
  ),
  v.metadata({ ref: 'business_name_detail_list' }),
)

export type BusinessNameDetailList = v.InferOutput<typeof BusinessNameDetailListSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.+@[^"\-].+$/), v.minCodePoints(3), v.maxCodePoints(254)),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email_address' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.literal('CUSTOMER_SERVICE'), v.description('The role of the email address.')),
      email: EmailAddressSchema,
    }),
    v.description('An email address at which the person or business can be contacted.'),
  ),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EmailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(EmailSchema), v.minLength(0), v.maxLength(5)),
    v.description('Email addresses of the business.'),
  ),
  v.metadata({ ref: 'email_list' }),
)

export type EmailList = v.InferOutput<typeof EmailListSchema>

export const BusinessAddressTypeSchema = v.pipe(
  v.pipe(
    v.literal('WORK'),
    v.description('Address type under which the provided address is tagged'),
  ),
  v.metadata({ ref: 'business_address_type' }),
)

export type BusinessAddressType = v.InferOutput<typeof BusinessAddressTypeSchema>

export const BusinessAddressDetailSchema = v.pipe(
  v.intersect([
    AddressPortableSchema,
    v.partial(
      v.object({
        type: v.pipe(
          BusinessAddressTypeSchema,
          v.description(
            'The address type under which this is classified. For example, shipping or dropoff.',
          ),
        ),
      }),
    ),
    v.pipe(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['type'].every((key) => key in input)),
      ),
      v.description('A simple postal address with coarse-grained fields.'),
    ),
  ]),
  v.metadata({ ref: 'business_address_detail' }),
)

export type BusinessAddressDetail = v.InferOutput<typeof BusinessAddressDetailSchema>

export const BusinessAddressDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BusinessAddressDetailSchema), v.minLength(0), v.maxLength(5)),
    v.description('List of addresses associated with the business entity.'),
  ),
  v.metadata({ ref: 'business_address_detail_list' }),
)

export type BusinessAddressDetailList = v.InferOutput<typeof BusinessAddressDetailListSchema>

export const BusinessPhoneTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CUSTOMER_SERVICE', 'BUSINESS']),
    v.description('The type of phone number provided. For example, home, work, or mobile.'),
  ),
  v.metadata({ ref: 'business_phone_type' }),
)

export type BusinessPhoneType = v.InferOutput<typeof BusinessPhoneTypeSchema>

export const BusinessPhoneDetailSchema = v.pipe(
  v.intersect([
    PhoneSchema,
    v.partial(
      v.object({
        type: v.pipe(
          BusinessPhoneTypeSchema,
          v.description('The type of phone number provided. For example, home, work, or mobile.'),
        ),
      }),
    ),
    v.pipe(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['type'].every((key) => key in input)),
      ),
      v.description(
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      ),
    ),
  ]),
  v.metadata({ ref: 'business_phone_detail' }),
)

export type BusinessPhoneDetail = v.InferOutput<typeof BusinessPhoneDetailSchema>

export const BusinessPhoneDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BusinessPhoneDetailSchema), v.minLength(0), v.maxLength(5)),
    v.description('List of phone number associated with the business.'),
  ),
  v.metadata({ ref: 'business_phone_detail_list' }),
)

export type BusinessPhoneDetailList = v.InferOutput<typeof BusinessPhoneDetailListSchema>

export const BusinessDocumentTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of documents.'),
  ),
  v.metadata({ ref: 'business_document_type' }),
)

export type BusinessDocumentType = v.InferOutput<typeof BusinessDocumentTypeSchema>

export const BusinessDocumentSchema = v.pipe(
  v.intersect([
    DocumentSchema,
    v.partial(
      v.object({
        type: v.pipe(BusinessDocumentTypeSchema, v.description('The actual type of the document.')),
      }),
    ),
    v.pipe(v.any(), v.description('The documents associated with the business.')),
  ]),
  v.metadata({ ref: 'business_document' }),
)

export type BusinessDocument = v.InferOutput<typeof BusinessDocumentSchema>

export const BusinessDocumentListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BusinessDocumentSchema), v.minLength(0), v.maxLength(20)),
    v.description(
      'Business Party related Document data collected from the customer.. For example SSN, ITIN, Business registration number that were collected from the user.',
    ),
  ),
  v.metadata({ ref: 'business_document_list' }),
)

export type BusinessDocumentList = v.InferOutput<typeof BusinessDocumentListSchema>

export const BusinessSchema = v.pipe(
  v.partial(
    v.object({
      business_type: v.pipe(
        BusinessTypeInfoSchema,
        v.description(
          'Information related to the business like the nature of business, started date etc.',
        ),
      ),
      business_industry: v.pipe(
        BusinessIndustrySchema,
        v.description(
          'Information related to the business like the nature of business, started date etc.',
        ),
      ),
      business_incorporation: v.pipe(
        v.partial(
          v.object({
            incorporation_country_code: v.pipe(
              CountryCodeSchema,
              v.description('The incorporation country code.'),
            ),
            incorporation_date: v.pipe(DateNoTimeSchema, v.description('date of incorporation')),
          }),
        ),
        v.description('Business incorporation information.'),
      ),
      names: BusinessNameDetailListSchema,
      emails: EmailListSchema,
      website: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Website of the business.'),
      ),
      addresses: BusinessAddressDetailListSchema,
      phones: BusinessPhoneDetailListSchema,
      documents: BusinessDocumentListSchema,
    }),
  ),
  v.metadata({ ref: 'business' }),
)

export type Business = v.InferOutput<typeof BusinessSchema>

export const PercentageSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)),
    v.description(
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
    ),
  ),
  v.metadata({ ref: 'percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const IndividualBeneficialOwnerSchema = v.pipe(
  v.intersect([
    PersonSchema,
    v.partial(
      v.object({
        percentage_of_ownership: v.pipe(
          PercentageSchema,
          v.description('The percentage of shares this person owns in the company.'),
        ),
      }),
    ),
    v.pipe(v.any(), v.description('The individual owner of the account.')),
  ]),
  v.metadata({ ref: 'individual_beneficial_owner' }),
)

export type IndividualBeneficialOwner = v.InferOutput<typeof IndividualBeneficialOwnerSchema>

export const IndividualBeneficialOwnerListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(IndividualBeneficialOwnerSchema), v.minLength(0), v.maxLength(5)),
    v.description('Individual beneficial owners.'),
  ),
  v.metadata({ ref: 'individual_beneficial_owner_list' }),
)

export type IndividualBeneficialOwnerList = v.InferOutput<
  typeof IndividualBeneficialOwnerListSchema
>

export const BusinessBeneficialOwnerSchema = v.pipe(
  v.intersect([
    BusinessSchema,
    v.partial(
      v.object({
        percentage_of_ownership: v.pipe(
          PercentageSchema,
          v.description('The percentage of shares this person owns in the company.'),
        ),
      }),
    ),
    v.pipe(v.any(), v.description('The business beneficial owner of the account.')),
  ]),
  v.metadata({ ref: 'business_beneficial_owner' }),
)

export type BusinessBeneficialOwner = v.InferOutput<typeof BusinessBeneficialOwnerSchema>

export const BusinessBeneficialOwnerListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BusinessBeneficialOwnerSchema), v.minLength(0), v.maxLength(5)),
    v.description('Business beneficial owners.'),
  ),
  v.metadata({ ref: 'business_beneficial_owner_list' }),
)

export type BusinessBeneficialOwnerList = v.InferOutput<typeof BusinessBeneficialOwnerListSchema>

export const BeneficialOwnersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        individual_beneficial_owners: IndividualBeneficialOwnerListSchema,
        business_beneficial_owners: BusinessBeneficialOwnerListSchema,
      }),
    ),
    v.description('Beneficial owners of the entity.'),
  ),
  v.metadata({ ref: 'beneficial_owners' }),
)

export type BeneficialOwners = v.InferOutput<typeof BeneficialOwnersSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description(
      'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
    ),
  ),
  v.metadata({ ref: 'currency_code' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const MoneySchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: CurrencyCodeSchema,
      value: v.pipe(
        v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/), v.maxCodePoints(32)),
        v.description(
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
        ),
      ),
    }),
    v.description(
      'The currency and amount for a financial transaction, such as a balance or payment due.',
    ),
  ),
  v.metadata({ ref: 'money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const CurrencyRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        minimum_amount: v.pipe(
          MoneySchema,
          v.description('The minimum inclusive amount for the range.'),
        ),
        maximum_amount: v.pipe(
          MoneySchema,
          v.description('The maximum inclusive amount for the range.'),
        ),
      }),
    ),
    v.description(
      'The currency range, from the minimum inclusive amount to the maximum inclusive amount.',
    ),
  ),
  v.metadata({ ref: 'currency_range' }),
)

export type CurrencyRange = v.InferOutput<typeof CurrencyRangeSchema>

export const PurposeCodeEnumSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The purpose code. Required only for India. For more information, see the Reserve Bank Of India web site. Value is:<ul><li><code>P0104</code>. Cross border delivery of goods and services.</li><li><code>P0301</code>. Business related travel purchase.</li><li><code>P0801</code>. Hardware consulting.</li><li><code>P0802</code>. Software consulting.</li><li><code>P0803</code>. Data processing consulting.</li><li><code>P0805</code>. Freelance journalism.</li><li><code>P0806</code>. Other information services.</li><li><code>P0902</code>. Licensing revenues.</li><li><code>P1004</code>. Legal.</li><li><code>P1005</code>. Accounting and tax.</li><li><code>P1006</code>. Business and management consultancy.</li><li><code>P1007</code>. Advertising and market research.</li><li><code>P1008</code>. Research and development.</li><li><code>P1009</code>. Architectural services.</li></ul>',
    ),
  ),
  v.metadata({ ref: 'purpose_code_enum' }),
)

export type PurposeCodeEnum = v.InferOutput<typeof PurposeCodeEnumSchema>

export const BusinessEntitySchema = v.pipe(
  v.intersect([
    v.pipe(BusinessSchema, v.description('Common business information section.')),
    v.pipe(v.any(), v.description('Common business information section.')),
    v.pipe(
      v.partial(
        v.object({
          beneficial_owners: v.pipe(
            BeneficialOwnersSchema,
            v.description(
              'List of beneficial owners part of the entity. They can be either a Person or a business entity.',
            ),
          ),
          annual_sales_volume_range: v.pipe(
            CurrencyRangeSchema,
            v.description('The range for the total annual sales volume of the business.'),
          ),
          average_monthly_volume_range: v.pipe(
            CurrencyRangeSchema,
            v.description('The range for the average monthly volume of the business.'),
          ),
          purpose_code: v.pipe(v.any(), v.description("The account's purpose code.")),
          business_description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The business goals description. For example, a mission statement.'),
          ),
        }),
      ),
      v.description('Additional business information section.'),
    ),
    v.pipe(v.any(), v.description('The business entity of the account.')),
  ]),
  v.metadata({ ref: 'business_entity' }),
)

export type BusinessEntity = v.InferOutput<typeof BusinessEntitySchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        individual_owners: IndividualOwnerListSchema,
        business_entity: v.pipe(
          BusinessEntitySchema,
          v.description('Business entity of the account.'),
        ),
      }),
    ),
    v.description('Common account object to hold the account related details of the customer.'),
  ),
  v.metadata({ ref: 'account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const IdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The bank account ID type.'),
        ),
        value: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-_.+\/ =]+/),
            v.minCodePoints(1),
            v.maxCodePoints(125),
          ),
          v.description('The value of account identifier.'),
        ),
      }),
    ),
    v.description('The bank account ID. An ID with `ROUTING_NUMBER_1` is required.'),
  ),
  v.metadata({ ref: 'identifier' }),
)

export type Identifier = v.InferOutput<typeof IdentifierSchema>

export const IdentifierListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(IdentifierSchema), v.minLength(0), v.maxLength(20)),
    v.description(
      'An array of instrument institute attributes. Used with the account number to uniquely identify the instrument. Value is:<ul><li>For banks with IBAN information, the IBAN number.</li><li>For banks with BBAN information, the BBAN number.</li><li>For banks with both IBAN and BBAN information, the IBAN number.</li></ul>',
    ),
  ),
  v.metadata({ ref: 'identifier_list' }),
)

export type IdentifierList = v.InferOutput<typeof IdentifierListSchema>

export const CountryCode2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code-2' }),
)

export type CountryCode2 = v.InferOutput<typeof CountryCode2Schema>

export const MandateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      accepted: v.pipe(v.boolean(), v.description('Whether mandate was accepted or not.')),
    }),
    v.description('Seller’s consent to operate on this financial instrument.'),
  ),
  v.metadata({ ref: 'mandate' }),
)

export type Mandate = v.InferOutput<typeof MandateSchema>

export const BankSchema = v.pipe(
  v.pipe(
    v.strictObject({
      nick_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description("The user-provided short name for the user's bank account."),
        ),
      ),
      account_number: v.pipe(
        v.pipe(v.string(), v.regex(/\d+/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('The bank account number.'),
      ),
      account_type: v.pipe(
        v.picklist(['CHECKING', 'SAVINGS']),
        v.description('The type of bank account.'),
      ),
      currency_code: v.optional(
        v.pipe(CurrencyCodeSchema, v.description('The primary currency code of the bank account.')),
      ),
      identifiers: v.optional(IdentifierListSchema),
      branch_location: v.optional(
        v.pipe(
          v.object({
            address_line_1: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
                ),
              ),
            ),
            address_line_2: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The second line of the address. For example, suite or apartment number.',
                ),
              ),
            ),
            admin_area_2: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(120)),
                v.description('A city, town, or village. Smaller than `admin_area_level_1`.'),
              ),
            ),
            admin_area_1: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(300)),
                v.description(
                  'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
                ),
              ),
            ),
            postal_code: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(60)),
                v.description(
                  'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
                ),
              ),
            ),
            country_code: CountryCode2Schema,
          }),
          v.description(
            'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
          ),
        ),
      ),
      mandate: v.optional(v.pipe(MandateSchema, v.description('Mandate for this bank account.'))),
    }),
    v.description('The bank account information.'),
  ),
  v.metadata({ ref: 'bank' }),
)

export type Bank = v.InferOutput<typeof BankSchema>

export const BankListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BankSchema), v.minLength(0), v.maxLength(5)),
    v.description('An array of banks attached to this managed account.'),
  ),
  v.metadata({ ref: 'bank_list' }),
)

export type BankList = v.InferOutput<typeof BankListSchema>

export const BillingExperiencePreferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        experience_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('The ID of the payment web experience profile.'),
        ),
        billing_context_set: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the partner has already displayed the billing context to the seller.',
          ),
        ),
      }),
    ),
    v.description('The preference that customizes the billing experience of the customer.'),
  ),
  v.metadata({ ref: 'billing_experience_preference' }),
)

export type BillingExperiencePreference = v.InferOutput<typeof BillingExperiencePreferenceSchema>

export const BillingAgreementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(125)),
          v.description('The billing agreement description.'),
        ),
        billing_experience_preference: BillingExperiencePreferenceSchema,
        merchant_custom_data: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(125)),
          v.description('The custom data for the billing agreement.'),
        ),
        approval_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(125)),
          v.description('The URL to which to redirect seller to accept the billing agreement.'),
        ),
        ec_token: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The billing agreement token for the agreement.'),
        ),
      }),
    ),
    v.description('The details of the billing agreement between the partner and a seller.'),
  ),
  v.metadata({ ref: 'billing_agreement' }),
)

export type BillingAgreement = v.InferOutput<typeof BillingAgreementSchema>

export const CapabilitiesSchema = v.pipe(
  v.pipe(
    v.picklist(['PAYPAL_WALLET_VAULTING_ADVANCED', 'PAY_UPON_INVOICE', 'APPLE_PAY', 'GOOGLE_PAY']),
    v.description(
      'Optional capabilities of the selected PayPal product for which the customer is being onboarded.',
    ),
  ),
  v.metadata({ ref: 'capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const CapabilitiesListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CapabilitiesSchema), v.minLength(1), v.maxLength(5)),
    v.description(
      'An array of capabilities which the partner wants to enable for the selected products. Supported only when products are specified.',
    ),
  ),
  v.metadata({ ref: 'capabilities_list' }),
)

export type CapabilitiesList = v.InferOutput<typeof CapabilitiesListSchema>

export const ClassicApiIntegrationSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({})),
    v.description('The integration details for PayPal CLASSIC endpoints.'),
  ),
  v.metadata({ ref: 'classic_api_integration' }),
)

export type ClassicApiIntegration = v.InferOutput<typeof ClassicApiIntegrationSchema>

export const CurrencyCode2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
    v.description(
      'The [three-character ISO-4217 currency code](/docs/api/reference/currency-codes/) that identifies the currency.',
    ),
  ),
  v.metadata({ ref: 'currency_code-2' }),
)

export type CurrencyCode2 = v.InferOutput<typeof CurrencyCode2Schema>

export const CurrencyCodeListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CurrencyCode2Schema), v.minLength(1), v.maxLength(50)),
    v.description('Requested Currencies for a Transfer Method.'),
  ),
  v.metadata({ ref: 'currency_code_list' }),
)

export type CurrencyCodeList = v.InferOutput<typeof CurrencyCodeListSchema>

export const TransferMethodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        transfer_method_type: v.pipe(
          v.picklist(['BANK_ACCOUNT', 'PAYPAL', 'VENMO', 'WIRE_ACCOUNT']),
          v.description('Transfer Method type.'),
        ),
        currencies: CurrencyCodeListSchema,
      }),
    ),
    v.description('Requested transfer method and currency for a country.'),
  ),
  v.metadata({ ref: 'transfer_method' }),
)

export type TransferMethod = v.InferOutput<typeof TransferMethodSchema>

export const TransferMethodListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TransferMethodSchema), v.minLength(1), v.maxLength(50)),
    v.description('Requested transfer method and currency for a country.'),
  ),
  v.metadata({ ref: 'transfer_method_list' }),
)

export type TransferMethodList = v.InferOutput<typeof TransferMethodListSchema>

export const CountryTransferMethodCurrencySelectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        country: v.pipe(CountryCodeSchema, v.description('Country.')),
        transfer_methods: TransferMethodListSchema,
      }),
    ),
    v.description('Requested country, transfer method and currency.'),
  ),
  v.metadata({ ref: 'country_transfer_method_currency_selection' }),
)

export type CountryTransferMethodCurrencySelection = v.InferOutput<
  typeof CountryTransferMethodCurrencySelectionSchema
>

export const CountryTransferMethodCurrencySelectionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(CountryTransferMethodCurrencySelectionSchema), v.minLength(1), v.maxLength(50)),
    v.description('Requested country, transfer method and currency.'),
  ),
  v.metadata({ ref: 'country_transfer_method_currency_selection_list' }),
)

export type CountryTransferMethodCurrencySelectionList = v.InferOutput<
  typeof CountryTransferMethodCurrencySelectionListSchema
>

export const DefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(10)),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'definitions-link_description_list' }),
)

export type DefinitionsLinkDescriptionList = v.InferOutput<
  typeof DefinitionsLinkDescriptionListSchema
>

export const CreateReferralDataResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ links: DefinitionsLinkDescriptionListSchema })),
    v.description('The shared referral data.'),
  ),
  v.metadata({ ref: 'create_referral_data_response' }),
)

export type CreateReferralDataResponse = v.InferOutput<typeof CreateReferralDataResponseSchema>

export const DependentProcessSchema = v.pipe(v.any(), v.metadata({ ref: 'dependent_process' }))

export type DependentProcess = v.InferOutput<typeof DependentProcessSchema>

export const DependentProcessListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(DependentProcessSchema), v.minLength(1), v.maxLength(5)),
    v.description('An array of dependent processes.'),
  ),
  v.metadata({ ref: 'dependent_process_list' }),
)

export type DependentProcessList = v.InferOutput<typeof DependentProcessListSchema>

export const ErrorLocationSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['body', 'path', 'query']), 'body'),
    v.description(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  ),
  v.metadata({ ref: 'error_location' }),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('The value of the field that caused the error.')),
      ),
      location: v.optional(ErrorLocationSchema),
      issue: v.pipe(
        v.string(),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
          ),
        ),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(20000)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'error_link_description' }),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INVALID_REQUEST'),
        message: v.literal(
          'Request is not well-formed, syntactically incorrect, or violates schema.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('AUTHENTICATION_FAILURE'),
        message: v.literal(
          'Authentication failed due to missing authorization header, or invalid authentication credentials.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
    ),
  ),
  v.metadata({ ref: 'error_401' }),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('NOT_AUTHORIZED'),
        message: v.literal('Authorization failed due to insufficient permissions.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The client is not authorized to access this resource, although it may have valid credentials. ',
    ),
  ),
  v.metadata({ ref: 'error_403' }),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_NOT_FOUND'),
        message: v.literal('The specified resource does not exist.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
    ),
  ),
  v.metadata({ ref: 'error_404' }),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_CONFLICT'),
        message: v.literal('The server has detected a conflict while processing this request.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('The server has detected a conflict while processing this request.'),
  ),
  v.metadata({ ref: 'error_409' }),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNSUPPORTED_MEDIA_TYPE'),
        message: v.literal("The server does not support the request payload's media type."),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description("The server does not support the request payload's media type."),
  ),
  v.metadata({ ref: 'error_415' }),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNPROCESSABLE_ENTITY'),
        message: v.literal(
          'The requested action could not be performed, semantically incorrect, or failed business validation.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
    ),
  ),
  v.metadata({ ref: 'error_422' }),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INTERNAL_SERVER_ERROR'),
        message: v.literal('An internal server error occurred.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('SERVICE_UNAVAILABLE'),
        message: v.literal('Service Unavailable.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    ),
    v.metadata({
      examples: [
        {
          name: 'SERVICE_UNAVAILABLE',
          message: 'Service Unavailable.',
          debug_id: '90957fca61718',
          information_link:
            'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'error_503' }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorDefaultSchema = v.pipe(
  v.pipe(
    v.union([
      Error400Schema,
      Error401Schema,
      Error403Schema,
      Error404Schema,
      Error409Schema,
      Error415Schema,
      Error422Schema,
      Error500Schema,
      Error503Schema,
    ]),
    v.description('The default error response.'),
  ),
  v.metadata({ ref: 'error_default' }),
)

export type ErrorDefault = v.InferOutput<typeof ErrorDefaultSchema>

export const FinancialInstrumentsSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ banks: BankListSchema })),
    v.description('Financial instruments attached to this account.'),
  ),
  v.metadata({ ref: 'financial_instruments' }),
)

export type FinancialInstruments = v.InferOutput<typeof FinancialInstrumentsSchema>

export const RestEndpointFeaturesEnumSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The REST endpoint.'),
  ),
  v.metadata({ ref: 'rest_endpoint_features_enum' }),
)

export type RestEndpointFeaturesEnum = v.InferOutput<typeof RestEndpointFeaturesEnumSchema>

export const RestEndpointFeaturesEnumListSchema = v.pipe(
  v.pipe(
    v.array(RestEndpointFeaturesEnumSchema),
    v.description(
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
    ),
  ),
  v.metadata({ ref: 'rest_endpoint_features_enum_list' }),
)

export type RestEndpointFeaturesEnumList = v.InferOutput<typeof RestEndpointFeaturesEnumListSchema>

export const FirstPartyDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      features: RestEndpointFeaturesEnumListSchema,
      seller_nonce: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_:]+$/), v.minCodePoints(44), v.maxCodePoints(128)),
        v.description(
          'S256 - The code verifier must be high-entropy cryptographic random string with a byte length of 43-128 range.',
        ),
      ),
    }),
    v.description('The integration details for PayPal first party REST endpoints.'),
  ),
  v.metadata({ ref: 'first_party_details' }),
)

export type FirstPartyDetails = v.InferOutput<typeof FirstPartyDetailsSchema>

export const RestApiIntegrationRestEndpointFeaturesEnumListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(RestEndpointFeaturesEnumSchema), v.minLength(0), v.maxLength(20)),
    v.description(
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
    ),
  ),
  v.metadata({ ref: 'rest_api_integration_rest_endpoint_features_enum_list' }),
)

export type RestApiIntegrationRestEndpointFeaturesEnumList = v.InferOutput<
  typeof RestApiIntegrationRestEndpointFeaturesEnumListSchema
>

export const SignupModeSchema = v.pipe(
  v.pipe(
    v.literal('VERIFY_WITH_PAYPAL'),
    v.description('Signup Mode to be used for sellers for third party integration.'),
  ),
  v.metadata({ ref: 'signup_mode' }),
)

export type SignupMode = v.InferOutput<typeof SignupModeSchema>

export const ThirdPartyDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        features: RestApiIntegrationRestEndpointFeaturesEnumListSchema,
        signup_mode: SignupModeSchema,
        organization: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The organization to which the account will belong in the partner’s hierarchy, as a path.',
          ),
        ),
      }),
    ),
    v.description('The integration details for PayPal REST endpoints.'),
  ),
  v.metadata({ ref: 'third_party_details' }),
)

export type ThirdPartyDetails = v.InferOutput<typeof ThirdPartyDetailsSchema>

export const RestApiIntegrationSchema = v.pipe(
  v.pipe(
    v.object({
      integration_method: v.pipe(
        v.optional(v.picklist(['BRAINTREE', 'PAYPAL', 'SDK']), 'PAYPAL'),
        v.description('The REST-credential integration method.'),
      ),
      integration_type: v.pipe(
        v.picklist(['FIRST_PARTY', 'THIRD_PARTY']),
        v.description(
          'The type of REST-endpoint integration. To integrate with Braintree v.zero for PayPal REST endpoints, specify `third_party_details`.',
        ),
      ),
      first_party_details: v.optional(FirstPartyDetailsSchema),
      third_party_details: v.optional(ThirdPartyDetailsSchema),
    }),
    v.description('The integration details for PayPal REST endpoints.'),
  ),
  v.metadata({ ref: 'rest_api_integration' }),
)

export type RestApiIntegration = v.InferOutput<typeof RestApiIntegrationSchema>

export const IntegrationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        classic_api_integration: ClassicApiIntegrationSchema,
        rest_api_integration: RestApiIntegrationSchema,
      }),
    ),
    v.description(
      'The integration details for the partner and customer relationship. Required if `operation` is `API_INTEGRATION`.',
    ),
  ),
  v.metadata({ ref: 'integration_details' }),
)

export type IntegrationDetails = v.InferOutput<typeof IntegrationDetailsSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/),
      v.minCodePoints(2),
      v.maxCodePoints(10),
    ),
    v.description(
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
    ),
  ),
  v.metadata({ ref: 'language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LegalConsentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.literal('SHARE_DATA_CONSENT'),
        v.description(
          "The type of consent. `SHARE_DATA_CONSENT` gives consent to you to share your customer's data with PayPal.",
        ),
      ),
      granted: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the customer agreed to share this type of data. To give consent, specify `true`. To withhold consent, specify `false`.',
        ),
      ),
    }),
    v.description('The customer-provided consent.'),
  ),
  v.metadata({ ref: 'legal_consent' }),
)

export type LegalConsent = v.InferOutput<typeof LegalConsentSchema>

export const LegalConsentListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LegalConsentSchema), v.minLength(1), v.maxLength(5)),
    v.description(
      'An array of all consents that the partner has received from this seller. If `SHARE_DATA_CONSENT` is not granted, PayPal does not store customer data.',
    ),
  ),
  v.metadata({ ref: 'legal_consent_list' }),
)

export type LegalConsentList = v.InferOutput<typeof LegalConsentListSchema>

export const OfflineOnboardingPreferenceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The preference details for offline onboarding without UI.'),
  ),
  v.metadata({ ref: 'offline_onboarding_preference' }),
)

export type OfflineOnboardingPreference = v.InferOutput<typeof OfflineOnboardingPreferenceSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.object({
      operation: v.pipe(
        v.picklist([
          'API_INTEGRATION',
          'BANK_ADDITION',
          'BILLING_AGREEMENT',
          'CONTEXTUAL_MARKETING_CONSENT',
          'OFFLINE_ONBOARDING',
          'SALESFORCE_REFERRAL',
        ]),
        v.description(
          'The operation to enable for the customer. To enable the collection of the API permissions that you require to integrate with the customer, specify `API_INTEGRATION`. `BANK_ADDITION` is supported only for the US.',
        ),
      ),
      api_integration_preference: v.optional(IntegrationDetailsSchema),
      offline_onboarding_preference: v.optional(OfflineOnboardingPreferenceSchema),
      billing_agreement: v.optional(BillingAgreementSchema),
    }),
    v.description('The required operation to share data.'),
  ),
  v.metadata({ ref: 'operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(OperationSchema), v.minLength(1), v.maxLength(5)),
    v.description(
      'An array of operations to perform for the customer while they share their data.',
    ),
  ),
  v.metadata({ ref: 'operation_list' }),
)

export type OperationList = v.InferOutput<typeof OperationListSchema>

export const PartnerConfigOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        return_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The URL to which to redirect the customer upon completion of the onboarding process.',
          ),
        ),
        return_url_description: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The description of the return URL.'),
        ),
        show_add_credit_card: v.pipe(
          v.boolean(),
          v.description('Indicates whether to show an add credit card page.'),
        ),
      }),
    ),
    v.description(
      "The preference to customize the web experience of the customer by overriding that is set at the Partner's Account.",
    ),
  ),
  v.metadata({ ref: 'partner_config_override' }),
)

export type PartnerConfigOverride = v.InferOutput<typeof PartnerConfigOverrideSchema>

export const PayoutAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        marketplace: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, specifies that the merchant or platform is offering goods or services on behalf of 3rd party sellers.',
          ),
        ),
        kyc_required: v.pipe(
          v.boolean(),
          v.description('If `true`, specifies that the Kyc is required for the merchant.'),
        ),
        country_transfer_method_currency_selection:
          CountryTransferMethodCurrencySelectionListSchema,
      }),
    ),
    v.description('Payout specific attributes.'),
  ),
  v.metadata({ ref: 'payout_attributes' }),
)

export type PayoutAttributes = v.InferOutput<typeof PayoutAttributesSchema>

export const ProductSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The PayPal product for which the customer is onboarded.'),
  ),
  v.metadata({ ref: 'product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ProductSchema), v.minLength(1), v.maxLength(5)),
    v.description(
      'An array of PayPal products to which the partner wants to onboard the customer.',
    ),
  ),
  v.metadata({ ref: 'product_list' }),
)

export type ProductList = v.InferOutput<typeof ProductListSchema>

export const ReferralDataSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        AccountSchema,
        v.description('The common account model representing the basic account structure.'),
      ),
      v.partial(
        v.object({
          email: v.pipe(
            EmailAddressSchema,
            v.description('Email address of the customer used to create the account.'),
          ),
          preferred_language_code: v.pipe(
            LanguageSchema,
            v.description(
              'The preferred [locale code](/docs/api/reference/locale-codes/) to use in the onboarding flow for the customer.',
            ),
          ),
          tracking_id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description(
              "The partner's unique identifier for this customer in their system which can be used to track user in PayPal.",
            ),
          ),
          partner_config_override: v.pipe(
            PartnerConfigOverrideSchema,
            v.description(
              'The configuration property that the partner intends to override for this onboarding request.',
            ),
          ),
          financial_instruments: v.pipe(
            FinancialInstrumentsSchema,
            v.description("Array of financial instruments attached to the customer's account."),
          ),
          operations: OperationListSchema,
          products: ProductListSchema,
          capabilities: CapabilitiesListSchema,
          outside_process_dependencies: DependentProcessListSchema,
          legal_consents: LegalConsentListSchema,
          payout_attributes: v.pipe(
            PayoutAttributesSchema,
            v.description('Payout specific attributes.'),
          ),
          legal_country_code: v.pipe(CountryCodeSchema, v.description('Legal Country Code.')),
        }),
      ),
    ]),
    v.description("The customer's referral data that partners share with PayPal."),
  ),
  v.metadata({ ref: 'referral_data' }),
)

export type ReferralData = v.InferOutput<typeof ReferralDataSchema>

export const ReferralDataResponseDefinitionsLinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(0), v.maxLength(2)),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'referral_data_response_definitions-link_description_list' }),
)

export type ReferralDataResponseDefinitionsLinkDescriptionList = v.InferOutput<
  typeof ReferralDataResponseDefinitionsLinkDescriptionListSchema
>

export const ReferralDataResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        partner_referral_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description("The ID to access the customer's data shared by the partner with PayPal."),
          v.metadata({ readOnly: true }),
        ),
        submitter_payer_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Z]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('The payer ID of the partner who shared the referral data.'),
          v.metadata({ readOnly: true }),
        ),
        submitter_client_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The client ID of the partner who shared the referral data. This cliend ID will be returned only when the caller is determined as an internal partner, which means the scope of the caller\'s security context only have "https://uri.paypal.com/services/customer/partner-referrals", For more information, see <a href="https://github.paypal.com/Customers-R/partnselleronbnodeserv/blob/b0a631c43e80a4dd43d34c01f479c272b3287796/src/helpers/securityContextHelpers.js#L143">Api Actor type in Typhoon service</a>.',
          ),
          v.metadata({ readOnly: true }),
        ),
        referral_data: ReferralDataSchema,
        links: ReferralDataResponseDefinitionsLinkDescriptionListSchema,
      }),
    ),
    v.description('The share referral data response.'),
  ),
  v.metadata({ ref: 'referral_data_response' }),
)

export type ReferralDataResponse = v.InferOutput<typeof ReferralDataResponseSchema>

export const PartnerReferralIdParamsSchema = resolver(v.string())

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
