import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const _400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('the value of a field is either too short or too long')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('the value of a field does not conform to the expected format')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_VALUE').exactOptional(),
            description: z.literal('the value of a field is invalid').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_ARRAY_LENGTH').exactOptional(),
            description: z
              .literal('the number of items in an array parameter is too small or too large')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '400' })

export type _400 = z.infer<typeof _400Schema>

export const _401Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('AUTHORIZATION_ERROR').exactOptional(),
            description: z.literal('This API call is not authorized').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '401' })

export type _401 = z.infer<typeof _401Schema>

export const _403Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('PERMISSION_DENIED').exactOptional(),
            description: z
              .literal(
                'You do not have permission to access or perform operations on this resource.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '403' })

export type _403 = z.infer<typeof _403Schema>

export const _422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_NOT_FOUND').exactOptional(),
            description: z.literal('Account for this Partner ID does not exist.').exactOptional(),
          }),
          z.object({
            issue: z.literal('ACCOUNT_STATUS_ERROR').exactOptional(),
            description: z.string().exactOptional(),
          }),
          z.object({
            issue: z.literal('PRODUCT_PPCP_UNAUTHORIZED').exactOptional(),
            description: z
              .literal('Account has not been configured to use PayPal Complete Payments')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '422' })

export type _422 = z.infer<typeof _422Schema>

export const NameSchema = z
  .object({
    prefix: z
      .string()
      .max(140)
      .meta({ description: "The prefix, or title, to the party's name." })
      .exactOptional(),
    given_name: z
      .string()
      .max(140)
      .meta({ description: "When the party is a person, the party's given, or first, name." })
      .exactOptional(),
    surname: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
    suffix: z
      .string()
      .max(140)
      .meta({ description: "The suffix for the party's name." })
      .exactOptional(),
    full_name: z
      .string()
      .max(300)
      .meta({ description: "When the party is a person, the party's full name." })
      .exactOptional(),
  })
  .meta({ description: 'The name of the party.' })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const PersonNameTypeSchema = z
  .literal('LEGAL')
  .meta({ description: "The person's name type." })
  .meta({ ref: 'person_name_type' })

export type PersonNameType = z.infer<typeof PersonNameTypeSchema>

export const PersonNameSchema = z
  .intersection(
    z.intersection(
      NameSchema,
      z.object({
        type: PersonNameTypeSchema.meta({
          description: 'The type of name. Currently supported values are: `LEGAL`.',
        }).exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['type'].every((key) => key in val))
      .meta({ description: 'The name of the person.' }),
  )
  .meta({ ref: 'person_name' })

export type PersonName = z.infer<typeof PersonNameSchema>

export const PersonNameListSchema = z
  .array(PersonNameSchema)
  .min(0)
  .max(5)
  .meta({ description: 'The name of the person.' })
  .meta({ ref: 'person_name_list' })

export type PersonNameList = z.infer<typeof PersonNameListSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/docs/api/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const AddressDetailsSchema = z
  .object({
    street_number: z.string().max(100).meta({ description: 'The street number.' }).exactOptional(),
    street_name: z
      .string()
      .max(100)
      .meta({ description: 'The street name. Just `Drury` in `Drury Lane`.' })
      .exactOptional(),
    street_type: z
      .string()
      .max(100)
      .meta({
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      })
      .exactOptional(),
    delivery_service: z
      .string()
      .max(100)
      .meta({
        description: 'The delivery service. Post office box, bag number, or post office name.',
      })
      .exactOptional(),
    building_name: z
      .string()
      .max(100)
      .meta({
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      })
      .exactOptional(),
    sub_building: z
      .string()
      .max(100)
      .meta({
        description:
          'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  })
  .meta({ ref: 'address_details' })

export type AddressDetails = z.infer<typeof AddressDetailsSchema>

export const AddressPortableSchema = z
  .object({
    address_line_1: z
      .string()
      .max(300)
      .meta({
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      })
      .exactOptional(),
    address_line_2: z
      .string()
      .max(300)
      .meta({
        description: 'The second line of the address. For example, suite or apartment number.',
      })
      .exactOptional(),
    address_line_3: z
      .string()
      .max(100)
      .meta({
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      })
      .exactOptional(),
    admin_area_4: z
      .string()
      .max(100)
      .meta({
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      })
      .exactOptional(),
    admin_area_3: z
      .string()
      .max(100)
      .meta({
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      })
      .exactOptional(),
    admin_area_2: z
      .string()
      .max(120)
      .meta({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' })
      .exactOptional(),
    admin_area_1: z
      .string()
      .max(300)
      .meta({
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      })
      .exactOptional(),
    postal_code: z
      .string()
      .max(60)
      .meta({
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      })
      .exactOptional(),
    country_code: CountryCodeSchema,
    address_details: AddressDetailsSchema.exactOptional(),
  })
  .meta({
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  })
  .meta({ ref: 'address_portable' })

export type AddressPortable = z.infer<typeof AddressPortableSchema>

export const PersonAddressTypeSchema = z
  .literal('HOME')
  .meta({ description: 'The address type under which the provided address is tagged.' })
  .meta({ ref: 'person_address_type' })

export type PersonAddressType = z.infer<typeof PersonAddressTypeSchema>

export const PersonAddressDetailSchema = z
  .intersection(
    z.intersection(
      AddressPortableSchema,
      z.object({
        type: PersonAddressTypeSchema.meta({
          description: 'The address type under which this is classified.',
        }).exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['type'].every((key) => key in val))
      .meta({ description: 'A simple postal address with coarse-grained fields.' }),
  )
  .meta({ ref: 'person_address_detail' })

export type PersonAddressDetail = z.infer<typeof PersonAddressDetailSchema>

export const PersonAddressDetailListSchema = z
  .array(PersonAddressDetailSchema)
  .min(0)
  .max(5)
  .meta({ description: 'The list of addresses associated with the person.' })
  .meta({ ref: 'person_address_detail_list' })

export type PersonAddressDetailList = z.infer<typeof PersonAddressDetailListSchema>

export const PhoneSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[0-9]{1,3}?$/)
      .min(1)
      .max(3)
      .meta({
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    extension_number: z
      .string()
      .regex(/^[0-9]{1,15}?$/)
      .min(1)
      .max(15)
      .meta({ description: 'The extension number.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })
  .meta({ ref: 'phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const PhoneTypeSchema = z
  .enum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'])
  .meta({ description: 'The phone type.' })
  .meta({ ref: 'phone_type' })

export type PhoneType = z.infer<typeof PhoneTypeSchema>

export const PersonPhoneDetailSchema = z
  .intersection(
    z.intersection(
      PhoneSchema,
      z.object({
        type: PhoneTypeSchema.meta({
          description: 'The type of phone number provided. For example, home, work, or mobile.',
        }).exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['type'].every((key) => key in val))
      .meta({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      }),
  )
  .meta({ ref: 'person_phone_detail' })

export type PersonPhoneDetail = z.infer<typeof PersonPhoneDetailSchema>

export const PersonPhoneDetailListSchema = z
  .array(PersonPhoneDetailSchema)
  .min(0)
  .max(5)
  .meta({ description: 'The list of phone numbers associated with the person.' })
  .meta({ ref: 'person_phone_detail_list' })

export type PersonPhoneDetailList = z.infer<typeof PersonPhoneDetailListSchema>

export const DateNoTimeSchema = z
  .string()
  .regex(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .length(10)
  .meta({
    description:
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  })
  .meta({ ref: 'date_no_time' })

export type DateNoTime = z.infer<typeof DateNoTimeSchema>

export const BirthDetailsSchema = z
  .object({
    date_of_birth: DateNoTimeSchema.meta({
      description:
        'date of birth, fomrat [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  })
  .meta({ description: 'Date of birth data provided by the user' })
  .meta({ ref: 'birth_details' })

export type BirthDetails = z.infer<typeof BirthDetailsSchema>

export const LabelsSchema = z
  .string()
  .meta({ description: 'A document label.' })
  .meta({ ref: 'labels' })

export type Labels = z.infer<typeof LabelsSchema>

export const LabelsListSchema = z
  .array(LabelsSchema)
  .min(1)
  .max(50)
  .meta({
    description:
      'The document labels. A document could be classfied to multiple categories. For example, a bill document can be classfified as `BILL DOCUMENT` and `UTILITY DOCUMENT`.',
  })
  .meta({ ref: 'labels_list' })

export type LabelsList = z.infer<typeof LabelsListSchema>

export const DateTimeSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
  .meta({
    description:
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  })
  .meta({ ref: 'date_time' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const FileReferenceSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the referenced file.' })
      .exactOptional(),
    reference_url: z
      .url()
      .min(1)
      .max(2000)
      .meta({ description: 'The reference URL for the file.' })
      .exactOptional(),
    content_type: z
      .string()
      .meta({
        description:
          'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
      })
      .exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    size: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The size of the file, in bytes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or another custom store.',
  })
  .meta({ ref: 'file_reference' })

export type FileReference = z.infer<typeof FileReferenceSchema>

export const FileReferenceListSchema = z
  .array(FileReferenceSchema)
  .min(1)
  .max(50)
  .meta({
    description:
      'The files contained in the document. For example, a document could be represented by a front page file and a back page file, etc.',
  })
  .meta({ ref: 'file_reference_list' })

export type FileReferenceList = z.infer<typeof FileReferenceListSchema>

export const LinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  })
  .meta({ ref: 'link_description' })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(10)
  .meta({ description: 'The HATEOAS links.', readOnly: true })
  .meta({ ref: 'link_description_list' })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const DocumentSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9A-Z]+$/)
      .min(1)
      .max(20)
      .meta({ description: 'The encrypted identifier for the document.', readOnly: true })
      .exactOptional(),
    labels: LabelsListSchema.exactOptional(),
    name: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(100)
      .meta({ description: 'The file name.' })
      .exactOptional(),
    identification_number: z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(100)
      .meta({
        description:
          'The number for the document. It is the ID number if the document is `ID CARD`, the passport number if the document is `PASSPORT`, etc.',
      })
      .exactOptional(),
    issue_date: DateNoTimeSchema.meta({
      description: 'The issue date of the document.',
    }).exactOptional(),
    expiry_date: DateNoTimeSchema.meta({
      description: 'The expire data of the document.',
    }).exactOptional(),
    issuing_country_code: CountryCodeSchema.meta({
      description: 'The country code of the document.',
    }).exactOptional(),
    files: FileReferenceListSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The document object.' })
  .meta({ ref: 'document' })

export type Document = z.infer<typeof DocumentSchema>

export const PersonDocumentTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The type of documents.' })
  .meta({ ref: 'person_document_type' })

export type PersonDocumentType = z.infer<typeof PersonDocumentTypeSchema>

export const PersonDocumentSchema = z
  .intersection(
    z.intersection(
      DocumentSchema,
      z.object({
        type: PersonDocumentTypeSchema.meta({
          description: 'The actual type of the document. It could be `ID_CARD`, `PASSPORT`, etc.',
        }).exactOptional(),
      }),
    ),
    z.any().meta({ description: 'The documents associated with the person.' }),
  )
  .meta({ ref: 'person_document' })

export type PersonDocument = z.infer<typeof PersonDocumentSchema>

export const PersonDocumentListSchema = z
  .array(PersonDocumentSchema)
  .min(0)
  .max(20)
  .meta({
    description:
      "A person's or party's related document data collected from the customer. For example SSN, ITIN, or business registration number collected from the user. <blockquote><strong>Note:</strong> This field is not applicable for POST [/v2/customer/partner-referrals](/docs/api/partner-referrals/v2/#partner-referrals_create) API calls.</blockquote>",
  })
  .meta({ ref: 'person_document_list' })

export type PersonDocumentList = z.infer<typeof PersonDocumentListSchema>

export const PersonSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9A-Z]+$/)
      .min(1)
      .max(20)
      .meta({ description: 'The encrypted party ID.', readOnly: true })
      .exactOptional(),
    names: PersonNameListSchema.exactOptional(),
    citizenship: CountryCodeSchema.meta({
      description: 'The citizenship country code of the person.',
    }).exactOptional(),
    addresses: PersonAddressDetailListSchema.exactOptional(),
    phones: PersonPhoneDetailListSchema.exactOptional(),
    birth_details: BirthDetailsSchema.meta({
      description: "The person's birth details.",
    }).exactOptional(),
    documents: PersonDocumentListSchema.exactOptional(),
  })
  .meta({ description: 'Details of the person or party.' })
  .meta({ ref: 'person' })

export type Person = z.infer<typeof PersonSchema>

export const IndividualOwnerTypeSchema = z
  .literal('PRIMARY')
  .meta({ description: 'Role of the person party played in the account.' })
  .meta({ ref: 'individual_owner_type' })

export type IndividualOwnerType = z.infer<typeof IndividualOwnerTypeSchema>

export const IndividualOwnerSchema = z
  .intersection(
    z.intersection(
      PersonSchema,
      z.object({
        type: IndividualOwnerTypeSchema.meta({
          description: 'The actual role of this user on the account, PRIMARY/SECONDARY.',
        }).exactOptional(),
      }),
    ),
    z.any().meta({ description: 'The individual owner of the account.' }),
  )
  .meta({ ref: 'individual_owner' })

export type IndividualOwner = z.infer<typeof IndividualOwnerSchema>

export const IndividualOwnerListSchema = z
  .array(IndividualOwnerSchema)
  .min(0)
  .max(2)
  .meta({
    description:
      'List of owners in the account. There should be only one primary account owner which is mentioned in their role_type.',
  })
  .meta({ ref: 'individual_owner_list' })

export type IndividualOwnerList = z.infer<typeof IndividualOwnerListSchema>

export const BusinessTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The business types classified' })
  .meta({ ref: 'business_type' })

export type BusinessType = z.infer<typeof BusinessTypeSchema>

export const BusinessSubTypeSchema = z
  .enum([
    'ASSO_TYPE_INCORPORATED',
    'ASSO_TYPE_NON_INCORPORATED',
    'GOVT_TYPE_ENTITY',
    'GOVT_TYPE_EMANATION',
    'GOVT_TYPE_ESTD_COMM',
    'GOVT_TYPE_ESTD_FC',
    'GOVT_TYPE_ESTD_ST_TR',
  ])
  .meta({ description: 'Sub classification of the business type' })
  .meta({ ref: 'business_sub_type' })

export type BusinessSubType = z.infer<typeof BusinessSubTypeSchema>

export const BusinessTypeInfoSchema = z
  .object({
    type: BusinessTypeSchema.meta({
      description: 'Type of business entity like corporation, sole prop, governmental.',
    }).exactOptional(),
    subtype: BusinessSubTypeSchema.meta({
      description: 'The sub classification of the business type.',
    }).exactOptional(),
  })
  .meta({ description: 'The type and subtype of the business.' })
  .meta({ ref: 'business_type_info' })

export type BusinessTypeInfo = z.infer<typeof BusinessTypeInfoSchema>

export const BusinessIndustrySchema = z
  .object({
    category: z
      .string()
      .regex(/^\d+$/)
      .min(1)
      .max(20)
      .meta({
        description:
          "The customer's business category code. PayPal uses industry standard seller category codes.",
      }),
    mcc_code: z
      .string()
      .regex(/^\d+$/)
      .min(1)
      .max(20)
      .meta({
        description:
          "The customer's business seller category code. PayPal uses industry standard seller category codes.",
      }),
    subcategory: z
      .string()
      .regex(/^\d+$/)
      .min(1)
      .max(20)
      .meta({
        description:
          "The customer's business subcategory code. PayPal uses industry standard seller subcategory codes.",
      }),
  })
  .meta({ description: 'The category, subcategory and MCC code of the business.' })
  .meta({ ref: 'business_industry' })

export type BusinessIndustry = z.infer<typeof BusinessIndustrySchema>

export const BusinessNameSchema = z
  .object({
    business_name: z
      .string()
      .max(300)
      .meta({ description: 'Required. The business name of the party.' })
      .exactOptional(),
  })
  .meta({ description: 'The business name of the party.' })
  .meta({ ref: 'business_name' })

export type BusinessName = z.infer<typeof BusinessNameSchema>

export const BusinessNameTypeSchema = z
  .enum(['DOING_BUSINESS_AS', 'LEGAL_NAME'])
  .meta({ description: 'Business name type' })
  .meta({ ref: 'business_name_type' })

export type BusinessNameType = z.infer<typeof BusinessNameTypeSchema>

export const BusinessNameDetailSchema = z
  .intersection(
    z.intersection(
      BusinessNameSchema,
      z.object({
        type: BusinessNameTypeSchema.meta({
          description: 'The type of business name. For example, trading name.',
        }).exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['type'].every((key) => key in val))
      .meta({ description: 'Name of the business provided.' }),
  )
  .meta({ ref: 'business_name_detail' })

export type BusinessNameDetail = z.infer<typeof BusinessNameDetailSchema>

export const BusinessNameDetailListSchema = z
  .array(BusinessNameDetailSchema)
  .min(0)
  .max(5)
  .meta({ description: 'Name of the business.' })
  .meta({ ref: 'business_name_detail_list' })

export type BusinessNameDetailList = z.infer<typeof BusinessNameDetailListSchema>

export const EmailAddressSchema = z
  .string()
  .regex(/^.+@[^"\-].+$/)
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })
  .meta({ ref: 'email_address' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const EmailSchema = z
  .object({
    type: z.literal('CUSTOMER_SERVICE').meta({ description: 'The role of the email address.' }),
    email: EmailAddressSchema,
  })
  .meta({ description: 'An email address at which the person or business can be contacted.' })
  .meta({ ref: 'email' })

export type Email = z.infer<typeof EmailSchema>

export const EmailListSchema = z
  .array(EmailSchema)
  .min(0)
  .max(5)
  .meta({ description: 'Email addresses of the business.' })
  .meta({ ref: 'email_list' })

export type EmailList = z.infer<typeof EmailListSchema>

export const BusinessAddressTypeSchema = z
  .literal('WORK')
  .meta({ description: 'Address type under which the provided address is tagged' })
  .meta({ ref: 'business_address_type' })

export type BusinessAddressType = z.infer<typeof BusinessAddressTypeSchema>

export const BusinessAddressDetailSchema = z
  .intersection(
    z.intersection(
      AddressPortableSchema,
      z.object({
        type: BusinessAddressTypeSchema.meta({
          description:
            'The address type under which this is classified. For example, shipping or dropoff.',
        }).exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['type'].every((key) => key in val))
      .meta({ description: 'A simple postal address with coarse-grained fields.' }),
  )
  .meta({ ref: 'business_address_detail' })

export type BusinessAddressDetail = z.infer<typeof BusinessAddressDetailSchema>

export const BusinessAddressDetailListSchema = z
  .array(BusinessAddressDetailSchema)
  .min(0)
  .max(5)
  .meta({ description: 'List of addresses associated with the business entity.' })
  .meta({ ref: 'business_address_detail_list' })

export type BusinessAddressDetailList = z.infer<typeof BusinessAddressDetailListSchema>

export const BusinessPhoneTypeSchema = z
  .enum(['CUSTOMER_SERVICE', 'BUSINESS'])
  .meta({ description: 'The type of phone number provided. For example, home, work, or mobile.' })
  .meta({ ref: 'business_phone_type' })

export type BusinessPhoneType = z.infer<typeof BusinessPhoneTypeSchema>

export const BusinessPhoneDetailSchema = z
  .intersection(
    z.intersection(
      PhoneSchema,
      z.object({
        type: BusinessPhoneTypeSchema.meta({
          description: 'The type of phone number provided. For example, home, work, or mobile.',
        }).exactOptional(),
      }),
    ),
    z
      .looseObject({})
      .refine((val) => ['type'].every((key) => key in val))
      .meta({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
      }),
  )
  .meta({ ref: 'business_phone_detail' })

export type BusinessPhoneDetail = z.infer<typeof BusinessPhoneDetailSchema>

export const BusinessPhoneDetailListSchema = z
  .array(BusinessPhoneDetailSchema)
  .min(0)
  .max(5)
  .meta({ description: 'List of phone number associated with the business.' })
  .meta({ ref: 'business_phone_detail_list' })

export type BusinessPhoneDetailList = z.infer<typeof BusinessPhoneDetailListSchema>

export const BusinessDocumentTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The type of documents.' })
  .meta({ ref: 'business_document_type' })

export type BusinessDocumentType = z.infer<typeof BusinessDocumentTypeSchema>

export const BusinessDocumentSchema = z
  .intersection(
    z.intersection(
      DocumentSchema,
      z.object({
        type: BusinessDocumentTypeSchema.meta({
          description: 'The actual type of the document.',
        }).exactOptional(),
      }),
    ),
    z.any().meta({ description: 'The documents associated with the business.' }),
  )
  .meta({ ref: 'business_document' })

export type BusinessDocument = z.infer<typeof BusinessDocumentSchema>

export const BusinessDocumentListSchema = z
  .array(BusinessDocumentSchema)
  .min(0)
  .max(20)
  .meta({
    description:
      'Business Party related Document data collected from the customer.. For example SSN, ITIN, Business registration number that were collected from the user.',
  })
  .meta({ ref: 'business_document_list' })

export type BusinessDocumentList = z.infer<typeof BusinessDocumentListSchema>

export const BusinessSchema = z
  .object({
    business_type: BusinessTypeInfoSchema.meta({
      description:
        'Information related to the business like the nature of business, started date etc.',
    }).exactOptional(),
    business_industry: BusinessIndustrySchema.meta({
      description:
        'Information related to the business like the nature of business, started date etc.',
    }).exactOptional(),
    business_incorporation: z
      .object({
        incorporation_country_code: CountryCodeSchema.meta({
          description: 'The incorporation country code.',
        }).exactOptional(),
        incorporation_date: DateNoTimeSchema.meta({
          description: 'date of incorporation',
        }).exactOptional(),
      })
      .meta({ description: 'Business incorporation information.' })
      .exactOptional(),
    names: BusinessNameDetailListSchema.exactOptional(),
    emails: EmailListSchema.exactOptional(),
    website: z
      .url()
      .min(1)
      .max(50)
      .meta({ description: 'Website of the business.' })
      .exactOptional(),
    addresses: BusinessAddressDetailListSchema.exactOptional(),
    phones: BusinessPhoneDetailListSchema.exactOptional(),
    documents: BusinessDocumentListSchema.exactOptional(),
  })
  .meta({ ref: 'business' })

export type Business = z.infer<typeof BusinessSchema>

export const PercentageSchema = z
  .string()
  .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .meta({
    description:
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  })
  .meta({ ref: 'percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const IndividualBeneficialOwnerSchema = z
  .intersection(
    z.intersection(
      PersonSchema,
      z.object({
        percentage_of_ownership: PercentageSchema.meta({
          description: 'The percentage of shares this person owns in the company.',
        }).exactOptional(),
      }),
    ),
    z.any().meta({ description: 'The individual owner of the account.' }),
  )
  .meta({ ref: 'individual_beneficial_owner' })

export type IndividualBeneficialOwner = z.infer<typeof IndividualBeneficialOwnerSchema>

export const IndividualBeneficialOwnerListSchema = z
  .array(IndividualBeneficialOwnerSchema)
  .min(0)
  .max(5)
  .meta({ description: 'Individual beneficial owners.' })
  .meta({ ref: 'individual_beneficial_owner_list' })

export type IndividualBeneficialOwnerList = z.infer<typeof IndividualBeneficialOwnerListSchema>

export const BusinessBeneficialOwnerSchema = z
  .intersection(
    z.intersection(
      BusinessSchema,
      z.object({
        percentage_of_ownership: PercentageSchema.meta({
          description: 'The percentage of shares this person owns in the company.',
        }).exactOptional(),
      }),
    ),
    z.any().meta({ description: 'The business beneficial owner of the account.' }),
  )
  .meta({ ref: 'business_beneficial_owner' })

export type BusinessBeneficialOwner = z.infer<typeof BusinessBeneficialOwnerSchema>

export const BusinessBeneficialOwnerListSchema = z
  .array(BusinessBeneficialOwnerSchema)
  .min(0)
  .max(5)
  .meta({ description: 'Business beneficial owners.' })
  .meta({ ref: 'business_beneficial_owner_list' })

export type BusinessBeneficialOwnerList = z.infer<typeof BusinessBeneficialOwnerListSchema>

export const BeneficialOwnersSchema = z
  .object({
    individual_beneficial_owners: IndividualBeneficialOwnerListSchema.exactOptional(),
    business_beneficial_owners: BusinessBeneficialOwnerListSchema.exactOptional(),
  })
  .meta({ description: 'Beneficial owners of the entity.' })
  .meta({ ref: 'beneficial_owners' })

export type BeneficialOwners = z.infer<typeof BeneficialOwnersSchema>

export const CurrencyCodeSchema = z
  .string()
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  })
  .meta({ ref: 'currency_code' })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const MoneySchema = z
  .object({
    currency_code: CurrencyCodeSchema,
    value: z
      .string()
      .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
      .max(32)
      .meta({
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
      }),
  })
  .meta({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })
  .meta({ ref: 'money' })

export type Money = z.infer<typeof MoneySchema>

export const CurrencyRangeSchema = z
  .strictObject({
    minimum_amount: MoneySchema.meta({
      description: 'The minimum inclusive amount for the range.',
    }).exactOptional(),
    maximum_amount: MoneySchema.meta({
      description: 'The maximum inclusive amount for the range.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The currency range, from the minimum inclusive amount to the maximum inclusive amount.',
  })
  .meta({ ref: 'currency_range' })

export type CurrencyRange = z.infer<typeof CurrencyRangeSchema>

export const PurposeCodeEnumSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The purpose code. Required only for India. For more information, see the Reserve Bank Of India web site. Value is:<ul><li><code>P0104</code>. Cross border delivery of goods and services.</li><li><code>P0301</code>. Business related travel purchase.</li><li><code>P0801</code>. Hardware consulting.</li><li><code>P0802</code>. Software consulting.</li><li><code>P0803</code>. Data processing consulting.</li><li><code>P0805</code>. Freelance journalism.</li><li><code>P0806</code>. Other information services.</li><li><code>P0902</code>. Licensing revenues.</li><li><code>P1004</code>. Legal.</li><li><code>P1005</code>. Accounting and tax.</li><li><code>P1006</code>. Business and management consultancy.</li><li><code>P1007</code>. Advertising and market research.</li><li><code>P1008</code>. Research and development.</li><li><code>P1009</code>. Architectural services.</li></ul>',
  })
  .meta({ ref: 'purpose_code_enum' })

export type PurposeCodeEnum = z.infer<typeof PurposeCodeEnumSchema>

export const BusinessEntitySchema = z
  .intersection(
    z.intersection(
      z.intersection(
        BusinessSchema.meta({ description: 'Common business information section.' }),
        z.any().meta({ description: 'Common business information section.' }),
      ),
      z
        .object({
          beneficial_owners: BeneficialOwnersSchema.meta({
            description:
              'List of beneficial owners part of the entity. They can be either a Person or a business entity.',
          }).exactOptional(),
          annual_sales_volume_range: CurrencyRangeSchema.meta({
            description: 'The range for the total annual sales volume of the business.',
          }).exactOptional(),
          average_monthly_volume_range: CurrencyRangeSchema.meta({
            description: 'The range for the average monthly volume of the business.',
          }).exactOptional(),
          purpose_code: z
            .any()
            .meta({ description: "The account's purpose code." })
            .exactOptional(),
          business_description: z
            .string()
            .min(1)
            .max(256)
            .meta({
              description: 'The business goals description. For example, a mission statement.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Additional business information section.' }),
    ),
    z.any().meta({ description: 'The business entity of the account.' }),
  )
  .meta({ ref: 'business_entity' })

export type BusinessEntity = z.infer<typeof BusinessEntitySchema>

export const AccountSchema = z
  .object({
    individual_owners: IndividualOwnerListSchema.exactOptional(),
    business_entity: BusinessEntitySchema.meta({
      description: 'Business entity of the account.',
    }).exactOptional(),
  })
  .meta({
    description: 'Common account object to hold the account related details of the customer.',
  })
  .meta({ ref: 'account' })

export type Account = z.infer<typeof AccountSchema>

export const IdentifierSchema = z
  .strictObject({
    type: z
      .enum([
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
      ])
      .meta({ description: 'The bank account ID type.' })
      .exactOptional(),
    value: z
      .string()
      .regex(/^[A-Za-z0-9-_.+\/ =]+/)
      .min(1)
      .max(125)
      .meta({ description: 'The value of account identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'The bank account ID. An ID with `ROUTING_NUMBER_1` is required.' })
  .meta({ ref: 'identifier' })

export type Identifier = z.infer<typeof IdentifierSchema>

export const IdentifierListSchema = z
  .array(IdentifierSchema)
  .min(0)
  .max(20)
  .meta({
    description:
      'An array of instrument institute attributes. Used with the account number to uniquely identify the instrument. Value is:<ul><li>For banks with IBAN information, the IBAN number.</li><li>For banks with BBAN information, the BBAN number.</li><li>For banks with both IBAN and BBAN information, the IBAN number.</li></ul>',
  })
  .meta({ ref: 'identifier_list' })

export type IdentifierList = z.infer<typeof IdentifierListSchema>

export const CountryCode2Schema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code-2' })

export type CountryCode2 = z.infer<typeof CountryCode2Schema>

export const MandateSchema = z
  .strictObject({
    accepted: z.boolean().meta({ description: 'Whether mandate was accepted or not.' }),
  })
  .meta({ description: 'Seller’s consent to operate on this financial instrument.' })
  .meta({ ref: 'mandate' })

export type Mandate = z.infer<typeof MandateSchema>

export const BankSchema = z
  .strictObject({
    nick_name: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(50)
      .meta({ description: "The user-provided short name for the user's bank account." })
      .exactOptional(),
    account_number: z
      .string()
      .regex(/\d+/)
      .min(1)
      .max(50)
      .meta({ description: 'The bank account number.' }),
    account_type: z
      .enum(['CHECKING', 'SAVINGS'])
      .meta({ description: 'The type of bank account.' }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'The primary currency code of the bank account.',
    }).exactOptional(),
    identifiers: IdentifierListSchema.exactOptional(),
    branch_location: z
      .object({
        address_line_1: z
          .string()
          .max(300)
          .meta({
            description:
              'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
          })
          .exactOptional(),
        address_line_2: z
          .string()
          .max(300)
          .meta({
            description: 'The second line of the address. For example, suite or apartment number.',
          })
          .exactOptional(),
        admin_area_2: z
          .string()
          .max(120)
          .meta({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' })
          .exactOptional(),
        admin_area_1: z
          .string()
          .max(300)
          .meta({
            description:
              'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
          })
          .exactOptional(),
        postal_code: z
          .string()
          .max(60)
          .meta({
            description:
              'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          })
          .exactOptional(),
        country_code: CountryCode2Schema,
      })
      .meta({
        description:
          'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
      })
      .exactOptional(),
    mandate: MandateSchema.meta({ description: 'Mandate for this bank account.' }).exactOptional(),
  })
  .meta({ description: 'The bank account information.' })
  .meta({ ref: 'bank' })

export type Bank = z.infer<typeof BankSchema>

export const BankListSchema = z
  .array(BankSchema)
  .min(0)
  .max(5)
  .meta({ description: 'An array of banks attached to this managed account.' })
  .meta({ ref: 'bank_list' })

export type BankList = z.infer<typeof BankListSchema>

export const BillingExperiencePreferenceSchema = z
  .strictObject({
    experience_id: z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(20)
      .meta({ description: 'The ID of the payment web experience profile.' })
      .exactOptional(),
    billing_context_set: z
      .boolean()
      .meta({
        description:
          'Indicates whether the partner has already displayed the billing context to the seller.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The preference that customizes the billing experience of the customer.' })
  .meta({ ref: 'billing_experience_preference' })

export type BillingExperiencePreference = z.infer<typeof BillingExperiencePreferenceSchema>

export const BillingAgreementSchema = z
  .strictObject({
    description: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(125)
      .meta({ description: 'The billing agreement description.' })
      .exactOptional(),
    billing_experience_preference: BillingExperiencePreferenceSchema.exactOptional(),
    merchant_custom_data: z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(125)
      .meta({ description: 'The custom data for the billing agreement.' })
      .exactOptional(),
    approval_url: z
      .url()
      .min(1)
      .max(125)
      .meta({ description: 'The URL to which to redirect seller to accept the billing agreement.' })
      .exactOptional(),
    ec_token: z
      .string()
      .regex(/^[0-9A-Z_-]+$/)
      .min(1)
      .max(50)
      .meta({ description: 'The billing agreement token for the agreement.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the billing agreement between the partner and a seller.' })
  .meta({ ref: 'billing_agreement' })

export type BillingAgreement = z.infer<typeof BillingAgreementSchema>

export const CapabilitiesSchema = z
  .enum(['PAYPAL_WALLET_VAULTING_ADVANCED', 'PAY_UPON_INVOICE', 'APPLE_PAY', 'GOOGLE_PAY'])
  .meta({
    description:
      'Optional capabilities of the selected PayPal product for which the customer is being onboarded.',
  })
  .meta({ ref: 'capabilities' })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const CapabilitiesListSchema = z
  .array(CapabilitiesSchema)
  .min(1)
  .max(5)
  .meta({
    description:
      'An array of capabilities which the partner wants to enable for the selected products. Supported only when products are specified.',
  })
  .meta({ ref: 'capabilities_list' })

export type CapabilitiesList = z.infer<typeof CapabilitiesListSchema>

export const ClassicApiIntegrationSchema = z
  .strictObject({})
  .meta({ description: 'The integration details for PayPal CLASSIC endpoints.' })
  .meta({ ref: 'classic_api_integration' })

export type ClassicApiIntegration = z.infer<typeof ClassicApiIntegrationSchema>

export const CurrencyCode2Schema = z
  .string()
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/docs/api/reference/currency-codes/) that identifies the currency.',
  })
  .meta({ ref: 'currency_code-2' })

export type CurrencyCode2 = z.infer<typeof CurrencyCode2Schema>

export const CurrencyCodeListSchema = z
  .array(CurrencyCode2Schema)
  .min(1)
  .max(50)
  .meta({ description: 'Requested Currencies for a Transfer Method.' })
  .meta({ ref: 'currency_code_list' })

export type CurrencyCodeList = z.infer<typeof CurrencyCodeListSchema>

export const TransferMethodSchema = z
  .strictObject({
    transfer_method_type: z
      .enum(['BANK_ACCOUNT', 'PAYPAL', 'VENMO', 'WIRE_ACCOUNT'])
      .meta({ description: 'Transfer Method type.' })
      .exactOptional(),
    currencies: CurrencyCodeListSchema.exactOptional(),
  })
  .meta({ description: 'Requested transfer method and currency for a country.' })
  .meta({ ref: 'transfer_method' })

export type TransferMethod = z.infer<typeof TransferMethodSchema>

export const TransferMethodListSchema = z
  .array(TransferMethodSchema)
  .min(1)
  .max(50)
  .meta({ description: 'Requested transfer method and currency for a country.' })
  .meta({ ref: 'transfer_method_list' })

export type TransferMethodList = z.infer<typeof TransferMethodListSchema>

export const CountryTransferMethodCurrencySelectionSchema = z
  .strictObject({
    country: CountryCodeSchema.meta({ description: 'Country.' }).exactOptional(),
    transfer_methods: TransferMethodListSchema.exactOptional(),
  })
  .meta({ description: 'Requested country, transfer method and currency.' })
  .meta({ ref: 'country_transfer_method_currency_selection' })

export type CountryTransferMethodCurrencySelection = z.infer<
  typeof CountryTransferMethodCurrencySelectionSchema
>

export const CountryTransferMethodCurrencySelectionListSchema = z
  .array(CountryTransferMethodCurrencySelectionSchema)
  .min(1)
  .max(50)
  .meta({ description: 'Requested country, transfer method and currency.' })
  .meta({ ref: 'country_transfer_method_currency_selection_list' })

export type CountryTransferMethodCurrencySelectionList = z.infer<
  typeof CountryTransferMethodCurrencySelectionListSchema
>

export const DefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(1)
  .max(10)
  .meta({
    description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = z.infer<typeof DefinitionsLinkDescriptionListSchema>

export const CreateReferralDataResponseSchema = z
  .object({ links: DefinitionsLinkDescriptionListSchema.exactOptional() })
  .meta({ description: 'The shared referral data.' })
  .meta({ ref: 'create_referral_data_response' })

export type CreateReferralDataResponse = z.infer<typeof CreateReferralDataResponseSchema>

export const DependentProcessSchema = z.any().meta({ ref: 'dependent_process' })

export type DependentProcess = z.infer<typeof DependentProcessSchema>

export const DependentProcessListSchema = z
  .array(DependentProcessSchema)
  .min(1)
  .max(5)
  .meta({ description: 'An array of dependent processes.' })
  .meta({ ref: 'dependent_process_list' })

export type DependentProcessList = z.infer<typeof DependentProcessListSchema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })
  .meta({ ref: 'error_location' })

export type ErrorLocation = z.infer<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: ErrorLocationSchema.exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })
  .meta({ ref: 'error_details' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(20000)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })
  .meta({ ref: 'error_link_description' })

export type ErrorLinkDescription = z.infer<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = z
  .object({
    name: z.literal('INVALID_REQUEST').exactOptional(),
    message: z
      .literal('Request is not well-formed, syntactically incorrect, or violates schema.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request is not well-formed, syntactically incorrect, or violates schema.' })
  .meta({ ref: 'error_400' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error401Schema = z
  .object({
    name: z.literal('AUTHENTICATION_FAILURE').exactOptional(),
    message: z
      .literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })
  .meta({ ref: 'error_401' })

export type Error401 = z.infer<typeof Error401Schema>

export const Error403Schema = z
  .object({
    name: z.literal('NOT_AUTHORIZED').exactOptional(),
    message: z.literal('Authorization failed due to insufficient permissions.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })
  .meta({ ref: 'error_403' })

export type Error403 = z.infer<typeof Error403Schema>

export const Error404Schema = z
  .object({
    name: z.literal('RESOURCE_NOT_FOUND').exactOptional(),
    message: z.literal('The specified resource does not exist.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })
  .meta({ ref: 'error_404' })

export type Error404 = z.infer<typeof Error404Schema>

export const Error409Schema = z
  .object({
    name: z.literal('RESOURCE_CONFLICT').exactOptional(),
    message: z
      .literal('The server has detected a conflict while processing this request.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The server has detected a conflict while processing this request.' })
  .meta({ ref: 'error_409' })

export type Error409 = z.infer<typeof Error409Schema>

export const Error415Schema = z
  .object({
    name: z.literal('UNSUPPORTED_MEDIA_TYPE').exactOptional(),
    message: z
      .literal("The server does not support the request payload's media type.")
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: "The server does not support the request payload's media type." })
  .meta({ ref: 'error_415' })

export type Error415 = z.infer<typeof Error415Schema>

export const Error422Schema = z
  .object({
    name: z.literal('UNPROCESSABLE_ENTITY').exactOptional(),
    message: z
      .literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })
  .meta({ ref: 'error_422' })

export type Error422 = z.infer<typeof Error422Schema>

export const Error500Schema = z
  .object({
    name: z.literal('INTERNAL_SERVER_ERROR').exactOptional(),
    message: z.literal('An internal server error occurred.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'error_500' })

export type Error500 = z.infer<typeof Error500Schema>

export const Error503Schema = z
  .object({
    name: z.literal('SERVICE_UNAVAILABLE').exactOptional(),
    message: z.literal('Service Unavailable.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'error_503' })

export type Error503 = z.infer<typeof Error503Schema>

export const ErrorDefaultSchema = z
  .xor([
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ])
  .meta({ description: 'The default error response.' })
  .meta({ ref: 'error_default' })

export type ErrorDefault = z.infer<typeof ErrorDefaultSchema>

export const FinancialInstrumentsSchema = z
  .strictObject({ banks: BankListSchema.exactOptional() })
  .meta({ description: 'Financial instruments attached to this account.' })
  .meta({ ref: 'financial_instruments' })

export type FinancialInstruments = z.infer<typeof FinancialInstrumentsSchema>

export const RestEndpointFeaturesEnumSchema = z
  .enum([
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
  ])
  .meta({ description: 'The REST endpoint.' })
  .meta({ ref: 'rest_endpoint_features_enum' })

export type RestEndpointFeaturesEnum = z.infer<typeof RestEndpointFeaturesEnumSchema>

export const RestEndpointFeaturesEnumListSchema = z
  .array(RestEndpointFeaturesEnumSchema)
  .meta({
    description:
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  })
  .meta({ ref: 'rest_endpoint_features_enum_list' })

export type RestEndpointFeaturesEnumList = z.infer<typeof RestEndpointFeaturesEnumListSchema>

export const FirstPartyDetailsSchema = z
  .object({
    features: RestEndpointFeaturesEnumListSchema,
    seller_nonce: z
      .string()
      .regex(/^[a-zA-Z0-9-_:]+$/)
      .min(44)
      .max(128)
      .meta({
        description:
          'S256 - The code verifier must be high-entropy cryptographic random string with a byte length of 43-128 range.',
      }),
  })
  .meta({ description: 'The integration details for PayPal first party REST endpoints.' })
  .meta({ ref: 'first_party_details' })

export type FirstPartyDetails = z.infer<typeof FirstPartyDetailsSchema>

export const RestApiIntegrationRestEndpointFeaturesEnumListSchema = z
  .array(RestEndpointFeaturesEnumSchema)
  .min(0)
  .max(20)
  .meta({
    description:
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  })
  .meta({ ref: 'rest_api_integration_rest_endpoint_features_enum_list' })

export type RestApiIntegrationRestEndpointFeaturesEnumList = z.infer<
  typeof RestApiIntegrationRestEndpointFeaturesEnumListSchema
>

export const SignupModeSchema = z
  .literal('VERIFY_WITH_PAYPAL')
  .meta({ description: 'Signup Mode to be used for sellers for third party integration.' })
  .meta({ ref: 'signup_mode' })

export type SignupMode = z.infer<typeof SignupModeSchema>

export const ThirdPartyDetailsSchema = z
  .object({
    features: RestApiIntegrationRestEndpointFeaturesEnumListSchema.exactOptional(),
    signup_mode: SignupModeSchema.exactOptional(),
    organization: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The organization to which the account will belong in the partner’s hierarchy, as a path.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The integration details for PayPal REST endpoints.' })
  .meta({ ref: 'third_party_details' })

export type ThirdPartyDetails = z.infer<typeof ThirdPartyDetailsSchema>

export const RestApiIntegrationSchema = z
  .object({
    integration_method: z
      .enum(['BRAINTREE', 'PAYPAL', 'SDK'])
      .default('PAYPAL')
      .meta({ description: 'The REST-credential integration method.' })
      .exactOptional(),
    integration_type: z
      .enum(['FIRST_PARTY', 'THIRD_PARTY'])
      .meta({
        description:
          'The type of REST-endpoint integration. To integrate with Braintree v.zero for PayPal REST endpoints, specify `third_party_details`.',
      }),
    first_party_details: FirstPartyDetailsSchema.exactOptional(),
    third_party_details: ThirdPartyDetailsSchema.exactOptional(),
  })
  .meta({ description: 'The integration details for PayPal REST endpoints.' })
  .meta({ ref: 'rest_api_integration' })

export type RestApiIntegration = z.infer<typeof RestApiIntegrationSchema>

export const IntegrationDetailsSchema = z
  .object({
    classic_api_integration: ClassicApiIntegrationSchema.exactOptional(),
    rest_api_integration: RestApiIntegrationSchema.exactOptional(),
  })
  .meta({
    description:
      'The integration details for the partner and customer relationship. Required if `operation` is `API_INTEGRATION`.',
  })
  .meta({ ref: 'integration_details' })

export type IntegrationDetails = z.infer<typeof IntegrationDetailsSchema>

export const LanguageSchema = z
  .string()
  .regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/)
  .min(2)
  .max(10)
  .meta({
    description:
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
  })
  .meta({ ref: 'language' })

export type Language = z.infer<typeof LanguageSchema>

export const LegalConsentSchema = z
  .object({
    type: z
      .literal('SHARE_DATA_CONSENT')
      .meta({
        description:
          "The type of consent. `SHARE_DATA_CONSENT` gives consent to you to share your customer's data with PayPal.",
      }),
    granted: z
      .boolean()
      .meta({
        description:
          'Indicates whether the customer agreed to share this type of data. To give consent, specify `true`. To withhold consent, specify `false`.',
      }),
  })
  .meta({ description: 'The customer-provided consent.' })
  .meta({ ref: 'legal_consent' })

export type LegalConsent = z.infer<typeof LegalConsentSchema>

export const LegalConsentListSchema = z
  .array(LegalConsentSchema)
  .min(1)
  .max(5)
  .meta({
    description:
      'An array of all consents that the partner has received from this seller. If `SHARE_DATA_CONSENT` is not granted, PayPal does not store customer data.',
  })
  .meta({ ref: 'legal_consent_list' })

export type LegalConsentList = z.infer<typeof LegalConsentListSchema>

export const OfflineOnboardingPreferenceSchema = z
  .object({})
  .meta({ description: 'The preference details for offline onboarding without UI.' })
  .meta({ ref: 'offline_onboarding_preference' })

export type OfflineOnboardingPreference = z.infer<typeof OfflineOnboardingPreferenceSchema>

export const OperationSchema = z
  .object({
    operation: z
      .enum([
        'API_INTEGRATION',
        'BANK_ADDITION',
        'BILLING_AGREEMENT',
        'CONTEXTUAL_MARKETING_CONSENT',
        'OFFLINE_ONBOARDING',
        'SALESFORCE_REFERRAL',
      ])
      .meta({
        description:
          'The operation to enable for the customer. To enable the collection of the API permissions that you require to integrate with the customer, specify `API_INTEGRATION`. `BANK_ADDITION` is supported only for the US.',
      }),
    api_integration_preference: IntegrationDetailsSchema.exactOptional(),
    offline_onboarding_preference: OfflineOnboardingPreferenceSchema.exactOptional(),
    billing_agreement: BillingAgreementSchema.exactOptional(),
  })
  .meta({ description: 'The required operation to share data.' })
  .meta({ ref: 'operation' })

export type Operation = z.infer<typeof OperationSchema>

export const OperationListSchema = z
  .array(OperationSchema)
  .min(1)
  .max(5)
  .meta({
    description: 'An array of operations to perform for the customer while they share their data.',
  })
  .meta({ ref: 'operation_list' })

export type OperationList = z.infer<typeof OperationListSchema>

export const PartnerConfigOverrideSchema = z
  .strictObject({
    return_url: z
      .url()
      .min(1)
      .max(127)
      .meta({
        description:
          'The URL to which to redirect the customer upon completion of the onboarding process.',
      })
      .exactOptional(),
    return_url_description: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(127)
      .meta({ description: 'The description of the return URL.' })
      .exactOptional(),
    show_add_credit_card: z
      .boolean()
      .meta({ description: 'Indicates whether to show an add credit card page.' })
      .exactOptional(),
  })
  .meta({
    description:
      "The preference to customize the web experience of the customer by overriding that is set at the Partner's Account.",
  })
  .meta({ ref: 'partner_config_override' })

export type PartnerConfigOverride = z.infer<typeof PartnerConfigOverrideSchema>

export const PayoutAttributesSchema = z
  .strictObject({
    marketplace: z
      .boolean()
      .meta({
        description:
          'If `true`, specifies that the merchant or platform is offering goods or services on behalf of 3rd party sellers.',
      })
      .exactOptional(),
    kyc_required: z
      .boolean()
      .meta({ description: 'If `true`, specifies that the Kyc is required for the merchant.' })
      .exactOptional(),
    country_transfer_method_currency_selection:
      CountryTransferMethodCurrencySelectionListSchema.exactOptional(),
  })
  .meta({ description: 'Payout specific attributes.' })
  .meta({ ref: 'payout_attributes' })

export type PayoutAttributes = z.infer<typeof PayoutAttributesSchema>

export const ProductSchema = z
  .enum([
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
  ])
  .meta({ description: 'The PayPal product for which the customer is onboarded.' })
  .meta({ ref: 'product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductListSchema = z
  .array(ProductSchema)
  .min(1)
  .max(5)
  .meta({
    description: 'An array of PayPal products to which the partner wants to onboard the customer.',
  })
  .meta({ ref: 'product_list' })

export type ProductList = z.infer<typeof ProductListSchema>

export const ReferralDataSchema = z
  .intersection(
    AccountSchema.meta({
      description: 'The common account model representing the basic account structure.',
    }),
    z.object({
      email: EmailAddressSchema.meta({
        description: 'Email address of the customer used to create the account.',
      }).exactOptional(),
      preferred_language_code: LanguageSchema.meta({
        description:
          'The preferred [locale code](/docs/api/reference/locale-codes/) to use in the onboarding flow for the customer.',
      }).exactOptional(),
      tracking_id: z
        .string()
        .min(1)
        .max(127)
        .meta({
          description:
            "The partner's unique identifier for this customer in their system which can be used to track user in PayPal.",
        })
        .exactOptional(),
      partner_config_override: PartnerConfigOverrideSchema.meta({
        description:
          'The configuration property that the partner intends to override for this onboarding request.',
      }).exactOptional(),
      financial_instruments: FinancialInstrumentsSchema.meta({
        description: "Array of financial instruments attached to the customer's account.",
      }).exactOptional(),
      operations: OperationListSchema.exactOptional(),
      products: ProductListSchema.exactOptional(),
      capabilities: CapabilitiesListSchema.exactOptional(),
      outside_process_dependencies: DependentProcessListSchema.exactOptional(),
      legal_consents: LegalConsentListSchema.exactOptional(),
      payout_attributes: PayoutAttributesSchema.meta({
        description: 'Payout specific attributes.',
      }).exactOptional(),
      legal_country_code: CountryCodeSchema.meta({
        description: 'Legal Country Code.',
      }).exactOptional(),
    }),
  )
  .meta({ description: "The customer's referral data that partners share with PayPal." })
  .meta({ ref: 'referral_data' })

export type ReferralData = z.infer<typeof ReferralDataSchema>

export const ReferralDataResponseDefinitionsLinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(0)
  .max(2)
  .meta({
    description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'referral_data_response_definitions-link_description_list' })

export type ReferralDataResponseDefinitionsLinkDescriptionList = z.infer<
  typeof ReferralDataResponseDefinitionsLinkDescriptionListSchema
>

export const ReferralDataResponseSchema = z
  .object({
    partner_referral_id: z
      .string()
      .regex(/^[A-Za-z0-9+\/=]+$/)
      .min(1)
      .max(255)
      .meta({
        description: "The ID to access the customer's data shared by the partner with PayPal.",
        readOnly: true,
      })
      .exactOptional(),
    submitter_payer_id: z
      .string()
      .regex(/^[0-9A-Z]+$/)
      .min(1)
      .max(20)
      .meta({
        description: 'The payer ID of the partner who shared the referral data.',
        readOnly: true,
      })
      .exactOptional(),
    submitter_client_id: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The client ID of the partner who shared the referral data. This cliend ID will be returned only when the caller is determined as an internal partner, which means the scope of the caller\'s security context only have "https://uri.paypal.com/services/customer/partner-referrals", For more information, see <a href="https://github.paypal.com/Customers-R/partnselleronbnodeserv/blob/b0a631c43e80a4dd43d34c01f479c272b3287796/src/helpers/securityContextHelpers.js#L143">Api Actor type in Typhoon service</a>.',
        readOnly: true,
      })
      .exactOptional(),
    referral_data: ReferralDataSchema.exactOptional(),
    links: ReferralDataResponseDefinitionsLinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The share referral data response.' })
  .meta({ ref: 'referral_data_response' })

export type ReferralDataResponse = z.infer<typeof ReferralDataResponseSchema>

export const PartnerReferralIdParamsSchema = resolver(z.string())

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
