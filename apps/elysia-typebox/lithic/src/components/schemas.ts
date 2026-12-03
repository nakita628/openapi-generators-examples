import { t } from 'elysia'

export const AddressSchema = t.Object({
  address1: t.String({
    example: '123 Old Forest Way',
    description: 'Valid deliverable address (no PO boxes).',
  }),
  address2: t.Optional(t.String({ description: 'Unit or apartment number (if applicable).' })),
  city: t.String({ example: 'Omaha', description: 'Name of city.' }),
  country: t.String({
    example: 'USA',
    description:
      'Valid country code, entered in uppercase ISO 3166-1 alpha-3 three-character format. The KYB_DELEGATED and KYC_EXEMPT workflows support all countries except BLR, CUB, IRN, PRK, RUS, SDN, SYR, and UKR. Other workflows support USA only.',
  }),
  postal_code: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 16,
        example: '68022',
        description:
          'Valid postal code. For USA addresses, enter either a five-digit postal code or a nine-digit postal code (ZIP+4) using the format 12345-1234. Required for all countries except the following, which do not use postal codes: ABW, AGO, ARE, ATG, BDI, BEN, BFA, BHS, BLZ, BOL, BWA, CIV, CMR, COD, COG, COK, COM, DJI, DMA, ERI, FJI, GAB, GMB, GNQ, GRD, GUY, HKG, KIR, MAC, MLI, MRT, NIU, NRU, QAT, RWA, SLB, SLE, SSD, SUR, SXM, SYC, TGO, TKL, TLS, TON, TUV, UGA, VUT, YEM, ZWE',
      }),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 30,
        example: 'NE',
        description:
          'Valid state, province, or subdivision code, entered as the uppercase ISO 3166-2 code for the country without the country prefix. For example, `CA` for California. Optional unless the address is in one of the following countries, where it is required:\n\n - `USA`\n - `CAN`\n - `AUS`\n - `CHN`\n - `KOR`\n - `MEX`\n - `MYS`\n - `NZL`',
      }),
      t.Null(),
    ]),
  ),
})

export const AccountHolderIndividualResponseSchema = t.Object(
  {
    address: AddressSchema,
    dob: t.String({
      example: '1991-03-08 08:00:00',
      description: "Individual's date of birth, as an RFC 3339 date.",
    }),
    email: t.String({
      example: 'tom@middle-earth.com',
      description: "Individual's email address.",
    }),
    first_name: t.String({
      example: 'Tom',
      description:
        "Individual's first name, as it appears on government-issued identity documents.",
    }),
    last_name: t.String({
      example: 'Bombadil',
      description: "Individual's last name, as it appears on government-issued identity documents.",
    }),
    phone_number: t.String({
      example: '+15555555555',
      description: "Individual's phone number, entered in E.164 format.",
    }),
    entity_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the entity.',
    }),
  },
  {
    description:
      'Information about an individual associated with an account holder. A subset of the information provided via KYC. For example, we do not return the government id.',
  },
)

export const AccountHolderBusinessResponseSchema = t.Object({
  address: AddressSchema,
  dba_business_name: t.String({
    description:
      'Any name that the business operates under that is not its legal business name (if applicable).',
  }),
  government_id: t.String({
    example: '114-123-1513',
    description:
      'Government-issued identification number. US Federal Employer Identification Numbers (EIN) are currently supported, entered as full nine-digits, with or without hyphens.\n',
  }),
  legal_business_name: t.String({
    example: 'Acme, Inc.',
    description: 'Legal (formal) business name.',
  }),
  parent_company: t.Optional(t.String({ description: 'Parent company name (if applicable).' })),
  phone_numbers: t.Array(
    t.String({
      example: '+15555555555',
      description: 'Business phone number, entered in E.164 format.',
    }),
    {
      minItems: 1,
      description:
        "One or more of the business's phone number(s), entered as a list in E.164 format.",
    },
  ),
  entity_token: t.String({
    format: 'uuid',
    description: 'Globally unique identifier for the entity.',
  }),
})

export const AccountHolderVerificationApplicationSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'Timestamp of when the application was created.' })),
    status: t.Optional(
      t.UnionEnum(
        ['ACCEPTED', 'PENDING_REVIEW', 'PENDING_DOCUMENT', 'PENDING_RESUBMIT', 'REJECTED'],
        {
          description:
            'KYC and KYB evaluation states.\n\nNote:\n* `PENDING_REVIEW` is only applicable for the `KYB_BASIC` workflow.\n',
          default: undefined,
        },
      ),
    ),
    status_reasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ADDRESS_VERIFICATION_FAILURE',
            'AGE_THRESHOLD_FAILURE',
            'COMPLETE_VERIFICATION_FAILURE',
            'DOB_VERIFICATION_FAILURE',
            'ID_VERIFICATION_FAILURE',
            'MAX_DOCUMENT_ATTEMPTS',
            'MAX_RESUBMISSION_ATTEMPTS',
            'NAME_VERIFICATION_FAILURE',
            'OTHER_VERIFICATION_FAILURE',
            'RISK_THRESHOLD_FAILURE',
            'WATCHLIST_ALERT_FAILURE',
          ],
          { default: undefined },
        ),
        { description: 'Reason for the evaluation status.' },
      ),
    ),
    updated: t.Optional(
      t.Date({ description: 'Timestamp of when the application was last updated.' }),
    ),
  },
  {
    description:
      'Represents the status of an identity verification application for an account holder',
  },
)

export const RequiredDocumentSchema = t.Object(
  {
    entity_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for an entity.',
    }),
    valid_documents: t.Array(t.String({ description: 'The name of a required document.' }), {
      description:
        'A list of valid documents that will satisfy the KYC requirements for the specified entity.',
    }),
    status_reasons: t.Array(t.String({ description: "An account holder's status reason" }), {
      description:
        'Provides the status reasons that will be satisfied by providing one of the valid documents.',
    }),
  },
  { title: 'Account Holder Required Document' },
)

export const AccountHolderSchema = t.Object({
  account_token: t.Optional(
    t.String({ format: 'uuid', description: 'Globally unique identifier for the account.' }),
  ),
  beneficial_owner_individuals: t.Optional(
    t.Array(AccountHolderIndividualResponseSchema, {
      minItems: 0,
      description:
        'Only present when user_type == "BUSINESS".\nYou must submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information.\nSee [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
    }),
  ),
  business_account_token: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Only applicable for customers using the KYC-Exempt workflow to enroll authorized users of businesses. Pass the account_token of the enrolled business associated with the AUTHORIZED_USER in this field.',
    }),
  ),
  business_entity: t.Optional(AccountHolderBusinessResponseSchema),
  control_person: t.Optional(AccountHolderIndividualResponseSchema),
  created: t.Date({ description: 'Timestamp of when the account holder was created.' }),
  email: t.Optional(
    t.String({
      example: '+15555555555',
      description:
        '(Deprecated. Use control_person.email when user_type == "BUSINESS". Use individual.phone_number when user_type == "INDIVIDUAL".)\nPrimary email of Account Holder.\n',
    }),
  ),
  exemption_type: t.Optional(
    t.UnionEnum(['AUTHORIZED_USER', 'PREPAID_CARD_USER'], {
      description: 'The type of KYC exemption for a KYC-Exempt Account Holder.',
      default: undefined,
    }),
  ),
  external_id: t.Optional(
    t.String({
      description:
        'Customer-provided token that indicates a relationship with an object outside of the Lithic ecosystem.',
    }),
  ),
  individual: t.Optional(AccountHolderIndividualResponseSchema),
  naics_code: t.Optional(
    t.String({
      description:
        'Only present when user_type == "BUSINESS". 6-digit North American Industry Classification System (NAICS) code for the business.',
    }),
  ),
  nature_of_business: t.Optional(
    t.String({
      description:
        'Only present when user_type == "BUSINESS". User-submitted description of the business.',
    }),
  ),
  phone_number: t.Optional(
    t.String({
      example: '+15555555555',
      description:
        '(Deprecated. Use control_person.phone_number when user_type == "BUSINESS". Use individual.phone_number when user_type == "INDIVIDUAL".)\nPrimary phone of Account Holder, entered in E.164 format.\n',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(
      ['ACCEPTED', 'PENDING_REVIEW', 'PENDING_DOCUMENT', 'PENDING_RESUBMIT', 'REJECTED'],
      {
        description:
          '(Deprecated. Use verification_application.status instead)\n\nKYC and KYB evaluation states.\n\nNote:\n* `PENDING_REVIEW` is only applicable for the `KYB_BASIC` workflow.\n',
        default: undefined,
      },
    ),
  ),
  status_reasons: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'ADDRESS_VERIFICATION_FAILURE',
          'AGE_THRESHOLD_FAILURE',
          'COMPLETE_VERIFICATION_FAILURE',
          'DOB_VERIFICATION_FAILURE',
          'ID_VERIFICATION_FAILURE',
          'MAX_DOCUMENT_ATTEMPTS',
          'MAX_RESUBMISSION_ATTEMPTS',
          'NAME_VERIFICATION_FAILURE',
          'OTHER_VERIFICATION_FAILURE',
          'RISK_THRESHOLD_FAILURE',
          'WATCHLIST_ALERT_FAILURE',
        ],
        { default: undefined },
      ),
      {
        description:
          '(Deprecated. Use verification_application.status_reasons)\n\nReason for the evaluation status.\n',
      },
    ),
  ),
  token: t.String({
    format: 'uuid',
    description: 'Globally unique identifier for the account holder.',
  }),
  user_type: t.Optional(
    t.UnionEnum(['BUSINESS', 'INDIVIDUAL'], {
      description:
        'The type of Account Holder. If the type is "INDIVIDUAL", the "individual" attribute will be present.\nIf the type is "BUSINESS" then the "business_entity", "control_person", "beneficial_owner_individuals", "naics_code", "nature_of_business", and "website_url" attributes will be present.',
      default: undefined,
    }),
  ),
  verification_application: t.Optional(AccountHolderVerificationApplicationSchema),
  required_documents: t.Optional(
    t.Array(RequiredDocumentSchema, {
      description:
        'Only present for "KYB_BASIC" workflow. A list of documents required for the account holder to be approved.',
    }),
  ),
  website_url: t.Optional(
    t.String({
      description: 'Only present when user_type == "BUSINESS". Business\'s primary website.',
    }),
  ),
})

export const ErrorSchema = t.Object({
  debugging_request_id: t.String({
    format: 'uuid',
    description: 'Identifier to help debug an error.',
  }),
  message: t.String({ description: 'Explanation of error response.' }),
})

export const IndividualSchema = t.Object({
  address: t.Optional(AddressSchema),
  dob: t.Optional(
    t.String({
      example: '1991-03-08 08:00:00',
      description: "Individual's date of birth, as an RFC 3339 date.",
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'tom@middle-earth.com',
      description:
        "Individual's email address.\nIf utilizing Lithic for chargeback processing, this customer email address may be used to communicate dispute status and resolution.\n",
    }),
  ),
  first_name: t.Optional(
    t.String({
      example: 'Tom',
      description:
        "Individual's first name, as it appears on government-issued identity documents.",
    }),
  ),
  government_id: t.Optional(
    t.String({
      example: '111-23-1412',
      description:
        'Government-issued identification number (required for identity verification and compliance with banking regulations). Social Security Numbers (SSN) and Individual Taxpayer Identification Numbers (ITIN) are currently supported, entered as full nine-digits, with or without hyphens\n',
    }),
  ),
  last_name: t.Optional(
    t.String({
      example: 'Bombadil',
      description: "Individual's last name, as it appears on government-issued identity documents.",
    }),
  ),
  phone_number: t.Optional(
    t.String({
      example: '+15555555555',
      description: "Individual's phone number, entered in E.164 format.\n",
    }),
  ),
})

export const KybIndividualSchema = t.Intersect([IndividualSchema, t.Object({})], {
  description: 'Individuals associated with a KYB application. Phone number is optional.',
})

export const BusinessEntitySchema = t.Object({
  address: AddressSchema,
  dba_business_name: t.Optional(
    t.String({
      description:
        'Any name that the business operates under that is not its legal business name (if applicable).',
    }),
  ),
  government_id: t.String({
    example: '114-123-1513',
    description:
      'Government-issued identification number. US Federal Employer Identification Numbers (EIN) are currently supported, entered as full nine-digits, with or without hyphens.\n',
  }),
  legal_business_name: t.String({
    example: 'Acme, Inc.',
    description: 'Legal (formal) business name.',
  }),
  parent_company: t.Optional(t.String({ description: 'Parent company name (if applicable).' })),
  phone_numbers: t.Array(
    t.String({
      example: '+15555555555',
      description: 'Business phone number, entered in E.164 format.',
    }),
    {
      minItems: 1,
      description:
        "One or more of the business's phone number(s), entered as a list in E.164 format.",
    },
  ),
})

export const KybSchema = t.Object({
  beneficial_owner_individuals: t.Array(KybIndividualSchema, {
    minItems: 0,
    description:
      'You must submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information.\nSee [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
  }),
  business_entity: BusinessEntitySchema,
  control_person: KybIndividualSchema,
  external_id: t.Optional(
    t.String({
      description:
        'A user provided id that can be used to link an account holder with an external system',
    }),
  ),
  kyb_passed_timestamp: t.Optional(
    t.String({
      example: '2022-03-08 08:00:00',
      description:
        'An RFC 3339 timestamp indicating when precomputed KYB was completed on the business with a pass result.\n\nThis field is required only if workflow type is `KYB_BYO`.\n',
    }),
  ),
  naics_code: t.Optional(
    t.String({
      example: '541512',
      description:
        '6-digit North American Industry Classification System (NAICS) code for the business.\n\nThis parameter is required if workflow type is `KYB_BASIC`\n',
    }),
  ),
  nature_of_business: t.String({
    example: 'Software company selling solutions to the restaurant industry',
    description:
      "Short description of the company's line of business (i.e., what does the company do?). Values longer than 255 characters will be truncated before KYB verification",
  }),
  tos_timestamp: t.String({
    example: '2022-03-08 08:00:00',
    description:
      "An RFC 3339 timestamp indicating when the account holder accepted the applicable legal agreements (e.g., cardholder terms) as agreed upon during API customer's implementation with Lithic.",
  }),
  website_url: t.Optional(
    t.String({ example: 'www.mybusiness.com', description: 'Company website URL.' }),
  ),
  workflow: t.UnionEnum(['KYB_BASIC', 'KYB_BYO'], {
    description: 'Specifies the type of KYB workflow to run.',
    default: undefined,
  }),
})

export const KybDelegatedIndividualSchema = t.Intersect([IndividualSchema, t.Object({})], {
  description:
    'Individuals associated with a KYB_DELEGATED application. Only first and last name are required.',
})

export const KybDelegatedBusinessEntitySchema = t.Object({
  address: AddressSchema,
  dba_business_name: t.Optional(
    t.String({
      description:
        'Any name that the business operates under that is not its legal business name (if applicable).',
    }),
  ),
  government_id: t.Optional(
    t.String({
      example: '114-123-1513',
      description:
        'Government-issued identification number. US Federal Employer Identification Numbers (EIN) are currently supported, entered as full nine-digits, with or without hyphens.\n',
    }),
  ),
  legal_business_name: t.String({
    example: 'Acme, Inc.',
    description: 'Legal (formal) business name.',
  }),
  parent_company: t.Optional(t.String({ description: 'Parent company name (if applicable).' })),
  phone_numbers: t.Optional(
    t.Array(
      t.String({
        example: '+15555555555',
        description: 'Business phone number, entered in E.164 format.',
      }),
      {
        minItems: 1,
        description:
          "One or more of the business's phone number(s), entered as a list in E.164 format.",
      },
    ),
  ),
})

export const KybDelegatedSchema = t.Object({
  beneficial_owner_individuals: t.Optional(
    t.Array(KybDelegatedIndividualSchema, {
      minItems: 0,
      description:
        'You can submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information.\nSee [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
    }),
  ),
  business_entity: KybDelegatedBusinessEntitySchema,
  control_person: t.Optional(KybDelegatedIndividualSchema),
  external_id: t.Optional(
    t.String({
      description:
        'A user provided id that can be used to link an account holder with an external system',
    }),
  ),
  naics_code: t.Optional(
    t.String({
      example: '541512',
      description:
        '6-digit North American Industry Classification System (NAICS) code for the business.',
    }),
  ),
  nature_of_business: t.Optional(
    t.String({
      example: 'Software company selling solutions to the restaurant industry',
      description:
        "Short description of the company's line of business (i.e., what does the company do?). Values longer than 255 characters will be truncated before KYB verification",
    }),
  ),
  tos_timestamp: t.Optional(
    t.String({
      example: '2022-03-08 08:00:00',
      description:
        "An RFC 3339 timestamp indicating when the account holder accepted the applicable legal agreements (e.g., cardholder terms) as agreed upon during API customer's implementation with Lithic.",
    }),
  ),
  website_url: t.Optional(
    t.String({ example: 'www.mybusiness.com', description: 'Company website URL.' }),
  ),
  workflow: t.Optional(
    t.Literal('KYB_DELEGATED', { description: 'Specifies the type of KYB workflow to run.' }),
  ),
})

export const KycIndividualSchema = t.Intersect([IndividualSchema, t.Object({})], {
  description: 'Individuals associated with a KYC application.',
})

export const KycSchema = t.Object({
  external_id: t.Optional(
    t.String({
      description:
        'A user provided id that can be used to link an account holder with an external system',
    }),
  ),
  individual: KycIndividualSchema,
  kyc_passed_timestamp: t.Optional(
    t.String({
      description:
        'An RFC 3339 timestamp indicating when precomputed KYC was completed on the individual with a pass result.\n\nThis field is required only if workflow type is `KYC_BYO`.\n',
    }),
  ),
  tos_timestamp: t.String({
    description:
      "An RFC 3339 timestamp indicating when the account holder accepted the applicable legal agreements (e.g., cardholder terms) as agreed upon during API customer's implementation with Lithic.",
  }),
  workflow: t.UnionEnum(['KYC_BASIC', 'KYC_BYO'], {
    description: 'Specifies the type of KYC workflow to run.',
    default: undefined,
  }),
})

export const KycExemptSchema = t.Object({
  address: AddressSchema,
  business_account_token: t.Optional(
    t.String({
      description:
        'Only applicable for customers using the KYC-Exempt workflow to enroll authorized users of businesses. Pass the account_token of the enrolled business associated with the AUTHORIZED_USER in this field.',
    }),
  ),
  email: t.String({ description: "The KYC Exempt user's email" }),
  external_id: t.Optional(
    t.String({
      description:
        'A user provided id that can be used to link an account holder with an external system',
    }),
  ),
  first_name: t.String({ description: "The KYC Exempt user's first name" }),
  kyc_exemption_type: t.UnionEnum(['AUTHORIZED_USER', 'PREPAID_CARD_USER'], {
    description: 'Specifies the type of KYC Exempt user',
    default: undefined,
  }),
  last_name: t.String({ description: "The KYC Exempt user's last name" }),
  phone_number: t.String({
    description: "The KYC Exempt user's phone number, entered in E.164 format.",
  }),
  workflow: t.Literal('KYC_EXEMPT', {
    description: "Specifies the workflow type. This must be 'KYC_EXEMPT'",
  }),
})

export const StatusReasonsSchema = t.UnionEnum(
  [
    'ADDRESS_VERIFICATION_FAILURE',
    'AGE_THRESHOLD_FAILURE',
    'COMPLETE_VERIFICATION_FAILURE',
    'DOB_VERIFICATION_FAILURE',
    'ID_VERIFICATION_FAILURE',
    'MAX_DOCUMENT_ATTEMPTS',
    'MAX_RESUBMISSION_ATTEMPTS',
    'NAME_VERIFICATION_FAILURE',
    'OTHER_VERIFICATION_FAILURE',
    'RISK_THRESHOLD_FAILURE',
    'WATCHLIST_ALERT_FAILURE',
    'PRIMARY_BUSINESS_ENTITY_ID_VERIFICATION_FAILURE',
    'PRIMARY_BUSINESS_ENTITY_ADDRESS_VERIFICATION_FAILURE',
    'PRIMARY_BUSINESS_ENTITY_NAME_VERIFICATION_FAILURE',
    'PRIMARY_BUSINESS_ENTITY_BUSINESS_OFFICERS_NOT_MATCHED',
    'PRIMARY_BUSINESS_ENTITY_SOS_FILING_INACTIVE',
    'PRIMARY_BUSINESS_ENTITY_SOS_NOT_MATCHED',
    'PRIMARY_BUSINESS_ENTITY_CMRA_FAILURE',
    'PRIMARY_BUSINESS_ENTITY_WATCHLIST_FAILURE',
    'PRIMARY_BUSINESS_ENTITY_REGISTERED_AGENT_FAILURE',
    'CONTROL_PERSON_BLOCKLIST_ALERT_FAILURE',
    'CONTROL_PERSON_ID_VERIFICATION_FAILURE',
    'CONTROL_PERSON_DOB_VERIFICATION_FAILURE',
    'CONTROL_PERSON_NAME_VERIFICATION_FAILURE',
  ],
  {
    title: 'KYC/KYB Status Reasons',
    description: 'Status Reasons for KYC/KYB enrollment states',
    default: undefined,
  },
)

export const AddressPatchSchema = t.Object(
  {
    address1: t.Optional(
      t.String({
        example: '123 Old Forest Way',
        description: 'Valid deliverable address (no PO boxes).',
      }),
    ),
    address2: t.Optional(t.String({ description: 'Unit or apartment number (if applicable).' })),
    city: t.Optional(t.String({ example: 'Omaha', description: 'Name of city.' })),
    country: t.Optional(
      t.String({
        example: 'USA',
        description:
          'Valid country code, entered in uppercase ISO 3166-1 alpha-3 three-character format. Supported countries depend on the onboarding workflow used for the account holder.',
      }),
    ),
    postal_code: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 16,
          example: '68022',
          description:
            'Valid postal code. For USA addresses, enter either a five-digit postal code or a nine-digit postal code (ZIP+4) using the format 12345-1234. Required for all countries except the following, which do not use postal codes: ABW, AGO, ARE, ATG, BDI, BEN, BFA, BHS, BLZ, BOL, BWA, CIV, CMR, COD, COG, COK, COM, DJI, DMA, ERI, FJI, GAB, GMB, GNQ, GRD, GUY, HKG, KIR, MAC, MLI, MRT, NIU, NRU, QAT, RWA, SLB, SLE, SSD, SUR, SXM, SYC, TGO, TKL, TLS, TON, TUV, UGA, VUT, YEM, ZWE',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 30,
          example: 'NE',
          description:
            'Valid state, province, or subdivision code, entered as the uppercase ISO 3166-2 code for the country without the country prefix. For example, `CA` for California. Optional unless the address is in one of the following countries, where it is required:\n\n - `USA`\n - `CAN`\n - `AUS`\n - `CHN`\n - `KOR`\n - `MEX`\n - `MYS`\n - `NZL`',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Address' },
)

export const IndividualPatchSchema = t.Object(
  {
    entity_token: t.Optional(
      t.String({ format: 'uuid', description: 'Globally unique identifier for an entity.' }),
    ),
    address: t.Optional(AddressPatchSchema),
    dob: t.Optional(
      t.String({
        example: '1991-03-08 08:00:00',
        description: "Individual's date of birth, as an RFC 3339 date.",
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'tom@middle-earth.com',
        description:
          "Individual's email address. If utilizing Lithic for chargeback processing, this customer email address may be used to communicate dispute status and resolution.",
      }),
    ),
    first_name: t.Optional(
      t.String({
        example: 'Tom',
        description:
          "Individual's first name, as it appears on government-issued identity documents.",
      }),
    ),
    last_name: t.Optional(
      t.String({
        example: 'Bombadil',
        description:
          "Individual's last name, as it appears on government-issued identity documents.",
      }),
    ),
    phone_number: t.Optional(
      t.String({
        example: '+15555555555',
        description: "Individual's phone number, entered in E.164 format.",
      }),
    ),
    government_id: t.Optional(
      t.String({
        example: '111-23-1412',
        description:
          'Government-issued identification number (required for identity verification and compliance with banking regulations). Social Security Numbers (SSN) and Individual Taxpayer Identification Numbers (ITIN) are currently supported, entered as full nine-digits, with or without hyphens',
        writeOnly: true,
      }),
    ),
  },
  { title: 'Individual' },
)

export const KybIndividualPatchSchema = t.Intersect([IndividualPatchSchema, t.Unknown()], {
  title: 'KYB Individual',
  description: 'Individuals associated with a KYB application. Phone number is optional.',
})

export const KybBusinessEntityPatchSchema = t.Object(
  {
    entity_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for an entity.',
    }),
    address: t.Optional(AddressPatchSchema),
    dba_business_name: t.Optional(
      t.String({
        description:
          'Any name that the business operates under that is not its legal business name (if applicable).',
      }),
    ),
    government_id: t.Optional(
      t.String({
        example: '114-123-1513',
        description:
          'Government-issued identification number. US Federal Employer Identification Numbers (EIN) are currently supported, entered as full nine-digits, with or without hyphens.',
      }),
    ),
    legal_business_name: t.Optional(
      t.String({ example: 'Acme, Inc.', description: 'Legal (formal) business name.' }),
    ),
    parent_company: t.Optional(t.String({ description: 'Parent company name (if applicable).' })),
    phone_numbers: t.Optional(
      t.Array(
        t.String({
          example: '+15555555555',
          description: 'Business phone number, entered in E.164 format.',
        }),
        {
          minItems: 1,
          description:
            "One or more of the business's phone number(s), entered as a list in E.164 format.",
        },
      ),
    ),
  },
  { title: 'KYB Business Entity' },
)

export const KybPatchRequestSchema = t.Object(
  {
    beneficial_owner_individuals: t.Optional(
      t.Array(KybIndividualPatchSchema, {
        minItems: 0,
        description:
          'You must submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information. See [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
      }),
    ),
    business_entity: t.Optional(KybBusinessEntityPatchSchema),
    control_person: t.Optional(KybIndividualPatchSchema),
    external_id: t.Optional(
      t.String({
        description:
          'A user provided id that can be used to link an account holder with an external system',
      }),
    ),
    naics_code: t.Optional(
      t.String({
        example: '541512',
        description:
          '6-digit North American Industry Classification System (NAICS) code for the business.',
      }),
    ),
    nature_of_business: t.Optional(
      t.String({
        example: 'Software company selling solutions to the restaurant industry',
        description:
          "Short description of the company's line of business (i.e., what does the company do?). Values longer than 255 characters will be truncated before KYB verification",
      }),
    ),
    website_url: t.Optional(
      t.String({ example: 'www.mybusiness.com', description: 'Company website URL.' }),
    ),
  },
  {
    title: 'Business Patch Request',
    description: 'The KYB request payload for updating a business.',
  },
)

export const KycIndividualPatchSchema = t.Intersect([IndividualPatchSchema, t.Unknown()], {
  title: 'Individuals associated with a KYC application.',
})

export const KycPatchRequestSchema = t.Object(
  {
    individual: t.Optional(KycIndividualPatchSchema),
    external_id: t.Optional(
      t.String({
        description:
          'A user provided id that can be used to link an account holder with an external system',
      }),
    ),
  },
  {
    title: 'Individual Patch Request',
    description: 'The KYC request payload for updating an account holder.',
  },
)

export const PatchRequestSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          "Allowed for all Account Holders. Account holder's email address. The primary purpose of this field is for cardholder identification and verification during the digital wallet tokenization process.",
      }),
    ),
    phone_number: t.Optional(
      t.String({
        description:
          "Allowed for all Account Holders. Account holder's phone number, entered in E.164 format. The primary purpose of this field is for cardholder identification and verification during the digital wallet tokenization process.",
      }),
    ),
    address: t.Optional(AddressPatchSchema),
    business_account_token: t.Optional(
      t.String({
        description:
          'Allowed for: KYC-Exempt, BYO-KYC. The token of the business account to which the account holder is associated.',
      }),
    ),
    first_name: t.Optional(
      t.String({ description: "Allowed for KYC-Exempt, BYO-KYC. Account holder's first name." }),
    ),
    last_name: t.Optional(
      t.String({ description: "Allowed for KYC-Exempt, BYO-KYC. Account holder's last name." }),
    ),
    legal_business_name: t.Optional(
      t.String({ description: 'Allowed for BYO-KYB. Legal business name of the account holder.' }),
    ),
  },
  {
    title: 'Legacy Patch Request',
    description: 'The legacy request for updating an account holder.',
  },
)

export const StatusSchema = t.UnionEnum(
  ['ACCEPTED', 'PENDING_DOCUMENT', 'PENDING_RESUBMIT', 'REJECTED'],
  { title: 'KYC/KYB Status', description: 'Enrollment status for KYC/KYB', default: undefined },
)

export const VerificationApplicationSchema = t.Object(
  {
    created: t.Date({ description: 'Timestamp of when the application was created.' }),
    status: StatusSchema,
    status_reasons: t.Array(StatusReasonsSchema, {
      description: 'Reason for the evaluation status.',
    }),
    updated: t.Date({ description: 'Timestamp of when the application was last updated.' }),
    ky_passed_at: t.Optional(
      t.Date({
        description:
          'Timestamp of when the application passed the verification process. Only present if `status` is `ACCEPTED`',
      }),
    ),
  },
  {
    title: 'Verification Application',
    description:
      'Represents the status of an identity verification application for an account holder',
  },
)

export const Address2Schema = t.Object(
  {
    address1: t.String({
      example: '123 Old Forest Way',
      description: 'Valid deliverable address (no PO boxes).',
    }),
    address2: t.Optional(t.String({ description: 'Unit or apartment number (if applicable).' })),
    city: t.String({ example: 'Omaha', description: 'Name of city.' }),
    country: t.String({
      example: 'USA',
      description:
        'Valid country code, entered in uppercase ISO 3166-1 alpha-3 three-character format. Supported countries depend on the onboarding workflow used for the account holder.',
    }),
    postal_code: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 16,
          example: '68022',
          description:
            'Valid postal code. For USA addresses, enter either a five-digit postal code or a nine-digit postal code (ZIP+4) using the format 12345-1234. Required for all countries except the following, which do not use postal codes: ABW, AGO, ARE, ATG, BDI, BEN, BFA, BHS, BLZ, BOL, BWA, CIV, CMR, COD, COG, COK, COM, DJI, DMA, ERI, FJI, GAB, GMB, GNQ, GRD, GUY, HKG, KIR, MAC, MLI, MRT, NIU, NRU, QAT, RWA, SLB, SLE, SSD, SUR, SXM, SYC, TGO, TKL, TLS, TON, TUV, UGA, VUT, YEM, ZWE',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 30,
          example: 'NE',
          description:
            'Valid state, province, or subdivision code, entered as the uppercase ISO 3166-2 code for the country without the country prefix. For example, `CA` for California. Optional unless the address is in one of the following countries, where it is required:\n\n - `USA`\n - `CAN`\n - `AUS`\n - `CHN`\n - `KOR`\n - `MEX`\n - `MYS`\n - `NZL`',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Address' },
)

export const Individual2Schema = t.Object(
  {
    address: t.Optional(Address2Schema),
    dob: t.Optional(
      t.String({
        example: '1991-03-08 08:00:00',
        description: "Individual's date of birth, as an RFC 3339 date.",
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'tom@middle-earth.com',
        description:
          "Individual's email address. If utilizing Lithic for chargeback processing, this customer email address may be used to communicate dispute status and resolution.",
      }),
    ),
    first_name: t.Optional(
      t.String({
        example: 'Tom',
        description:
          "Individual's first name, as it appears on government-issued identity documents.",
      }),
    ),
    last_name: t.Optional(
      t.String({
        example: 'Bombadil',
        description:
          "Individual's last name, as it appears on government-issued identity documents.",
      }),
    ),
    phone_number: t.Optional(
      t.String({
        example: '+15555555555',
        description: "Individual's phone number, entered in E.164 format.",
      }),
    ),
    government_id: t.Optional(
      t.String({
        example: '111-23-1412',
        description:
          'Government-issued identification number (required for identity verification and compliance with banking regulations). Social Security Numbers (SSN) and Individual Taxpayer Identification Numbers (ITIN) are currently supported, entered as full nine-digits, with or without hyphens',
        writeOnly: true,
      }),
    ),
  },
  { title: 'Individual' },
)

export const KybBusinessEntitySchema = t.Object(
  {
    address: Address2Schema,
    dba_business_name: t.Optional(
      t.String({
        description:
          'Any name that the business operates under that is not its legal business name (if applicable).',
      }),
    ),
    government_id: t.String({
      example: '114-123-1513',
      description:
        'Government-issued identification number. US Federal Employer Identification Numbers (EIN) are currently supported, entered as full nine-digits, with or without hyphens.',
    }),
    legal_business_name: t.String({
      example: 'Acme, Inc.',
      description: 'Legal (formal) business name.',
    }),
    parent_company: t.Optional(
      t.Union([t.String({ description: 'Parent company name (if applicable).' }), t.Null()]),
    ),
    phone_numbers: t.Array(
      t.String({
        example: '+15555555555',
        description: 'Business phone number, entered in E.164 format.',
      }),
      {
        minItems: 1,
        description:
          "One or more of the business's phone number(s), entered as a list in E.164 format.",
      },
    ),
  },
  { title: 'KYB Business Entity' },
)

export const KybKycPatchResponseSchema = t.Object(
  {
    token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Globally unique identifier for the account holder.',
      }),
    ),
    account_token: t.Optional(
      t.String({ format: 'uuid', description: 'Globally unique identifier for the account.' }),
    ),
    business_account_token: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only applicable for customers using the KYC-Exempt workflow to enroll authorized users of businesses. Pass the account_token of the enrolled business associated with the AUTHORIZED_USER in this field.',
        }),
        t.Null(),
      ]),
    ),
    created: t.Optional(
      t.Date({ description: 'Timestamp of when the account holder was created.' }),
    ),
    exemption_type: t.Optional(
      t.UnionEnum(['AUTHORIZED_USER', 'PREPAID_CARD_USER'], {
        description:
          'The type of KYC exemption for a KYC-Exempt Account Holder. `null` if the account holder is not KYC-Exempt.',
        default: undefined,
      }),
    ),
    external_id: t.Optional(
      t.String({
        description:
          'Customer-provided token that indicates a relationship with an object outside of the Lithic ecosystem.',
      }),
    ),
    user_type: t.Optional(
      t.UnionEnum(['BUSINESS', 'INDIVIDUAL'], {
        description:
          'The type of Account Holder. If the type is "INDIVIDUAL", the "individual" attribute will be present.\n\nIf the type is "BUSINESS" then the "business_entity", "control_person", "beneficial_owner_individuals",\n"naics_code", "nature_of_business", and "website_url" attributes will be present.',
        default: undefined,
      }),
    ),
    verification_application: t.Optional(VerificationApplicationSchema),
    individual: t.Optional(Individual2Schema),
    business_entity: t.Optional(KybBusinessEntitySchema),
    beneficial_owner_individuals: t.Optional(
      t.Array(Individual2Schema, {
        minItems: 0,
        description:
          'Only present when user_type == "BUSINESS". You must submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information. See [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
      }),
    ),
    control_person: t.Optional(Individual2Schema),
    naics_code: t.Optional(
      t.String({
        description:
          'Only present when user_type == "BUSINESS". 6-digit North American Industry Classification System (NAICS) code for the business.',
      }),
    ),
    nature_of_business: t.Optional(
      t.String({
        description:
          'Only present when user_type == "BUSINESS". User-submitted description of the business.',
      }),
    ),
    website_url: t.Optional(
      t.String({
        description: 'Only present when user_type == "BUSINESS". Business\'s primary website.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          '(Deprecated. Use control_person.email when user_type == "BUSINESS".\nUse individual.phone_number when user_type == "INDIVIDUAL".)\nPrimary email of Account Holder.\n',
      }),
    ),
    phone_number: t.Optional(
      t.String({
        description:
          '(Deprecated. Use control_person.phone_number when user_type == "BUSINESS".\nUse individual.phone_number when user_type == "INDIVIDUAL".)\nPrimary phone of Account Holder, entered in E.164 format.\n',
      }),
    ),
    status: t.Optional(StatusSchema),
    status_reasons: t.Optional(
      t.Array(StatusReasonsSchema, {
        description:
          '(Deprecated. Use verification_application.status_reasons)\n Reason for the evaluation status.',
      }),
    ),
    required_documents: t.Optional(
      t.Array(RequiredDocumentSchema, {
        description:
          'Only present for "KYB_BASIC" and "KYC_ADVANCED" workflows. A list of documents required for the account holder to be approved.',
      }),
    ),
  },
  { title: 'Business/Individual Patch Response' },
)

export const PatchResponseSchema = t.Object(
  {
    token: t.Optional(
      t.String({ description: 'The token for the account holder that was updated' }),
    ),
    email: t.Optional(t.String({ description: 'The email for the account holder' })),
    phone_number: t.Optional(t.String({ description: 'The phone_number for the account holder' })),
    business_account_token: t.Optional(
      t.Union([
        t.String({
          description:
            'The token for the business account that the account holder is associated with',
        }),
        t.Null(),
      ]),
    ),
    address: t.Optional(Address2Schema),
    first_name: t.Optional(t.String({ description: 'The first name for the account holder' })),
    last_name: t.Optional(t.String({ description: 'The last name for the account holder' })),
    legal_business_name: t.Optional(
      t.String({ description: 'The legal business name for the account holder' }),
    ),
  },
  { title: 'Legacy Patch Response' },
)

export const DocumentTypeSchema = t.UnionEnum(
  [
    'DRIVERS_LICENSE',
    'PASSPORT',
    'PASSPORT_CARD',
    'EIN_LETTER',
    'TAX_RETURN',
    'OPERATING_AGREEMENT',
    'CERTIFICATE_OF_FORMATION',
    'CERTIFICATE_OF_GOOD_STANDING',
    'ARTICLES_OF_INCORPORATION',
    'ARTICLES_OF_ORGANIZATION',
    'BYLAWS',
    'GOVERNMENT_BUSINESS_LICENSE',
    'PARTNERSHIP_AGREEMENT',
    'SS4_FORM',
    'BANK_STATEMENT',
    'UTILITY_BILL_STATEMENT',
    'SSN_CARD',
    'ITIN_LETTER',
    'FINCEN_BOI_REPORT',
  ],
  {
    title: 'Account Holder document types',
    description: 'Type of documentation to be submitted for verification of an account holder',
    default: undefined,
  },
)

export const DocumentUploadStatusSchema = t.UnionEnum(
  ['ACCEPTED', 'REJECTED', 'PENDING_UPLOAD', 'UPLOADED', 'PARTIAL_APPROVAL'],
  {
    title: 'Account holder document upload status',
    description: "Status of an account holder's document upload.",
    default: undefined,
  },
)

export const DocumentUploadStatusReasonsSchema = t.UnionEnum(
  [
    'DOCUMENT_MISSING_REQUIRED_DATA',
    'DOCUMENT_UPLOAD_TOO_BLURRY',
    'FILE_SIZE_TOO_LARGE',
    'INVALID_DOCUMENT_TYPE',
    'INVALID_DOCUMENT_UPLOAD',
    'INVALID_ENTITY',
    'DOCUMENT_EXPIRED',
    'DOCUMENT_ISSUED_GREATER_THAN_30_DAYS',
    'DOCUMENT_TYPE_NOT_SUPPORTED',
    'UNKNOWN_FAILURE_REASON',
    'UNKNOWN_ERROR',
  ],
  {
    title: 'Account holder document upload status reasons',
    description: 'The status reasons for an account holder document upload that is not ACCEPTED',
    default: undefined,
  },
)

export const DocumentSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the document.',
    }),
    account_holder_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the account holder.',
    }),
    document_type: DocumentTypeSchema,
    entity_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for an entity.',
    }),
    required_document_uploads: t.Array(
      t.Object(
        {
          image_type: t.UnionEnum(['FRONT', 'BACK'], {
            description: 'Type of image to upload.',
            default: undefined,
          }),
          status: DocumentUploadStatusSchema,
          status_reasons: t.Array(DocumentUploadStatusReasonsSchema, {
            description: 'Reasons for document image upload status.',
          }),
          upload_url: t.String({
            description:
              'URL to upload document image to.\n\nNote that the upload URLs expire after 7 days. If an upload URL expires, you can\nrefresh the URLs by retrieving the document upload from `GET /account_holders/{account_holder_token}/documents`.',
          }),
          token: t.String({
            format: 'uuid',
            description: 'Globally unique identifier for the document upload.',
          }),
          accepted_entity_status_reasons: t.Array(t.String(), {
            description:
              'A list of status reasons associated with a KYB account holder that have been satisfied by the document upload',
          }),
          rejected_entity_status_reasons: t.Array(t.String(), {
            description:
              'A list of status reasons associated with a KYB account holder that have not been satisfied by the document upload',
          }),
          created: t.Date({ description: 'When the document upload was created' }),
          updated: t.Date({ description: 'When the document upload was last updated' }),
        },
        { description: 'Represents a single image of the document to upload.' },
      ),
      { description: 'Represents a single image of the document to upload.' },
    ),
  },
  {
    examples: [
      {
        account_holder_token: 'aab6ad9a-3630-4cd0-bbec-1a0fa5c7e149',
        token: 'f41c975e-cad8-4e4f-a5cb-cef92ed91083',
        document_type: 'EIN_LETTER',
        entity_token: 'b50a84c9-8e86-4016-b1c7-0b9f71d4bb84',
        required_document_uploads: [
          {
            image_type: 'FRONT',
            status: 'PENDING_UPLOAD',
            status_reasons: [],
            upload_url: 'https://lithic-document-verification-uploads.com',
            token: 'e254beee-67db-4d8c-b610-306ee07de886',
            accepted_entity_status_reasons: [],
            rejected_entity_status_reasons: [],
            created: '2024-09-18T12:34:56Z',
            updated: '2024-09-18T12:34:56Z',
          },
        ],
      },
    ],
    title: 'Account Holder KYC Document',
    description:
      'Describes the document and the required document image uploads\nrequired to re-run KYC',
  },
)

export const EntityTypeSchema = t.UnionEnum(['BENEFICIAL_OWNER_INDIVIDUAL', 'CONTROL_PERSON'], {
  title: 'Account Holder Entity Type',
  description: 'The type of entity associated with an account holder',
  default: undefined,
})

export const CreateEntityRequestSchema = t.Intersect(
  [Individual2Schema, t.Object({ type: EntityTypeSchema })],
  {
    title: 'Account Holder Entity Create Request',
    description:
      'Request body for creating a new beneficial owner or replacing the control person entity on an existing KYB account holder.',
  },
)

export const EntityStatusSchema = t.UnionEnum(
  ['ACCEPTED', 'INACTIVE', 'PENDING_REVIEW', 'REJECTED'],
  {
    title: 'Account Holder Entity Status',
    description: 'The status of an entity associated with an account holder',
    default: undefined,
  },
)

export const CreateEntityResponseSchema = t.Object(
  {
    account_holder_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the account holder',
    }),
    created: t.Date({ description: 'Timestamp of when the entity was created' }),
    status: EntityStatusSchema,
    status_reasons: t.Array(StatusReasonsSchema, {
      description: 'Reason for the evaluation status',
    }),
    required_documents: t.Array(RequiredDocumentSchema, {
      description: 'A list of documents required for the entity to be approved',
    }),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier for the entity' }),
  },
  {
    title: 'Account Holder Entity Create Response',
    description:
      'Response body for creating a new beneficial owner or replacing the control person entity on an existing KYB account holder.',
  },
)

export const EntityResponseSchema = t.Object(
  {
    account_holder_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the account holder',
    }),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier for the entity' }),
    type: EntityTypeSchema,
    status: EntityStatusSchema,
    first_name: t.Union([
      t.String({
        example: 'Tom',
        description:
          "Individual's first name, as it appears on government-issued identity documents",
      }),
      t.Null(),
    ]),
    last_name: t.Union([
      t.String({
        example: 'Bombadil',
        description:
          "Individual's last name, as it appears on government-issued identity documents",
      }),
      t.Null(),
    ]),
    email: t.Union([
      t.String({ example: 'tom@middle-earth.com', description: "Individual's email address" }),
      t.Null(),
    ]),
    phone_number: t.Union([
      t.String({
        example: '+15555555555',
        description: "Individual's phone number, entered in E.164 format",
      }),
      t.Null(),
    ]),
    dob: t.Union([
      t.String({
        example: '1991-03-08 08:00:00',
        description: "Individual's date of birth, as an RFC 3339 date",
      }),
      t.Null(),
    ]),
    address: Address2Schema,
  },
  {
    title: 'Account Holder Entity',
    description: 'Information about an entity associated with an account holder',
  },
)

export const AccountConfigurationSchema = t.Object({
  account_holder: t.Optional(
    t.Object({
      business_account_token: t.String({
        example: 'e87db14a-4abf-4901-adad-5d5c9f46aff2',
        description:
          'Only applicable for customers using the KYC-Exempt workflow to enroll authorized users of businesses. Account_token of the enrolled business associated with an enrolled AUTHORIZED_USER individual.',
      }),
      email: t.String({ example: 'jack@lithic.com', description: 'Email address.' }),
      phone_number: t.String({
        example: '+15555555555',
        description: 'Phone number of the individual.',
      }),
      token: t.String({
        example: '95e5f1b7-cfd5-4520-aa3c-2451bab8608d',
        description: 'Globally unique identifier for the account holder.',
      }),
    }),
  ),
  auth_rule_tokens: t.Optional(
    t.Array(t.String(), {
      description:
        'List of identifiers for the Auth Rule(s) that are applied on the account.\nThis field is deprecated and will no longer be populated in the `account_holder` object. The key will be removed from the schema in a future release. Use the `/auth_rules` endpoints to fetch Auth Rule information instead.',
      deprecated: true,
    }),
  ),
  cardholder_currency: t.Optional(
    t.String({
      example: 'USD',
      description: '3-character alphabetic ISO 4217 code for the currency of the cardholder.',
    }),
  ),
  spend_limit: t.Object(
    {
      daily: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 10000,
        description: 'Daily spend limit (in cents).',
      }),
      lifetime: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 100000,
        description: 'Total spend limit over account lifetime (in cents).',
      }),
      monthly: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 40000,
        description: 'Monthly spend limit (in cents).',
      }),
    },
    {
      description:
        'Spend limit information for the user containing the daily, monthly, and lifetime spend limit of the account. Any charges to a card owned by this account will be declined once their transaction volume has surpassed the value in the applicable time limit (rolling). A lifetime limit of 0 indicates that the lifetime limit feature is disabled.\n',
    },
  ),
  state: t.UnionEnum(['ACTIVE', 'PAUSED', 'CLOSED'], {
    description:
      'Account state:\n  * `ACTIVE` - Account is able to transact and create new cards.\n  * `PAUSED` - Account will not be able to transact or create new cards. It can be set back\nto `ACTIVE`.\n  * `CLOSED` - Account will not be able to transact or create new cards. `CLOSED` accounts\nare unable to be transitioned to `ACTIVE` or `PAUSED` states. Accounts can be manually set to `CLOSED`, or this can be done by Lithic due to failure to pass KYB/KYC or for risk/compliance reasons. Please contact [support.lithic.com](https://support.lithic.com/) if you believe this was done by mistake.',
    default: undefined,
  }),
  substatus: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'FRAUD_IDENTIFIED',
          'SUSPICIOUS_ACTIVITY',
          'RISK_VIOLATION',
          'END_USER_REQUEST',
          'ISSUER_REQUEST',
          'NOT_ACTIVE',
          'INTERNAL_REVIEW',
          'OTHER',
        ],
        {
          description:
            "Account state substatus values:\n* `FRAUD_IDENTIFIED` - The account has been recognized as being created or used with stolen or fabricated identity information, encompassing both true identity theft and synthetic identities.\n* `SUSPICIOUS_ACTIVITY` - The account has exhibited suspicious behavior, such as unauthorized access or fraudulent transactions, necessitating further investigation.\n* `RISK_VIOLATION` - The account has been involved in deliberate misuse by the legitimate account holder. Examples include disputing valid transactions without cause, falsely claiming non-receipt of goods, or engaging in intentional bust-out schemes to exploit account services.\n* `END_USER_REQUEST` - The account holder has voluntarily requested the closure of the account for personal reasons. This encompasses situations such as bankruptcy, other financial considerations, or the account holder's death.\n* `ISSUER_REQUEST` - The issuer has initiated the closure of the account due to business strategy, risk management, inactivity, product changes, regulatory concerns, or violations of terms and conditions.\n* `NOT_ACTIVE` - The account has not had any transactions or payment activity within a specified period. This status applies to accounts that are paused or closed due to inactivity.\n* `INTERNAL_REVIEW` - The account is temporarily paused pending further internal review. In future implementations, this status may prevent clients from activating the account via APIs until the review is completed.\n* `OTHER` - The reason for the account's current status does not fall into any of the above categories. A comment should be provided to specify the particular reason.\n",
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  comment: t.Optional(
    t.String({ description: 'Additional context or information related to the account.' }),
  ),
  token: t.String({
    format: 'uuid',
    example: 'b68b7424-aa69-4cbc-a946-30d90181b621',
    description:
      'Globally unique identifier for the account. This is the same as the account_token returned by the enroll endpoint. If using this parameter, do not include pagination.\n',
  }),
  verification_address: t.Optional(
    t.Object(
      {
        address1: t.String({
          example: '124 Old Forest Way',
          description: 'Valid deliverable address (no PO boxes).',
        }),
        address2: t.Optional(
          t.String({ example: 'Apt 21', description: 'Unit or apartment number (if applicable).' }),
        ),
        city: t.String({ example: 'Seattle', description: 'City name.' }),
        country: t.String({
          example: 'USA',
          description: 'Country name. Only USA is currently supported.',
        }),
        postal_code: t.String({
          example: '98109',
          description:
            'Valid postal code. Only USA postal codes (ZIP codes) are currently supported, entered as a five-digit postal code or nine-digit postal code (ZIP+4) using the format 12345-1234.',
        }),
        state: t.String({
          example: 'WA',
          description:
            'Valid state code. Only USA state codes are currently supported, entered in uppercase ISO 3166-2 two-character format.',
        }),
      },
      { deprecated: true },
    ),
  ),
  created: t.Union([
    t.Date({ description: 'Timestamp of when the account was created.' }),
    t.Null(),
  ]),
})

export const AccountSpendLimitsSchema = t.Object({
  available_spend_limit: t.Object({
    daily: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100000,
        description:
          'The available spend limit (in cents) relative to the daily limit configured on the Account (e.g. 100000 would be a $1,000 limit).',
      }),
    ),
    lifetime: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300000,
        description:
          'The available spend limit (in cents) relative to the lifetime limit configured on the Account.',
      }),
    ),
    monthly: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200000,
        description:
          'The available spend limit (in cents) relative to the monthly limit configured on the Account.',
      }),
    ),
  }),
  spend_limit: t.Optional(
    t.Object({
      daily: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 500000,
          description: 'The configured daily spend limit (in cents) on the Account.',
        }),
      ),
      lifetime: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 500000,
          description: 'The configured lifetime spend limit (in cents) on the Account.',
        }),
      ),
      monthly: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 500000,
          description: 'The configured monthly spend limit (in cents) on the Account.',
        }),
      ),
    }),
  ),
  spend_velocity: t.Optional(
    t.Object({
      daily: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 40000,
          description:
            'Current daily spend velocity (in cents) on the Account. Present if daily spend limit is set.',
        }),
      ),
      lifetime: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 20000,
          description:
            'Current lifetime spend velocity (in cents) on the Account. Present if lifetime spend limit is set.',
        }),
      ),
      monthly: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 30000,
          description:
            'Current monthly spend velocity (in cents) on the Account. Present if monthly spend limit is set.',
        }),
      ),
    }),
  ),
})

export const EventStreamSchema = t.UnionEnum(
  [
    'AUTHORIZATION',
    'THREE_DS_AUTHENTICATION',
    'TOKENIZATION',
    'ACH_CREDIT_RECEIPT',
    'ACH_DEBIT_RECEIPT',
    'CARD_TRANSACTION_UPDATE',
    'ACH_PAYMENT_UPDATE',
  ],
  {
    title: 'Event Stream Types',
    description: 'The event stream during which the rule will be evaluated.',
    default: undefined,
  },
)

export const AuthRuleTokenSchema = t.String({
  format: 'uuid',
  title: 'Auth Rule Token',
  description: 'Auth Rule Token',
})

export const AuthRuleStateSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  title: 'Auth Rule State',
  description: 'The state of the Auth Rule',
  default: undefined,
})

export const ProgramLevelSchema = t.Boolean({
  title: 'Auth Rule Program Level Parameter',
  description:
    'Deprecated: Use `entities.include` with a `PROGRAM` entity instead.\n\nWhether the Auth Rule applies to all authorizations on the card program.',
  deprecated: true,
})

export const CardTokensSchema = t.Array(t.String({ format: 'uuid' }), {
  title: 'Auth Rule Card Tokens',
  description:
    'Deprecated: Use `entities.include` with `CARD` entities instead.\n\nCard tokens to which the Auth Rule applies. Cards the rule applies to through a `CARD_TAG` entity are not listed.',
  deprecated: true,
})

export const ExcludedCardTokensSchema = t.Array(t.String({ format: 'uuid' }), {
  title: 'Auth Rule Excluded Card Tokens',
  description:
    'Deprecated: Use `entities.exclude` with `CARD` entities instead.\n\nCard tokens to which the Auth Rule does not apply. Cards excluded through a `CARD_TAG` entity are not listed.',
  deprecated: true,
})

export const ExcludedAccountTokensSchema = t.Array(t.String({ format: 'uuid' }), {
  title: 'Auth Rule Excluded Account Tokens',
  description:
    'Deprecated: Use `entities.exclude` with `ACCOUNT` entities instead.\n\nAccount tokens to which the Auth Rule does not apply.',
  deprecated: true,
})

export const ExcludedBusinessAccountTokensSchema = t.Array(t.String({ format: 'uuid' }), {
  title: 'Auth Rule Excluded Business Account Tokens',
  description:
    'Deprecated: Use `entities.exclude` with `BUSINESS_ACCOUNT` entities instead.\n\nBusiness account tokens to which the Auth Rule does not apply.',
  deprecated: true,
})

export const AccountTokensSchema = t.Array(t.String({ format: 'uuid' }), {
  title: 'Auth Rule Account Tokens',
  description:
    'Deprecated: Use `entities.include` with `ACCOUNT` entities instead.\n\nAccount tokens to which the Auth Rule applies.',
  deprecated: true,
})

export const BusinessAccountTokensSchema = t.Array(t.String({ format: 'uuid' }), {
  title: 'Auth Rule Business Account Tokens',
  description:
    'Deprecated: Use `entities.include` with `BUSINESS_ACCOUNT` entities instead.\n\nBusiness Account tokens to which the Auth Rule applies.',
  deprecated: true,
})

export const AuthRuleProgramEntitySchema = t.Object(
  { type: t.Literal('PROGRAM') },
  { title: 'Program Entity', description: 'The entire card program. Takes no other fields.' },
)

export const AuthRuleCardEntitySchema = t.Object(
  {
    type: t.Literal('CARD'),
    token: t.String({ format: 'uuid', description: 'Token of the card' }),
  },
  { title: 'Card Entity', description: 'A single card.' },
)

export const AuthRuleAccountEntitySchema = t.Object(
  {
    type: t.Literal('ACCOUNT'),
    token: t.String({ format: 'uuid', description: 'Token of the account' }),
  },
  { title: 'Account Entity', description: 'A single account.' },
)

export const AuthRuleBusinessAccountEntitySchema = t.Object(
  {
    type: t.Literal('BUSINESS_ACCOUNT'),
    token: t.String({ format: 'uuid', description: 'Token of the business account' }),
  },
  { title: 'Business Account Entity', description: 'A single business account.' },
)

export const AuthRuleCardTagEntitySchema = t.Object(
  {
    type: t.Literal('CARD_TAG'),
    key: t.String({
      minLength: 1,
      maxLength: 40,
      description:
        'Tag key. Keys starting with `lithic.` (case-insensitive) are reserved and rejected.',
    }),
    value: t.String({ minLength: 1, maxLength: 500, description: 'Tag value' }),
  },
  {
    title: 'Card Tag Entity',
    description: 'Every card whose `tags` contain `key` set to `value`.',
  },
)

export const AuthRuleEntitySchema = t.Union(
  [
    AuthRuleProgramEntitySchema,
    AuthRuleCardEntitySchema,
    AuthRuleAccountEntitySchema,
    AuthRuleBusinessAccountEntitySchema,
    AuthRuleCardTagEntitySchema,
  ],
  {
    title: 'Auth Rule Entity',
    description:
      'An entity that an Auth Rule can apply to. The `type` field determines which other fields are present.\n\n- `PROGRAM`: the entire card program.\n- `CARD`: a single card.\n- `ACCOUNT`: a single account.\n- `BUSINESS_ACCOUNT`: a single business account.\n- `CARD_TAG`: every card that carries the given tag (`key` and `value`).\n\n`CARD` and `CARD_TAG` entities can only be used with rules on the `AUTHORIZATION`, `THREE_DS_AUTHENTICATION`, `TOKENIZATION` and `CARD_TRANSACTION_UPDATE` event streams. Rules on the other event streams accept `PROGRAM`, `ACCOUNT` and `BUSINESS_ACCOUNT` only.\n',
  },
)

export const AuthRuleEntitiesResponseSchema = t.Object(
  {
    include: t.Array(AuthRuleEntitySchema, { description: 'Entities the Auth Rule applies to' }),
    exclude: t.Array(AuthRuleEntitySchema, {
      description: 'Entities the Auth Rule does not apply to',
    }),
  },
  {
    title: 'Auth Rule Entities Response',
    description:
      'The entities the Auth Rule applies to (`include`) and does not apply to (`exclude`). An exclusion overrides an inclusion.\n',
  },
)

export const AuthRuleTypeSchema = t.UnionEnum(
  ['VELOCITY_LIMIT', 'MERCHANT_LOCK', 'CONDITIONAL_ACTION', 'TYPESCRIPT_CODE', 'OTHER'],
  {
    title: 'Auth Rule Types',
    description:
      'The type of Auth Rule. For certain rule types, this determines the event stream during which it will be evaluated. For rules that can be applied to one of several event streams, the effective one is defined by the separate `event_stream` field.\n\n- `VELOCITY_LIMIT`: AUTHORIZATION event stream.\n- `MERCHANT_LOCK`: AUTHORIZATION event stream.\n- `CONDITIONAL_ACTION`: AUTHORIZATION, THREE_DS_AUTHENTICATION, TOKENIZATION, ACH_CREDIT_RECEIPT, ACH_DEBIT_RECEIPT, CARD_TRANSACTION_UPDATE, or ACH_PAYMENT_UPDATE event stream.\n- `TYPESCRIPT_CODE`: AUTHORIZATION, THREE_DS_AUTHENTICATION, TOKENIZATION, ACH_CREDIT_RECEIPT, ACH_DEBIT_RECEIPT, CARD_TRANSACTION_UPDATE, or ACH_PAYMENT_UPDATE event stream.\n- `OTHER`: A rule whose type is not exposed through this API. Rules of this type are read-only; `OTHER` cannot be used when creating a rule.',
    default: undefined,
  },
)

export const VelocityScopeSchema = t.UnionEnum(['CARD', 'ACCOUNT'], {
  title: 'Velocity Limits Scope',
  description: 'The scope the velocity is calculated for',
  default: undefined,
})

export const VelocityLimitPeriodSchema = t.Union(
  [
    t.Object(
      {
        duration: t.Integer({
          minimum: 10,
          maximum: 7776000,
          description:
            'The size of the trailing window to calculate Spend Velocity over in seconds. The minimum value is 10 seconds, and the maximum value is 7776000 seconds (90 days).',
        }),
        type: t.Literal('CUSTOM'),
      },
      { title: 'Trailing Window Object' },
    ),
    t.Object(
      { type: t.Literal('DAY') },
      {
        title: 'Fixed Window Day',
        description: 'Velocity over the current day since 00:00 / 12 AM in Eastern Time',
      },
    ),
    t.Object(
      {
        type: t.Literal('WEEK'),
        day_of_week: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 7,
            description:
              'The day of the week to start the week from. Following ISO-8601, 1 is Monday and 7 is Sunday. Defaults to Monday if not specified.',
            default: 1,
          }),
        ),
      },
      {
        title: 'Fixed Window Week',
        description:
          'Velocity over the current week since 00:00 / 12 AM in Eastern Time on specified `day_of_week`',
      },
    ),
    t.Object(
      {
        type: t.Literal('MONTH'),
        day_of_month: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 31,
            description:
              'The day of the month to start from. Accepts values from 1 to 31, and will reset at the end of the month if the day exceeds the number of days in the month. Defaults to the 1st of the month if not specified.',
            default: 1,
          }),
        ),
      },
      {
        title: 'Fixed Window Month',
        description:
          'Velocity over the current month since 00:00 / 12 AM in Eastern Time on specified `day_of_month`.',
      },
    ),
    t.Object(
      {
        type: t.Literal('YEAR'),
        day_of_month: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 31,
            description:
              'The day of the month to start from. Defaults to the 1st of the month if not specified.',
            default: 1,
          }),
        ),
        month: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 12,
            description:
              'The month to start from. 1 is January and 12 is December. Defaults to January if not specified.',
            default: 1,
          }),
        ),
      },
      {
        title: 'Fixed Window Year',
        description:
          'Velocity over the current year since 00:00 / 12 AM in Eastern Time on specified `month` and `day_of_month`. This validates the month and day of the year to start from is a real date. In the event that February 29th is selected, in non-leap years, the window will start from February 28th.',
      },
    ),
  ],
  { title: 'Velocity Limit Period' },
)

export const VelocityLimitFiltersSchema = t.Object(
  {
    include_mccs: t.Optional(
      t.Union([
        t.Array(t.String({ pattern: '^[0-9]{4}$', example: '5542' }), {
          minItems: 1,
          description:
            'Merchant Category Codes to include in the velocity calculation. Transactions not matching this MCC will not be included in the calculated velocity.',
        }),
        t.Null(),
      ]),
    ),
    exclude_mccs: t.Optional(
      t.Union([
        t.Array(t.String({ pattern: '^[0-9]{4}$', example: '5542' }), {
          minItems: 1,
          description:
            'Merchant Category Codes to exclude from the velocity calculation. Transactions matching this MCC will be excluded from the calculated velocity.',
        }),
        t.Null(),
      ]),
    ),
    include_countries: t.Optional(
      t.Union([
        t.Array(t.String({ pattern: '^[A-Z]{3}$', example: 'USA' }), {
          minItems: 1,
          description:
            'ISO-3166-1 alpha-3 Country Codes to include in the velocity calculation. Transactions not matching any of the provided will not be included in the calculated velocity.',
        }),
        t.Null(),
      ]),
    ),
    exclude_countries: t.Optional(
      t.Union([
        t.Array(t.String({ pattern: '^[A-Z]{3}$', example: 'USA' }), {
          minItems: 1,
          description:
            'ISO-3166-1 alpha-3 Country Codes to exclude from the velocity calculation. Transactions matching any of the provided will be excluded from the calculated velocity.',
        }),
        t.Null(),
      ]),
    ),
    include_pan_entry_modes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'AUTO_ENTRY',
              'BAR_CODE',
              'CONTACTLESS',
              'CREDENTIAL_ON_FILE',
              'ECOMMERCE',
              'ERROR_KEYED',
              'ERROR_MAGNETIC_STRIPE',
              'ICC',
              'KEY_ENTERED',
              'MAGNETIC_STRIPE',
              'MANUAL',
              'OCR',
              'SECURE_CARDLESS',
              'UNSPECIFIED',
              'UNKNOWN',
            ],
            { default: undefined },
          ),
          {
            minItems: 1,
            description:
              'PAN entry modes to include in the velocity calculation. Transactions not matching any of the provided will not be included in the calculated velocity.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { title: 'Velocity Limits Filters' },
)

export const VelocityLimitParametersSchema = t.Object(
  {
    scope: VelocityScopeSchema,
    period: VelocityLimitPeriodSchema,
    filters: t.Optional(VelocityLimitFiltersSchema),
    limit_amount: t.Optional(
      t.Union([
        t.Null(),
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: 10000,
          title: 'Limit',
          description:
            'The maximum amount of spend velocity allowed in the period in minor units (the smallest unit of a currency, e.g. cents for USD). Transactions exceeding this limit will be declined.',
        }),
      ]),
    ),
    limit_count: t.Optional(
      t.Union([
        t.Null(),
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          title: 'Limit',
          description:
            'The number of spend velocity impacting transactions may not exceed this limit in the period. Transactions exceeding this limit will be declined.\nA spend velocity impacting transaction is a transaction that has been authorized, and optionally settled, or a force post (a transaction that settled without prior authorization).',
        }),
      ]),
    ),
    limit_cash_amount: t.Optional(
      t.Union([
        t.Null(),
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          example: 5000,
          title: 'Limit',
          description:
            'The maximum amount of cash spend velocity allowed in the period in minor units (the smallest unit of a currency, e.g. cents for USD). Cash spend covers ATM withdrawals, cash disbursements, and purchases with cashback. Transactions exceeding this limit will be declined.',
        }),
      ]),
    ),
    limit_cash_count: t.Optional(
      t.Union([
        t.Null(),
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          title: 'Limit',
          description:
            'The number of cash spend velocity impacting transactions may not exceed this limit in the period. Transactions exceeding this limit will be declined.\nA cash velocity impacting transaction is an ATM withdrawal, cash disbursement, or purchase with cashback that has been authorized, and optionally settled, or a force post (a transaction that settled without prior authorization).',
        }),
      ]),
    ),
  },
  { title: 'Velocity Limit Parameters' },
)

export const MerchantLockParametersSchema = t.Object(
  {
    merchants: t.Array(
      t.Union([t.Unknown(), t.Unknown()], {
        description:
          'Represents a specific merchant lock based on their ID or descriptor. Each merchant object allows transaction rules to work at a granular level and requires at least one of merchant_id or descriptor.',
      }),
      {
        description:
          'A list of merchant locks defining specific merchants or groups of merchants (based on descriptors or IDs) that the lock applies to.',
      },
    ),
    locked_at: t.ReadonlyOptional(
      t.Date({ description: 'Timestamp of when the merchant lock was created', readOnly: true }),
    ),
  },
  { title: 'Merchant Lock Inputs' },
)

export const Authentication3dsActionSchema = t.UnionEnum(['DECLINE', 'CHALLENGE'], {
  title: 'Authentication (3DS) Action',
  default: undefined,
})

export const ConditionalOperationSchema = t.UnionEnum(
  [
    'IS_ONE_OF',
    'IS_NOT_ONE_OF',
    'MATCHES',
    'DOES_NOT_MATCH',
    'IS_EQUAL_TO',
    'IS_NOT_EQUAL_TO',
    'IS_GREATER_THAN',
    'IS_GREATER_THAN_OR_EQUAL_TO',
    'IS_LESS_THAN',
    'IS_LESS_THAN_OR_EQUAL_TO',
    'IS_AFTER',
    'IS_BEFORE',
    'CONTAINS_ANY',
    'CONTAINS_ALL',
    'CONTAINS_NONE',
  ],
  {
    title: 'Conditional Operation',
    description: 'The operation to apply to the attribute',
    default: undefined,
  },
)

export const ConditionalValueSchema = t.Union(
  [
    t.String({
      title: 'Regex',
      description: 'A regex string, to be used with `MATCHES` or `DOES_NOT_MATCH`',
    }),
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Number()], {
      title: 'Number',
      description:
        'A number, to be used with `IS_GREATER_THAN`, `IS_GREATER_THAN_OR_EQUAL_TO`, `IS_LESS_THAN`, `IS_LESS_THAN_OR_EQUAL_TO`, `IS_EQUAL_TO`, or `IS_NOT_EQUAL_TO`',
    }),
    t.Array(t.String(), {
      minItems: 1,
      title: 'List of Strings',
      description: 'An array of strings, to be used with `IS_ONE_OF` or `IS_NOT_ONE_OF`',
    }),
    t.Date({
      title: 'Timestamp',
      description: 'A timestamp, to be used with `IS_AFTER` or `IS_BEFORE`',
    }),
  ],
  { title: 'Conditional Value' },
)

export const Conditional3dsActionParametersSchema = t.Object(
  {
    action: Authentication3dsActionSchema,
    conditions: t.Array(
      t.Object({
        attribute: t.UnionEnum(
          [
            'MCC',
            'COUNTRY',
            'CURRENCY',
            'MERCHANT_ID',
            'DESCRIPTOR',
            'TRANSACTION_AMOUNT',
            'RISK_SCORE',
            'MESSAGE_CATEGORY',
            'ADDRESS_MATCH',
            'CARD_STATE',
            'CARD_TYPE',
            'CARD_PROGRAM_FAMILY',
            'PIN_STATUS',
            'CARD_AGE',
          ],
          {
            description:
              "The attribute to target.\n\nThe following attributes may be targeted:\n* `MCC`: A four-digit number listed in ISO 18245. An MCC is used to classify a business by the types of goods or services it provides.\n* `COUNTRY`: Country of entity of card acceptor. Possible values are: (1) all ISO 3166-1 alpha-3 country codes, (2) QZZ for Kosovo, and (3) ANT for Netherlands Antilles.\n* `CURRENCY`: 3-character alphabetic ISO 4217 code for the merchant currency of the transaction.\n* `MERCHANT_ID`: Unique alphanumeric identifier for the payment card acceptor (merchant).\n* `DESCRIPTOR`: Short description of card acceptor.\n* `TRANSACTION_AMOUNT`: The base transaction amount (in cents) plus the acquirer fee field in the settlement/cardholder billing currency. This is the amount the issuer should authorize against unless the issuer is paying the acquirer fee on behalf of the cardholder. Use an integer value.\n* `RISK_SCORE`: Mastercard, and Visa in some markets: Assessment by the network of the authentication risk level, with a higher value indicating a higher amount of risk. Use an integer value.\n* `MESSAGE_CATEGORY`: The category of the authentication being processed.\n* `ADDRESS_MATCH`: Lithic's evaluation result comparing transaction's address data with the cardholder KYC data if it exists. Valid values are `MATCH`, `MATCH_ADDRESS_ONLY`, `MATCH_ZIP_ONLY`,`MISMATCH`,`NOT_PRESENT`.\n* `CARD_STATE`: The current state of the card associated with the authentication. Valid values are `CLOSED`, `OPEN`, `PAUSED`, `PENDING_ACTIVATION`, `PENDING_FULFILLMENT`.\n* `CARD_TYPE`: The type of the card associated with the authentication. Valid values are `MERCHANT_LOCKED`, `PHYSICAL`, `SINGLE_USE`, `VIRTUAL`.\n* `CARD_PROGRAM_FAMILY`: The program family of the card associated with the authentication. Valid values are `CONSUMER`, `COMMERCIAL`.\n* `PIN_STATUS`: The current state of card's PIN. Valid values are `NOT_SET`, `OK`, `BLOCKED`.\n* `CARD_AGE`: The age of the card in seconds at the time of the authentication. Use an integer value.",
            default: undefined,
          },
        ),
        operation: ConditionalOperationSchema,
        value: ConditionalValueSchema,
      }),
    ),
  },
  { title: 'Conditional Action (3DS) Parameters' },
)

export const AuthorizationActionSchema = t.UnionEnum(['DECLINE', 'CHALLENGE'], {
  title: 'Authorization Action',
  default: undefined,
})

export const HoldAdjustmentActionSchema = t.Object(
  {
    type: t.Literal('HOLD_ADJUSTMENT', { description: 'The type of adjustment to apply' }),
    mode: t.UnionEnum(['REPLACE_WITH_AMOUNT', 'ADD_PERCENTAGE', 'ADD_AMOUNT'], {
      description:
        'The mode of the hold adjustment, determining how the value is interpreted:\n\n* `REPLACE_WITH_AMOUNT`: The value is the approved hold amount in cents.\n* `ADD_PERCENTAGE`: The value adjusts the hold amount by a percentage. 1000 represents a 10% increase, 0 represents no change.\n* `ADD_AMOUNT`: The value is added to the hold amount in cents.',
      default: undefined,
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The value used for the hold adjustment, interpreted based on the mode',
    }),
  },
  {
    title: 'Hold Adjustment Action',
    description: 'The hold adjustment to apply if the conditions are met.',
  },
)

export const ConditionalAuthorizationActionParametersSchema = t.Object(
  {
    action: t.Union([AuthorizationActionSchema, HoldAdjustmentActionSchema], {
      description: 'The action to take if the conditions are met.',
    }),
    conditions: t.Array(
      t.Object({
        attribute: t.UnionEnum(
          [
            'MCC',
            'COUNTRY',
            'CURRENCY',
            'MERCHANT_ID',
            'DESCRIPTOR',
            'LIABILITY_SHIFT',
            'PAN_ENTRY_MODE',
            'TRANSACTION_AMOUNT',
            'CASH_AMOUNT',
            'RISK_SCORE',
            'CARD_TRANSACTION_COUNT_15M',
            'CARD_TRANSACTION_COUNT_1H',
            'CARD_TRANSACTION_COUNT_24H',
            'CARD_DECLINE_COUNT_15M',
            'CARD_DECLINE_COUNT_1H',
            'CARD_DECLINE_COUNT_24H',
            'CARD_STATE',
            'PIN_ENTERED',
            'PIN_STATUS',
            'WALLET_TYPE',
            'TRANSACTION_INITIATOR',
            'ADDRESS_MATCH',
            'SERVICE_LOCATION_STATE',
            'SERVICE_LOCATION_POSTAL_CODE',
            'CARD_AGE',
            'IS_DOMESTIC',
            'ACCOUNT_AGE',
            'AMOUNT_Z_SCORE',
            'AVG_TRANSACTION_AMOUNT',
            'STDEV_TRANSACTION_AMOUNT',
            'IS_NEW_COUNTRY',
            'IS_NEW_MCC',
            'IS_FIRST_TRANSACTION',
            'CONSECUTIVE_DECLINES',
            'TIME_SINCE_LAST_TRANSACTION',
            'DISTINCT_COUNTRY_COUNT',
            'IS_NEW_MERCHANT',
            'THREE_DS_SUCCESS_RATE',
            'TRAVEL_SPEED',
            'DISTANCE_FROM_LAST_TRANSACTION',
          ],
          {
            description:
              "The attribute to target.\n\nThe following attributes may be targeted:\n* `MCC`: A four-digit number listed in ISO 18245. An MCC is used to classify a business by the types of goods or services it provides.\n* `COUNTRY`: Country of entity of card acceptor. Possible values are: (1) all ISO 3166-1 alpha-3 country codes, (2) QZZ for Kosovo, and (3) ANT for Netherlands Antilles.\n* `CURRENCY`: 3-character alphabetic ISO 4217 code for the merchant currency of the transaction.\n* `MERCHANT_ID`: Unique alphanumeric identifier for the payment card acceptor (merchant).\n* `DESCRIPTOR`: Short description of card acceptor.\n* `LIABILITY_SHIFT`: Indicates whether chargeback liability shift to the issuer applies to the transaction. Valid values are `NONE`, `3DS_AUTHENTICATED`, or `TOKEN_AUTHENTICATED`.\n* `PAN_ENTRY_MODE`: The method by which the cardholder's primary account number (PAN) was entered. Valid values are `AUTO_ENTRY`, `BAR_CODE`, `CONTACTLESS`, `ECOMMERCE`, `ERROR_KEYED`, `ERROR_MAGNETIC_STRIPE`, `ICC`, `KEY_ENTERED`, `MAGNETIC_STRIPE`, `MANUAL`, `OCR`, `SECURE_CARDLESS`, `UNSPECIFIED`, `UNKNOWN`, `CREDENTIAL_ON_FILE`, or `ECOMMERCE`.\n* `TRANSACTION_AMOUNT`: The base transaction amount (in cents) plus the acquirer fee field in the settlement/cardholder billing currency. This is the amount the issuer should authorize against unless the issuer is paying the acquirer fee on behalf of the cardholder. Use an integer value.\n* `CASH_AMOUNT`: The cash amount of the transaction in minor units (cents). This represents the amount of cash being withdrawn or advanced. Use an integer value.\n* `RISK_SCORE`: Network-provided score assessing risk level associated with a given authorization. Scores are on a range of 0-999, with 0 representing the lowest risk and 999 representing the highest risk. For Visa transactions, where the raw score has a range of 0-99, Lithic will normalize the score by multiplying the raw score by 10x. Use an integer value.\n* `CARD_TRANSACTION_COUNT_15M`: The number of transactions on the card in the trailing 15 minutes before the authorization. Use an integer value.\n* `CARD_TRANSACTION_COUNT_1H`: The number of transactions on the card in the trailing hour up and until the authorization. Use an integer value.\n* `CARD_TRANSACTION_COUNT_24H`: The number of transactions on the card in the trailing 24 hours up and until the authorization. Use an integer value.\n* `CARD_DECLINE_COUNT_15M`: The number of declined transactions on the card in the trailing 15 minutes before the authorization. Use an integer value.\n* `CARD_DECLINE_COUNT_1H`: The number of declined transactions on the card in the trailing hour up and until the authorization. Use an integer value.\n* `CARD_DECLINE_COUNT_24H`: The number of declined transactions on the card in the trailing 24 hours up and until the authorization. Use an integer value.\n* `CARD_STATE`: The current state of the card associated with the transaction. Valid values are `CLOSED`, `OPEN`, `PAUSED`, `PENDING_ACTIVATION`, `PENDING_FULFILLMENT`.\n* `PIN_ENTERED`: Indicates whether a PIN was entered during the transaction. Valid values are `TRUE`, `FALSE`.\n* `PIN_STATUS`: The current state of card's PIN. Valid values are `NOT_SET`, `OK`, `BLOCKED`.\n* `WALLET_TYPE`: For transactions using a digital wallet token, indicates the source of the token. Valid values are `APPLE_PAY`, `GOOGLE_PAY`, `SAMSUNG_PAY`, `MASTERPASS`, `MERCHANT`, `OTHER`, `NONE`.\n* `TRANSACTION_INITIATOR`: The entity that initiated the transaction indicates the source of the token. Valid values are `CARDHOLDER`, `MERCHANT`, `UNKNOWN`.\n* `ADDRESS_MATCH`: Lithic's evaluation result comparing transaction's address data with the cardholder KYC data if it exists. Valid values are `MATCH`, `MATCH_ADDRESS_ONLY`, `MATCH_ZIP_ONLY`,`MISMATCH`,`NOT_PRESENT`.\n* `SERVICE_LOCATION_STATE`: The state/province code (ISO 3166-2) where the cardholder received the service, e.g. \"NY\". When a service location is present in the network data, the service location state is used. Otherwise, falls back to the card acceptor state.\n* `SERVICE_LOCATION_POSTAL_CODE`: The postal code where the cardholder received the service, e.g. \"10001\". When a service location is present in the network data, the service location postal code is used. Otherwise, falls back to the card acceptor postal code.\n* `CARD_AGE`: The age of the card in seconds at the time of the authorization. Use an integer value.\n* `IS_DOMESTIC`: Whether the merchant's country matches the card program's issuing country. Valid values are `TRUE`, `FALSE`. For programs with no issuing country configured, this attribute does not evaluate.\n* `ACCOUNT_AGE`: The age of the account holder's account in seconds at the time of the authorization. Use an integer value. For programs where Lithic does not manage or retain account holder data, this attribute does not evaluate.\n* `AMOUNT_Z_SCORE`: The z-score of the transaction amount relative to the entity's transaction history. Null if fewer than 30 approved transactions in the specified window. Requires `parameters.scope` and `parameters.interval`. Use a decimal value.\n* `AVG_TRANSACTION_AMOUNT`: The average approved transaction amount for the entity over the specified window, in cents. Requires `parameters.scope` and `parameters.interval`. Use a decimal value.\n* `STDEV_TRANSACTION_AMOUNT`: The standard deviation of approved transaction amounts for the entity over the specified window, in cents. Null if fewer than 30 approved transactions in the specified window. Requires `parameters.scope` and `parameters.interval`. Use a decimal value.\n* `IS_NEW_COUNTRY`: Whether the transaction's merchant country has not been seen in the entity's transaction history. Valid values are `TRUE`, `FALSE`. Requires `parameters.scope`.\n* `IS_NEW_MCC`: Whether the transaction's MCC has not been seen in the entity's transaction history. Valid values are `TRUE`, `FALSE`. Requires `parameters.scope`.\n* `IS_FIRST_TRANSACTION`: Whether this is the first transaction for the entity. Valid values are `TRUE`, `FALSE`. Requires `parameters.scope`.\n* `CONSECUTIVE_DECLINES`: The number of consecutive declined transactions for the entity over the last 30 days (rolling). Requires `parameters.scope`. Not supported for `BUSINESS_ACCOUNT` scope. Use an integer value.\n* `TIME_SINCE_LAST_TRANSACTION`: The number of days since the last approved transaction for the entity, rounded to the nearest whole day. Requires `parameters.scope`. Use an integer value.\n* `DISTINCT_COUNTRY_COUNT`: The number of distinct merchant countries seen in the entity's transaction history. Requires `parameters.scope`. Use an integer value.\n* `IS_NEW_MERCHANT`: Whether the card acceptor ID has not been seen in the card's approved transaction history (capped at the 1000 most recently seen merchants). Valid values are `TRUE`, `FALSE`. Card-scoped only; no `parameters` required.\n* `THREE_DS_SUCCESS_RATE`: The 3DS authentication success rate for the card, as a percentage from 0.0 to 100.0. Card-scoped only; no `parameters` required. Use a decimal value.\n* `TRAVEL_SPEED`: The estimated speed of travel derived from the distance between the postal code centers of the last card-present transaction and the current transaction, divided by the elapsed time. Null if there is no prior card-present transaction, if either postal code cannot be geocoded, or if elapsed time is zero. Requires `parameters.unit` set to `MPH` or `KPH`. Use a decimal value.\n* `DISTANCE_FROM_LAST_TRANSACTION`: The estimated distance between the postal code centers of the last card-present transaction and the current transaction. Null if there is no prior card-present transaction or if either postal code cannot be geocoded. Requires `parameters.unit` set to `MILES` or `KILOMETERS`. Use a decimal value.",
            default: undefined,
          },
        ),
        parameters: t.Optional(
          t.Object(
            {
              scope: t.Optional(
                t.UnionEnum(['CARD', 'ACCOUNT', 'BUSINESS_ACCOUNT'], {
                  description: 'The entity scope to evaluate the attribute against.',
                  default: undefined,
                }),
              ),
              interval: t.Optional(
                t.UnionEnum(['LIFETIME', '7D', '30D', '90D'], {
                  description:
                    'The time window for statistical attributes (`AMOUNT_Z_SCORE`, `AVG_TRANSACTION_AMOUNT`, `STDEV_TRANSACTION_AMOUNT`). Use `LIFETIME` for all-time history or a specific window (`7D`, `30D`, `90D`).',
                  default: undefined,
                }),
              ),
              unit: t.Optional(
                t.UnionEnum(['MPH', 'KPH', 'MILES', 'KILOMETERS'], {
                  description:
                    'The unit for impossible travel attributes. Required when `attribute` is `TRAVEL_SPEED` or `DISTANCE_FROM_LAST_TRANSACTION`.\n\nFor `TRAVEL_SPEED`: `MPH` (miles per hour) or `KPH` (kilometers per hour).\n\nFor `DISTANCE_FROM_LAST_TRANSACTION`: `MILES` or `KILOMETERS`.',
                  default: undefined,
                }),
              ),
            },
            {
              description:
                'Additional parameters for certain attributes. Required when `attribute` is one of\n`AMOUNT_Z_SCORE`, `AVG_TRANSACTION_AMOUNT`, `STDEV_TRANSACTION_AMOUNT`,\n`IS_NEW_COUNTRY`, `IS_NEW_MCC`, `IS_FIRST_TRANSACTION`, `CONSECUTIVE_DECLINES`,\n`TIME_SINCE_LAST_TRANSACTION`, or `DISTINCT_COUNTRY_COUNT` (require `scope`);\nor `TRAVEL_SPEED` or `DISTANCE_FROM_LAST_TRANSACTION` (require `unit`).\nNot used for other attributes.',
            },
          ),
        ),
        operation: ConditionalOperationSchema,
        value: ConditionalValueSchema,
      }),
    ),
  },
  { title: 'Conditional Action (Authorization) Parameters' },
)

export const AchActionSchema = t.Union(
  [
    t.Object(
      { type: t.Literal('APPROVE', { description: 'Approve the ACH transaction' }) },
      { title: 'Approve Action (ACH)' },
    ),
    t.Object(
      {
        type: t.Literal('RETURN', { description: 'Return the ACH transaction' }),
        code: t.UnionEnum(
          [
            'R01',
            'R02',
            'R03',
            'R04',
            'R05',
            'R06',
            'R07',
            'R08',
            'R09',
            'R10',
            'R11',
            'R12',
            'R13',
            'R14',
            'R15',
            'R16',
            'R17',
            'R18',
            'R19',
            'R20',
            'R21',
            'R22',
            'R23',
            'R24',
            'R25',
            'R26',
            'R27',
            'R28',
            'R29',
            'R30',
            'R31',
            'R32',
            'R33',
            'R34',
            'R35',
            'R36',
            'R37',
            'R38',
            'R39',
            'R40',
            'R41',
            'R42',
            'R43',
            'R44',
            'R45',
            'R46',
            'R47',
            'R50',
            'R51',
            'R52',
            'R53',
            'R61',
            'R62',
            'R67',
            'R68',
            'R69',
            'R70',
            'R71',
            'R72',
            'R73',
            'R74',
            'R75',
            'R76',
            'R77',
            'R80',
            'R81',
            'R82',
            'R83',
            'R84',
            'R85',
          ],
          {
            description:
              'NACHA return code to use when returning the transaction. Note that the list of available return codes is subject to an allowlist configured at the program level',
            default: undefined,
          },
        ),
      },
      { title: 'Return Action' },
    ),
  ],
  { title: 'ACH Action' },
)

export const ConditionalAchActionParametersSchema = t.Object(
  {
    action: AchActionSchema,
    conditions: t.Array(
      t.Object({
        attribute: t.UnionEnum(
          [
            'COMPANY_NAME',
            'COMPANY_ID',
            'TIMESTAMP',
            'TRANSACTION_AMOUNT',
            'SEC_CODE',
            'MEMO',
            'RECIPIENT_NAME',
          ],
          {
            description:
              'The attribute to target.\n\nThe following attributes may be targeted:\n* `COMPANY_NAME`: The name of the company initiating the ACH transaction.\n* `COMPANY_ID`: The company ID (also known as Standard Entry Class (SEC) Company ID) of the entity initiating the ACH transaction.\n* `TIMESTAMP`: The timestamp of the ACH transaction in ISO 8601 format.\n* `TRANSACTION_AMOUNT`: The amount of the ACH transaction in minor units (cents). Use an integer value.\n* `SEC_CODE`: Standard Entry Class code indicating the type of ACH transaction. Valid values include PPD (Prearranged Payment and Deposit Entry), CCD (Corporate Credit or Debit Entry), WEB (Internet-Initiated/Mobile Entry), TEL (Telephone-Initiated Entry), and others.\n* `MEMO`: Optional memo or description field included with the ACH transaction.\n* `RECIPIENT_NAME`: The name of the recipient of the ACH transaction.',
            default: undefined,
          },
        ),
        operation: ConditionalOperationSchema,
        value: ConditionalValueSchema,
      }),
    ),
  },
  { title: 'Conditional Action (ACH) Parameters' },
)

export const TokenizationActionSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('DECLINE', { description: 'Decline the tokenization request' }),
        reason: t.Optional(
          t.UnionEnum(
            [
              'ACCOUNT_SCORE_1',
              'DEVICE_SCORE_1',
              'ALL_WALLET_DECLINE_REASONS_PRESENT',
              'WALLET_RECOMMENDED_DECISION_RED',
              'CVC_MISMATCH',
              'CARD_EXPIRY_MONTH_MISMATCH',
              'CARD_EXPIRY_YEAR_MISMATCH',
              'CARD_INVALID_STATE',
              'CUSTOMER_RED_PATH',
              'INVALID_CUSTOMER_RESPONSE',
              'NETWORK_FAILURE',
              'GENERIC_DECLINE',
              'DIGITAL_CARD_ART_REQUIRED',
            ],
            {
              description: 'Reason code for declining the tokenization request',
              default: undefined,
            },
          ),
        ),
      },
      { title: 'Decline Action (Tokenization)' },
    ),
    t.Object(
      {
        type: t.Literal('REQUIRE_TFA', {
          description: 'Require two-factor authentication for the tokenization request',
        }),
        reason: t.Optional(
          t.UnionEnum(
            [
              'WALLET_RECOMMENDED_TFA',
              'SUSPICIOUS_ACTIVITY',
              'DEVICE_RECENTLY_LOST',
              'TOO_MANY_RECENT_ATTEMPTS',
              'TOO_MANY_RECENT_TOKENS',
              'TOO_MANY_DIFFERENT_CARDHOLDERS',
              'OUTSIDE_HOME_TERRITORY',
              'HAS_SUSPENDED_TOKENS',
              'HIGH_RISK',
              'ACCOUNT_SCORE_LOW',
              'DEVICE_SCORE_LOW',
              'CARD_STATE_TFA',
              'HARDCODED_TFA',
              'CUSTOMER_RULE_TFA',
              'DEVICE_HOST_CARD_EMULATION',
            ],
            {
              description: 'Reason code for requiring two-factor authentication',
              default: undefined,
            },
          ),
        ),
      },
      { title: 'Require TFA Action' },
    ),
  ],
  { title: 'Tokenization Action' },
)

export const ConditionalTokenizationActionParametersSchema = t.Object(
  {
    action: TokenizationActionSchema,
    conditions: t.Array(
      t.Object({
        attribute: t.UnionEnum(
          [
            'TIMESTAMP',
            'TOKENIZATION_CHANNEL',
            'TOKENIZATION_SOURCE',
            'TOKEN_REQUESTOR_NAME',
            'WALLET_ACCOUNT_SCORE',
            'WALLET_DEVICE_SCORE',
            'WALLET_RECOMMENDED_DECISION',
            'WALLET_RECOMMENDATION_REASONS',
            'TOKEN_REQUESTOR_ID',
            'WALLET_TOKEN_STATUS',
            'CARD_STATE',
          ],
          {
            description:
              'The attribute to target.\n\nThe following attributes may be targeted:\n* `TIMESTAMP`: The timestamp of the tokenization request in ISO 8601 format.\n* `TOKENIZATION_CHANNEL`: The channel through which the tokenization request was initiated. Valid values are `DIGITAL_WALLET`, `MERCHANT`.\n* `TOKENIZATION_SOURCE`: The source of the tokenization request. Valid values are `ACCOUNT_ON_FILE`, `MANUAL_PROVISION`, `PUSH_PROVISION`, `CHIP_DIP`, `CONTACTLESS_TAP`, `TOKEN`, `UNKNOWN`.\n* `TOKEN_REQUESTOR_NAME`: The name of the entity requesting the token. Valid values are `ALT_ID`, `AMAZON_ONE`, `AMERICAN_EXPRESS_TOKEN_SERVICE`, `ANDROID_PAY`, `APPLE_PAY`, `FACEBOOK`, `FITBIT_PAY`, `GARMIN_PAY`, `GOOGLE_PAY`, `GOOGLE_VCN`, `ISSUER_HCE`, `MICROSOFT_PAY`, `NETFLIX`, `SAMSUNG_PAY`, `UNKNOWN`, `VISA_CHECKOUT`.\n* `WALLET_ACCOUNT_SCORE`: Risk score for the account in the digital wallet. Numeric value where lower numbers indicate higher risk (e.g., 1 = high risk, 2 = medium risk). Use an integer value.\n* `WALLET_DEVICE_SCORE`: Risk score for the device in the digital wallet. Numeric value where lower numbers indicate higher risk (e.g., 1 = high risk, 2 = medium risk). Use an integer value.\n* `WALLET_RECOMMENDED_DECISION`: The decision recommended by the digital wallet provider. Valid values include APPROVE, DECLINE, REQUIRE_ADDITIONAL_AUTHENTICATION.\n* `WALLET_RECOMMENDATION_REASONS`: List of reasons provided by the digital wallet provider for the recommended decision. Valid values are:\n  - Common: `ACCOUNT_CARD_TOO_NEW`, `ACCOUNT_RECENTLY_CHANGED`, `ACCOUNT_TOO_NEW`, `ACCOUNT_TOO_NEW_SINCE_LAUNCH`, `DEVICE_RECENTLY_LOST`, `HAS_SUSPENDED_TOKENS`, `HIGH_RISK`, `INACTIVE_ACCOUNT`, `LOW_ACCOUNT_SCORE`, `LOW_DEVICE_SCORE`, `OUTSIDE_HOME_TERRITORY`, `SUSPICIOUS_ACTIVITY`, `TOO_MANY_DIFFERENT_CARDHOLDERS`, `TOO_MANY_RECENT_ATTEMPTS`, `TOO_MANY_RECENT_TOKENS`, `UNABLE_TO_ASSESS`\n  - Visa only: `ACCOUNT_DATA_RECENTLY_CHANGED`, `ACCOUNT_PAN_PAIRING_TOO_NEW`, `LOW_TRANSACTION_VOLUME`, `USER_ACCOUNT_DEVICE_TOO_NEW`, `WALLET_ACCOUNT_TOO_NEW`\n  - Amex only: `DEVICE_USING_VPN_PROXY`, `EXCESSIVE_BILLING_NAME_ATTEMPTS_MODERATE`, `EXCESSIVE_BILLING_NAME_ATTEMPTS_SEVERE`, `EXCESSIVE_CARD_PROVISION_ATTEMPTS_MODERATE`, `EXCESSIVE_CARD_PROVISION_ATTEMPTS_SEVERE`, `EXCESSIVE_WALLET_RESETS`, `EXCESSIVE_ZIP_ATTEMPTS_MODERATE`, `EXCESSIVE_ZIP_ATTEMPTS_SEVERE`, `USER_ID_CARD_PAIRING_TOO_NEW`, `USER_ID_DEVICE_ID_PAIRING_TOO_NEW`, `USER_ID_OS_ID_PAIRING_TOO_NEW`, `USER_ID_TOO_NEW`\n* `TOKEN_REQUESTOR_ID`: Unique identifier for the entity requesting the token.\n* `WALLET_TOKEN_STATUS`: The current status of the wallet token.\n* `CARD_STATE`: The state of the card being tokenized. Valid values are `CLOSED`, `OPEN`, `PAUSED`, `PENDING_ACTIVATION`, `PENDING_FULFILLMENT`.',
            default: undefined,
          },
        ),
        operation: ConditionalOperationSchema,
        value: ConditionalValueSchema,
      }),
    ),
  },
  { title: 'Conditional Action (Tokenization) Parameters' },
)

export const CardTransactionUpdateActionSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('TAG', { description: 'Tag the transaction with key-value metadata' }),
        key: t.String({ description: 'The key of the tag to apply to the transaction' }),
        value: t.String({ description: 'The value of the tag to apply to the transaction' }),
      },
      { title: 'Tag Action' },
    ),
    t.Object(
      {
        type: t.Literal('CREATE_CASE', { description: 'Create a case for the transaction' }),
        scope: t.UnionEnum(['CARD', 'ACCOUNT', 'PROGRAM'], {
          description: 'The scope of the case to create',
          default: undefined,
        }),
        queue_token: t.String({
          format: 'uuid',
          description: 'The token of the queue to create the case in',
        }),
      },
      { title: 'Create Case Action' },
    ),
  ],
  { title: 'Card Transaction Update Action' },
)

export const SpendVelocityFiltersSchema = t.Intersect(
  [
    VelocityLimitFiltersSchema,
    t.Object({
      include_tags: t.Optional(
        t.Union([
          t.Record(t.String(), t.String(), {
            description:
              'Tag key-value pairs to include in the velocity calculation. Only transactions matching all specified tag key-value pairs will be included in the calculated velocity.',
          }),
          t.Null(),
        ]),
      ),
      exclude_tags: t.Optional(
        t.Union([
          t.Record(t.String(), t.String(), {
            description:
              'Tag key-value pairs to exclude from the velocity calculation. Transactions matching all specified tag key-value pairs will be excluded from the calculated velocity.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { title: 'Spend Velocity Filters' },
)

export const ConditionalCardTransactionUpdateActionParametersSchema = t.Object(
  {
    action: CardTransactionUpdateActionSchema,
    conditions: t.Array(
      t.Object({
        attribute: t.UnionEnum(
          [
            'MCC',
            'COUNTRY',
            'CURRENCY',
            'MERCHANT_ID',
            'DESCRIPTOR',
            'TRANSACTION_AMOUNT',
            'RISK_SCORE',
            'TRANSACTION_STATUS',
            'LAST_EVENT_TYPE',
            'LIABILITY_SHIFT',
            'PAN_ENTRY_MODE',
            'WALLET_TYPE',
            'CARD_AGE',
            'ACCOUNT_AGE',
            'SPEND_VELOCITY_COUNT',
            'SPEND_VELOCITY_AMOUNT',
            'AMOUNT_Z_SCORE',
            'AVG_TRANSACTION_AMOUNT',
            'STDEV_TRANSACTION_AMOUNT',
            'IS_NEW_COUNTRY',
            'IS_NEW_MCC',
            'IS_FIRST_TRANSACTION',
            'CONSECUTIVE_DECLINES',
            'TIME_SINCE_LAST_TRANSACTION',
            'DISTINCT_COUNTRY_COUNT',
            'IS_NEW_MERCHANT',
            'THREE_DS_SUCCESS_RATE',
            'TRAVEL_SPEED',
            'DISTANCE_FROM_LAST_TRANSACTION',
          ],
          {
            description:
              "The attribute to target.\n\nThe following attributes may be targeted:\n* `MCC`: A four-digit number listed in ISO 18245. An MCC is used to classify a business by the types of goods or services it provides.\n* `COUNTRY`: Country of entity of card acceptor. Possible values are: (1) all ISO 3166-1 alpha-3 country codes, (2) QZZ for Kosovo, and (3) ANT for Netherlands Antilles.\n* `CURRENCY`: 3-character alphabetic ISO 4217 code for the merchant currency of the transaction.\n* `MERCHANT_ID`: Unique alphanumeric identifier for the payment card acceptor (merchant).\n* `DESCRIPTOR`: Short description of card acceptor.\n* `TRANSACTION_AMOUNT`: The base transaction amount (in cents) plus the acquirer fee field in the settlement/cardholder billing currency. This is the amount the issuer should authorize against unless the issuer is paying the acquirer fee on behalf of the cardholder. Use an integer value.\n* `RISK_SCORE`: Network-provided score assessing risk level associated with a given authorization. Scores are on a range of 0-999, with 0 representing the lowest risk and 999 representing the highest risk. For Visa transactions, where the raw score has a range of 0-99, Lithic will normalize the score by multiplying the raw score by 10x. Use an integer value.\n* `TRANSACTION_STATUS`: The status of the transaction. Valid values are `PENDING`, `VOIDED`, `SETTLING`, `SETTLED`, `BOUNCED`, `RETURNED`, `DECLINED`, `EXPIRED`.\n* `LAST_EVENT_TYPE`: The type of the most recent event on the transaction. Valid values are `AUTHORIZATION`, `AUTHORIZATION_ADVICE`, `AUTHORIZATION_EXPIRY`, `AUTHORIZATION_REVERSAL`, `BALANCE_INQUIRY`, `CLEARING`, `CORRECTION_CREDIT`, `CORRECTION_DEBIT`, `CREDIT_AUTHORIZATION`, `CREDIT_AUTHORIZATION_ADVICE`, `FINANCIAL_AUTHORIZATION`, `FINANCIAL_CREDIT_AUTHORIZATION`, `RETURN`, `RETURN_REVERSAL`.\n* `LIABILITY_SHIFT`: Indicates whether chargeback liability shift to the issuer applies to the transaction. Valid values are `NONE`, `3DS_AUTHENTICATED`, or `TOKEN_AUTHENTICATED`.\n* `PAN_ENTRY_MODE`: The method by which the cardholder's primary account number (PAN) was entered. Valid values are `AUTO_ENTRY`, `BAR_CODE`, `CONTACTLESS`, `ECOMMERCE`, `ERROR_KEYED`, `ERROR_MAGNETIC_STRIPE`, `ICC`, `KEY_ENTERED`, `MAGNETIC_STRIPE`, `MANUAL`, `OCR`, `SECURE_CARDLESS`, `UNSPECIFIED`, `UNKNOWN`, or `CREDENTIAL_ON_FILE`.\n* `WALLET_TYPE`: For transactions using a digital wallet token, indicates the source of the token. Valid values are `APPLE_PAY`, `GOOGLE_PAY`, `SAMSUNG_PAY`, `MASTERPASS`, `MERCHANT`, `OTHER`, `NONE`.\n* `CARD_AGE`: The age of the card in seconds at the time of the transaction. Use an integer value.\n* `ACCOUNT_AGE`: The age of the account in seconds at the time of the transaction. Use an integer value. For programs where Lithic does not manage or retain account holder data, this attribute does not evaluate.\n* `SPEND_VELOCITY_COUNT`: The number of transactions matching the specified filters within the given period. Requires `parameters` with `scope`, `period`, and optional `filters`. Use an integer value.\n* `SPEND_VELOCITY_AMOUNT`: The total spend amount (in cents) of transactions matching the specified filters within the given period. Requires `parameters` with `scope`, `period`, and optional `filters`. Use an integer value.\n* `AMOUNT_Z_SCORE`: The z-score of the transaction amount relative to the entity's transaction history. Null if fewer than 30 approved transactions in the specified window. Requires `parameters.scope` and `parameters.interval`. Use a decimal value.\n* `AVG_TRANSACTION_AMOUNT`: The average approved transaction amount for the entity over the specified window, in cents. Requires `parameters.scope` and `parameters.interval`. Use a decimal value.\n* `STDEV_TRANSACTION_AMOUNT`: The standard deviation of approved transaction amounts for the entity over the specified window, in cents. Null if fewer than 30 approved transactions in the specified window. Requires `parameters.scope` and `parameters.interval`. Use a decimal value.\n* `IS_NEW_COUNTRY`: Whether the transaction's merchant country has not been seen in the entity's transaction history. Valid values are `TRUE`, `FALSE`. Requires `parameters.scope`.\n* `IS_NEW_MCC`: Whether the transaction's MCC has not been seen in the entity's transaction history. Valid values are `TRUE`, `FALSE`. Requires `parameters.scope`.\n* `IS_FIRST_TRANSACTION`: Whether this is the first transaction for the entity. Valid values are `TRUE`, `FALSE`. Requires `parameters.scope`.\n* `CONSECUTIVE_DECLINES`: The number of consecutive declined transactions for the entity over the last 30 days (rolling). Requires `parameters.scope`. Use an integer value.\n* `TIME_SINCE_LAST_TRANSACTION`: The number of days since the last approved transaction for the entity, rounded to the nearest whole day. Requires `parameters.scope`. Use an integer value.\n* `DISTINCT_COUNTRY_COUNT`: The number of distinct merchant countries seen in the entity's transaction history. Requires `parameters.scope`. Use an integer value.\n* `IS_NEW_MERCHANT`: Whether the card acceptor ID has not been seen in the card's approved transaction history (capped at the 1000 most recently seen merchants). Valid values are `TRUE`, `FALSE`. Card-scoped only; no `parameters` required.\n* `THREE_DS_SUCCESS_RATE`: The 3DS authentication success rate for the card, as a percentage from 0.0 to 100.0. Card-scoped only; no `parameters` required. Use a decimal value.\n* `TRAVEL_SPEED`: The estimated speed of travel derived from the distance between the postal code centers of the last card-present transaction and the current transaction, divided by the elapsed time. Null if there is no prior card-present transaction, if either postal code cannot be geocoded, or if elapsed time is zero. Requires `parameters.unit` set to `MPH` or `KPH`. Use a decimal value.\n* `DISTANCE_FROM_LAST_TRANSACTION`: The estimated distance between the postal code centers of the last card-present transaction and the current transaction. Null if there is no prior card-present transaction or if either postal code cannot be geocoded. Requires `parameters.unit` set to `MILES` or `KILOMETERS`. Use a decimal value.",
            default: undefined,
          },
        ),
        parameters: t.Optional(
          t.Object(
            {
              scope: t.Optional(
                t.UnionEnum(['CARD', 'ACCOUNT', 'GLOBAL'], {
                  description:
                    'The entity scope to evaluate the attribute against. `GLOBAL` is only valid for\nspend velocity attributes.',
                  default: undefined,
                }),
              ),
              period: t.Optional(VelocityLimitPeriodSchema),
              filters: t.Optional(SpendVelocityFiltersSchema),
              interval: t.Optional(
                t.UnionEnum(['LIFETIME', '7D', '30D', '90D'], {
                  description:
                    'The time window for statistical attributes (`AMOUNT_Z_SCORE`, `AVG_TRANSACTION_AMOUNT`, `STDEV_TRANSACTION_AMOUNT`). Use `LIFETIME` for all-time history or a specific window (`7D`, `30D`, `90D`).',
                  default: undefined,
                }),
              ),
              unit: t.Optional(
                t.UnionEnum(['MPH', 'KPH', 'MILES', 'KILOMETERS'], {
                  description:
                    'The unit for impossible travel attributes. Required when `attribute` is `TRAVEL_SPEED` or `DISTANCE_FROM_LAST_TRANSACTION`.\n\nFor `TRAVEL_SPEED`: `MPH` (miles per hour) or `KPH` (kilometers per hour).\n\nFor `DISTANCE_FROM_LAST_TRANSACTION`: `MILES` or `KILOMETERS`.',
                  default: undefined,
                }),
              ),
            },
            {
              description:
                'Additional parameters for certain attributes. Required when `attribute` is\n`SPEND_VELOCITY_COUNT` or `SPEND_VELOCITY_AMOUNT` (require `scope`, `period`, and\noptional `filters`); `AMOUNT_Z_SCORE`, `AVG_TRANSACTION_AMOUNT`,\n`STDEV_TRANSACTION_AMOUNT`, `IS_NEW_COUNTRY`, `IS_NEW_MCC`, `IS_FIRST_TRANSACTION`,\n`CONSECUTIVE_DECLINES`, `TIME_SINCE_LAST_TRANSACTION`, or `DISTINCT_COUNTRY_COUNT`\n(require `scope`, and additionally `interval` for the statistical attributes); or\n`TRAVEL_SPEED` or `DISTANCE_FROM_LAST_TRANSACTION` (require `unit`). Not used for\nother attributes.',
            },
          ),
        ),
        operation: ConditionalOperationSchema,
        value: ConditionalValueSchema,
      }),
    ),
  },
  { title: 'Conditional Action (Card Transaction Update) Parameters' },
)

export const AchPaymentUpdateActionSchema = t.Union(
  [
    t.Object(
      {
        type: t.Literal('TAG', { description: 'Tag the payment with key-value metadata' }),
        key: t.String({ description: 'The key of the tag to apply to the payment' }),
        value: t.String({ description: 'The value of the tag to apply to the payment' }),
      },
      { title: 'Tag Action' },
    ),
    t.Object(
      {
        type: t.Literal('CREATE_CASE', { description: 'Create a case for the payment' }),
        scope: t.UnionEnum(['FINANCIAL_ACCOUNT', 'PROGRAM'], {
          description: 'The scope of the case to create',
          default: undefined,
        }),
        queue_token: t.String({
          format: 'uuid',
          description: 'The token of the queue to create the case in',
        }),
      },
      { title: 'Create Case Action' },
    ),
  ],
  { title: 'ACH Payment Update Action' },
)

export const ConditionalAchPaymentUpdateActionParametersSchema = t.Object(
  {
    action: AchPaymentUpdateActionSchema,
    conditions: t.Array(
      t.Object({
        attribute: t.UnionEnum(
          [
            'TRANSACTION_AMOUNT',
            'SEC_CODE',
            'RETURN_REASON_CODE',
            'ACCOUNT_AGE',
            'EXTERNAL_BANK_ACCOUNT_AGE',
            'EXTERNAL_BANK_ACCOUNT_VERIFICATION_METHOD',
            'EXTERNAL_BANK_ACCOUNT_VERIFICATION_STATE',
            'EXTERNAL_BANK_ACCOUNT_OWNER_TYPE',
            'ACH_EVENT_TYPE',
          ],
          {
            description:
              'The attribute to target.\n\nThe following attributes may be targeted:\n* `TRANSACTION_AMOUNT`: The total amount of the ACH payment in minor units (cents), calculated as the sum of the settled and pending amounts. Use an integer value.\n* `SEC_CODE`: Standard Entry Class code indicating the type of ACH transaction. Valid values include PPD (Prearranged Payment and Deposit Entry), CCD (Corporate Credit or Debit Entry), WEB (Internet-Initiated/Mobile Entry), TEL (Telephone-Initiated Entry), and others.\n* `RETURN_REASON_CODE`: NACHA return reason code associated with the payment (for example, `R01`).\n* `ACCOUNT_AGE`: The age of the account in seconds at the time of the payment. Use an integer value. For programs where Lithic does not manage or retain account holder data, this attribute does not evaluate.\n* `EXTERNAL_BANK_ACCOUNT_AGE`: The age of the external bank account in seconds at the time of the payment. Use an integer value.\n* `EXTERNAL_BANK_ACCOUNT_VERIFICATION_METHOD`: The method used to verify the external bank account. Valid values are `MANUAL`, `MICRO_DEPOSIT`, `PRENOTE`, `EXTERNALLY_VERIFIED`, or `UNVERIFIED`.\n* `EXTERNAL_BANK_ACCOUNT_VERIFICATION_STATE`: The verification state of the external bank account. Valid values are `PENDING`, `ENABLED`, `FAILED_VERIFICATION`, or `INSUFFICIENT_FUNDS`.\n* `EXTERNAL_BANK_ACCOUNT_OWNER_TYPE`: The owner type of the external bank account. Valid values are `INDIVIDUAL` or `BUSINESS`.\n* `ACH_EVENT_TYPE`: The type of ACH payment event being evaluated. Valid values include `ACH_ORIGINATION_INITIATED`, `ACH_ORIGINATION_REVIEWED`, `ACH_ORIGINATION_CANCELLED`, `ACH_ORIGINATION_PROCESSED`, `ACH_ORIGINATION_SETTLED`, `ACH_ORIGINATION_RELEASED`, `ACH_ORIGINATION_REJECTED`, `ACH_RECEIPT_PROCESSED`, `ACH_RECEIPT_SETTLED`, `ACH_RECEIPT_RELEASED`, `ACH_RECEIPT_RELEASED_EARLY`, `ACH_RETURN_INITIATED`, `ACH_RETURN_PROCESSED`, `ACH_RETURN_SETTLED`, and `ACH_RETURN_REJECTED`.',
            default: undefined,
          },
        ),
        operation: ConditionalOperationSchema,
        value: ConditionalValueSchema,
      }),
    ),
  },
  { title: 'Conditional Action (ACH Payment Update) Parameters' },
)

export const PaymentVelocityFiltersSchema = t.Object(
  {
    include_polarities: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['CREDIT', 'DEBIT'], { default: undefined }), {
          minItems: 1,
          description: 'Payment polarities to include in the velocity calculation.',
        }),
        t.Null(),
      ]),
    ),
    include_payment_types: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['ORIGINATION', 'RECEIPT'], { default: undefined }), {
          minItems: 1,
          description: 'Payment types to include in the velocity calculation.',
        }),
        t.Null(),
      ]),
    ),
    include_statuses: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['PENDING', 'SETTLED', 'DECLINED', 'REVERSED', 'CANCELED', 'RETURNED'], {
            default: undefined,
          }),
          { minItems: 1, description: 'Payment statuses to include in the velocity calculation.' },
        ),
        t.Null(),
      ]),
    ),
    result: t.Optional(
      t.UnionEnum(['APPROVED', 'DECLINED'], {
        description: 'Only include payments with the given result.',
        default: undefined,
      }),
    ),
    include_tags: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'Only include payments matching all of the provided tag key-value pairs.',
        }),
        t.Null(),
      ]),
    ),
    exclude_tags: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'Exclude payments matching any of the provided tag key-value pairs.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Payment Velocity Filters',
    description:
      'Optional filters applied when aggregating ACH payment velocity. Payments not matching the provided filters are excluded from the calculated velocity.',
  },
)

export const RuleFeatureSchema = t.Intersect(
  [
    t.Object({
      name: t.String({
        description: 'The variable name for this feature in the rule function signature',
      }),
    }),
    t.Union([
      t.Object({ type: t.Literal('AUTHORIZATION') }, { title: 'Authorization Feature' }),
      t.Object({ type: t.Literal('AUTHENTICATION') }, { title: 'Authentication Feature' }),
      t.Object({ type: t.Literal('TOKENIZATION') }, { title: 'Tokenization Feature' }),
      t.Object({ type: t.Literal('ACH_RECEIPT') }, { title: 'ACH Receipt Feature' }),
      t.Object({ type: t.Literal('CARD_TRANSACTION') }, { title: 'Card Transaction Feature' }),
      t.Object({ type: t.Literal('ACH_PAYMENT') }, { title: 'ACH Payment Feature' }),
      t.Object(
        { type: t.Literal('EXTERNAL_BANK_ACCOUNT') },
        { title: 'External Bank Account Feature' },
      ),
      t.Object({ type: t.Literal('CARD') }, { title: 'Card Feature' }),
      t.Object({ type: t.Literal('ACCOUNT_HOLDER') }, { title: 'Account Holder Feature' }),
      t.Object({ type: t.Literal('IP_METADATA') }, { title: 'IP Metadata Feature' }),
      t.Object(
        {
          type: t.Literal('SPEND_VELOCITY'),
          scope: VelocityScopeSchema,
          period: VelocityLimitPeriodSchema,
          filters: t.Optional(VelocityLimitFiltersSchema),
        },
        { title: 'Spend Velocity Feature' },
      ),
      t.Object(
        {
          type: t.Literal('PAYMENT_VELOCITY'),
          scope: t.UnionEnum(['FINANCIAL_ACCOUNT', 'GLOBAL'], {
            description: 'The scope over which the ACH payment velocity is aggregated.',
            default: undefined,
          }),
          period: VelocityLimitPeriodSchema,
          filters: t.Optional(PaymentVelocityFiltersSchema),
        },
        { title: 'Payment Velocity Feature' },
      ),
      t.Object(
        {
          type: t.Literal('TRANSACTION_HISTORY_SIGNALS'),
          scope: t.UnionEnum(['CARD', 'ACCOUNT', 'BUSINESS_ACCOUNT'], {
            description: 'The entity scope to load transaction history signals for.',
            default: undefined,
          }),
        },
        { title: 'Transaction History Signals Feature' },
      ),
      t.Object(
        {
          type: t.Literal('CONSECUTIVE_DECLINES'),
          scope: t.UnionEnum(['CARD', 'ACCOUNT'], {
            description: 'The entity scope to count consecutive declines for.',
            default: undefined,
          }),
        },
        { title: 'Consecutive Declines Feature' },
      ),
      t.Object(
        {
          type: t.Literal('ACH_PAYMENT_HISTORY'),
          scope: t.Literal('FINANCIAL_ACCOUNT', {
            description: 'The entity scope to load ACH payment history for.',
          }),
        },
        { title: 'ACH Payment History Feature' },
      ),
    ]),
  ],
  {
    title: 'Rule Feature',
    description:
      "A feature made available to the rule. The `name` field is the variable name used in the rule function signature. The `type` field determines which data the feature provides to the rule at evaluation time.\n\n- `AUTHORIZATION`: The authorization request being evaluated. Only available for AUTHORIZATION event stream rules.\n- `AUTHENTICATION`: The 3DS authentication request being evaluated. Only available for THREE_DS_AUTHENTICATION event stream rules.\n- `TOKENIZATION`: The tokenization request being evaluated. Only available for TOKENIZATION event stream rules.\n- `ACH_RECEIPT`: The ACH receipt being evaluated. Only available for ACH_CREDIT_RECEIPT and ACH_DEBIT_RECEIPT event stream rules.\n- `CARD_TRANSACTION`: The card transaction being evaluated. Only available for CARD_TRANSACTION_UPDATE event stream rules.\n- `ACH_PAYMENT`: The ACH payment being evaluated. Only available for ACH_PAYMENT_UPDATE event stream rules.\n- `EXTERNAL_BANK_ACCOUNT`: The external bank account tied to the ACH payment being evaluated. Only available for ACH_PAYMENT_UPDATE event stream rules.\n- `CARD`: The card associated with the event. Available for AUTHORIZATION, THREE_DS_AUTHENTICATION, and CARD_TRANSACTION_UPDATE event stream rules.\n- `ACCOUNT_HOLDER`: The account holder associated with the event. Available for AUTHORIZATION, THREE_DS_AUTHENTICATION, CARD_TRANSACTION_UPDATE, and ACH_PAYMENT_UPDATE event stream rules.\n- `IP_METADATA`: IP address metadata for the request. Available for THREE_DS_AUTHENTICATION event stream rules.\n- `SPEND_VELOCITY`: Spend velocity data for the card or account. Requires `scope`, `period`, and optionally `filters` to configure the velocity calculation. Available for AUTHORIZATION and CARD_TRANSACTION_UPDATE event stream rules.\n- `PAYMENT_VELOCITY`: ACH payment velocity data, aggregated over the given scope. Requires `scope`, `period`, and optionally `filters` to configure the velocity calculation. Available for ACH_PAYMENT_UPDATE event stream rules.\n- `CONSECUTIVE_DECLINES`: The number of consecutive declined transactions since the last approval for the card or account. Requires `scope`. Available for AUTHORIZATION and CARD_TRANSACTION_UPDATE event stream rules.\n- `ACH_PAYMENT_HISTORY`: Windowed settled-amount statistics derived from the financial account's ACH payment history. Requires `scope`. Available for ACH_PAYMENT_UPDATE event stream rules.\n- `TRANSACTION_HISTORY_SIGNALS`: Behavioral feature state derived from the entity's transaction history. Requires `scope` to specify whether to load card, account, or business account history. Available for AUTHORIZATION and CARD_TRANSACTION_UPDATE event stream rules.",
  },
)

export const TypescriptCodeParametersSchema = t.Object(
  {
    features: t.Array(RuleFeatureSchema, {
      description: 'Features available to the TypeScript code at evaluation time',
    }),
    code: t.String({
      description:
        'The TypeScript source code of the rule. Must define a `rule()` function that accepts the declared features as positional arguments (in the same order as the `features` array) and returns an array of actions.',
    }),
  },
  {
    title: 'TypeScript Code Parameters',
    description: 'Parameters for defining a TypeScript code rule',
  },
)

export const AuthRuleParametersSchema = t.Union(
  [
    VelocityLimitParametersSchema,
    MerchantLockParametersSchema,
    Conditional3dsActionParametersSchema,
    ConditionalAuthorizationActionParametersSchema,
    ConditionalAchActionParametersSchema,
    ConditionalTokenizationActionParametersSchema,
    ConditionalCardTransactionUpdateActionParametersSchema,
    ConditionalAchPaymentUpdateActionParametersSchema,
    TypescriptCodeParametersSchema,
  ],
  { title: 'Auth Rule Parameters', description: 'Parameters for the Auth Rule' },
)

export const AuthRuleVersionIdSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Auth Rule Version',
  description:
    "The version of the rule, this is incremented whenever the rule's parameters change.",
  readOnly: true,
})

export const CurrentVersionSchema = t.Union(
  [t.Null(), t.Object({ parameters: AuthRuleParametersSchema, version: AuthRuleVersionIdSchema })],
  { title: 'Auth Rule Current Version' },
)

export const DraftVersionSchema = t.Union(
  [
    t.Null(),
    t.Object({
      parameters: AuthRuleParametersSchema,
      version: AuthRuleVersionIdSchema,
      state: t.UnionEnum(['PENDING', 'SHADOWING', 'ERROR'], {
        description:
          'The state of the draft version. Most rules are created synchronously and the state is immediately `SHADOWING`. Rules backed by TypeScript code are compiled and dry run asynchronously — the state starts as `PENDING` and transitions to `SHADOWING` on success or `ERROR` on failure.\n\n- `PENDING`: Compilation and the dry run of the rule are in progress (TypeScript rules only).\n- `SHADOWING`: The draft version is ready and evaluating in shadow mode alongside the current active version. It can be promoted to the active version.\n- `ERROR`: Compilation of the rule failed, or the compiled rule failed its dry run against sample events. A draft in this state cannot be promoted. Check the `error` field for details.',
        default: undefined,
      }),
      error: t.Union([
        t.String({
          description:
            'An error message if the draft version failed compilation or its dry run. When a scenario fails, the message names it. Populated when `state` is `ERROR`, `null` otherwise.',
        }),
        t.Null(),
      ]),
    }),
  ],
  { title: 'Auth Rule Draft Version' },
)

export const AuthRuleNameSchema = t.Union([t.Null(), t.String({ maxLength: 1024 })], {
  title: 'Auth Rule Name',
  description: 'Auth Rule Name',
})

export const AuthRuleSchema = t.Object(
  {
    token: AuthRuleTokenSchema,
    state: AuthRuleStateSchema,
    program_level: ProgramLevelSchema,
    card_tokens: CardTokensSchema,
    excluded_card_tokens: t.Optional(ExcludedCardTokensSchema),
    excluded_account_tokens: t.Optional(ExcludedAccountTokensSchema),
    excluded_business_account_tokens: t.Optional(ExcludedBusinessAccountTokensSchema),
    account_tokens: AccountTokensSchema,
    business_account_tokens: BusinessAccountTokensSchema,
    entities: AuthRuleEntitiesResponseSchema,
    type: AuthRuleTypeSchema,
    current_version: CurrentVersionSchema,
    draft_version: DraftVersionSchema,
    name: AuthRuleNameSchema,
    event_stream: EventStreamSchema,
    lithic_managed: t.Boolean({
      description:
        'Indicates whether this auth rule is managed by Lithic. If true, the rule cannot be modified or deleted by the user',
    }),
  },
  { title: 'Auth Rule' },
)

export const Error2Schema = t.Object({ error: t.Optional(t.String({ example: 'Invalid input' })) })

export const AuthRuleEntitiesSchema = t.Object(
  {
    include: t.Optional(
      t.Array(AuthRuleEntitySchema, {
        description: 'Entities the Auth Rule applies to. Defaults to an empty list in requests.',
      }),
    ),
    exclude: t.Optional(
      t.Array(AuthRuleEntitySchema, {
        description:
          'Entities the Auth Rule does not apply to. Defaults to an empty list in requests.',
      }),
    ),
  },
  {
    title: 'Auth Rule Entities',
    description:
      "The entities an Auth Rule applies to (`include`) and does not apply to (`exclude`). An exclusion overrides an inclusion, so a card excluded here is skipped even when the program, its account or one of its tags is included.\n\nThe rule's resulting entities must satisfy these constraints after any write:\n\n- `include` must contain at least one entity.\n- If `PROGRAM` is included, it must be the only included entity.\n- `PROGRAM` cannot be excluded.\n- An entity cannot appear in both `include` and `exclude`, or twice in the same list.\n- A rule can have at most 1,000 entities across `include` and `exclude`, not counting `PROGRAM`.\n- Entity types must be valid for the rule's event stream.\n- `CARD`, `ACCOUNT` and `BUSINESS_ACCOUNT` tokens must belong to your program.\n",
  },
)

export const CreateAuthRuleRequestSchema = t.Union(
  [
    t.Object(
      {
        entities: AuthRuleEntitiesSchema,
        type: AuthRuleTypeSchema,
        parameters: AuthRuleParametersSchema,
        name: t.Optional(AuthRuleNameSchema),
        event_stream: t.Optional(EventStreamSchema),
      },
      { title: 'Rule' },
    ),
    t.Object(
      {
        account_tokens: t.Optional(AccountTokensSchema),
        business_account_tokens: t.Optional(BusinessAccountTokensSchema),
        type: AuthRuleTypeSchema,
        parameters: AuthRuleParametersSchema,
        name: t.Optional(AuthRuleNameSchema),
        event_stream: t.Optional(EventStreamSchema),
      },
      {
        title: 'Account Level Rule',
        description: 'Deprecated: Use `entities` instead. Cannot be combined with `entities`.',
        deprecated: true,
      },
    ),
    t.Object(
      {
        card_tokens: CardTokensSchema,
        type: AuthRuleTypeSchema,
        parameters: AuthRuleParametersSchema,
        name: t.Optional(AuthRuleNameSchema),
        event_stream: t.Optional(EventStreamSchema),
      },
      {
        title: 'Card Level Rule',
        description: 'Deprecated: Use `entities` instead. Cannot be combined with `entities`.',
        deprecated: true,
      },
    ),
    t.Object(
      {
        program_level: ProgramLevelSchema,
        excluded_card_tokens: t.Optional(ExcludedCardTokensSchema),
        excluded_account_tokens: t.Optional(ExcludedAccountTokensSchema),
        excluded_business_account_tokens: t.Optional(ExcludedBusinessAccountTokensSchema),
        type: AuthRuleTypeSchema,
        parameters: AuthRuleParametersSchema,
        name: t.Optional(AuthRuleNameSchema),
        event_stream: t.Optional(EventStreamSchema),
      },
      {
        title: 'Program Level Rule',
        description: 'Deprecated: Use `entities` instead. Cannot be combined with `entities`.',
        deprecated: true,
      },
    ),
  ],
  { title: 'Auth Rule Parameters' },
)

export const PatchAuthRuleRequestSchema = t.Union(
  [
    t.Object(
      { entities: t.Optional(AuthRuleEntitiesSchema) },
      {
        title: 'Rule',
        description:
          "Replaces the rule's existing entities with the provided `include` and `exclude` lists. A missing list is treated as empty, so `include` must always be provided.\n",
      },
    ),
    t.Object(
      {
        account_tokens: t.Optional(AccountTokensSchema),
        business_account_tokens: t.Optional(BusinessAccountTokensSchema),
      },
      {
        title: 'Account Level Rule',
        description: 'Deprecated: Use `entities` instead. Cannot be combined with `entities`.',
        deprecated: true,
      },
    ),
    t.Object(
      { card_tokens: t.Optional(CardTokensSchema) },
      {
        title: 'Card Level Rule',
        description: 'Deprecated: Use `entities` instead. Cannot be combined with `entities`.',
        deprecated: true,
      },
    ),
    t.Object(
      {
        program_level: t.Optional(ProgramLevelSchema),
        excluded_card_tokens: t.Optional(ExcludedCardTokensSchema),
        excluded_account_tokens: t.Optional(ExcludedAccountTokensSchema),
        excluded_business_account_tokens: t.Optional(ExcludedBusinessAccountTokensSchema),
      },
      {
        title: 'Program Level Rule',
        description: 'Deprecated: Use `entities` instead. Cannot be combined with `entities`.',
        deprecated: true,
      },
    ),
  ],
  { title: 'Auth Rule Patch Request' },
)

export const PatchAuthRuleEntitiesRequestSchema = t.Object(
  { add: t.Optional(AuthRuleEntitiesSchema), remove: t.Optional(AuthRuleEntitiesSchema) },
  {
    title: 'Auth Rule Entities Patch Request',
    description:
      "Changes the rule's entities incrementally. `add` adds to the rule's `include` and `exclude` lists, and `remove` removes from them. Adding an entity that is already present, or removing one that is not, has no effect. A request with neither leaves entities unchanged.\n\nThe same entity cannot appear twice in one list, in both `add.include` and `remove.include`, or in both `add.exclude` and `remove.exclude`. To move an entity between `include` and `exclude`, remove it from one list and add it to the other in the same request.\n",
  },
)

export const SpendFeatureStateSchema = t.Object(
  {
    scope: VelocityScopeSchema,
    period: VelocityLimitPeriodSchema,
    filters: VelocityLimitFiltersSchema,
    value: t.Object({
      amount: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Amount (in cents) for the given Auth Rule that is used as input for calculating the rule. \nFor Velocity Limit rules this would be the calculated Velocity. \nFor Conditional Rules using CARD_TRANSACTION_COUNT_* this will be 0',
      }),
      count: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Number of velocity impacting transactions matching the given scope, period and filters',
      }),
    }),
  },
  { title: 'Spend Feature State' },
)

export const AuthRuleFeatureStateSchema = t.Object(
  {
    evaluated: t.Date({ description: 'Timestamp at which the Features were evaluated' }),
    features: t.Array(SpendFeatureStateSchema, {
      description: 'Calculated Features used for evaluation of the provided Auth Rule',
    }),
  },
  { title: 'Auth Rule Feature State' },
)

export const AuthRuleVersionStateSchema = t.UnionEnum(['ACTIVE', 'SHADOW', 'INACTIVE'], {
  title: 'Auth Rule Version State',
  description: 'The current state of this version.',
  default: undefined,
})

export const AuthRuleVersionSchema = t.Object(
  {
    version: AuthRuleVersionIdSchema,
    state: AuthRuleVersionStateSchema,
    parameters: AuthRuleParametersSchema,
    created: t.Date({ description: 'Timestamp of when this version was created.' }),
  },
  { title: 'Auth Rule Version' },
)

export const DetailedResultSchema = t.UnionEnum(
  [
    'ACCOUNT_DAILY_SPEND_LIMIT_EXCEEDED',
    'ACCOUNT_DELINQUENT',
    'ACCOUNT_INACTIVE',
    'ACCOUNT_LIFETIME_SPEND_LIMIT_EXCEEDED',
    'ACCOUNT_MONTHLY_SPEND_LIMIT_EXCEEDED',
    'ACCOUNT_PAUSED',
    'ACCOUNT_UNDER_REVIEW',
    'ADDRESS_INCORRECT',
    'APPROVED',
    'AUTH_RULE_ALLOWED_COUNTRY',
    'AUTH_RULE_ALLOWED_MCC',
    'AUTH_RULE_BLOCKED_COUNTRY',
    'AUTH_RULE_BLOCKED_MCC',
    'AUTH_RULE',
    'CARD_CLOSED',
    'CARD_CRYPTOGRAM_VALIDATION_FAILURE',
    'CARD_EXPIRED',
    'CARD_EXPIRY_DATE_INCORRECT',
    'CARD_INVALID',
    'CARD_NOT_ACTIVATED',
    'CARD_PAUSED',
    'CARD_PIN_INCORRECT',
    'CARD_RESTRICTED',
    'CARD_SECURITY_CODE_INCORRECT',
    'CARD_SPEND_LIMIT_EXCEEDED',
    'CONTACT_CARD_ISSUER',
    'CUSTOMER_ASA_TIMEOUT',
    'CUSTOM_ASA_RESULT',
    'DECLINED',
    'DO_NOT_HONOR',
    'DRIVER_NUMBER_INVALID',
    'FORMAT_ERROR',
    'INSUFFICIENT_FUNDING_SOURCE_BALANCE',
    'INSUFFICIENT_FUNDS',
    'LITHIC_SYSTEM_ERROR',
    'LITHIC_SYSTEM_RATE_LIMIT',
    'MALFORMED_ASA_RESPONSE',
    'MERCHANT_INVALID',
    'MERCHANT_LOCKED_CARD_ATTEMPTED_ELSEWHERE',
    'MERCHANT_NOT_PERMITTED',
    'OVER_REVERSAL_ATTEMPTED',
    'PIN_BLOCKED',
    'PROGRAM_CARD_SPEND_LIMIT_EXCEEDED',
    'PROGRAM_SUSPENDED',
    'PROGRAM_USAGE_RESTRICTION',
    'REVERSAL_UNMATCHED',
    'SCA_REQUIRED',
    'SECURITY_VIOLATION',
    'SINGLE_USE_CARD_REATTEMPTED',
    'SUSPECTED_FRAUD',
    'TRANSACTION_INVALID',
    'TRANSACTION_NOT_PERMITTED_TO_ACQUIRER_OR_TERMINAL',
    'TRANSACTION_NOT_PERMITTED_TO_ISSUER_OR_CARDHOLDER',
    'TRANSACTION_PREVIOUSLY_COMPLETED',
    'UNAUTHORIZED_MERCHANT',
    'VEHICLE_NUMBER_INVALID',
    'CARDHOLDER_CHALLENGED',
    'CARDHOLDER_CHALLENGE_FAILED',
  ],
  { example: 'APPROVED', title: 'Detailed Result', default: undefined },
)

export const ResultAuthorizationActionSchema = t.Union(
  [
    t.Object(
      { type: t.Literal('DECLINE'), code: DetailedResultSchema },
      { title: 'Decline Action (Authorization)' },
    ),
    t.Object({ type: t.Literal('CHALLENGE') }, { title: 'Challenge Action (Authorization)' }),
  ],
  { title: 'Authorization Action (Result)' },
)

export const ResultAuthentication3dsActionSchema = t.Object(
  { type: Authentication3dsActionSchema },
  { title: 'Authentication (3DS) Action (Result)' },
)

export const ReportStatsV2Schema = t.Object(
  {
    version: t.Integer({ maximum: 9007199254740991, description: 'The rule version number.' }),
    state: AuthRuleVersionStateSchema,
    action_counts: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      description:
        "A mapping of action types to the number of times that action was returned by this version during the relevant period. Actions are the possible outcomes of a rule evaluation, such as DECLINE, CHALLENGE, REQUIRE_TFA, etc. In case rule didn't trigger any action, it's counted under NO_ACTION key.",
    }),
    examples: t.Array(
      t.Object({
        event_token: t.String({ format: 'uuid', description: 'The event token.' }),
        transaction_token: t.Optional(
          t.Union([
            t.String({
              format: 'uuid',
              description: 'The token of the transaction associated with the event',
            }),
            t.Null(),
          ]),
        ),
        timestamp: t.Date({ description: 'The timestamp of the event.' }),
        actions: t.Array(
          t.Union([
            ResultAuthorizationActionSchema,
            ResultAuthentication3dsActionSchema,
            TokenizationActionSchema,
            AchActionSchema,
          ]),
          { description: 'The actions taken by this version for this event.' },
        ),
      }),
      { description: 'Example events and their outcomes for this version.' },
    ),
  },
  { title: 'Auth Rule Version Report Statistics' },
)

export const PerformanceReportV2Schema = t.Object(
  {
    auth_rule_token: AuthRuleTokenSchema,
    begin: t.Date({ description: 'The start date (UTC) of the report.' }),
    end: t.Date({ description: 'The end date (UTC) of the report.' }),
    daily_statistics: t.Array(
      t.Object({
        date: t.Date({ description: 'The date (UTC) for which the statistics are reported.' }),
        versions: t.Array(ReportStatsV2Schema, {
          description:
            'Statistics for each version of the rule that was evaluated during the reported day.',
        }),
      }),
      { description: 'Daily evaluation statistics for the Auth Rule.' },
    ),
  },
  { title: 'Auth Rule Performance Report V2' },
)

export const BacktestTokenSchema = t.String({
  format: 'uuid',
  title: 'Auth Rule Backtest Token',
  description: 'Auth Rule Backtest Token',
})

export const BacktestSimulationParametersSchema = t.Object(
  {
    start: t.Date({ description: 'The start time of the simulation' }),
    end: t.Date({ description: 'The end time of the simulation' }),
  },
  { title: 'Backtest Simulation Parameters' },
)

export const BacktestStatusSchema = t.UnionEnum(['PENDING', 'RUNNING', 'SUCCESS', 'FAILURE'], {
  title: 'Backtest Status',
  description: 'Status of a backtest job',
  default: undefined,
})

export const BacktestListItemSchema = t.Object(
  {
    backtest_token: BacktestTokenSchema,
    simulation_parameters: BacktestSimulationParametersSchema,
    status: BacktestStatusSchema,
    created: t.Date({ description: 'Timestamp of when the backtest was created' }),
  },
  { title: 'Backtest List Item' },
)

export const BacktestRequestSchema = t.Object(
  {
    start: t.Optional(t.Date({ description: 'The start time of the backtest.' })),
    end: t.Optional(t.Date({ description: 'The end time of the backtest.' })),
  },
  { title: 'Backtest Request Parameters' },
)

export const BacktestStatsSchema = t.Object(
  {
    version: t.Optional(AuthRuleVersionIdSchema),
    approved: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total number of historical transactions approved by this rule during the backtest period, or the number of transactions that would have been approved if the rule was evaluated in shadow mode.',
      }),
    ),
    declined: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total number of historical transactions declined by this rule during the backtest period, or the number of transactions that would have been declined if the rule was evaluated in shadow mode.',
      }),
    ),
    challenged: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total number of historical transactions challenged by this rule during the backtest period, or the number of transactions that would have been challenged if the rule was evaluated in shadow mode. Currently applicable only for 3DS Auth Rules.',
      }),
    ),
    examples: t.Optional(
      t.Array(
        t.Object({
          event_token: t.Optional(t.String({ format: 'uuid', description: 'The event token.' })),
          transaction_token: t.Optional(
            t.Union([
              t.String({
                format: 'uuid',
                description: 'The token of the transaction associated with the event',
              }),
              t.Null(),
            ]),
          ),
          timestamp: t.Optional(t.Date({ description: 'The timestamp of the event.' })),
          decision: t.Optional(
            t.UnionEnum(['APPROVED', 'DECLINED', 'CHALLENGED'], {
              description: 'The decision made by the rule for this event.',
              default: undefined,
            }),
          ),
        }),
        { description: 'Example events and their outcomes.' },
      ),
    ),
  },
  { title: 'Auth Rule Backtest Statistics' },
)

export const BacktestResultsSchema = t.Object(
  {
    backtest_token: BacktestTokenSchema,
    simulation_parameters: BacktestSimulationParametersSchema,
    results: t.Object({
      current_version: t.Optional(t.Union([t.Null(), BacktestStatsSchema])),
      draft_version: t.Optional(t.Union([t.Null(), BacktestStatsSchema])),
    }),
    created: t.Date({ description: 'Date and time when the backtest was requested' }),
  },
  { title: 'Auth Rules Backtest Results' },
)

export const ActionExplanationSchema = t.Object({
  explanation: t.Optional(
    t.String({ description: 'Optional explanation for why this action was taken' }),
  ),
})

export const AuthRuleResultSchema = t.Union(
  [
    t.Object(
      {
        event_stream: t.Literal('AUTHORIZATION', {
          description: 'The event stream during which the rule was evaluated',
        }),
        actions: t.Array(t.Intersect([ResultAuthorizationActionSchema, ActionExplanationSchema]), {
          description: 'Actions returned by the rule evaluation',
        }),
      },
      { title: 'Authorization Result' },
    ),
    t.Object(
      {
        event_stream: t.Literal('THREE_DS_AUTHENTICATION', {
          description: 'The event stream during which the rule was evaluated',
        }),
        actions: t.Array(
          t.Intersect([ResultAuthentication3dsActionSchema, ActionExplanationSchema]),
          { description: 'Actions returned by the rule evaluation' },
        ),
      },
      { title: 'Authentication (3DS) Result' },
    ),
    t.Object(
      {
        event_stream: t.Literal('TOKENIZATION', {
          description: 'The event stream during which the rule was evaluated',
        }),
        actions: t.Array(t.Intersect([TokenizationActionSchema, ActionExplanationSchema]), {
          description: 'Actions returned by the rule evaluation',
        }),
      },
      { title: 'Tokenization Result' },
    ),
    t.Object(
      {
        event_stream: t.UnionEnum(['ACH_CREDIT_RECEIPT', 'ACH_DEBIT_RECEIPT'], {
          description: 'The event stream during which the rule was evaluated',
          default: undefined,
        }),
        actions: t.Array(t.Intersect([AchActionSchema, ActionExplanationSchema]), {
          description: 'Actions returned by the rule evaluation',
        }),
      },
      { title: 'ACH Result' },
    ),
    t.Object(
      {
        event_stream: t.Literal('CARD_TRANSACTION_UPDATE', {
          description: 'The event stream during which the rule was evaluated',
        }),
        actions: t.Array(
          t.Intersect([CardTransactionUpdateActionSchema, ActionExplanationSchema]),
          { description: 'Actions returned by the rule evaluation' },
        ),
      },
      { title: 'Card Transaction Update Result' },
    ),
    t.Object(
      {
        event_stream: t.Literal('ACH_PAYMENT_UPDATE', {
          description: 'The event stream during which the rule was evaluated',
        }),
        actions: t.Array(t.Intersect([AchPaymentUpdateActionSchema, ActionExplanationSchema]), {
          description: 'Actions returned by the rule evaluation',
        }),
      },
      { title: 'ACH Payment Update Result' },
    ),
  ],
  { title: 'Auth Rule Result', description: 'Result of an Auth Rule evaluation' },
)

export const SignalsResponseSchema = t.Object(
  {
    avg_transaction_amount: t.Union([
      t.Number({
        description:
          "The average approved transaction amount over the entity's lifetime, in cents. Null if fewer than 5 approved transactions have been recorded.",
      }),
      t.Null(),
    ]),
    stdev_transaction_amount: t.Union([
      t.Number({
        description:
          "The standard deviation of approved transaction amounts over the entity's lifetime, in cents. Null if fewer than 30 approved transactions have been recorded.",
      }),
      t.Null(),
    ]),
    approved_txn_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: "The total number of approved transactions over the entity's lifetime.",
      }),
      t.Null(),
    ]),
    avg_transaction_amount_7d: t.Union([
      t.Number({
        description:
          'The average approved transaction amount over the last 7 days, in cents. Null if fewer than 5 approved transactions in window.',
      }),
      t.Null(),
    ]),
    stdev_transaction_amount_7d: t.Union([
      t.Number({
        description:
          'The standard deviation of approved transaction amounts over the last 7 days, in cents. Null if fewer than 30 approved transactions in window.',
      }),
      t.Null(),
    ]),
    approved_txn_count_7d: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of approved transactions in the last 7 days.',
      }),
      t.Null(),
    ]),
    avg_transaction_amount_30d: t.Union([
      t.Number({
        description:
          'The average approved transaction amount over the last 30 days, in cents. Null if fewer than 5 approved transactions in window.',
      }),
      t.Null(),
    ]),
    stdev_transaction_amount_30d: t.Union([
      t.Number({
        description:
          'The standard deviation of approved transaction amounts over the last 30 days, in cents. Null if fewer than 30 approved transactions in window.',
      }),
      t.Null(),
    ]),
    approved_txn_count_30d: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of approved transactions in the last 30 days.',
      }),
      t.Null(),
    ]),
    avg_transaction_amount_90d: t.Union([
      t.Number({
        description:
          'The average approved transaction amount over the last 90 days, in cents. Null if fewer than 5 approved transactions in window.',
      }),
      t.Null(),
    ]),
    stdev_transaction_amount_90d: t.Union([
      t.Number({
        description:
          'The standard deviation of approved transaction amounts over the last 90 days, in cents. Null if fewer than 30 approved transactions in window.',
      }),
      t.Null(),
    ]),
    approved_txn_count_90d: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of approved transactions in the last 90 days.',
      }),
      t.Null(),
    ]),
    is_first_transaction: t.Union([
      t.Boolean({
        description:
          'Whether the entity has no prior transaction history. Returns true if no history is found. Null if transaction history exists but a first transaction timestamp is unavailable.',
      }),
      t.Null(),
    ]),
    time_since_last_transaction_days: t.Union([
      t.Number({
        description: 'The number of days since the last approved transaction on the entity.',
      }),
      t.Null(),
    ]),
    three_ds_success_rate: t.Union([
      t.Number({
        description:
          'The 3DS authentication success rate for the card, as a percentage from 0.0 to 100.0. Null for account responses.',
      }),
      t.Null(),
    ]),
    distinct_country_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The number of distinct merchant countries seen in the entity's transaction history.",
      }),
      t.Null(),
    ]),
    distinct_mcc_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: "The number of distinct MCCs seen in the entity's transaction history.",
      }),
      t.Null(),
    ]),
    seen_countries: t.Union([
      t.Array(t.String(), {
        description:
          "The set of merchant countries seen in the entity's transaction history. Clients can use this to determine whether a new transaction's country is novel (i.e. compute `is_new_country`).",
      }),
      t.Null(),
    ]),
    seen_mccs: t.Union([
      t.Array(t.String(), {
        description:
          "The set of MCCs seen in the entity's transaction history. Clients can use this to determine whether a new transaction's MCC is novel (i.e. compute `is_new_mcc`).",
      }),
      t.Null(),
    ]),
    seen_merchants: t.Union([
      t.Array(t.String(), {
        description:
          "The set of card acceptor IDs seen in the card's approved transaction history, capped at the 1000 most recently seen. Null for account responses. Clients can use this to determine whether a new transaction's merchant is novel (i.e. compute `is_new_merchant`).",
      }),
      t.Null(),
    ]),
    first_txn_at: t.Union([
      t.Date({
        description:
          'The timestamp of the first approved transaction for the entity, in ISO 8601 format.',
      }),
      t.Null(),
    ]),
    last_txn_approved_at: t.Union([
      t.Date({
        description:
          'The timestamp of the most recent approved transaction for the entity, in ISO 8601 format.',
      }),
      t.Null(),
    ]),
    last_cp_country: t.Union([
      t.String({ description: 'The merchant country of the last card-present transaction.' }),
      t.Null(),
    ]),
    last_cp_postal_code: t.Union([
      t.String({ description: 'The merchant postal code of the last card-present transaction.' }),
      t.Null(),
    ]),
    last_cp_timestamp: t.Union([
      t.Date({
        description: 'The timestamp of the last card-present transaction, in ISO 8601 format.',
      }),
      t.Null(),
    ]),
    approved_txn_amount_m2: t.Union([
      t.Number({
        description:
          'The Welford M2 accumulator for lifetime approved transaction amounts. Used together with `avg_transaction_amount` and `approved_txn_count` to compute the z-score of a new transaction amount (variance = M2 / (count - 1)).',
      }),
      t.Null(),
    ]),
    approved_txn_amount_m2_7d: t.Union([
      t.Number({
        description:
          'The Welford M2 accumulator for approved transaction amounts over the last 7 days.',
      }),
      t.Null(),
    ]),
    approved_txn_amount_m2_30d: t.Union([
      t.Number({
        description:
          'The Welford M2 accumulator for approved transaction amounts over the last 30 days.',
      }),
      t.Null(),
    ]),
    approved_txn_amount_m2_90d: t.Union([
      t.Number({
        description:
          'The Welford M2 accumulator for approved transaction amounts over the last 90 days.',
      }),
      t.Null(),
    ]),
    three_ds_success_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of successful 3DS authentications for the card. Null for account responses.',
      }),
      t.Null(),
    ]),
    three_ds_total_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total number of 3DS authentication attempts for the card. Null for account responses.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Signals Response',
    description:
      "Behavioral feature state for a card or account derived from its transaction history.\n\nDerived statistical features (averages, standard deviations, z-scores) are computed using Welford's online algorithm over approved transactions. Average fields are null when fewer than 5 approved transactions have been recorded. Standard deviation fields are null when fewer than 30 approved transactions have been recorded.\n\n3DS fields (`three_ds_success_rate`, `three_ds_success_count`, `three_ds_total_count`) are card-scoped and will be null for account responses.\n\nRaw fields (`seen_countries`, `seen_mccs`, `approved_txn_amount_m2`, etc.) are included so clients can compute their own transaction-specific derivations, such as checking whether a new transaction's country is in `seen_countries` to determine `is_new_country`, or computing a z-score using the raw mean and M2 values.",
  },
)

export const BalanceSchema = t.Object(
  {
    available_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Funds available for spend in the currency's smallest unit (e.g., cents for USD)",
    }),
    created: t.Date({ description: 'Date and time for when the balance was first created.' }),
    currency: t.String({
      description: '3-character alphabetic ISO 4217 code for the local currency of the balance.',
    }),
    financial_account_token: t.String({
      format: 'uuid',
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Globally unique identifier for the financial account that holds this balance.',
    }),
    financial_account_type: t.UnionEnum(
      ['CARD', 'ISSUING', 'OPERATING', 'PROGRAM_RECEIVABLES', 'RESERVE', 'SECURITY'],
      { description: 'Type of financial account.', default: undefined },
    ),
    last_transaction_event_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Globally unique identifier for the last financial transaction event that impacted this balance.',
      }),
      t.Null(),
    ]),
    last_transaction_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Globally unique identifier for the last financial transaction that impacted this balance.',
      }),
      t.Null(),
    ]),
    pending_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Funds not available for spend due to card authorizations or pending ACH release. Shown in the currency's smallest unit (e.g., cents for USD).",
    }),
    total_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "The sum of available and pending balance in the currency's smallest unit (e.g., cents for USD).",
    }),
    updated: t.Date({ description: 'Date and time for when the balance was last updated.' }),
  },
  { description: 'Balance' },
)

export const CardProgramSchema = t.Object({
  account_level_management_enabled: t.Boolean({
    description:
      'Whether the card program is participating in Account Level Management. Currently applicable to Visa card programs only.',
  }),
  cardholder_currency: t.Optional(
    t.Union([
      t.String({
        example: 'USD',
        description: '3-character alphabetic ISO 4217 code for the currency of the cardholder.',
      }),
      t.Null(),
    ]),
  ),
  created: t.Date({ description: 'Timestamp of when the card program was created.' }),
  name: t.String({ example: 'My Prepaid Program', description: 'The name of the card program.' }),
  pan_range_end: t.String({
    example: '52304803',
    description: 'The first digits of the card number that this card program ends with.',
  }),
  pan_range_start: t.String({
    example: '52304803',
    description: 'The first digits of the card number that this card program starts with.',
  }),
  settlement_currencies: t.Optional(
    t.Array(t.String(), {
      example: ['USD', 'CAD'],
      description:
        'List of 3-character alphabetic ISO 4217 codes for the currencies that the card program supports for settlement.',
    }),
  ),
  token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
})

export const FundingAccountSchema = t.Object(
  {
    account_name: t.Optional(
      t.String({ description: 'Account name identifying the funding source. This may be `null`.' }),
    ),
    created: t.Date({
      description:
        'An RFC 3339 string representing when this funding source was added to the Lithic account. This may be `null`. UTC time zone.',
    }),
    last_four: t.String({
      minLength: 4,
      maxLength: 4,
      description:
        'The last 4 digits of the account (e.g. bank account, debit card) associated with this FundingAccount. This may be null.',
    }),
    nickname: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 255,
          description:
            'The nickname given to the `FundingAccount` or `null` if it has no nickname.',
        }),
        t.Null(),
      ]),
    ),
    state: t.UnionEnum(['DELETED', 'ENABLED', 'PENDING'], {
      description:
        'State of funding source. Funding source states: * `ENABLED` - The funding account is available to use for card creation and transactions. * `PENDING` - The funding account is still being verified e.g. bank micro-deposits verification. * `DELETED` - The founding account has been deleted.',
      default: undefined,
    }),
    token: t.String({
      format: 'uuid',
      description: 'A globally unique identifier for this FundingAccount.',
    }),
    type: t.UnionEnum(['DEPOSITORY_CHECKING', 'DEPOSITORY_SAVINGS'], {
      description:
        'Types of funding source: * `DEPOSITORY_CHECKING` - Bank checking account. * `DEPOSITORY_SAVINGS` - Bank savings account.',
      default: undefined,
    }),
  },
  { description: 'Funding account for a card' },
)

export const SpendLimitDurationSchema = t.UnionEnum(
  ['ANNUALLY', 'FOREVER', 'MONTHLY', 'TRANSACTION'],
  {
    description:
      'Spend limit duration values:\n\n* `ANNUALLY` - Card will authorize transactions up to spend limit for the trailing year.\n* `FOREVER` - Card will authorize only up to spend limit for the entire lifetime of the card.\n* `MONTHLY` - Card will authorize transactions up to spend limit for the trailing month. To support recurring monthly payments, which can occur on different day every month, the time window we consider for monthly velocity starts 6 days after the current calendar date one month prior.\n* `TRANSACTION` - Card will authorize multiple transactions if each individual transaction is under the spend limit.',
    default: undefined,
  },
)

export const TagsSchema = t.Record(t.String(), t.String({ maxLength: 500 }), {
  maxProperties: 50,
  example: { 'risk-level': 'high' },
  title: 'Tags',
  description:
    'Key-value pairs for tagging resources. Tags allow you to associate arbitrary metadata with a resource for your own purposes. A resource can have at most 50 tags, with keys up to 40 characters and values up to 500 characters',
})

export const NonPciCardResponseSchema = t.Object(
  {
    account_token: t.String({
      example: 'f3f4918c-dee9-464d-a819-4aa42901d624',
      description: 'Globally unique identifier for the account to which the card belongs.',
    }),
    auth_rule_tokens: t.Optional(
      t.Array(t.String(), {
        description:
          'List of identifiers for the Auth Rule(s) that are applied on the card. This field is deprecated and will no longer be populated in the `Card` object. The key will be removed from the schema in a future release. Use the `/auth_rules` endpoints to fetch Auth Rule information instead.',
        deprecated: true,
      }),
    ),
    card_program_token: t.String({
      example: '5e9483eb-8103-4e16-9794-2106111b2eca',
      description: 'Globally unique identifier for the card program on which the card exists.',
    }),
    bulk_order_token: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '5e9483eb-8103-4e16-9794-2106111b2eca',
          description:
            'Globally unique identifier for the bulk order associated with this card. Only applicable to physical cards that are part of a bulk shipment',
        }),
        t.Null(),
      ]),
    ),
    replacement_for: t.Optional(
      t.Union([
        t.String({
          example: '5e9483eb-8103-4e16-9794-2106111b2eca',
          description:
            'If the card is a replacement for another card, the globally unique identifier for the card that was replaced.',
        }),
        t.Null(),
      ]),
    ),
    cardholder_currency: t.Optional(
      t.String({
        example: 'USD',
        description: '3-character alphabetic ISO 4217 code for the currency of the cardholder.',
      }),
    ),
    created: t.Date({
      example: '2021-06-28T22:53:15Z',
      description: 'An RFC 3339 timestamp for when the card was created. UTC time zone.',
    }),
    digital_card_art_token: t.Optional(
      t.Union([
        t.String({
          example: '5e9483eb-8103-4e16-9794-2106111b2eca',
          description:
            "Specifies the digital card art to be displayed in the user's digital wallet after tokenization. This artwork must be approved by Mastercard and configured by Lithic to use.",
        }),
        t.Null(),
      ]),
    ),
    exp_month: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: '06',
        description:
          'Two digit (MM) expiry month. Cards expire at the end of this month in UTC. A card with expiry month 01 can be used through 23:59:59 UTC on January 31 and is declined from 00:00:00 UTC on February 1.',
      }),
    ),
    exp_year: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        example: '2027',
        description: 'Four digit (yyyy) expiry year.',
      }),
    ),
    funding: t.Union([t.Null(), FundingAccountSchema], {
      description: 'Deprecated: Funding account for the card.',
    }),
    hostname: t.Optional(
      t.String({
        description: "Hostname of card's locked merchant (will be empty if not applicable).",
      }),
    ),
    last_four: t.String({
      minLength: 4,
      maxLength: 4,
      description: 'Last four digits of the card number.',
    }),
    memo: t.Optional(
      t.String({ example: 'New Card', description: 'Friendly name to identify the card.' }),
    ),
    network_program_token: t.Optional(
      t.Union([
        t.String({
          example: '5e9483eb-8103-4e16-9794-2106111b2eca',
          description:
            "Globally unique identifier for the card's network program. Null if the card is not associated with a network program. Currently applicable to Visa cards participating in Account Level Management only",
        }),
        t.Null(),
      ]),
    ),
    pending_commands: t.Optional(
      t.Array(t.String(), {
        description:
          'Indicates if there are offline PIN changes pending card interaction with an offline PIN terminal. Possible commands are: CHANGE_PIN, UNBLOCK_PIN. Applicable only to cards issued in markets supporting offline PINs.',
      }),
    ),
    pin_status: t.UnionEnum(['OK', 'BLOCKED', 'NOT_SET'], {
      description:
        'Indicates if a card is blocked due a PIN status issue (e.g. excessive incorrect attempts).',
      default: undefined,
    }),
    product_id: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'Only applicable to cards of type `PHYSICAL`. This must be configured with Lithic before use. Specifies the configuration (i.e., physical card art) that the card should be manufactured with.',
        }),
        t.Null(),
      ]),
    ),
    spend_limit: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'Amount (in cents) to limit approved authorizations (e.g. 100000 would be a $1,000 limit). Transaction requests above the spend limit will be declined.',
    }),
    spend_limit_duration: SpendLimitDurationSchema,
    state: t.UnionEnum(['CLOSED', 'OPEN', 'PAUSED', 'PENDING_ACTIVATION', 'PENDING_FULFILLMENT'], {
      description:
        'Card state values: * `CLOSED` - Card will no longer approve authorizations. Closing a card cannot be undone. * `OPEN` - Card will approve authorizations (if they match card and account parameters). * `PAUSED` - Card will decline authorizations, but can be resumed at a later time. * `PENDING_FULFILLMENT` - The initial state for cards of type `PHYSICAL`. The card is provisioned pending manufacturing and fulfillment. Cards in this state can accept authorizations for e-commerce purchases, but not for "Card Present" purchases where the physical card itself is present. * `PENDING_ACTIVATION` - At regular intervals, cards of type `PHYSICAL` in state `PENDING_FULFILLMENT` are sent to the card production warehouse and updated to state `PENDING_ACTIVATION`. Similar to `PENDING_FULFILLMENT`, cards in this state can be used for e-commerce transactions or can be added to mobile wallets. API clients should update the card\'s state to `OPEN` only after the cardholder confirms receipt of the card. In sandbox, the same daily batch fulfillment occurs, but no cards are actually manufactured.',
      default: undefined,
    }),
    substatus: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'LOST',
            'COMPROMISED',
            'DAMAGED',
            'END_USER_REQUEST',
            'ISSUER_REQUEST',
            'NOT_ACTIVE',
            'SUSPICIOUS_ACTIVITY',
            'INTERNAL_REVIEW',
            'EXPIRED',
            'UNDELIVERABLE',
            'OTHER',
          ],
          {
            description:
              "Card state substatus values: * `LOST` - The physical card is no longer in the cardholder's possession due to being lost or never received by the cardholder. * `COMPROMISED` - Card information has been exposed, potentially leading to unauthorized access. This may involve physical card theft, cloning, or online data breaches. * `DAMAGED` - The physical card is not functioning properly, such as having chip failures or a demagnetized magnetic stripe. * `END_USER_REQUEST` - The cardholder requested the closure of the card for reasons unrelated to fraud or damage, such as switching to a different product or closing the account. * `ISSUER_REQUEST` - The issuer closed the card for reasons unrelated to fraud or damage, such as account inactivity, product or policy changes, or technology upgrades. * `NOT_ACTIVE` - The card hasn’t had any transaction activity for a specified period, applicable to statuses like `PAUSED` or `CLOSED`. * `SUSPICIOUS_ACTIVITY` - The card has one or more suspicious transactions or activities that require review. This can involve prompting the cardholder to confirm legitimate use or report confirmed fraud. * `INTERNAL_REVIEW` - The card is temporarily paused pending further internal review. * `EXPIRED` - The card has expired and has been closed without being reissued. * `UNDELIVERABLE` - The card cannot be delivered to the cardholder and has been returned. * `OTHER` - The reason for the status does not fall into any of the above categories. A comment can be provided to specify the reason.",
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    comment: t.Optional(
      t.String({ description: 'Additional context or information related to the card.' }),
    ),
    tags: TagsSchema,
    token: t.String({
      example: '7ef7d65c-9023-4da3-b113-3b8583fd7951',
      description: 'Globally unique identifier.',
    }),
    type: t.UnionEnum(
      ['MERCHANT_LOCKED', 'PHYSICAL', 'SINGLE_USE', 'VIRTUAL', 'UNLOCKED', 'DIGITAL_WALLET'],
      {
        description:
          'Card types: * `VIRTUAL` - Card will authorize at any merchant and can be added to a digital wallet like Apple Pay or Google Pay (if the card program is digital wallet-enabled). * `PHYSICAL` - Manufactured and sent to the cardholder. We offer white label branding, credit, ATM, PIN debit, chip/EMV, NFC and magstripe functionality. * `SINGLE_USE` - Card is closed upon first successful authorization. * `MERCHANT_LOCKED` - Card is locked to the first merchant that successfully authorizes the card. * `UNLOCKED` - *[Deprecated]* Similar behavior to VIRTUAL cards, please use VIRTUAL instead. * `DIGITAL_WALLET` - *[Deprecated]* Similar behavior to VIRTUAL cards, please use VIRTUAL instead.',
        default: undefined,
      },
    ),
  },
  { description: 'Card details without PCI information' },
)

export const CarrierSchema = t.Object({
  qr_code_url: t.Optional(
    t.String({
      description:
        'QR code URL to display on the card carrier. The `qr_code_url` field requires your domain to be allowlisted by Lithic before use. Contact Support to configure your QR code domain',
    }),
  ),
})

export const ShippingAddressSchema = t.Object({
  address1: t.String({
    minLength: 1,
    maxLength: 40,
    example: '5 Broad Street',
    description: 'Valid USPS routable address.',
  }),
  address2: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 40,
      example: 'Unit 25A',
      description: 'Unit number (if applicable).',
    }),
  ),
  city: t.String({ minLength: 1, maxLength: 30, example: 'NEW YORK', description: 'City' }),
  country: t.String({
    minLength: 3,
    maxLength: 3,
    example: 'USA',
    description: 'Uppercase ISO 3166-1 alpha-3 three character abbreviation.',
  }),
  email: t.Optional(
    t.String({
      minLength: 5,
      maxLength: 50,
      example: 'johnny@appleseed.com',
      description:
        'Email address to be contacted for expedited shipping process purposes. Required if `shipping_method` is `EXPEDITED`.',
    }),
  ),
  first_name: t.String({
    minLength: 1,
    maxLength: 24,
    example: 'Michael',
    description:
      "Customer's first name. This will be the first name printed on the physical card. The combined length of `first_name` and `last_name` may not exceed 25 characters.",
  }),
  last_name: t.String({
    minLength: 1,
    maxLength: 24,
    example: 'Bluth',
    description:
      "Customer's surname (family name). This will be the last name printed on the physical card. The combined length of `first_name` and `last_name` may not exceed 25 characters.",
  }),
  line2_text: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 26,
      example: 'The Bluth Company',
      description:
        'Text to be printed on line two of the physical card. Use of this field requires additional permissions.',
    }),
  ),
  phone_number: t.Optional(
    t.String({
      minLength: 8,
      maxLength: 16,
      example: '+15555555555',
      description:
        "Cardholder's phone number in E.164 format to be contacted for expedited shipping process purposes. Required if `shipping_method` is `EXPEDITED`.",
    }),
  ),
  postal_code: t.String({
    minLength: 1,
    maxLength: 12,
    example: '10001-1809',
    description:
      'Postal code (formerly zipcode). For US addresses, either five-digit postal code or nine-digit postal code (ZIP+4) using the format 12345-1234.',
  }),
  state: t.String({
    minLength: 0,
    maxLength: 24,
    example: 'NY',
    description:
      'Uppercase ISO 3166-2 two character abbreviation for US and CA. Optional with a limit of 24 characters for other countries.',
  }),
})

export const PciCardResponseSchema = t.Intersect(
  [
    NonPciCardResponseSchema,
    t.Object(
      {
        pan: t.Optional(
          t.String({
            minLength: 16,
            maxLength: 16,
            example: '4111111289144142',
            description:
              'Primary Account Number (PAN) (i.e. the card number). Customers must be PCI compliant to have PAN returned as a field in production. Please contact https://support.lithic.com/ for questions.',
          }),
        ),
        cvv: t.Optional(
          t.String({
            minLength: 3,
            maxLength: 4,
            example: '776',
            description:
              'Three or four digit CVV printed on the card. Amex cards use four digit CVVs',
          }),
        ),
      },
      { examples: [{ pan: '4111111289144142', cvv: '776' }] },
    ),
  ],
  {
    description: 'Card details with potentially PCI sensitive information for Enterprise customers',
  },
)

export const TagsPatchSchema = t.Record(
  t.String(),
  t.Union([t.String({ maxLength: 500 }), t.Null()]),
  {
    example: { 'risk-level': 'high', 'legacy-program': null },
    title: 'Tags Patch',
    description:
      "Key-value pairs to merge into a resource's tags. Supplied keys are added or overwritten, a key with a `null` value is removed, and omitted keys remain unchanged",
  },
)

export const FinancialAccountBalanceSchema = t.Object(
  {
    available_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Funds available for spend in the currency's smallest unit (e.g., cents for USD)",
    }),
    created: t.Date({ description: 'Date and time for when the balance was first created.' }),
    currency: t.String({
      description: '3-character alphabetic ISO 4217 code for the local currency of the balance.',
    }),
    token: t.String({
      format: 'uuid',
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'Globally unique identifier for the financial account that holds this balance.',
    }),
    type: t.UnionEnum(['ISSUING', 'OPERATING', 'RESERVE', 'SECURITY'], {
      description: 'Type of financial account.',
      default: undefined,
    }),
    last_transaction_event_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Globally unique identifier for the last financial transaction event that impacted this balance.',
      }),
      t.Null(),
    ]),
    last_transaction_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Globally unique identifier for the last financial transaction that impacted this balance.',
      }),
      t.Null(),
    ]),
    pending_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Funds not available for spend due to card authorizations or pending ACH release. Shown in the currency's smallest unit (e.g., cents for USD).",
    }),
    total_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "The sum of available and pending balance in the currency's smallest unit (e.g., cents for USD).",
    }),
    updated: t.Date({ description: 'Date and time for when the balance was last updated.' }),
  },
  { title: 'Financial Account Balance', description: 'Balance of a Financial Account' },
)

export const FinancialEventTypeSchema = t.UnionEnum(
  [
    'ACH_ORIGINATION_CANCELLED',
    'ACH_ORIGINATION_INITIATED',
    'ACH_ORIGINATION_PROCESSED',
    'ACH_ORIGINATION_RELEASED',
    'ACH_ORIGINATION_REJECTED',
    'ACH_ORIGINATION_REVIEWED',
    'ACH_ORIGINATION_SETTLED',
    'ACH_RECEIPT_PROCESSED',
    'ACH_RECEIPT_RELEASED',
    'ACH_RECEIPT_SETTLED',
    'ACH_RETURN_INITIATED',
    'ACH_RETURN_PROCESSED',
    'ACH_RETURN_REJECTED',
    'ACH_RETURN_SETTLED',
    'AUTHORIZATION',
    'AUTHORIZATION_ADVICE',
    'AUTHORIZATION_EXPIRY',
    'AUTHORIZATION_REVERSAL',
    'BALANCE_INQUIRY',
    'BILLING_ERROR',
    'BILLING_ERROR_REVERSAL',
    'CARD_TO_CARD',
    'CASH_BACK',
    'CASH_BACK_REVERSAL',
    'CLEARING',
    'COLLECTION',
    'CORRECTION_CREDIT',
    'CORRECTION_DEBIT',
    'CREDIT_AUTHORIZATION',
    'CREDIT_AUTHORIZATION_ADVICE',
    'CURRENCY_CONVERSION',
    'CURRENCY_CONVERSION_REVERSAL',
    'DISPUTE_WON',
    'EXTERNAL_ACH_CANCELED',
    'EXTERNAL_ACH_INITIATED',
    'EXTERNAL_ACH_RELEASED',
    'EXTERNAL_ACH_REVERSED',
    'EXTERNAL_ACH_SETTLED',
    'EXTERNAL_CHECK_CANCELED',
    'EXTERNAL_CHECK_INITIATED',
    'EXTERNAL_CHECK_RELEASED',
    'EXTERNAL_CHECK_REVERSED',
    'EXTERNAL_CHECK_SETTLED',
    'EXTERNAL_FEDNOW_CANCELED',
    'EXTERNAL_FEDNOW_INITIATED',
    'EXTERNAL_FEDNOW_RELEASED',
    'EXTERNAL_FEDNOW_REVERSED',
    'EXTERNAL_FEDNOW_SETTLED',
    'EXTERNAL_RTP_CANCELED',
    'EXTERNAL_RTP_INITIATED',
    'EXTERNAL_RTP_RELEASED',
    'EXTERNAL_RTP_REVERSED',
    'EXTERNAL_RTP_SETTLED',
    'EXTERNAL_STABLECOIN_CANCELED',
    'EXTERNAL_STABLECOIN_INITIATED',
    'EXTERNAL_STABLECOIN_RELEASED',
    'EXTERNAL_STABLECOIN_REVERSED',
    'EXTERNAL_STABLECOIN_SETTLED',
    'EXTERNAL_TRANSFER_CANCELED',
    'EXTERNAL_TRANSFER_INITIATED',
    'EXTERNAL_TRANSFER_RELEASED',
    'EXTERNAL_TRANSFER_REVERSED',
    'EXTERNAL_TRANSFER_SETTLED',
    'EXTERNAL_WIRE_CANCELED',
    'EXTERNAL_WIRE_INITIATED',
    'EXTERNAL_WIRE_RELEASED',
    'EXTERNAL_WIRE_REVERSED',
    'EXTERNAL_WIRE_SETTLED',
    'FEE',
    'FEE_REVERSAL',
    'FINANCIAL_AUTHORIZATION',
    'FINANCIAL_CREDIT_AUTHORIZATION',
    'INSTALLMENT_FEE',
    'INSTALLMENT_FEE_REVERSAL',
    'INTEREST',
    'INTEREST_REVERSAL',
    'INTERNAL_ADJUSTMENT',
    'INTRA_BANK_CANCELED',
    'INTRA_BANK_INITIATED',
    'INTRA_BANK_SETTLED',
    'LATE_PAYMENT',
    'LATE_PAYMENT_REVERSAL',
    'LOSS_WRITE_OFF',
    'PROVISIONAL_CREDIT',
    'PROVISIONAL_CREDIT_REVERSAL',
    'SERVICE',
    'RETURN',
    'RETURN_REVERSAL',
    'TRANSFER',
    'TRANSFER_INSUFFICIENT_FUNDS',
    'RETURNED_PAYMENT',
    'RETURNED_PAYMENT_REVERSAL',
    'LITHIC_NETWORK_PAYMENT',
    'LITHIC_PROGRAM_TRANSFER',
    'BANK_PROGRAM_TRANSFER',
    'ANNUAL',
    'ANNUAL_REVERSAL',
    'QUARTERLY',
    'QUARTERLY_REVERSAL',
    'MONTHLY',
    'MONTHLY_REVERSAL',
    'ACCOUNT_TO_ACCOUNT',
    'STABLECOIN_RECEIVED',
    'STABLECOIN_INITIATED',
    'STABLECOIN_REVIEWED',
    'STABLECOIN_SENT',
    'STABLECOIN_SETTLED',
    'STABLECOIN_REJECTED',
    'INSTANCE_TO_INSTANCE',
  ],
  { title: 'Financial Event Type', default: undefined },
)

export const FinancialEventSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Amount of the financial event that has been settled in the currency's smallest unit (e.g., cents).",
      }),
    ),
    created: t.Optional(
      t.Date({ description: 'Date and time when the financial event occurred. UTC time zone.' }),
    ),
    result: t.Optional(
      t.UnionEnum(['APPROVED', 'DECLINED'], {
        description:
          'APPROVED financial events were successful while DECLINED financial events were declined by user, Lithic, or the network.',
        default: undefined,
      }),
    ),
    token: t.Optional(t.String({ format: 'uuid', description: 'Globally unique identifier.' })),
    type: t.Optional(FinancialEventTypeSchema),
  },
  { title: 'Financial Event', description: 'Financial Event' },
)

export const FinancialAccountTransactionSchema = t.Object({
  category: t.UnionEnum(['ACH', 'CARD', 'INTERNAL', 'TRANSFER'], {
    description:
      'Status types:\n\n* `CARD` - Issuing card transaction.\n* `ACH` - Transaction over ACH.\n* `INTERNAL` - Transaction for internal adjustment.\n* `TRANSFER` - Internal transfer of funds between financial accounts in your program.\n',
    default: undefined,
  }),
  created: t.Date({
    description: 'Date and time when the financial transaction first occurred. UTC time zone.',
  }),
  currency: t.String({
    description:
      '3-character alphabetic ISO 4217 code for the settling currency of the transaction.',
  }),
  descriptor: t.String({
    description:
      'A string that provides a description of the financial transaction; may be useful to display to users.',
  }),
  events: t.Array(FinancialEventSchema, {
    description: 'A list of all financial events that have modified this financial transaction.',
  }),
  pending_amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "Pending amount of the transaction in the currency's smallest unit (e.g., cents), including any acquirer fees.\n\nThe value of this field will go to zero over time once the financial transaction is settled.\n",
  }),
  result: t.UnionEnum(['APPROVED', 'DECLINED'], {
    description:
      'APPROVED transactions were successful while DECLINED transactions were declined by user, Lithic, or the network.',
    default: undefined,
  }),
  settled_amount: t.Integer({
    maximum: 9007199254740991,
    description:
      "Amount of the transaction that has been settled in the currency's smallest unit (e.g., cents), including any acquirer fees. This may change over time.",
  }),
  status: t.UnionEnum(['DECLINED', 'EXPIRED', 'PENDING', 'RETURNED', 'SETTLED', 'VOIDED'], {
    description:
      'Status types:\n\n* `DECLINED` - The transaction was declined.\n* `EXPIRED` - The authorization as it has passed its expiration time. Card transaction only.\n* `PENDING` - The transaction is expected to settle.\n* `RETURNED` - The transaction has been returned.\n* `SETTLED` - The transaction is completed.\n* `VOIDED` - The transaction was voided. Card transaction only.\n',
    default: undefined,
  }),
  token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
  updated: t.Date({
    description: 'Date and time when the financial transaction was last updated. UTC time zone.',
  }),
})

export const WebPushProvisioningResponseHeaderSchema = t.Object({
  kid: t.Optional(
    t.String({
      example: '8dc7aed4-29e3-41e4-9cdb-673a05e6615c',
      description: 'The ID for the JWS Public Key of the key pair used to generate the signature.',
    }),
  ),
})

export const WebPushProvisioningResponseJwsSchema = t.Object({
  header: t.Optional(WebPushProvisioningResponseHeaderSchema),
  protected: t.Optional(
    t.String({
      example: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9',
      description:
        'Base64url encoded JWS protected headers containing the header parameters that are integrity-protected by the JWS signature.',
    }),
  ),
  payload: t.Optional(
    t.String({
      example: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9',
      description: 'Base64url encoded JSON object containing the provisioning payload.',
    }),
  ),
  signature: t.Optional(
    t.String({
      example: 'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      description: 'Base64url encoded signature of the JWS object.',
    }),
  ),
})

export const AppleWebPushProvisioningResponseSchema = t.Object({
  jws: WebPushProvisioningResponseJwsSchema,
  state: t.String({
    example: '3cc4c292-727b-4ca8-b9a8-f96c15485f4e',
    description: 'A unique identifier for the JWS object.',
  }),
})

export const GoogleWebPushProvisioningResponseSchema = t.Not(t.Object({ jws: t.Unknown() }))

export const WebPushProvisioningResponseSchema = t.Union([
  AppleWebPushProvisioningResponseSchema,
  GoogleWebPushProvisioningResponseSchema,
])

export const ReassignAccountRequestSchema = t.Object(
  {
    new_account_token: t.String({
      format: 'uuid',
      example: '82d7c408-2bbb-4f63-889a-8a2a2b1601af',
      description: 'Globally unique identifier for the account to associate with the card',
    }),
  },
  {
    title: 'Reassign Card Account Request',
    description: 'Parameters for reassigning a card to another account.',
  },
)

export const CardSpendLimitsSchema = t.Object({
  available_spend_limit: t.Object({
    annually: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200000,
        description:
          'The available spend limit (in cents) relative to the annual limit configured on the Card (e.g. 100000 would be a $1,000 limit).',
      }),
    ),
    forever: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 300000,
        description:
          'The available spend limit (in cents) relative to the forever limit configured on the Card.',
      }),
    ),
    monthly: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200000,
        description:
          'The available spend limit (in cents) relative to the monthly limit configured on the Card.',
      }),
    ),
  }),
  spend_limit: t.Optional(
    t.Object({
      annually: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 500000,
          description: 'The configured annual spend limit (in cents) on the Card.',
        }),
      ),
      forever: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 500000,
          description: 'The configured forever spend limit (in cents) on the Card.',
        }),
      ),
      monthly: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 500000,
          description: 'The configured monthly spend limit (in cents) on the Card.',
        }),
      ),
    }),
  ),
  spend_velocity: t.Optional(
    t.Object({
      annually: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Current annual spend velocity (in cents) on the Card. Present if annual spend limit is set.',
        }),
      ),
      forever: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 200000,
          description:
            'Current forever spend velocity (in cents) on the Card. Present if forever spend limit is set.',
        }),
      ),
      monthly: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 300000,
          description:
            'Current monthly spend velocity (in cents) on the Card. Present if monthly spend limit is set.',
        }),
      ),
    }),
  ),
})

export const CreateEmbedSessionRequestSchema = t.Object(
  {
    type: t.UnionEnum(['CARD_EMBED', 'PIN_SETTING_EMBED'], {
      example: 'CARD_EMBED',
      description:
        'The type of card embed session to create.\n\n`CARD_EMBED` sessions can load `PAN`, `CVV`, `EXP_MONTH`, and `EXP_YEAR` iframes.\n\n`PIN_SETTING_EMBED` sessions can load only the `PIN_SETTING` iframe.\n',
      default: undefined,
    }),
    expiration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp at which the session expires. The value must be in the future and no more than\n10 minutes after the request. If omitted, the session expires 10 minutes after the request.\n',
      }),
    ),
    max_pin_length: t.Optional(
      t.Integer({
        minimum: 4,
        maximum: 8,
        example: 4,
        description:
          'Maximum number of digits accepted by a `PIN_SETTING_EMBED`. The value must be from 4 through 8\nand defaults to 8. This parameter is not supported for `CARD_EMBED` sessions and will be rejected\n',
        default: 8,
      }),
    ),
    target_origin: t.String({
      format: 'uri',
      example: 'https://example.com',
      description:
        "Canonical HTTPS origin of the page that will embed the iframe. Lithic embeds will verify the `target_origin` against the parent application's origin.\nThe origin must not contain a path, query parameters, fragment, or credentials.\n",
    }),
  },
  {
    title: 'Create Embed Session Request',
    description: 'Parameters for creating a short-lived card embed session.',
  },
)

export const EmbedSessionResponseSchema = t.Object(
  {
    session: t.String({
      example: 'eyJhb...',
      description:
        'Opaque, short-lived credential used to load card embed iframes. Treat this value as sensitive.\nDo not log, persist, include in analytics, or share it.\n',
    }),
  },
  {
    title: 'Embed Session Response',
    description: 'A short-lived session used to load Lithic-hosted card embed iframes.',
  },
)

export const BulkOrderResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      example: '7ef7d65c-9023-4da3-b113-3b8583fd7951',
      description: 'Globally unique identifier for the bulk order',
    }),
    status: t.UnionEnum(['OPEN', 'LOCKED'], {
      description:
        'Status of the bulk order. OPEN indicates the order is accepting cards. LOCKED indicates the order is finalized and no more cards can be added',
      default: undefined,
    }),
    shipping_address: t.Object(
      {},
      { description: 'Shipping address for all cards in this bulk order' },
    ),
    shipping_method: t.UnionEnum(
      ['BULK_EXPEDITED', 'BULK_PRIORITY', 'BULK_2_DAY', 'BULK_EXPRESS'],
      {
        description:
          'Shipping method for all cards in this bulk order. BULK_PRIORITY, BULK_2_DAY, and BULK_EXPRESS are only available with Perfect Plastic Printing',
        default: undefined,
      },
    ),
    customer_product_id: t.Union([
      t.String({
        example: 'custom-card-design-123',
        description:
          'Customer-specified product configuration for physical card manufacturing. This must be configured with Lithic before use',
      }),
      t.Null(),
    ]),
    card_tokens: t.Array(t.String({ format: 'uuid' }), {
      description: 'List of card tokens associated with this bulk order',
    }),
    created: t.Date({
      example: '2021-06-28T22:53:15Z',
      description: 'An RFC 3339 timestamp for when the bulk order was created. UTC time zone',
    }),
    updated: t.Date({
      example: '2021-06-28T22:53:15Z',
      description: 'An RFC 3339 timestamp for when the bulk order was last updated. UTC time zone',
    }),
  },
  {
    title: 'Bulk Order Response',
    description: 'Represents a bulk order for physical card shipments',
  },
)

export const CreateBulkOrderRequestSchema = t.Object(
  {
    shipping_address: t.Object(
      {},
      { description: 'Shipping address for all cards in this bulk order' },
    ),
    shipping_method: t.UnionEnum(
      ['BULK_EXPEDITED', 'BULK_PRIORITY', 'BULK_2_DAY', 'BULK_EXPRESS'],
      {
        description:
          'Shipping method for all cards in this bulk order. BULK_PRIORITY, BULK_2_DAY, and BULK_EXPRESS are only available with Perfect Plastic Printing',
        default: undefined,
      },
    ),
    customer_product_id: t.String({
      example: 'custom-card-design-123',
      description:
        'Customer-specified product configuration for physical card manufacturing. This must be configured with Lithic before use',
    }),
  },
  {
    title: 'Create Bulk Order Request',
    description:
      'Request to create a new bulk order for physical card shipments. Please work with your Customer Success Manager and card personalization bureau to ensure bulk shipping is supported for your program.',
  },
)

export const UpdateBulkOrderRequestSchema = t.Object(
  {
    status: t.Literal('LOCKED', {
      description: 'Status to update the bulk order to. Use LOCKED to finalize the order',
    }),
  },
  {
    title: 'Update Bulk Order Request',
    description: 'Request to update a bulk order, primarily to lock it',
  },
)

export const DigitalCardArtSchema = t.Object({
  card_program_token: t.String({
    format: 'uuid',
    description: 'Globally unique identifier for the card program.',
  }),
  created: t.Date({ description: 'Timestamp of when card art was created.' }),
  description: t.String({ description: 'Description of the card art.' }),
  is_card_program_default: t.Optional(
    t.Boolean({
      description: 'Whether the card art is the default card art to be added upon tokenization.',
    }),
  ),
  is_enabled: t.Boolean({ description: 'Whether the card art is enabled.' }),
  network: t.UnionEnum(['MASTERCARD', 'VISA'], {
    description: 'Card network.',
    default: undefined,
  }),
  token: t.String({ format: 'uuid', description: 'Globally unique identifier for the card art.' }),
})

export const DisputeV1Schema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount under dispute. May be different from the original transaction amount.',
    }),
    arbitration_date: t.Union([
      t.Date({ description: 'Date dispute entered arbitration.' }),
      t.Null(),
    ]),
    created: t.Date({ description: 'Timestamp of when first Dispute was reported.' }),
    customer_filed_date: t.Union([
      t.Date({
        description: 'Date that the dispute was filed by the customer making the dispute.',
      }),
      t.Null(),
    ]),
    customer_note: t.Union([
      t.String({
        maxLength: 10000,
        description: 'End customer description of the reason for the dispute.',
      }),
      t.Null(),
    ]),
    network_claim_ids: t.Union([t.Array(t.String()), t.Null()], {
      description: 'Unique identifiers for the dispute from the network.',
    }),
    network_filed_date: t.Union([
      t.Date({ description: 'Date that the dispute was submitted to the network.' }),
      t.Null(),
    ]),
    network_reason_code: t.Union([
      t.String({ description: 'Network reason code used to file the dispute.' }),
      t.Null(),
    ]),
    prearbitration_date: t.Union([
      t.Date({ description: 'Date dispute entered pre-arbitration.' }),
      t.Null(),
    ]),
    primary_claim_id: t.Union([
      t.String({
        description:
          'Unique identifier for the dispute from the network. If there are multiple, this will be the first claim id set by the network',
      }),
      t.Null(),
    ]),
    reason: t.UnionEnum(
      [
        'ATM_CASH_MISDISPENSE',
        'CANCELLED',
        'DUPLICATED',
        'FRAUD_CARD_NOT_PRESENT',
        'FRAUD_CARD_PRESENT',
        'FRAUD_OTHER',
        'GOODS_SERVICES_NOT_AS_DESCRIBED',
        'GOODS_SERVICES_NOT_RECEIVED',
        'INCORRECT_AMOUNT',
        'MISSING_AUTH',
        'OTHER',
        'PROCESSING_ERROR',
        'RECURRING_TRANSACTION_NOT_CANCELLED',
        'REFUND_NOT_PROCESSED',
      ],
      {
        description:
          'Dispute reason:\n* `ATM_CASH_MISDISPENSE`: ATM cash misdispense.\n* `CANCELLED`: Transaction was cancelled by the customer.\n* `DUPLICATED`: The transaction was a duplicate.\n* `FRAUD_CARD_NOT_PRESENT`: Fraudulent transaction, card not present.\n* `FRAUD_CARD_PRESENT`: Fraudulent transaction, card present.\n* `FRAUD_OTHER`: Fraudulent transaction, other types such as questionable merchant activity.\n* `GOODS_SERVICES_NOT_AS_DESCRIBED`: The goods or services were not as described.\n* `GOODS_SERVICES_NOT_RECEIVED`: The goods or services were not received.\n* `INCORRECT_AMOUNT`: The transaction amount was incorrect.\n* `MISSING_AUTH`: The transaction was missing authorization.\n* `OTHER`: Other reason.\n* `PROCESSING_ERROR`: Processing error.\n* `REFUND_NOT_PROCESSED`: The refund was not processed.\n* `RECURRING_TRANSACTION_NOT_CANCELLED`: The recurring transaction was not cancelled.\n',
        default: undefined,
      },
    ),
    representment_date: t.Union([
      t.Date({ description: 'Date the representment was received.' }),
      t.Null(),
    ]),
    resolution_date: t.Union([
      t.Date({ description: 'Date that the dispute was resolved.' }),
      t.Null(),
    ]),
    resolution_note: t.Union([
      t.String({ maxLength: 10000, description: 'Note by Dispute team on the case resolution.' }),
      t.Null(),
    ]),
    resolution_reason: t.Union([
      t.Union(
        [
          t.Literal('CASE_LOST'),
          t.Literal('NETWORK_REJECTED'),
          t.Literal('NO_DISPUTE_RIGHTS_3DS'),
          t.Literal('NO_DISPUTE_RIGHTS_BELOW_THRESHOLD'),
          t.Literal('NO_DISPUTE_RIGHTS_CONTACTLESS'),
          t.Literal('NO_DISPUTE_RIGHTS_HYBRID'),
          t.Literal('NO_DISPUTE_RIGHTS_MAX_CHARGEBACKS'),
          t.Literal('NO_DISPUTE_RIGHTS_OTHER'),
          t.Literal('PAST_FILING_DATE'),
          t.Literal('PREARBITRATION_REJECTED'),
          t.Literal('PROCESSOR_REJECTED_OTHER'),
          t.Literal('REFUNDED'),
          t.Literal('REFUNDED_AFTER_CHARGEBACK'),
          t.Literal('WITHDRAWN'),
          t.Literal('WON_ARBITRATION'),
          t.Literal('WON_FIRST_CHARGEBACK'),
          t.Literal('WON_PREARBITRATION'),
          t.Null(),
        ],
        {
          description:
            'Reason for the dispute resolution:\n* `CASE_LOST`: This case was lost at final arbitration.\n* `NETWORK_REJECTED`: Network rejected.\n* `NO_DISPUTE_RIGHTS_3DS`: No dispute rights, 3DS.\n* `NO_DISPUTE_RIGHTS_BELOW_THRESHOLD`: No dispute rights, below threshold.\n* `NO_DISPUTE_RIGHTS_CONTACTLESS`: No dispute rights, contactless.\n* `NO_DISPUTE_RIGHTS_HYBRID`: No dispute rights, hybrid.\n* `NO_DISPUTE_RIGHTS_MAX_CHARGEBACKS`: No dispute rights, max chargebacks.\n* `NO_DISPUTE_RIGHTS_OTHER`: No dispute rights, other.\n* `PAST_FILING_DATE`: Past filing date.\n* `PREARBITRATION_REJECTED`: Prearbitration rejected.\n* `PROCESSOR_REJECTED_OTHER`: Processor rejected, other.\n* `REFUNDED`: Refunded.\n* `REFUNDED_AFTER_CHARGEBACK`: Refunded after chargeback.\n* `WITHDRAWN`: Withdrawn.\n* `WON_ARBITRATION`: Won arbitration.\n* `WON_FIRST_CHARGEBACK`: Won first chargeback.\n* `WON_PREARBITRATION`: Won prearbitration.\n',
        },
      ),
      t.Null(),
    ]),
    status: t.UnionEnum(
      [
        'ARBITRATION',
        'CASE_CLOSED',
        'CASE_WON',
        'NEW',
        'PENDING_CUSTOMER',
        'PREARBITRATION',
        'REPRESENTMENT',
        'SUBMITTED',
      ],
      {
        description:
          'Status types:\n* `NEW` - New dispute case is opened.\n* `PENDING_CUSTOMER` - Lithic is waiting for customer to provide more information.\n* `SUBMITTED` - Dispute is submitted to the card network.\n* `REPRESENTMENT` - Case has entered second presentment.\n* `PREARBITRATION` - Case has entered prearbitration.\n* `ARBITRATION` - Case has entered arbitration.\n* `CASE_WON` - Case was won and credit will be issued.\n* `CASE_CLOSED` - Case was lost or withdrawn.\n',
        default: undefined,
      },
    ),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
    transaction_token: t.String({
      format: 'uuid',
      description:
        'The transaction that is being disputed. A transaction can only be disputed once but may have multiple dispute cases.',
    }),
  },
  { title: 'Dispute', description: 'Dispute.' },
)

export const DisputeEvidenceSchema = t.Object(
  {
    created: t.Date({ description: 'Timestamp of when dispute evidence was created.' }),
    dispute_token: t.String({
      format: 'uuid',
      description: 'Dispute token evidence is attached to.',
    }),
    download_url: t.Optional(
      t.String({
        description: 'URL to download evidence. Only shown when `upload_status` is `UPLOADED`.',
      }),
    ),
    filename: t.Optional(
      t.String({
        description:
          'File name of evidence. Recommended to give the dispute evidence a human-readable identifier.',
      }),
    ),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
    upload_status: t.UnionEnum(['DELETED', 'ERROR', 'PENDING', 'REJECTED', 'UPLOADED'], {
      description:
        'Upload status types:\n* `DELETED` - Evidence was deleted.\n* `ERROR` - Evidence upload failed.\n* `PENDING` - Evidence is pending upload.\n* `REJECTED` - Evidence was rejected.\n* `UPLOADED` - Evidence was uploaded.\n',
      default: undefined,
    }),
    upload_url: t.Optional(
      t.String({
        description: 'URL to upload evidence. Only shown when `upload_status` is `PENDING`.',
      }),
    ),
  },
  { title: 'Dispute Evidence', description: 'Dispute evidence.' },
)

export const FraudReportResponseSchema = t.Object(
  {
    transaction_token: t.String({
      format: 'uuid',
      description:
        'The universally unique identifier (UUID) associated with the transaction being reported.',
    }),
    fraud_status: t.UnionEnum(
      ['SUSPECTED_FRAUD', 'FRAUDULENT', 'NOT_FRAUDULENT', 'NO_REPORTED_FRAUD'],
      {
        description:
          'The fraud status of the transaction, string (enum) supporting the following values:\n\n - `SUSPECTED_FRAUD`: The transaction is suspected to be fraudulent, but this hasn’t been confirmed.\n - `FRAUDULENT`: The transaction is confirmed to be fraudulent. A transaction may immediately be moved into this state, or be graduated into this state from the `SUSPECTED_FRAUD` state.\n - `NOT_FRAUDULENT`: The transaction is (explicitly) marked as not fraudulent. A transaction may immediately be moved into this state, or be graduated into this state from the `SUSPECTED_FRAUD` state.\n - `NO_REPORTED_FRAUD`: Indicates that no fraud report exists for the transaction. It is the default state for transactions that have not been analyzed or associated with any known fraudulent activity.',
        default: undefined,
      },
    ),
    fraud_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'FIRST_PARTY_FRAUD',
            'ACCOUNT_TAKEOVER',
            'CARD_COMPROMISED',
            'IDENTITY_THEFT',
            'CARDHOLDER_MANIPULATION',
          ],
          {
            description:
              "Specifies the type or category of fraud that the transaction is suspected or confirmed to involve, string (enum) supporting the following values:\n\n - `FIRST_PARTY_FRAUD`: First-party fraud occurs when a legitimate account or cardholder intentionally misuses financial services for personal gain. This includes actions such as disputing legitimate transactions to obtain a refund, abusing return policies, or defaulting on credit obligations without intent to repay.\n - `ACCOUNT_TAKEOVER`: Account takeover fraud occurs when a fraudster gains unauthorized access to an existing account, modifies account settings, and carries out fraudulent transactions.\n - `CARD_COMPROMISED`: Card compromised fraud occurs when a fraudster gains access to card details without taking over the account, such as through physical card theft, cloning, or online data breaches.\n - `IDENTITY_THEFT`: Identity theft fraud occurs when a fraudster uses stolen personal information, such as Social Security numbers or addresses, to open accounts, apply for loans, or conduct financial transactions in someone's name.\n - `CARDHOLDER_MANIPULATION`: This type of fraud occurs when a fraudster manipulates or coerces a legitimate cardholder into unauthorized transactions, often through social engineering tactics.",
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    comment: t.Optional(
      t.Union([
        t.String({ description: 'Provides additional context or details about the fraud report.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp representing when the fraud report was created.' }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp representing the last update to the fraud report.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Fraud Report Response' },
)

export const FraudReportRequestSchema = t.Object(
  {
    fraud_status: t.UnionEnum(['SUSPECTED_FRAUD', 'FRAUDULENT', 'NOT_FRAUDULENT'], {
      description:
        'The fraud status of the transaction, string (enum) supporting the following values:\n\n - `SUSPECTED_FRAUD`: The transaction is suspected to be fraudulent, but this hasn’t been confirmed.\n - `FRAUDULENT`: The transaction is confirmed to be fraudulent. A transaction may immediately be moved into this state, or be graduated into this state from the `SUSPECTED_FRAUD` state.\n - `NOT_FRAUDULENT`: The transaction is (explicitly) marked as not fraudulent. A transaction may immediately be moved into this state, or be graduated into this state from the `SUSPECTED_FRAUD` state.',
      default: undefined,
    }),
    fraud_type: t.Optional(
      t.UnionEnum(
        [
          'FIRST_PARTY_FRAUD',
          'ACCOUNT_TAKEOVER',
          'CARD_COMPROMISED',
          'IDENTITY_THEFT',
          'CARDHOLDER_MANIPULATION',
        ],
        {
          description:
            "Specifies the type or category of fraud that the transaction is suspected or confirmed to involve, string (enum) supporting the following values:\n\n - `FIRST_PARTY_FRAUD`: First-party fraud occurs when a legitimate account or cardholder intentionally misuses financial services for personal gain. This includes actions such as disputing legitimate transactions to obtain a refund, abusing return policies, or defaulting on credit obligations without intent to repay.\n - `ACCOUNT_TAKEOVER`: Account takeover fraud occurs when a fraudster gains unauthorized access to an existing account, modifies account settings, and carries out fraudulent transactions.\n - `CARD_COMPROMISED`: Card compromised fraud occurs when a fraudster gains access to card details without taking over the account, such as through physical card theft, cloning, or online data breaches.\n - `IDENTITY_THEFT`: Identity theft fraud occurs when a fraudster uses stolen personal information, such as Social Security numbers or addresses, to open accounts, apply for loans, or conduct financial transactions in someone's name.\n - `CARDHOLDER_MANIPULATION`: This type of fraud occurs when a fraudster manipulates or coerces a legitimate cardholder into unauthorized transactions, often through social engineering tactics.",
          default: undefined,
        },
      ),
    ),
    comment: t.Optional(
      t.String({
        description:
          'Optional field providing additional information or context about why the transaction is considered fraudulent.',
      }),
    ),
  },
  { title: 'Fraud Report Parameters' },
)

export const TaxExemptIndicatorSchema = t.Union([
  t.Union(
    [
      t.Literal('TAX_INCLUDED'),
      t.Literal('TAX_NOT_INCLUDED'),
      t.Literal('NOT_SUPPORTED'),
      t.Null(),
    ],
    {
      title: 'TaxExemptIndicator',
      description: 'A flag indicating whether the transaction is tax exempt or not.',
    },
  ),
  t.Null(),
])

export const TaxDataSchema = t.Object(
  {
    amount: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Amount',
          description: 'The amount of tax collected.',
        }),
        t.Null(),
      ]),
    ),
    exempt: t.Optional(TaxExemptIndicatorSchema),
    merchant_tax_id: t.Optional(
      t.Union([
        t.String({ title: 'Merchant Tax ID', description: 'The tax ID of the merchant.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'TaxData' },
)

export const LineItemSchema = t.Object(
  {
    product_code: t.Optional(
      t.Union([
        t.String({ title: 'Product Code', description: 'An identifier for the item purchased.' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          title: 'Description',
          description: 'A human-readable description of the item.',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Union([
        t.String({ title: 'Quantity', description: 'The quantity of the item purchased.' }),
        t.Null(),
      ]),
    ),
    amount: t.Optional(
      t.Union([
        t.String({
          title: 'Amount',
          description:
            'Deprecated: Use unit_amount instead. The price of the item purchased in merchant currency.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    unit_amount: t.Optional(
      t.Union([
        t.String({
          title: 'Unit Amount',
          description: 'The price per individual unit in merchant currency.',
        }),
        t.Null(),
      ]),
    ),
    total_amount: t.Optional(
      t.Union([
        t.String({
          title: 'Total Amount',
          description:
            'The total cost for the line item in merchant currency, covering all units purchased.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'LineItem', description: 'An L2/L3 enhanced commercial data line item.' },
)

export const CommonDataSchema = t.Object(
  {
    customer_reference_number: t.Optional(
      t.Union([
        t.String({ title: 'Customer Reference Number', description: 'A customer identifier.' }),
        t.Null(),
      ]),
    ),
    merchant_reference_number: t.Optional(
      t.Union([
        t.String({ title: 'Merchant Reference Number', description: 'A merchant identifier.' }),
        t.Null(),
      ]),
    ),
    order_date: t.Optional(
      t.Union([t.Date({ title: 'Order Date', description: 'The date of the order.' }), t.Null()]),
    ),
    tax: TaxDataSchema,
    line_items: t.Array(LineItemSchema, { title: 'Line Items' }),
  },
  { title: 'CommonData' },
)

export const ServiceTypeSchema = t.UnionEnum(
  ['UNKNOWN', 'UNDEFINED', 'SELF_SERVICE', 'FULL_SERVICE', 'NON_FUEL_ONLY'],
  {
    title: 'FuelServiceType',
    description: 'The type of fuel service procured in a fleet transaction.',
    default: undefined,
  },
)

export const FuelTypeSchema = t.Union([
  t.Union(
    [
      t.Literal('UNKNOWN'),
      t.Literal('REGULAR'),
      t.Literal('MID_PLUS'),
      t.Literal('PREMIUM_SUPER'),
      t.Literal('MID_PLUS_2'),
      t.Literal('PREMIUM_SUPER_2'),
      t.Literal('ETHANOL_5_7_BLEND'),
      t.Literal('MID_PLUS_ETHANOL_5_7_PERCENT_BLEND'),
      t.Literal('PREMIUM_SUPER_ETHANOL_5_7_PERCENT_BLEND'),
      t.Literal('ETHANOL_7_7_PERCENT_BLEND'),
      t.Literal('MID_PLUS_ETHANOL_7_7_PERCENT_BLEND'),
      t.Literal('GREEN_GASOLINE_REGULAR'),
      t.Literal('GREEN_GASOLINE_MID_PLUS'),
      t.Literal('GREEN_GASOLINE_PREMIUM_SUPER'),
      t.Literal('REGULAR_DIESEL_2'),
      t.Literal('PREMIUM_DIESEL_2'),
      t.Literal('REGULAR_DIESEL_1'),
      t.Literal('COMPRESSED_NATURAL_GAS'),
      t.Literal('LIQUID_PROPANE_GAS'),
      t.Literal('LIQUID_NATURAL_GAS'),
      t.Literal('E_85'),
      t.Literal('REFORMULATED_1'),
      t.Literal('REFORMULATED_2'),
      t.Literal('REFORMULATED_3'),
      t.Literal('REFORMULATED_4'),
      t.Literal('REFORMULATED_5'),
      t.Literal('DIESEL_OFF_ROAD_1_AND_2_NON_TAXABLE'),
      t.Literal('DIESEL_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_OFF_ROAD_NON_TAXABLE'),
      t.Literal('UNDEFINED_FUEL'),
      t.Literal('RACING_FUEL'),
      t.Literal('MID_PLUS_2_10_PERCENT_BLEND'),
      t.Literal('PREMIUM_SUPER_2_10_PERCENT_BLEND'),
      t.Literal('MID_PLUS_ETHANOL_2_15_PERCENT_BLEND'),
      t.Literal('PREMIUM_SUPER_ETHANOL_2_15_PERCENT_BLEND'),
      t.Literal('PREMIUM_SUPER_ETHANOL_7_7_PERCENT_BLEND'),
      t.Literal('REGULAR_ETHANOL_10_PERCENT_BLEND'),
      t.Literal('MID_PLUS_ETHANOL_10_PERCENT_BLEND'),
      t.Literal('PREMIUM_SUPER_ETHANOL_10_PERCENT_BLEND'),
      t.Literal('B2_DIESEL_BLEND_2_PERCENT_BIODIESEL'),
      t.Literal('B5_DIESEL_BLEND_5_PERCENT_BIODIESEL'),
      t.Literal('B10_DIESEL_BLEND_10_PERCENT_BIODIESEL'),
      t.Literal('B11_DIESEL_BLEND_11_PERCENT_BIODIESEL'),
      t.Literal('B15_DIESEL_BLEND_15_PERCENT_BIODIESEL'),
      t.Literal('B20_DIESEL_BLEND_20_PERCENT_BIODIESEL'),
      t.Literal('B100_DIESEL_BLEND_100_PERCENT_BIODIESEL'),
      t.Literal('B1_DIESEL_BLEND_1_PERCENT_BIODIESEL'),
      t.Literal('ADDITIZED_DIESEL_2'),
      t.Literal('ADDITIZED_DIESEL_3'),
      t.Literal('RENEWABLE_DIESEL_R95'),
      t.Literal('RENEWABLE_DIESEL_BIODIESEL_6_20_PERCENT'),
      t.Literal('DIESEL_EXHAUST_FLUID'),
      t.Literal('PREMIUM_DIESEL_1'),
      t.Literal('REGULAR_ETHANOL_15_PERCENT_BLEND'),
      t.Literal('MID_PLUS_ETHANOL_15_PERCENT_BLEND'),
      t.Literal('PREMIUM_SUPER_ETHANOL_15_PERCENT_BLEND'),
      t.Literal('PREMIUM_DIESEL_BLEND_LESS_THAN_20_PERCENT_BIODIESEL'),
      t.Literal('PREMIUM_DIESEL_BLEND_GREATER_THAN_20_PERCENT_BIODIESEL'),
      t.Literal('B75_DIESEL_BLEND_75_PERCENT_BIODIESEL'),
      t.Literal('B99_DIESEL_BLEND_99_PERCENT_BIODIESEL'),
      t.Literal('MISCELLANEOUS_FUEL'),
      t.Literal('JET_FUEL'),
      t.Literal('AVIATION_FUEL_REGULAR'),
      t.Literal('AVIATION_FUEL_PREMIUM'),
      t.Literal('AVIATION_FUEL_JP8'),
      t.Literal('AVIATION_FUEL_4'),
      t.Literal('AVIATION_FUEL_5'),
      t.Literal('BIOJET_DIESEL'),
      t.Literal('AVIATION_BIOFUEL_GASOLINE'),
      t.Literal('MISCELLANEOUS_AVIATION_FUEL'),
      t.Literal('MARINE_FUEL_1'),
      t.Literal('MARINE_FUEL_2'),
      t.Literal('MARINE_FUEL_3'),
      t.Literal('MARINE_FUEL_4'),
      t.Literal('MARINE_FUEL_5'),
      t.Literal('MARINE_OTHER'),
      t.Literal('MARINE_DIESEL'),
      t.Literal('MISCELLANEOUS_MARINE_FUEL'),
      t.Literal('KEROSENE_LOW_SULFUR'),
      t.Literal('WHITE_GAS'),
      t.Literal('HEATING_OIL'),
      t.Literal('OTHER_FUEL_NON_TAXABLE'),
      t.Literal('KEROSENE_ULTRA_LOW_SULFUR'),
      t.Literal('KEROSENE_LOW_SULFUR_NON_TAXABLE'),
      t.Literal('KEROSENE_ULTRA_LOW_SULFUR_NON_TAXABLE'),
      t.Literal('EVC_1_LEVEL_1_CHARGE_110V_15_AMP'),
      t.Literal('EVC_2_LEVEL_2_CHARGE_240V_15_40_AMP'),
      t.Literal('EVC_3_LEVEL_3_CHARGE_480V_3_PHASE_CHARGE'),
      t.Literal('BIODIESEL_BLEND_2_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_5_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_10_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_11_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_15_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_20_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('DIESEL_1_OFF_ROAD_NON_TAXABLE'),
      t.Literal('DIESEL_2_OFF_ROAD_NON_TAXABLE'),
      t.Literal('DIESEL_1_PREMIUM_OFF_ROAD_NON_TAXABLE'),
      t.Literal('DIESEL_2_PREMIUM_OFF_ROAD_NON_TAXABLE'),
      t.Literal('ADDITIVE_DOSAGE'),
      t.Literal('ETHANOL_BLENDS_E16_E84'),
      t.Literal('LOW_OCTANE_UNL'),
      t.Literal('BLENDED_DIESEL_1_AND_2'),
      t.Literal('OFF_ROAD_REGULAR_NON_TAXABLE'),
      t.Literal('OFF_ROAD_MID_PLUS_NON_TAXABLE'),
      t.Literal('OFF_ROAD_PREMIUM_SUPER_NON_TAXABLE'),
      t.Literal('OFF_ROAD_MID_PLUS_2_NON_TAXABLE'),
      t.Literal('OFF_ROAD_PREMIUM_SUPER_2_NON_TAXABLE'),
      t.Literal('RECREATIONAL_FUEL_90_OCTANE'),
      t.Literal('HYDROGEN_H35'),
      t.Literal('HYDROGEN_H70'),
      t.Literal('RENEWABLE_DIESEL_R95_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_1_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_75_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_99_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('BIODIESEL_BLEND_100_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('RENEWABLE_DIESEL_BIODIESEL_6_20_PERCENT_OFF_ROAD_NON_TAXABLE'),
      t.Literal('MISCELLANEOUS_OTHER_FUEL'),
      t.Null(),
    ],
    { title: 'FuelType', description: 'The type of fuel purchased.' },
  ),
  t.Null(),
])

export const FuelUnitOfMeasureSchema = t.Union([
  t.Union(
    [
      t.Literal('GALLONS'),
      t.Literal('LITERS'),
      t.Literal('POUNDS'),
      t.Literal('KILOGRAMS'),
      t.Literal('IMPERIAL_GALLONS'),
      t.Literal('NOT_APPLICABLE'),
      t.Literal('UNKNOWN'),
      t.Null(),
    ],
    { title: 'FuelUnitOfMeasure', description: 'Unit of measure for fuel disbursement.' },
  ),
  t.Null(),
])

export const FuelDataSchema = t.Object(
  {
    type: t.Optional(FuelTypeSchema),
    quantity: t.Optional(
      t.Union([
        t.String({ title: 'Quantity', description: 'The quantity of fuel purchased.' }),
        t.Null(),
      ]),
    ),
    unit_price: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Unit Price',
          description: 'The price per unit of fuel.',
        }),
        t.Null(),
      ]),
    ),
    unit_of_measure: t.Optional(FuelUnitOfMeasureSchema),
  },
  { title: 'FuelData' },
)

export const AmountTotalsSchema = t.Object(
  {
    gross_sale: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Gross Sale',
          description: 'The gross sale amount.',
        }),
        t.Null(),
      ]),
    ),
    discount: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Discount',
          description: 'The discount applied to the gross sale amount.',
        }),
        t.Null(),
      ]),
    ),
    net_sale: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Net Sale',
          description: 'The amount after discount.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'AmountTotals' },
)

export const FleetSchema = t.Object(
  {
    service_type: t.Optional(ServiceTypeSchema),
    odometer: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          title: 'Odometer',
          description: 'The odometer reading entered into the terminal at the time of sale.',
        }),
        t.Null(),
      ]),
    ),
    vehicle_number: t.Optional(
      t.Union([
        t.String({
          title: 'Vehicle Number',
          description:
            'The vehicle number entered into the terminal at the time of sale, with leading zeros stripped.',
        }),
        t.Null(),
      ]),
    ),
    driver_number: t.Optional(
      t.Union([
        t.String({
          title: 'Driver Number',
          description:
            'The driver number entered into the terminal at the time of sale, with leading zeros stripped.',
        }),
        t.Null(),
      ]),
    ),
    fuel: FuelDataSchema,
    amount_totals: AmountTotalsSchema,
  },
  { title: 'Fleet' },
)

export const EnhancedDataSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      title: 'Token',
      description: 'A unique identifier for the enhanced commercial data.',
    }),
    transaction_token: t.String({
      format: 'uuid',
      title: 'Transaction Token',
      description: 'The token of the transaction that the enhanced data is associated with.',
    }),
    event_token: t.String({
      format: 'uuid',
      title: 'Event Token',
      description: 'The token of the event that the enhanced data is associated with.',
    }),
    common: CommonDataSchema,
    fleet: t.Array(FleetSchema, { title: 'Fleet' }),
  },
  { title: 'EnhancedData' },
)

export const EnhancedDataListResponseSchema = t.Object(
  { data: t.Array(EnhancedDataSchema, { title: 'Data' }) },
  { title: 'EnhancedDataListResponse' },
)

export const EventTypeSchema = t.UnionEnum(
  [
    'account_holder_document.updated',
    'account_holder.created',
    'account_holder.updated',
    'account_holder.verification',
    'auth_rules.backtest_report.created',
    'balance.updated',
    'book_transfer_transaction.created',
    'book_transfer_transaction.updated',
    'card_authorization.challenge',
    'card_authorization.challenge_response',
    'card_transaction.enhanced_data.created',
    'card_transaction.enhanced_data.updated',
    'card_transaction.updated',
    'card.converted',
    'card.created',
    'card.pin_updated',
    'card.reissued',
    'card.renewed',
    'card.shipped',
    'card.updated',
    'claim_document.accepted',
    'claim_document.rejected',
    'claim_document.uploaded',
    'claim.created',
    'claim.updated',
    'digital_wallet.tokenization_result',
    'digital_wallet.tokenization_two_factor_authentication_code',
    'digital_wallet.tokenization_two_factor_authentication_code_sent',
    'digital_wallet.tokenization_updated',
    'dispute_evidence.upload_failed',
    'dispute_transaction.created',
    'dispute_transaction.updated',
    'dispute.updated',
    'embed.session_generated',
    'embed.viewed',
    'external_bank_account.created',
    'external_bank_account.updated',
    'external_payment.created',
    'external_payment.updated',
    'financial_account.created',
    'financial_account.updated',
    'funding_event.created',
    'internal_transaction.created',
    'internal_transaction.updated',
    'loan_tape.created',
    'loan_tape.updated',
    'management_operation.created',
    'management_operation.updated',
    'network_total.created',
    'network_total.updated',
    'payment_transaction.created',
    'payment_transaction.updated',
    'settlement_report.updated',
    'statements.created',
    'three_ds_authentication.challenge',
    'three_ds_authentication.created',
    'three_ds_authentication.updated',
    'tokenization.approval_request',
    'tokenization.result',
    'tokenization.two_factor_authentication_code',
    'tokenization.two_factor_authentication_code_sent',
    'tokenization.updated',
  ],
  {
    description:
      "The type of event that occurred. Possible values:\n\n- account_holder_document.updated: Occurs when an account holder's document upload status has been updated.\n- account_holder.created: Occurs when a new account_holder is created.\n- account_holder.updated: Occurs when an account_holder is updated.\n- account_holder.verification: Occurs when an asynchronous account_holder's verification is completed.\n- auth_rules.backtest_report.created: Auth Rules backtest report created.\n- balance.updated: Financial Account Balance Update\n- book_transfer_transaction.created: Occurs when a book transfer transaction is created.\n- book_transfer_transaction.updated: Occurs when a book transfer transaction is updated.\n- card_authorization.challenge: Occurs when an Out of Band challenge is issued during card authorization. The card program should issue its own challenge to the cardholder and then respond via [/v1/card_authorizations/{event_token}/challenge_response](https://docs.lithic.com/reference/respondtoauthorizationchallenge).\n- card_authorization.challenge_response: Occurs when a cardholder responds to a challenge during card authorization.\n- card_transaction.enhanced_data.created: Occurs when L2/L3 enhanced commercial data is processed for a transaction event.\n- card_transaction.enhanced_data.updated: Occurs when L2/L3 enhanced commercial data is reprocessed for a transaction event.\n- card_transaction.updated: Occurs when a card transaction happens.\n- card.converted: Occurs when a card is converted from virtual to physical cards.\n- card.created: Occurs when a new card is created.\n- card.pin_updated: Occurs when a card's PIN is set, changed, unblocked, or blocked due to excessive incorrect PIN attempts.\n- card.reissued: Occurs when a card is reissued.\n- card.renewed: Occurs when a card is renewed.\n- card.shipped: Occurs when a card is shipped.\n- card.updated: Occurs when a card is updated.\n- claim_document.accepted: Occurs when a claim document passes validation and is accepted.\n- claim_document.rejected: Occurs when a claim document fails validation and is rejected.\n- claim_document.uploaded: Occurs when a claim document is uploaded and begins validation.\n- claim.created: Occurs when a dispute intake claim is created.\n- claim.updated: Occurs when a dispute intake claim is updated, such as a status change or a change to its outstanding requirements.\n- digital_wallet.tokenization_result: Occurs when a tokenization request succeeded or failed.\n\nThis event will be deprecated in the future. We recommend using `tokenization.result` instead.\n- digital_wallet.tokenization_two_factor_authentication_code: Occurs when a tokenization request 2FA code is sent to the Lithic customer for self serve delivery.\n\nThis event will be deprecated in the future. We recommend using `tokenization.two_factor_authentication_code` instead.\n- digital_wallet.tokenization_two_factor_authentication_code_sent: Occurs when a tokenization request 2FA code is sent to our downstream messaging providers for delivery.\n\nThis event will be deprecated in the future. We recommend using `tokenization.two_factor_authentication_code_sent` instead.\n- digital_wallet.tokenization_updated: Occurs when a tokenization's status has changed.\n\nThis event will be deprecated in the future. We recommend using `tokenization.updated` instead.\n- dispute_evidence.upload_failed: Occurs when an evidence upload fails for a dispute filed through the Chargebacks API (`/v1/disputes`).\n\nThis event is not emitted for Managed Disputes.\n- dispute_transaction.created: Occurs when a new dispute transaction is created for a Managed Disputes case.\n- dispute_transaction.updated: Occurs when a dispute transaction for a Managed Disputes case is updated.\n- dispute.updated: Occurs when a dispute filed through the Chargebacks API (`/v1/disputes`) is created or updated.\n\nThis event is not emitted for Managed Disputes. Use `dispute_transaction.created` and `dispute_transaction.updated` instead.\n- embed.session_generated: Occurs when a card embed session is successfully generated.\n- embed.viewed: Occurs when a card detail is successfully revealed through an embed.\n- external_bank_account.created: Occurs when an external bank account is created.\n- external_bank_account.updated: Occurs when an external bank account is updated.\n- external_payment.created: Occurs when an external payment is created.\n- external_payment.updated: Occurs when an external payment is updated.\n- financial_account.created: Occurs when a financial account is created.\n- financial_account.updated: Occurs when a financial account is updated.\n- funding_event.created: Occurs when a funding event is created.\n- internal_transaction.created: Occurs when an internal adjustment is created.\n- internal_transaction.updated: Occurs when an internal adjustment is updated.\n- loan_tape.created: Occurs when a loan tape is created.\n- loan_tape.updated: Occurs when a loan tape is updated.\n- management_operation.created: Occurs when an management operation is created.\n- management_operation.updated: Occurs when an management operation is updated.\n- network_total.created: Occurs when a network total is created.\n- network_total.updated: Occurs when a network total is updated.\n- payment_transaction.created: Occurs when a payment transaction is created.\n- payment_transaction.updated: Occurs when a payment transaction is updated.\n- settlement_report.updated: Occurs when a settlement report is created or updated.\n- statements.created: Occurs when a statement has been created.\n- three_ds_authentication.challenge: The `three_ds_authentication.challenge` event. Upon receiving this request, the Card Program should issue its own challenge to the cardholder. After a cardholder challenge is successfully completed, the Card Program needs to respond back to Lithic by call to [/v1/three_ds_decisioning/challenge_response](https://docs.lithic.com/reference/postthreedschallengeresponse). Then the cardholder must navigate back to the merchant checkout flow to complete the transaction. Some merchants will include an `app_requestor_url` for app-based purchases; Lithic recommends triggering a redirect to that URL after the cardholder completes an app-based challenge.\n- three_ds_authentication.created: Occurs when a 3DS authentication is created.\n- three_ds_authentication.updated: Occurs when a 3DS authentication is updated (eg. challenge is completed).\n- tokenization.approval_request: Occurs when a tokenization approval request is made.\n- tokenization.result: Occurs when a tokenization request succeeded or failed.\n- tokenization.two_factor_authentication_code: Occurs when a tokenization request 2FA code is sent to the Lithic customer for self serve delivery.\n- tokenization.two_factor_authentication_code_sent: Occurs when a tokenization request 2FA code is sent to our downstream messaging providers for delivery.\n- tokenization.updated: Occurs when a tokenization's status has changed.\n",
    default: undefined,
  },
)

export const EventSubscriptionSchema = t.Object(
  {
    description: t.String({ description: 'A description of the subscription.' }),
    disabled: t.Boolean({ description: 'Whether the subscription is disabled.' }),
    event_types: t.Optional(t.Array(EventTypeSchema)),
    token: t.String({
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga1',
      description: 'Globally unique identifier.',
    }),
    url: t.String({ format: 'uri' }),
  },
  { description: 'A subscription to specific event types.' },
)

export const MessageAttemptSchema = t.Object(
  {
    created: t.Date({
      description:
        'An RFC 3339 timestamp for when the event was created. UTC time zone.\n\nIf no timezone is specified, UTC will be used.\n',
    }),
    event_subscription_token: t.String({
      example: 'ep_1srOrx2ZWZBpBUvZwXKQmoEYga1',
      description: 'Globally unique identifier.',
    }),
    event_token: t.String({
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga1',
      description: 'Globally unique identifier.',
    }),
    response: t.String({ description: "The response body from the event subscription's URL." }),
    response_status_code: t.Integer({
      maximum: 9007199254740991,
      description: "The response status code from the event subscription's URL.",
    }),
    status: t.UnionEnum(['FAILED', 'PENDING', 'SENDING', 'SUCCESS'], {
      description: 'The status of the event attempt.',
      default: undefined,
    }),
    token: t.String({
      example: 'atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2',
      description: 'Globally unique identifier.',
    }),
    url: t.String({ format: 'uri' }),
  },
  { description: 'A subscription to specific event types.' },
)

export const EventSchema = t.Object(
  {
    created: t.Date({
      description:
        'An RFC 3339 timestamp for when the event was created. UTC time zone.\n\nIf no timezone is specified, UTC will be used.\n',
    }),
    event_type: EventTypeSchema,
    payload: t.Object({}),
    token: t.String({
      example: 'msg_1srOrx2ZWZBpBUvZwXKQmoEYga1',
      description: 'Globally unique identifier.',
    }),
  },
  { description: 'A single event that affects the transaction state and lifecycle.' },
)

export const OwnerTypeSchema = t.UnionEnum(['INDIVIDUAL', 'BUSINESS'], {
  title: 'Owner Type',
  default: undefined,
})

export const BlockchainRecipientRequestSchema = t.Object(
  {
    chain: t.String({ description: 'The blockchain network that the address belongs to' }),
    address: t.String({ description: 'The blockchain address funds will be withdrawn to' }),
    address_tag: t.Optional(
      t.String({
        description:
          'An optional tag or memo used by some chains to identify the destination of a transfer within a shared address',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[!-~ ]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The nickname for this blockchain recipient',
      }),
    ),
    owner: t.String({
      pattern: '^[!-~ ]*$',
      minLength: 1,
      maxLength: 100,
      description: 'Legal name of the business or individual who owns the blockchain address',
    }),
    owner_type: OwnerTypeSchema,
    account_token: t.String({
      format: 'uuid',
      description: 'The financial account the blockchain recipient belongs to',
    }),
  },
  { title: 'Blockchain Recipient Request' },
)

export const AccountStateSchema = t.UnionEnum(['ENABLED', 'CLOSED', 'PAUSED'], {
  title: 'Account State',
  default: undefined,
})

export const VerificationStateSchema = t.UnionEnum(
  ['PENDING', 'ENABLED', 'FAILED_VERIFICATION', 'INSUFFICIENT_FUNDS'],
  { title: 'Verification State', default: undefined },
)

export const BlockchainRecipientSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'A globally unique identifier for this blockchain recipient',
    }),
    chain: t.String({ description: 'The blockchain network that the address belongs to' }),
    address_tag: t.Union([
      t.String({
        description:
          'An optional tag or memo used by some chains to identify the destination of a transfer within a shared address',
      }),
      t.Null(),
    ]),
    external_id: t.Union([
      t.String({
        description: 'The identifier the recipient is registered under with the payment provider',
      }),
      t.Null(),
    ]),
    name: t.Union([
      t.String({ description: 'The nickname for this blockchain recipient' }),
      t.Null(),
    ]),
    owner: t.String({
      description: 'Legal name of the business or individual who owns the blockchain address',
    }),
    owner_type: OwnerTypeSchema,
    account_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'The financial account the blockchain recipient belongs to, or null when the recipient is registered against the program rather than a financial account',
      }),
      t.Null(),
    ]),
    program_id: t.String({
      format: 'uuid',
      description:
        'Globally unique identifier for the program the blockchain recipient is associated with',
    }),
    created: t.Date({
      description: 'An ISO 8601 string representing when this blockchain recipient was created',
    }),
    updated: t.Date({
      description:
        'An ISO 8601 string representing when this blockchain recipient was last updated',
    }),
    state: AccountStateSchema,
    verification_state: VerificationStateSchema,
  },
  { title: 'Blockchain Recipient' },
)

export const CreateCryptoAddressErrorResponseContextSchema = t.Object(
  {
    existing_token: t.String({ format: 'uuid', description: 'The existing crypto address token' }),
  },
  { title: 'Create Crypto Address Error Response Context' },
)

export const CreateCryptoAddressErrorResponseSchema = t.Object(
  {
    debugging_request_id: t.String({
      format: 'uuid',
      description: 'Identifier to help debug an error',
    }),
    message: t.String({ description: 'Explanation of error response' }),
    context: t.Union([t.Null(), CreateCryptoAddressErrorResponseContextSchema], {
      description: 'context',
    }),
  },
  { title: 'Create Crypto Address Error Response' },
)

export const SearchableAccountTypesSchema = t.UnionEnum(['CHECKING', 'SAVINGS'], {
  title: 'Searchable Account Type',
  default: undefined,
})

export const VerificationMethodSchema = t.UnionEnum(
  ['MANUAL', 'MICRO_DEPOSIT', 'PRENOTE', 'EXTERNALLY_VERIFIED', 'UNVERIFIED'],
  { title: 'Verification Method', default: undefined },
)

export const ExternalBankAccountAddressSchema = t.Object(
  {
    address1: t.String({ minLength: 1, maxLength: 40 }),
    address2: t.Optional(t.Union([t.String({ minLength: 1, maxLength: 40 }), t.Null()])),
    city: t.String({ minLength: 1, maxLength: 40 }),
    state: t.String({ minLength: 2, maxLength: 2 }),
    postal_code: t.String({ pattern: '^[0-9]{5}(-[0-9]{4})?$', minLength: 5, maxLength: 10 }),
    country: t.String({ pattern: '^[A-Z]{3}$', minLength: 3, maxLength: 3 }),
  },
  { title: 'External Bank Account Address' },
)

export const BankAccountApiResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description:
        'A globally unique identifier for this record of an external bank account association. If a program links an external bank account to more than one end-user or to both the program and the end-user, then Lithic will return each record of the association',
    }),
    owner: t.String({
      description:
        'Legal Name of the business or individual who owns the external account. This will appear in statements',
    }),
    routing_number: t.String({ description: 'Routing Number' }),
    last_four: t.String({
      description:
        'The last 4 digits of the bank account. Derived by Lithic from the account number passed',
    }),
    name: t.Optional(
      t.Union([t.String({ description: 'The nickname for this External Bank Account' }), t.Null()]),
    ),
    currency: t.String({
      description: 'currency of the external account 3-character alphabetic ISO 4217 code',
    }),
    country: t.String({
      description:
        'The country that the bank account is located in using ISO 3166-1. We will only accept USA bank accounts e.g., USA',
    }),
    account_token: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Indicates which Lithic account the external account is associated with. For external accounts that are associated with the program, account_token field returned will be null',
        }),
        t.Null(),
      ]),
    ),
    created: t.Date({
      description:
        'An ISO 8601 string representing when this funding source was added to the Lithic account.',
    }),
    company_id: t.Optional(
      t.Union([
        t.String({ description: 'Optional field that helps identify bank accounts in receipts' }),
        t.Null(),
      ]),
    ),
    dob: t.Optional(
      t.Union([
        t.Date({
          title: 'Date of Birth',
          description: 'Date of Birth of the Individual that owns the external bank account',
        }),
        t.Null(),
      ]),
    ),
    doing_business_as: t.Optional(
      t.Union([t.String({ description: 'Doing Business As' }), t.Null()]),
    ),
    user_defined_id: t.Optional(
      t.Union([t.String({ title: 'User Defined ID', description: 'User Defined ID' }), t.Null()]),
    ),
    verification_failed_reason: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional free text description of the reason for the failed verification. For ACH micro-deposits returned, this field will display the reason return code sent by the ACH network',
        }),
        t.Null(),
      ]),
    ),
    verification_attempts: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of attempts at verification',
    }),
    financial_account_token: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'The financial account token of the operating account to fund the micro deposits',
        }),
        t.Null(),
      ]),
    ),
    type: SearchableAccountTypesSchema,
    verification_method: VerificationMethodSchema,
    owner_type: OwnerTypeSchema,
    state: AccountStateSchema,
    verification_state: VerificationStateSchema,
    address: t.Optional(
      t.Union([t.Null(), ExternalBankAccountAddressSchema], { description: 'Address' }),
    ),
  },
  { title: 'Bank Account Api Response' },
)

export const BankAccountsApiResponseSchema = t.Object(
  { data: t.Array(BankAccountApiResponseSchema), has_more: t.Boolean() },
  { title: 'Bank Accounts Api Response' },
)

export const BankVerifiedVerificationMethodSchema = t.UnionEnum(['MICRO_DEPOSIT', 'PRENOTE'], {
  title: 'Bank Verified Verification Methods',
  default: undefined,
})

export const BankVerifiedCreateBankAccountApiRequestSchema = t.Object(
  {
    verification_method: BankVerifiedVerificationMethodSchema,
    owner_type: OwnerTypeSchema,
    owner: t.String({
      pattern: '^[!-~ ]*$',
      minLength: 1,
      maxLength: 100,
      description:
        'Legal Name of the business or individual who owns the external account. This will appear in statements',
    }),
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Indicates which Lithic account the external account is associated with. For external accounts that are associated with the program, account_token field returned will be null',
      }),
    ),
    company_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 10,
        description: 'Optional field that helps identify bank accounts in receipts',
      }),
    ),
    doing_business_as: t.Optional(
      t.String({ minLength: 1, maxLength: 40, description: 'Doing Business As' }),
    ),
    dob: t.Optional(
      t.Date({
        title: 'Date of Birth',
        description: 'Date of Birth of the Individual that owns the external bank account',
      }),
    ),
    user_defined_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'User Defined ID',
        description: 'User Defined ID',
      }),
    ),
    type: SearchableAccountTypesSchema,
    routing_number: t.String({
      pattern: '^[0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description: 'Routing Number',
    }),
    account_number: t.String({
      pattern: '^[0-9-]{1,17}$',
      minLength: 1,
      maxLength: 17,
      description: 'Account Number',
    }),
    name: t.Optional(
      t.String({
        pattern: '^[!-~ ]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The nickname for this External Bank Account',
      }),
    ),
    country: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'The country that the bank account is located in using ISO 3166-1. We will only accept USA bank accounts e.g., USA',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description: 'currency of the external account 3-character alphabetic ISO 4217 code',
    }),
    verification_enforcement: t.Optional(t.Boolean({ default: true })),
    address: t.Optional(ExternalBankAccountAddressSchema),
    financial_account_token: t.String({
      format: 'uuid',
      description:
        'The financial account token of the operating account to fund the micro deposits',
    }),
  },
  { title: 'Bank Verified Create Bank Account Api Request' },
)

export const ExternallyVerifiedVerificationMethodSchema = t.Literal('EXTERNALLY_VERIFIED', {
  title: 'Externally Verified Verification Methods',
})

export const ExternallyVerifiedCreateBankAccountApiRequestSchema = t.Object(
  {
    verification_method: ExternallyVerifiedVerificationMethodSchema,
    owner_type: OwnerTypeSchema,
    owner: t.String({
      pattern: '^[!-~ ]*$',
      minLength: 1,
      maxLength: 100,
      description:
        'Legal Name of the business or individual who owns the external account. This will appear in statements',
    }),
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Indicates which Lithic account the external account is associated with. For external accounts that are associated with the program, account_token field returned will be null',
      }),
    ),
    company_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 10,
        description: 'Optional field that helps identify bank accounts in receipts',
      }),
    ),
    doing_business_as: t.Optional(
      t.String({ minLength: 1, maxLength: 40, description: 'Doing Business As' }),
    ),
    dob: t.Optional(
      t.Date({
        title: 'Date of Birth',
        description: 'Date of Birth of the Individual that owns the external bank account',
      }),
    ),
    user_defined_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'User Defined ID',
        description: 'User Defined ID',
      }),
    ),
    type: SearchableAccountTypesSchema,
    routing_number: t.String({
      pattern: '^[0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description: 'Routing Number',
    }),
    account_number: t.String({
      pattern: '^[0-9-]{1,17}$',
      minLength: 1,
      maxLength: 17,
      description: 'Account Number',
    }),
    name: t.Optional(
      t.String({
        pattern: '^[!-~ ]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The nickname for this External Bank Account',
      }),
    ),
    country: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'The country that the bank account is located in using ISO 3166-1. We will only accept USA bank accounts e.g., USA',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description: 'currency of the external account 3-character alphabetic ISO 4217 code',
    }),
    address: t.Optional(ExternalBankAccountAddressSchema),
  },
  { title: 'Externally Verified Create Bank Account Api Request' },
)

export const UnverifiedVerificationMethodSchema = t.Literal('UNVERIFIED', {
  title: 'Unverified Verification Methods',
})

export const UnverifiedCreateBankAccountApiRequestSchema = t.Object(
  {
    verification_method: UnverifiedVerificationMethodSchema,
    owner_type: OwnerTypeSchema,
    owner: t.String({
      pattern: '^[!-~ ]*$',
      minLength: 1,
      maxLength: 100,
      description:
        'Legal Name of the business or individual who owns the external account. This will appear in statements',
    }),
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Indicates which Lithic account the external account is associated with. For external accounts that are associated with the program, account_token field returned will be null',
      }),
    ),
    company_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 10,
        description: 'Optional field that helps identify bank accounts in receipts',
      }),
    ),
    doing_business_as: t.Optional(
      t.String({ minLength: 1, maxLength: 40, description: 'Doing Business As' }),
    ),
    dob: t.Optional(
      t.Date({
        title: 'Date of Birth',
        description: 'Date of Birth of the Individual that owns the external bank account',
      }),
    ),
    user_defined_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'User Defined ID',
        description: 'User Defined ID',
      }),
    ),
    type: SearchableAccountTypesSchema,
    routing_number: t.String({
      pattern: '^[0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description: 'Routing Number',
    }),
    account_number: t.String({
      pattern: '^[0-9-]{1,17}$',
      minLength: 1,
      maxLength: 17,
      description: 'Account Number',
    }),
    name: t.Optional(
      t.String({
        pattern: '^[!-~ ]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The nickname for this External Bank Account',
      }),
    ),
    country: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'The country that the bank account is located in using ISO 3166-1. We will only accept USA bank accounts e.g., USA',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description: 'currency of the external account 3-character alphabetic ISO 4217 code',
    }),
    address: t.Optional(ExternalBankAccountAddressSchema),
  },
  { title: 'Unverified Create Bank Account Api Request' },
)

export const CreateExternalBankAccountErrorResponseContextSchema = t.Object(
  {
    existing_token: t.String({
      format: 'uuid',
      description: 'The existing external bank account token.',
    }),
  },
  { title: 'Create External Bank Account Api Response Context' },
)

export const CreateExternalBankAccountErrorResponseSchema = t.Object(
  {
    debugging_request_id: t.String({
      format: 'uuid',
      description: 'Identifier to help debug an error.',
    }),
    message: t.String({ description: 'Explanation of error response.' }),
    context: t.Union([t.Null(), CreateExternalBankAccountErrorResponseContextSchema], {
      description: 'context',
    }),
  },
  { title: 'Create External Bank Account Api Response' },
)

export const AccountTypeExternalSchema = t.UnionEnum(['CHECKING', 'SAVINGS'], {
  title: 'Account Type External',
  default: undefined,
})

export const UpdateBankAccountApiRequestSchema = t.Object(
  {
    owner: t.Optional(
      t.String({
        pattern: '^[!-~ ]*$',
        minLength: 1,
        maxLength: 100,
        description:
          'Legal Name of the business or individual who owns the external account. This will appear in statements',
      }),
    ),
    owner_type: t.Optional(OwnerTypeSchema),
    name: t.Optional(
      t.String({
        pattern: '^[!-~ ]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The nickname for this External Bank Account',
      }),
    ),
    company_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        minLength: 1,
        maxLength: 10,
        description: 'Optional field that helps identify bank accounts in receipts',
      }),
    ),
    address: t.Optional(ExternalBankAccountAddressSchema),
    dob: t.Optional(
      t.Date({
        title: 'Date of Birth',
        description: 'Date of Birth of the Individual that owns the external bank account',
      }),
    ),
    doing_business_as: t.Optional(
      t.String({ minLength: 1, maxLength: 40, description: 'Doing Business As' }),
    ),
    user_defined_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        title: 'User Defined ID',
        description: 'User Defined ID',
      }),
    ),
    type: t.Optional(AccountTypeExternalSchema),
  },
  { title: 'Update Bank Account Api Request' },
)

export const MicroDepositVerificationRequestSchema = t.Object(
  {
    micro_deposits: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      minItems: 2,
      maxItems: 2,
      title: 'Micro Deposits',
    }),
  },
  { title: 'Micro Deposit Verification Request' },
)

export const RetryMicroDepositVerificationRequestSchema = t.Object(
  { financial_account_token: t.Optional(t.String({ format: 'uuid' })) },
  { title: 'Retry Micro Deposit Verification Request' },
)

export const RetryPrenoteVerificationRequestSchema = t.Object(
  { financial_account_token: t.Optional(t.String({ format: 'uuid' })) },
  { title: 'Retry Prenote Verification Request' },
)

export const SetVerificationMethodAllowedVerificationMethodsSchema = t.UnionEnum(
  ['MICRO_DEPOSIT', 'PRENOTE', 'EXTERNALLY_VERIFIED'],
  { title: 'Set Verification Method Allowed Verification Methods', default: undefined },
)

export const SetVerificationMethodRequestSchema = t.Object(
  {
    verification_method: SetVerificationMethodAllowedVerificationMethodsSchema,
    financial_account_token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The financial account token of the operating account to fund the micro deposits. Required when verification_method is MICRO_DEPOSIT or PRENOTE.',
      }),
    ),
  },
  { title: 'Set Verification Method Request' },
)

export const ExtendedCreditSchema = t.Object(
  { credit_extended: t.Integer({ maximum: 9007199254740991 }) },
  { title: 'Extended Credit' },
)

export const InterestRateSchema = t.Object(
  {
    effective_date: t.Date({ description: 'Date the rate goes into effect' }),
    rate: t.String({ description: 'The rate in decimal format' }),
  },
  { title: 'Interest Rate' },
)

export const PrimeRatesResponseSchema = t.Object(
  {
    data: t.Array(InterestRateSchema, { description: 'List of prime rates' }),
    has_more: t.Boolean({ description: 'Whether there are more prime rates' }),
  },
  { title: 'Prime Rates Response' },
)

export const InstanceFinancialAccountTypeSchema = t.UnionEnum(
  [
    'ISSUING',
    'RESERVE',
    'OPERATING',
    'CHARGED_OFF_FEES',
    'CHARGED_OFF_INTEREST',
    'CHARGED_OFF_PRINCIPAL',
    'SECURITY',
    'PROGRAM_RECEIVABLES',
    'COLLECTION',
    'PROGRAM_BANK_ACCOUNTS_PAYABLE',
    'EARLY_DIRECT_DEPOSIT_FLOAT',
    'PROVISIONAL_CREDIT_ACCOUNT',
  ],
  {
    title: 'Instance Financial Account Type',
    description: 'Type of instance financial account',
    default: undefined,
  },
)

export const AccountFinancialAccountTypeSchema = t.UnionEnum(['ISSUING', 'OPERATING'], {
  title: 'Account Financial Account Type',
  description: 'Type of account financial account',
  default: undefined,
})

export const FinancialAccountStatusSchema = t.UnionEnum(
  ['OPEN', 'CLOSED', 'SUSPENDED', 'PENDING'],
  {
    title: 'Financial Account Status',
    description: 'Status of the financial account',
    default: undefined,
  },
)

export const FinancialAccountSubstatusSchema = t.UnionEnum(
  [
    'CHARGED_OFF_DELINQUENT',
    'CHARGED_OFF_FRAUD',
    'END_USER_REQUEST',
    'BANK_REQUEST',
    'DELINQUENT',
    'INTEREST_AND_FEES_PAUSED',
  ],
  {
    title: 'Financial Account Substatus',
    description: 'Substatus for the financial account',
    default: undefined,
  },
)

export const AutoCollectionConfigurationResponseSchema = t.Object(
  {
    auto_collection_enabled: t.Boolean({
      description: 'If auto collection is enabled for this account',
    }),
  },
  { title: 'Auto Collection Configuration Response' },
)

export const FinancialAccountCreditConfigSchema = t.Union([
  t.Object(
    {
      credit_limit: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
      external_bank_account_token: t.Union([t.String({ format: 'uuid' }), t.Null()]),
      credit_product_token: t.Union([
        t.String({ description: 'Globally unique identifier for the credit product' }),
        t.Null(),
      ]),
      tier: t.Union([
        t.String({ description: 'Tier assigned to the financial account' }),
        t.Null(),
      ]),
      auto_collection_configuration: t.Union([t.Null(), AutoCollectionConfigurationResponseSchema]),
    },
    { title: 'Financial Account Credit Config' },
  ),
  t.Null(),
])

export const FinancialAccountResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      example: 'b68b7424-aa69-4cbc-a946-30d90181b621',
      description: 'Globally unique identifier for the account',
    }),
    created: t.Date(),
    updated: t.Date(),
    type: t.Union([InstanceFinancialAccountTypeSchema, AccountFinancialAccountTypeSchema]),
    routing_number: t.Optional(t.Union([t.String(), t.Null()])),
    account_number: t.Optional(t.Union([t.String(), t.Null()])),
    blockchain_addresses: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          example: { ETHEREUM: '0x5f2b9e8a1c4d7f0e3a6b9c2d5e8f1a4b7c0d3e6f' },
          description:
            'Provisioned blockchain deposit addresses for this financial account, keyed by the full name of the blockchain network that each address belongs to (e.g. `ETHEREUM`)',
        }),
        t.Null(),
      ]),
    ),
    nickname: t.Union([t.String(), t.Null()]),
    account_token: t.Union([t.String({ format: 'uuid' }), t.Null()]),
    status: FinancialAccountStatusSchema,
    substatus: t.Union([t.Null(), FinancialAccountSubstatusSchema]),
    user_defined_status: t.Union([
      t.String({ description: 'User-defined status for the financial account' }),
      t.Null(),
    ]),
    is_for_benefit_of: t.Boolean({
      description: 'Whether financial account is for the benefit of another entity',
    }),
    credit_configuration: FinancialAccountCreditConfigSchema,
  },
  { title: 'Financial Account Response' },
)

export const FinancialAccountsResponseSchema = t.Object(
  { data: t.Array(FinancialAccountResponseSchema), has_more: t.Boolean() },
  { title: 'Financial Accounts Response' },
)

export const CreateFinancialAccountRequestSchema = t.Object(
  {
    account_token: t.Optional(
      t.String({ format: 'uuid', title: 'Account token to create the new account under' }),
    ),
    nickname: t.String({ maxLength: 256, title: 'Nickname of the financial account' }),
    type: t.Literal('OPERATING', { title: 'Account Type' }),
    is_for_benefit_of: t.Optional(t.Boolean({ title: 'Is For Benefit Of' })),
  },
  { title: 'CreateFinancialAccountRequest' },
)

export const UpdateFinancialAccountRequestSchema = t.Object(
  { nickname: t.Optional(t.String({ maxLength: 256, title: 'Nickname' })) },
  { title: 'UpdateFinancialAccountRequest' },
)

export const OpenToBuySummarySchema = t.Object(
  {
    security: t.Integer({
      maximum: 9007199254740991,
      example: 300000,
      description:
        "Available balance of the Security Account backing card spend, in the currency's smallest unit (e.g., cents for USD)",
    }),
    settled_funds: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 300000,
        description:
          "Funding that has moved out of the Security Account to cover card spend Lithic has already paid\nout to the networks, in the currency's smallest unit (e.g., cents for USD). Open to buy counts it\nalongside `security`, and it clears once collected from your business clients.\nOnly Commercial Charge tracks this separately, so this is `null` for every other program setup\n",
      }),
      t.Null(),
    ]),
    total_outstanding_spend: t.Integer({
      maximum: 9007199254740991,
      example: -250000,
      description:
        "Customer card spend that has not yet been collected, in the currency's\nsmallest unit (e.g., cents for USD). Reported as a negative amount, because it reduces open to buy\n",
    }),
  },
  { description: 'Open to Buy Summary' },
)

export const OpenToBuySchema = t.Object(
  {
    open_to_buy: t.Integer({
      maximum: 9007199254740991,
      example: 350000,
      description:
        "Funds available for card spend backed by this Security Account, in the currency's smallest unit\n(e.g., cents for USD). Equal to the sum of the amounts in `summary`, and reaches zero once\noutstanding spend has consumed all available funding\n",
    }),
    summary: OpenToBuySummarySchema,
  },
  { description: 'Open to Buy' },
)

export const FinancialAccountCreditConfigResponseSchema = t.Object(
  {
    account_token: t.String({
      format: 'uuid',
      example: 'b68b7424-aa69-4cbc-a946-30d90181b621',
      description: 'Globally unique identifier for the account',
    }),
    credit_limit: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    external_bank_account_token: t.Union([t.String({ format: 'uuid' }), t.Null()]),
    credit_product_token: t.Union([
      t.String({ description: 'Globally unique identifier for the credit product' }),
      t.Null(),
    ]),
    tier: t.Union([t.String({ description: 'Tier assigned to the financial account' }), t.Null()]),
    auto_collection_configuration: AutoCollectionConfigurationResponseSchema,
  },
  { title: 'Financial Account Credit Configuration Response' },
)

export const AutoCollectionConfigurationRequestSchema = t.Object(
  {
    auto_collection_enabled: t.Optional(
      t.Boolean({ description: 'If auto collection is enabled for this account' }),
    ),
  },
  { title: 'Auto Collection Configuration Request' },
)

export const FinancialAccountCreditConfigRequestSchema = t.Object(
  {
    credit_limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    external_bank_account_token: t.Optional(t.String({ format: 'uuid' })),
    credit_product_token: t.Optional(
      t.String({
        description:
          'Globally unique identifier for the credit product. This can only be set\nwhile the financial account is in the `PENDING` state. Because assigning a\ncredit product transitions the account to `OPEN`, a credit product can be\nattached only once; updating it on an account in any other state returns a\n`403`',
      }),
    ),
    tier: t.Optional(
      t.String({ minLength: 1, description: 'Tier to assign to a financial account' }),
    ),
    auto_collection_configuration: t.Optional(AutoCollectionConfigurationRequestSchema),
  },
  { title: 'Financial Account Credit Configuration Request' },
)

export const RegisterAccountNumberRequestSchema = t.Object(
  { account_number: t.String() },
  { title: 'Register Account Number Request' },
)

export const HoldStatusSchema = t.UnionEnum(['PENDING', 'SETTLED', 'EXPIRED', 'VOIDED'], {
  title: 'Hold Status',
  description: 'Status of a hold transaction',
  default: undefined,
})

export const BaseTransactionFieldsSchema = t.Object(
  {
    token: t.String({ format: 'uuid', description: 'Unique identifier for the transaction' }),
    created: t.Date({ description: 'ISO 8601 timestamp of when the transaction was created' }),
    updated: t.Date({ description: 'ISO 8601 timestamp of when the transaction was last updated' }),
  },
  {
    title: 'base_transaction_fields',
    description:
      'Fields common to every transaction type in the ledger service. Excludes `status`, which each transaction family defines with its own enum',
  },
)

export const TransactionResultSchema = t.UnionEnum(['APPROVED', 'DECLINED'], {
  title: 'Transaction Result',
  default: undefined,
})

export const HoldEventTypeSchema = t.UnionEnum(
  ['HOLD_INITIATED', 'HOLD_VOIDED', 'HOLD_EXPIRED', 'HOLD_SETTLED'],
  { title: 'Hold Event Type', description: 'Type of hold lifecycle event', default: undefined },
)

export const DetailedResultsSchema = t.UnionEnum(['APPROVED', 'INSUFFICIENT_FUNDS'], {
  title: 'Detailed Results',
  default: undefined,
})

export const HoldEventSchema = t.Object(
  {
    token: t.String({ format: 'uuid' }),
    type: HoldEventTypeSchema,
    result: TransactionResultSchema,
    detailed_results: t.Array(DetailedResultsSchema),
    amount: t.Integer({ maximum: 9007199254740991, description: 'Amount in cents' }),
    created: t.Date(),
    memo: t.Union([t.String(), t.Null()]),
    settling_transaction_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Transaction token of the payment that settled this hold (only populated for HOLD_SETTLED events)',
      }),
      t.Null(),
    ]),
  },
  { title: 'Hold Event', description: 'Event representing a lifecycle change to a hold' },
)

export const HoldTransactionSchema = t.Intersect(
  [
    BaseTransactionFieldsSchema,
    t.Object({
      family: t.Optional(t.Literal('HOLD', { description: 'HOLD - Hold Transaction' })),
      result: t.Optional(TransactionResultSchema),
      status: t.Optional(HoldStatusSchema),
      financial_account_token: t.Optional(t.String({ format: 'uuid' })),
      pending_amount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Current pending amount (0 when resolved)',
        }),
      ),
      currency: t.Optional(t.String()),
      events: t.Optional(t.Array(HoldEventSchema)),
      user_defined_id: t.Optional(t.Union([t.String(), t.Null()])),
      expiration_datetime: t.Optional(
        t.Union([
          t.Date({ description: 'When the hold will auto-expire if not resolved' }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Hold Transaction',
    description:
      'A hold transaction representing reserved funds on a financial account. Holds move funds from available to pending balance in anticipation of future payments. They can be resolved via settlement (linked to payment), manual release, or expiration.',
  },
)

export const HoldsResponseSchema = t.Object(
  { data: t.Array(HoldTransactionSchema), has_more: t.Boolean() },
  { title: 'Holds Response', description: 'Paginated response containing hold transactions' },
)

export const CreateHoldRequestSchema = t.Object(
  {
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Amount to hold in cents',
    }),
    memo: t.Optional(
      t.Union([t.String({ maxLength: 512, description: 'Reason for the hold' }), t.Null()]),
    ),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Customer-provided token for idempotency. Becomes the hold token.',
      }),
    ),
    expiration_datetime: t.Optional(t.Date({ description: 'When the hold should auto-expire' })),
    user_defined_id: t.Optional(t.String({ description: 'User-provided identifier for the hold' })),
  },
  {
    title: 'Create Hold Request',
    description: 'Request to create a new hold on a financial account',
  },
)

export const VoidHoldRequestSchema = t.Object(
  {
    memo: t.Optional(
      t.Union([t.String({ maxLength: 512, description: 'Reason for voiding the hold' }), t.Null()]),
    ),
  },
  { title: 'Void Hold Request', description: 'Request to void an active hold' },
)

export const PaymentDetailsSchema = t.Object(
  {},
  { additionalProperties: false, title: 'Payment Details', description: 'Breakdown of payments' },
)

export const DebitDetailsSchema = t.Object(
  {},
  { additionalProperties: false, title: 'Debit Details', description: 'Breakdown of debits' },
)

export const CreditDetailsSchema = t.Object(
  {},
  { additionalProperties: false, title: 'Credit Details', description: 'Breakdown of credits' },
)

export const StatementTotalsSchema = t.Object(
  {
    payments: t.Integer({
      maximum: 9007199254740991,
      description: 'Any funds transfers which affective the balance in cents',
    }),
    payment_details: t.Optional(t.Union([t.Null(), PaymentDetailsSchema])),
    purchases: t.Integer({
      maximum: 9007199254740991,
      description: 'Net card transaction volume less any cash advances in cents',
    }),
    fees: t.Integer({
      maximum: 9007199254740991,
      description: 'Volume of debit management operation transactions less any interest in cents',
    }),
    debits: t.Integer({
      maximum: 9007199254740991,
      description: 'Volume of debit management operation transactions less any interest in cents',
    }),
    debit_details: t.Optional(t.Union([t.Null(), DebitDetailsSchema])),
    credits: t.Integer({
      maximum: 9007199254740991,
      description:
        'Volume of credit management operation transactions less any balance transfers in cents',
    }),
    credit_details: t.Optional(t.Union([t.Null(), CreditDetailsSchema])),
    interest: t.Integer({ maximum: 9007199254740991, description: 'Interest accrued in cents' }),
    cash_advances: t.Integer({
      maximum: 9007199254740991,
      description: 'ATM and cashback transactions in cents',
    }),
    balance_transfers: t.Integer({
      maximum: 9007199254740991,
      description: 'Opening balance transferred from previous account in cents',
    }),
  },
  { title: 'Statement Totals' },
)

export const PeriodStateSchema = t.UnionEnum(['STANDARD', 'PROMO', 'PENALTY'], {
  title: 'Period State',
  default: undefined,
})

export const FinancialAccountStateSchema = t.Object(
  {
    status: FinancialAccountStatusSchema,
    substatus: t.Optional(t.Union([FinancialAccountSubstatusSchema, t.Null()])),
  },
  {
    title: 'Financial Account State',
    description: 'Information about the financial account state',
  },
)

export const AccountStandingSchema = t.Object(
  {
    period_state: PeriodStateSchema,
    period_number: t.Integer({
      maximum: 9007199254740991,
      description: 'Current overall period number',
    }),
    consecutive_minimum_payments_made: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of consecutive minimum payments made',
    }),
    consecutive_minimum_payments_missed: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of consecutive minimum payments missed',
    }),
    consecutive_full_payments_made: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of consecutive full payments made',
    }),
    days_past_due: t.Integer({ maximum: 9007199254740991, description: 'Number of days past due' }),
    has_grace: t.Boolean({ description: 'Whether the account currently has grace or not' }),
    financial_account_state: FinancialAccountStateSchema,
  },
  { title: 'Account Standing' },
)

export const AmountDueSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Payment due at the end of the billing period in cents, excluding any past due amount. A positive amount indicates something is owed. A negative amount indicates a net credit. The minimum payment for the statement is the sum of `amount` and `past_due`. If auto-collections are enabled, this sum is the amount that will be requested on the payment due date',
    }),
    past_due: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount past due for statement in cents',
    }),
  },
  { title: 'Amount Due' },
)

export const PayoffDetailsSchema = t.Object(
  {
    minimum_payment_months: t.String({
      description:
        'The number of months it would take to pay off the balance in full by only paying the minimum payment. "NA" will signal negative or zero amortization',
    }),
    minimum_payment_total: t.String({
      description:
        'The sum of all interest and principal paid, in cents, when only paying minimum monthly payment. "NA" will signal negative or zero amortization',
    }),
    payoff_period_length_months: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Number of months to full pay off' }),
      t.Null(),
    ]),
    payoff_period_monthly_payment_amount: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The amount needed to be paid, in cents, each month in order to pay off current balance in the payoff period',
      }),
      t.Null(),
    ]),
    payoff_period_payment_total: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The sum of all interest and principal paid, in cents, when paying off in the payoff period',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Payoff Details',
    description: 'Details on number and size of payments to pay off balance',
  },
)

export const InterestCalculationMethodSchema = t.UnionEnum(['DAILY', 'AVERAGE_DAILY'], {
  title: 'Interest Calculation method',
  default: undefined,
})

export const CategoryDetailsSchema = t.Object(
  { purchases: t.String(), cash_advances: t.String(), balance_transfers: t.String() },
  { title: 'Category Details' },
)

export const InterestDetailsSchema = t.Object(
  {
    prime_rate: t.Union([t.String(), t.Null()]),
    interest_calculation_method: InterestCalculationMethodSchema,
    effective_apr: CategoryDetailsSchema,
    interest_for_period: CategoryDetailsSchema,
    daily_balance_amounts: CategoryDetailsSchema,
    minimum_interest_charged: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    ),
    actual_interest_charged: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  },
  { title: 'Interest Details' },
)

export const StatementTypeSchema = t.UnionEnum(['INITIAL', 'PERIOD_END', 'FINAL'], {
  title: 'Statement Type',
  default: undefined,
})

export const StatementResponseSchema = t.Object(
  {
    token: t.String({
      title: 'Statement Token',
      description: 'Globally unique identifier for a statement',
    }),
    financial_account_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a financial account',
    }),
    statement_start_date: t.Date({ description: 'Date when the billing period began' }),
    statement_end_date: t.Date({ description: 'Date when the billing period ended' }),
    next_statement_end_date: t.Optional(
      t.Union([t.Date({ description: 'Date when the next billing period will end' }), t.Null()]),
    ),
    payment_due_date: t.Union([t.Null(), t.Date({ description: 'Date when the payment is due' })]),
    next_payment_due_date: t.Optional(
      t.Union([t.Date({ description: 'Date when the next payment is due' }), t.Null()]),
    ),
    days_in_billing_cycle: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of days in the billing cycle',
    }),
    credit_limit: t.Integer({
      maximum: 9007199254740991,
      description: 'This is the maximum credit balance extended by the lender in cents',
    }),
    available_credit: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount of credit available to spend in cents',
    }),
    starting_balance: t.Integer({
      maximum: 9007199254740991,
      description: 'Balance at the start of the billing period',
    }),
    ending_balance: t.Integer({
      maximum: 9007199254740991,
      description:
        'Balance at the end of the billing period. For charge cards, this should be the same at the statement amount due in cents',
    }),
    period_totals: StatementTotalsSchema,
    ytd_totals: StatementTotalsSchema,
    statement_totals: t.Optional(StatementTotalsSchema),
    created: t.Date({ description: 'Timestamp of when the statement was created' }),
    updated: t.Date({ description: 'Timestamp of when the statement was updated' }),
    credit_product_token: t.Union([t.Null(), t.String()], {
      description: 'Globally unique identifier for a credit product',
    }),
    account_standing: AccountStandingSchema,
    amount_due: AmountDueSchema,
    payoff_details: t.Optional(t.Union([t.Null(), PayoffDetailsSchema])),
    interest_details: t.Optional(t.Union([t.Null(), InterestDetailsSchema])),
    statement_type: StatementTypeSchema,
  },
  { title: 'Statement Response' },
)

export const StatementsResponseSchema = t.Object(
  { data: t.Array(StatementResponseSchema), has_more: t.Boolean() },
  { title: 'Statements Response' },
)

export const TransactionCategorySchema = t.UnionEnum(
  [
    'ACH',
    'WIRE',
    'STABLECOIN',
    'INTRA_BANK',
    'BALANCE_OR_FUNDING',
    'FEE',
    'REWARD',
    'ADJUSTMENT',
    'DERECOGNITION',
    'DISPUTE',
    'CARD',
    'EXTERNAL_ACH',
    'EXTERNAL_CHECK',
    'EXTERNAL_FEDNOW',
    'EXTERNAL_RTP',
    'EXTERNAL_STABLECOIN',
    'EXTERNAL_TRANSFER',
    'EXTERNAL_WIRE',
    'MANAGEMENT_ADJUSTMENT',
    'MANAGEMENT_DISPUTE',
    'MANAGEMENT_FEE',
    'MANAGEMENT_REWARD',
    'MANAGEMENT_DISBURSEMENT',
    'HOLD',
    'PROGRAM_FUNDING',
    'PROGRAM_TRANSFER',
  ],
  {
    title: 'Transaction Category',
    description:
      'Note: Inbound wire transfers are coming soon (availability varies by partner bank). The WIRE category is a preview. To learn more, contact your customer success manager.',
    default: undefined,
  },
)

export const StatementLineItemResponseSchema = t.Object(
  {
    token: t.String({ description: 'Globally unique identifier for a Statement Line Item' }),
    financial_account_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a financial account',
    }),
    card_token: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Globally unique identifier for a card' }),
        t.Null(),
      ]),
    ),
    financial_transaction_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a financial transaction',
    }),
    financial_transaction_event_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a financial transaction event',
    }),
    category: TransactionCategorySchema,
    event_type: FinancialEventTypeSchema,
    event_subtype: t.Optional(
      t.Union([
        t.String({ description: 'Subtype of the event that generated the line items' }),
        t.Null(),
      ]),
    ),
    loan_tape_date: t.Optional(
      t.Union([
        t.Date({ description: 'Date of the loan tape that generated this line item' }),
        t.Null(),
      ]),
    ),
    effective_date: t.Date({
      description: 'Date that the transaction effected the account balance',
    }),
    descriptor: t.Optional(t.String()),
    amount: t.Integer({ maximum: 9007199254740991, description: 'Transaction amount in cents' }),
    currency: t.String({
      description:
        '3-character alphabetic ISO 4217 code for the settling currency of the transaction',
    }),
    created: t.Date({ description: 'Timestamp of when the line item was generated' }),
  },
  { title: 'Statement Line Item Response' },
)

export const StatementLineItemsResponseSchema = t.Object(
  { data: t.Array(StatementLineItemResponseSchema), has_more: t.Boolean() },
  { title: 'Statement Line Items Response' },
)

export const CategoryBalancesSchema = t.Object(
  {
    interest: t.Integer({ maximum: 9007199254740991 }),
    principal: t.Integer({ maximum: 9007199254740991 }),
    fees: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'Category Balances' },
)

export const BalancesSchema = t.Object(
  {
    past_due: CategoryBalancesSchema,
    due: CategoryBalancesSchema,
    past_statements_due: CategoryBalancesSchema,
    next_statement_due: CategoryBalancesSchema,
    installments: t.Optional(
      t.Union([t.Null(), CategoryBalancesSchema], {
        description: 'Amounts converted into installment plans',
      }),
    ),
  },
  { title: 'Balances' },
)

export const PaymentAllocationSchema = t.Object(
  {
    interest: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount allocated to interest in cents',
    }),
    principal: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount allocated to principal in cents',
    }),
    fees: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount allocated to fees in cents',
    }),
    interest_details: t.Union([t.Null(), CategoryDetailsSchema]),
    principal_details: t.Union([t.Null(), CategoryDetailsSchema]),
    fee_details: t.Union([t.Null(), CategoryDetailsSchema]),
  },
  { title: 'Payment Allocation' },
)

export const BalanceDetailsSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991 }),
    remaining: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'Balance Details' },
)

export const LoanTapeResponseSchema = t.Object(
  {
    token: t.String({
      title: 'Loan Tape Token',
      description: 'Globally unique identifier for a loan tape',
    }),
    financial_account_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a financial account',
    }),
    date: t.Date({ description: 'Date of transactions that this loan tape covers' }),
    day_of_period: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Day of the billing period that this loan tape covers, starting at 1',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    created: t.Date({ description: 'Timestamp of when the loan tape was created' }),
    updated: t.Date({ description: 'Timestamp of when the loan tape was updated' }),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Version number of the loan tape. This starts at 1',
    }),
    ytd_totals: StatementTotalsSchema,
    period_totals: StatementTotalsSchema,
    day_totals: StatementTotalsSchema,
    balances: BalancesSchema,
    starting_balance: t.Integer({
      maximum: 9007199254740991,
      description: 'Balance at the start of the day',
    }),
    ending_balance: t.Integer({
      maximum: 9007199254740991,
      description: 'Balance at the end of the day',
    }),
    credit_limit: t.Integer({
      maximum: 9007199254740991,
      description:
        'For prepay accounts, this is the minimum prepay balance that must be maintained. For charge card accounts, this is the maximum credit balance extended by a lender',
    }),
    available_credit: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount of credit available to spend in cents',
    }),
    excess_credits: t.Integer({
      maximum: 9007199254740991,
      description:
        'Excess credits in the form of provisional credits, payments, or purchase refunds. If positive, the account is in net credit state with no outstanding balances. An overpayment could land an account in this state',
    }),
    account_standing: AccountStandingSchema,
    credit_product_token: t.String({
      description: 'Globally unique identifier for a credit product',
    }),
    tier: t.Optional(
      t.Union([
        t.String({ description: 'Interest tier to which this account belongs to' }),
        t.Null(),
      ]),
    ),
    payment_allocation: PaymentAllocationSchema,
    payment_only_allocation: t.Union([t.Null(), PaymentAllocationSchema], {
      description: 'Allocation of payments only, excluding credits',
    }),
    minimum_payment_balance: BalanceDetailsSchema,
    previous_statement_balance: BalanceDetailsSchema,
    interest_details: t.Union([t.Null(), InterestDetailsSchema]),
  },
  { title: 'Loan Tape Response' },
)

export const LoanTapesResponseSchema = t.Object(
  { data: t.Array(LoanTapeResponseSchema), has_more: t.Boolean() },
  { title: 'Loan Tapes Response' },
)

export const LoanTapeRebuildConfigurationSchema = t.Object(
  {
    rebuild_needed: t.Boolean({
      description: "Whether the account's loan tapes need to be rebuilt or not",
    }),
    rebuild_from: t.Optional(
      t.Date({
        description: 'Date from which to start rebuilding from if the account requires a rebuild',
      }),
    ),
    last_rebuild: t.Optional(
      t.Date({ description: "The date for which the account's loan tapes were last rebuilt" }),
    ),
  },
  {
    title: 'Loan Tape Rebuild Configuration',
    description: 'Configuration for building loan tapes',
  },
)

export const LoanTapeConfigurationSchema = t.Object(
  {
    instance_token: t.String({ format: 'uuid' }),
    financial_account_token: t.String({ format: 'uuid' }),
    credit_product_token: t.Optional(t.String()),
    loan_tape_rebuild_configuration: t.Optional(LoanTapeRebuildConfigurationSchema),
    tier_schedule_changed_at: t.Optional(t.Date()),
    created_at: t.Date(),
    updated_at: t.Date(),
  },
  { title: 'Loan Tape Configuration', description: 'Configuration for loan tapes' },
)

export const InstallmentPlanStateSchema = t.UnionEnum(
  ['PENDING', 'ACTIVE', 'REBUILD_IN_PROGRESS', 'FULLY_PAID', 'CANCELLED'],
  {
    title: 'Installment Plan State',
    description:
      'State of the installment plan. A plan is REBUILD_IN_PROGRESS while its loan tapes are being rebuilt, during which its payment totals are being recomputed and should not be treated as final',
    default: undefined,
  },
)

export const InstallmentPlanSourceSchema = t.UnionEnum(['UNPAID_BALANCE', 'TRANSACTION'], {
  title: 'Installment Plan Source',
  default: undefined,
})

export const TransactionCategoryBalancesSchema = t.Object(
  {
    purchases: CategoryBalancesSchema,
    cash_advances: CategoryBalancesSchema,
    balance_transfers: CategoryBalancesSchema,
  },
  { title: 'Transaction Category Balances' },
)

export const InstallmentPaymentSchema = t.Object(
  {
    date: t.Date({ description: 'Date the payment was applied to the installment' }),
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount applied to the installment in cents',
    }),
    amount_details: TransactionCategoryBalancesSchema,
    is_adjustment: t.Optional(
      t.Boolean({
        description:
          'True when the source of the payment is an adjustment of an underlying account or transaction',
      }),
    ),
  },
  { title: 'Installment Payment' },
)

export const InstallmentSchema = t.Object(
  {
    installment_num: t.Integer({
      maximum: 9007199254740991,
      description: 'Position of this installment within the plan, starting at 0',
    }),
    due_date: t.Date({
      description: 'Date the installment is scheduled to be assessed onto the account',
    }),
    payment_due_date: t.Date({
      description: 'Date the installment must be paid by before it is considered past due',
    }),
    date_assessed: t.Union([
      t.Date({
        description:
          'Date the installment was actually assessed onto the account, or null if it has not been assessed yet',
      }),
      t.Null(),
    ]),
    amount_due: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount the installment was opened for in cents',
    }),
    amount_due_details: TransactionCategoryBalancesSchema,
    amount_paid: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount paid towards the installment in cents',
    }),
    amount_paid_details: TransactionCategoryBalancesSchema,
    amount_outstanding: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount still owed on the installment in cents',
    }),
    amount_outstanding_details: TransactionCategoryBalancesSchema,
    payments: t.Array(InstallmentPaymentSchema, {
      description: 'Payments applied to this installment, oldest first',
    }),
    installment_adjustment: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount from installment_plan_adjustment credited to this installment',
      }),
    ),
  },
  { title: 'Installment' },
)

export const InstallmentPlanResponseSchema = t.Object(
  {
    token: t.String({
      title: 'Installment Plan Token',
      description: 'Globally unique identifier for an installment plan',
    }),
    financial_account_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a financial account',
    }),
    num_installments: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of installments the plan is broken into',
    }),
    principal_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Balance the plan was opened on in cents, excluding the enrollment fee',
    }),
    fee_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Enrollment fee charged when the plan was created in cents',
    }),
    installment_plan_total: t.Integer({
      maximum: 9007199254740991,
      description: 'Total owed on the plan in cents, the principal amount plus the enrollment fee',
    }),
    total_paid: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount paid towards the plan to date in cents',
    }),
    installments_paid: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of installments that have been paid off',
    }),
    installments_outstanding: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of installments that still carry a balance',
    }),
    state: InstallmentPlanStateSchema,
    start_date: t.Date({ description: 'Date the plan was created' }),
    closed_at: t.Union([
      t.Date({
        description: 'Date the plan was paid off or cancelled, or null while it is still open',
      }),
      t.Null(),
    ]),
    source_type: InstallmentPlanSourceSchema,
    source_id: t.String({
      description:
        'Identifier of the record the plan was opened from, such as the closing statement for an unpaid balance',
    }),
    source_amounts: t.Union([t.Null(), TransactionCategoryBalancesSchema], {
      description:
        'Balance the plan was opened on, broken out by category, or null if it was not recorded',
    }),
    created: t.Date({ description: 'Timestamp of when the installment plan was created' }),
    updated: t.Date({ description: 'Timestamp of when the installment plan was updated' }),
    installments: t.Array(InstallmentSchema, {
      description: 'Installments that make up the plan, oldest first',
    }),
    installment_plan_adjustment: t.Integer({
      maximum: 9007199254740991,
      description:
        'Amount credited to this plan after the plan was recalculated. The plan amount is not changed, and this credit reduces the amount owed',
    }),
  },
  { title: 'Installment Plan Response' },
)

export const InstallmentPlansResponseSchema = t.Object(
  { data: t.Array(InstallmentPlanResponseSchema), has_more: t.Boolean() },
  { title: 'Installment Plans Response' },
)

export const InstallmentPlanStatementInstallmentSchema = t.Object(
  {
    installment_num: t.Integer({
      maximum: 9007199254740991,
      description: 'Position of this installment within the plan, starting at 0',
    }),
    due_date: t.Date({
      description: 'Date the installment is scheduled to be assessed onto the account',
    }),
    payment_due_date: t.Date({
      description: 'Date the installment must be paid by before it is considered past due',
    }),
    date_assessed: t.Union([
      t.Date({
        description:
          'Date the installment was actually assessed onto the account, or null if it had not been assessed as of this statement',
      }),
      t.Null(),
    ]),
    amount_due: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount the installment was opened for in cents',
    }),
    amount_due_details: TransactionCategoryBalancesSchema,
    amount_paid: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount paid towards the installment in cents',
    }),
    amount_paid_details: TransactionCategoryBalancesSchema,
    amount_outstanding: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount still owed on the installment in cents',
    }),
    amount_outstanding_details: TransactionCategoryBalancesSchema,
    payments: t.Array(InstallmentPaymentSchema, {
      description: 'Payments applied to this installment, oldest first',
    }),
    installment_adjustment: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount from installment_plan_adjustment credited to this installment as of this statement',
      }),
    ),
  },
  {
    title: 'Installment Plan Statement Installment',
    description: 'One installment of a plan as of the statement',
  },
)

export const InstallmentPlanStatementResponseSchema = t.Object(
  {
    token: t.String({
      title: 'Token',
      description:
        'Globally unique identifier for this snapshot, which is the token of the statement it is attached to. A plan is snapshotted at most once per statement, so the statement identifies the snapshot within the plan. Pass it as a pagination cursor',
    }),
    installment_plan_token: t.String({
      title: 'Installment Plan Token',
      description: 'Globally unique identifier for the installment plan this snapshot is of',
    }),
    num_installments: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of installments the plan is broken into',
    }),
    principal_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Balance the plan was opened on in cents, excluding the enrollment fee',
    }),
    fee_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Enrollment fee charged when the plan was created in cents',
    }),
    installment_plan_total: t.Integer({
      maximum: 9007199254740991,
      description: 'Total owed on the plan in cents, the principal amount plus the enrollment fee',
    }),
    total_paid: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount paid towards the plan as of this statement in cents',
    }),
    installments_paid: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of installments that had been paid off as of this statement',
    }),
    installments_outstanding: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of installments that still carried a balance as of this statement',
    }),
    state: InstallmentPlanStateSchema,
    start_date: t.Date({ description: 'Date the plan was created' }),
    closed_at: t.Union([
      t.Date({
        description:
          'Date the plan was paid off or cancelled, or null if it was still open as of this statement',
      }),
      t.Null(),
    ]),
    source_type: InstallmentPlanSourceSchema,
    source_id: t.String({
      description:
        'Identifier of the record the plan was opened from, such as the closing statement for an unpaid balance',
    }),
    source_amounts: t.Union([t.Null(), TransactionCategoryBalancesSchema], {
      description:
        'Balance the plan was opened on, broken out by category, or null if it was not recorded',
    }),
    created: t.Date({ description: 'Timestamp of when the installment plan was created' }),
    updated: t.Date({
      description: 'Timestamp of when the installment plan was last updated as of this statement',
    }),
    installments: t.Array(InstallmentPlanStatementInstallmentSchema, {
      description: 'Installments that make up the plan, oldest first',
    }),
    installment_plan_adjustment: t.Integer({
      maximum: 9007199254740991,
      description:
        'Amount credited to this plan after the plan was recalculated, as of this statement. The plan amount is not changed, and this credit reduces the amount owed',
    }),
  },
  {
    title: 'Installment Plan Statement Response',
    description:
      'An immutable snapshot of an installment plan as of the statement it is attached to. Lithic cuts one per open plan when a statement is generated and never reissues it',
  },
)

export const InstallmentPlanStatementsResponseSchema = t.Object(
  { data: t.Array(InstallmentPlanStatementResponseSchema), has_more: t.Boolean() },
  { title: 'Installment Plan Statements Response' },
)

export const CategoryTierSchema = t.Object(
  {
    rate: t.Optional(
      t.String({ description: "Interest rate for this category, e.g. '0.0525' for 5.25%" }),
    ),
    cap_rate: t.Optional(
      t.String({ description: "Maximum interest rate for this category, e.g. '0.0525' for 5.25%" }),
    ),
  },
  { title: 'Category Tier', description: 'Rate and rate cap for interest on a category' },
)

export const TierScheduleEntrySchema = t.Object(
  {
    tier_name: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of a tier contained in the credit product. Mutually exclusive with tier_rates',
        }),
        t.Null(),
      ]),
    ),
    effective_date: t.Date({
      description: 'Date the tier should be effective in YYYY-MM-DD format',
    }),
    tier_rates: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'Custom rates per category.  Mutually exclusive with tier_name' },
        ),
        t.Null(),
      ]),
    ),
    penalty_rates: t.Optional(
      t.Union([t.Object({}, { description: 'Custom rates per category for penalties' }), t.Null()]),
    ),
    credit_product_token: t.String({
      description: 'Globally unique identifier for a credit product',
    }),
  },
  { title: 'Tier Schedule Entry', description: 'Entry in the Tier Schedule of an account' },
)

export const TierScheduleResponseSchema = t.Object(
  { data: t.Array(TierScheduleEntrySchema), has_more: t.Boolean() },
  {
    title: 'Tier Schedule Response',
    description:
      'Tier Schedule of the given account.  Only applicable for credit products with v2 configuration',
  },
)

export const UpdateTierScheduleEntryRequestSchema = t.Object(
  {
    tier_name: t.Optional(
      t.Union([
        t.String({
          description:
            'Name of a tier contained in the credit product. Mutually exclusive with tier_rates',
        }),
        t.Null(),
      ]),
    ),
    tier_rates: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'Custom rates per category.  Mutually exclusive with tier_name' },
        ),
        t.Null(),
      ]),
    ),
    penalty_rates: t.Optional(
      t.Union([t.Object({}, { description: 'Custom rates per category for penalties' }), t.Null()]),
    ),
  },
  {
    title: 'Update Tier Schedule Entry Request',
    description: 'Entry in the Tier Schedule of an account',
  },
)

export const UpdateFinancialAccountSubstatusSchema = t.UnionEnum(
  [
    'CHARGED_OFF_FRAUD',
    'END_USER_REQUEST',
    'BANK_REQUEST',
    'CHARGED_OFF_DELINQUENT',
    'INTEREST_AND_FEES_PAUSED',
    'DELINQUENT',
  ],
  {
    title: 'Update Financial Account Substatus',
    description: 'Substatus for the financial account',
    default: undefined,
  },
)

export const UpdateFinancialAccountStatusRequestSchema = t.Object(
  {
    status: FinancialAccountStatusSchema,
    substatus: t.Union([t.Null(), UpdateFinancialAccountSubstatusSchema]),
    user_defined_status: t.Optional(
      t.String({
        pattern: '^[A-Z0-9_ ]*$',
        maxLength: 100,
        description: 'User-defined status for the financial account',
      }),
    ),
  },
  {
    examples: [{ status: 'CLOSED', substatus: 'END_USER_REQUEST' }],
    title: 'Update financial account status request',
  },
)

export const TransactionStatusSchema = t.UnionEnum(
  ['PENDING', 'SETTLED', 'DECLINED', 'REVERSED', 'CANCELED', 'RETURNED'],
  { title: 'Transaction Status', default: undefined },
)

export const BaseTransactionSchema = t.Intersect(
  [BaseTransactionFieldsSchema, t.Object({ status: TransactionStatusSchema })],
  {
    title: 'base_transaction',
    description:
      'Base class for transaction types in the ledger service that use the shared ledger status vocabulary. Families with their own status enum reference `base_transaction_fields.yaml` directly',
  },
)

export const FinancialTransactionSchema = t.Intersect(
  [
    BaseTransactionSchema,
    t.Object({
      family: t.Literal('INTERNAL', { description: 'INTERNAL - Financial Transaction' }),
      category: TransactionCategorySchema,
      result: TransactionResultSchema,
      currency: t.String({
        example: 'USD',
        description: 'Currency of the transaction, represented in ISO 4217 format',
      }),
      settled_amount: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Settled amount in cents',
      }),
      pending_amount: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'Pending amount in cents',
      }),
      events: t.Array(FinancialEventSchema, { description: 'List of transaction events' }),
      descriptor: t.String({ description: 'Transaction descriptor' }),
      financial_account_token: t.String({
        format: 'uuid',
        example: '0cc87075-57cf-4607-8722-f42e2cb2c0cd',
        description: 'Financial account token associated with the transaction',
      }),
    }),
  ],
  {
    title: 'Financial Transaction',
    description: 'Financial transaction with inheritance from unified base transaction',
  },
)

export const BookTransferCategorySchema = t.UnionEnum(
  [
    'ADJUSTMENT',
    'BALANCE_OR_FUNDING',
    'DERECOGNITION',
    'DISPUTE',
    'FEE',
    'INTERNAL',
    'REWARD',
    'PROGRAM_FUNDING',
    'PROGRAM_TRANSFER',
    'TRANSFER',
  ],
  { title: 'Book Transfer Category', default: undefined },
)

export const BookTransferTypeSchema = t.UnionEnum(
  [
    'ATM_BALANCE_INQUIRY',
    'ATM_WITHDRAWAL',
    'ATM_DECLINE',
    'INTERNATIONAL_ATM_WITHDRAWAL',
    'INACTIVITY',
    'STATEMENT',
    'MONTHLY',
    'QUARTERLY',
    'ANNUAL',
    'CUSTOMER_SERVICE',
    'ACCOUNT_MAINTENANCE',
    'ACCOUNT_ACTIVATION',
    'ACCOUNT_CLOSURE',
    'CARD_REPLACEMENT',
    'CARD_DELIVERY',
    'CARD_CREATE',
    'CURRENCY_CONVERSION',
    'INTEREST',
    'LATE_PAYMENT',
    'BILL_PAYMENT',
    'PAYMENT_FEE',
    'CASH_BACK',
    'ACCOUNT_TO_ACCOUNT',
    'CARD_TO_CARD',
    'DISBURSE',
    'BILLING_ERROR',
    'LOSS_WRITE_OFF',
    'EXPIRED_CARD',
    'EARLY_DERECOGNITION',
    'ESCHEATMENT',
    'INACTIVITY_FEE_DOWN',
    'PROVISIONAL_CREDIT',
    'DISPUTE_WON',
    'SERVICE',
    'TRANSFER',
    'COLLECTION',
    'LITHIC_PROGRAM_TRANSFER',
    'BANK_PROGRAM_TRANSFER',
    'INSTANCE_TO_INSTANCE',
  ],
  { title: 'Book Transfer Type', description: 'Type of the book transfer', default: undefined },
)

export const BookTransferDetailedResultsSchema = t.UnionEnum(['APPROVED', 'FUNDS_INSUFFICIENT'], {
  title: 'Book Transfer Detailed Results',
  default: undefined,
})

export const BookTransferEventSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Amount of the financial event that has been settled in the currency's smallest unit (e.g., cents).",
    }),
    type: BookTransferTypeSchema,
    result: t.UnionEnum(['APPROVED', 'DECLINED'], {
      description:
        'APPROVED financial events were successful while DECLINED financial events were declined by user, Lithic, or the network.',
      default: undefined,
    }),
    created: t.Date({
      description: 'Date and time when the financial event occurred. UTC time zone.',
    }),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
    subtype: t.String({
      description: 'The program specific subtype code for the specified category/type.',
    }),
    memo: t.String({ description: 'Memo for the transfer.' }),
    detailed_results: t.Array(BookTransferDetailedResultsSchema),
  },
  { title: 'Book Transfer Event', description: 'Book transfer Event' },
)

export const TransactionSeriesSchema = t.Object(
  {
    type: t.String({ example: 'FEE' }),
    related_transaction_token: t.Union([
      t.String({ format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' }),
      t.Null(),
    ]),
    related_transaction_event_token: t.Union([
      t.String({ format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' }),
      t.Null(),
    ]),
  },
  { title: 'Transaction Series' },
)

export const ExternalResourceTypeSchema = t.UnionEnum(
  ['STATEMENT', 'COLLECTION', 'DISPUTE', 'UNKNOWN'],
  {
    title: 'ExternalResourceType',
    description: 'Type of external resource associated with the management operation',
    default: undefined,
  },
)

export const ExternalResourceSchema = t.Object(
  {
    external_resource_type: ExternalResourceTypeSchema,
    external_resource_token: t.String({ description: 'Token identifying the external resource' }),
    external_resource_sub_token: t.Optional(
      t.String({ description: 'Token identifying the external resource sub-resource' }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ExternalResource',
    description: 'External resource associated with the management operation',
  },
)

export const BookTransferTransactionSchema = t.Intersect(
  [
    BaseTransactionSchema,
    t.Object({
      family: t.Literal('TRANSFER', { description: 'TRANSFER - Book Transfer Transaction' }),
      result: TransactionResultSchema,
      category: BookTransferCategorySchema,
      currency: t.String({
        example: 'USD',
        description:
          '3-character alphabetic ISO 4217 code for the settling currency of the transaction',
      }),
      settled_amount: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description:
          "Amount of the transaction that has been settled in the currency's smallest unit (e.g., cents)",
      }),
      pending_amount: t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description:
          "Pending amount of the transaction in the currency's smallest unit (e.g., cents), including any acquirer fees.\n\nThe value of this field will go to zero over time once the financial transaction is settled.\n",
      }),
      events: t.Array(BookTransferEventSchema, {
        description: 'A list of all financial events that have modified this transfer',
      }),
      from_financial_account_token: t.String({
        format: 'uuid',
        description:
          "Globally unique identifier for the financial account or card that will send the funds. Accepted type dependent on the program's use case",
      }),
      to_financial_account_token: t.String({
        format: 'uuid',
        description:
          "Globally unique identifier for the financial account or card that will receive the funds. Accepted type dependent on the program's use case",
      }),
      external_id: t.Optional(
        t.Union([t.String(), t.Null()], { description: 'External ID defined by the customer' }),
      ),
      transaction_series: t.Optional(
        t.Union([TransactionSeriesSchema, t.Null()], {
          description: 'A series of transactions that are grouped together',
        }),
      ),
      external_resource: t.Optional(
        t.Union([ExternalResourceSchema, t.Null()], {
          description: 'An external resource associated with the transfer',
        }),
      ),
    }),
  ],
  { title: 'Book Transfer Transaction', description: 'Book transfer transaction' },
)

export const CurrencySchema = t.String({
  example: 'USD',
  title: 'Currency',
  description: '3-character alphabetic ISO 4217 currency',
})

export const TransactionAmountsSchema = t.Object(
  {
    cardholder: t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        example: -1000,
        description:
          'The estimated settled amount of the transaction in the cardholder billing currency.',
      }),
      conversion_rate: t.String({
        example: '1.000000',
        description:
          'The exchange rate used to convert the merchant amount to the cardholder billing amount.',
      }),
      currency: CurrencySchema,
    }),
    hold: t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'The pending amount of the transaction in the anticipated settlement currency.',
      }),
      currency: CurrencySchema,
    }),
    merchant: t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        example: -1000,
        description: 'The settled amount of the transaction in the merchant currency.',
      }),
      currency: CurrencySchema,
    }),
    settlement: t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        example: -1000,
        description: 'The settled amount of the transaction in the settlement currency.',
      }),
      currency: CurrencySchema,
    }),
  },
  { title: 'Transaction Amounts' },
)

export const AvsSchema = t.Object(
  {
    address: t.String({ description: 'Cardholder address' }),
    zipcode: t.String({ description: 'Cardholder ZIP code' }),
  },
  { title: 'Address Verification Service' },
)

export const CardholderAuthenticationSchema = t.Object(
  {
    authentication_result: t.UnionEnum(['ATTEMPTS', 'DECLINE', 'NONE', 'SUCCESS'], {
      example: 'SUCCESS',
      description: 'Indicates the outcome of the 3DS authentication process.',
      default: undefined,
    }),
    authentication_method: t.UnionEnum(['FRICTIONLESS', 'CHALLENGE', 'NONE'], {
      example: 'FRICTIONLESS',
      description: 'Indicates the method used to authenticate the cardholder.',
      default: undefined,
    }),
    decision_made_by: t.UnionEnum(
      [
        'CUSTOMER_RULES',
        'CUSTOMER_ENDPOINT',
        'LITHIC_DEFAULT',
        'LITHIC_RULES',
        'NETWORK',
        'UNKNOWN',
      ],
      {
        example: 'LITHIC_RULES',
        description: 'Indicates which party made the 3DS authentication decision.',
        default: undefined,
      },
    ),
    liability_shift: t.UnionEnum(['3DS_AUTHENTICATED', 'TOKEN_AUTHENTICATED', 'NONE'], {
      example: '3DS_AUTHENTICATED',
      description:
        'Indicates whether chargeback liability shift applies to the transaction. Possible enum values:\n  * `3DS_AUTHENTICATED`: The transaction was fully authenticated through a 3-D Secure flow, chargeback liability shift applies.\n  * `NONE`: Chargeback liability shift has not shifted to the issuer, i.e. the merchant is liable.\n  * `TOKEN_AUTHENTICATED`: The transaction was a tokenized payment with validated cryptography, possibly recurring. Chargeback liability shift to the issuer applies.\n',
      default: undefined,
    }),
    three_ds_authentication_token: t.Union([
      t.Null(),
      t.String({
        format: 'uuid',
        example: 'a6e372d0-b40a-43eb-b0d1-4e1aebef5875',
        description:
          'Unique identifier you can use to match a given 3DS authentication (available via the three_ds_authentication.created event webhook) and the transaction. Note that in cases where liability shift does not occur, this token is matched to the transaction on a best-effort basis.',
      }),
    ]),
  },
  { title: 'Cardholder Authentication' },
)

export const AccountTypeSchema = t.Union([
  t.Union(
    [
      t.Literal('DEFAULT'),
      t.Literal('CHECKING'),
      t.Literal('SAVINGS'),
      t.Literal('CREDIT_CARD'),
      t.Null(),
    ],
    {
      title: 'Account Type',
      description:
        'The selected account type for applicable ATM transactions such as cash withdrawals, deposits, or balance inquiries.',
    },
  ),
  t.Null(),
])

export const TransactionEventAmountsSchema = t.Object(
  {
    cardholder: t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Amount of the event in the cardholder billing currency.',
      }),
      conversion_rate: t.String({
        example: '1.000000',
        description:
          'Exchange rate used to convert the merchant amount to the cardholder billing amount.',
      }),
      currency: CurrencySchema,
    }),
    merchant: t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Amount of the event in the merchant currency.',
      }),
      currency: CurrencySchema,
    }),
    settlement: t.Union([
      t.Object({
        amount: t.Integer({
          maximum: 9007199254740991,
          example: 1000,
          description:
            'Amount of the event, if it is financial, in the settlement currency. Non-financial events do not contain this amount because they do not move funds.',
        }),
        conversion_rate: t.String({
          example: '1.000000',
          description:
            'Exchange rate used to convert the merchant amount to the settlement amount.',
        }),
        currency: CurrencySchema,
      }),
      t.Null(),
    ]),
  },
  { title: 'Transaction Event Amounts' },
)

export const NetworkInfoSchema = t.Union([t.Null(), t.Object({})], {
  title: 'Network Information',
  description:
    'Information provided by the card network in each event. This includes common identifiers shared between you, Lithic, the card network and in some cases the acquirer. These identifiers often link together events within the same transaction lifecycle and can be used to locate a particular transaction, such as during processing of disputes. Not all fields are available in all events, and the presence of these fields is dependent on the card network and the event type. If the field is populated by the network, we will pass it through as is unless otherwise specified. Please consult the official network documentation for more details about these fields and how to use them.',
})

export const MastercardNetworkSpecificDataSchema = t.Object(
  {
    transaction_type_identifier: t.Union([
      t.Null(),
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'Indicates the type of additional transaction purpose.',
      }),
    ]),
    ecommerce_security_level_indicator: t.Union([
      t.Null(),
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'Indicates the electronic commerce security level and UCAF collection.',
      }),
    ]),
    on_behalf_service_result: t.Union([
      t.Null(),
      t.Array(
        t.Object({
          service: t.String({
            minLength: 2,
            maxLength: 2,
            description: 'Indicates the service performed on the transaction.',
          }),
          result_1: t.String({
            minLength: 1,
            maxLength: 1,
            description: 'Indicates the results of the service processing.',
          }),
          result_2: t.String({
            minLength: 1,
            maxLength: 1,
            description: 'Identifies the results of the service processing.',
          }),
        }),
        {
          maxItems: 10,
          description:
            'The On-behalf Service performed on the transaction and the results. Contains all applicable, on-behalf service results that were performed on a given transaction.',
        },
      ),
    ]),
  },
  { title: 'Mastercard Network Specific Data' },
)

export const VisaNetworkSpecificDataSchema = t.Object(
  {
    business_application_identifier: t.Union([
      t.Null(),
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'Identifies the purpose or category of a transaction, used to classify and process transactions according to Visa’s rules.',
      }),
    ]),
  },
  { title: 'Visa Network Specific Data' },
)

export const NetworkSpecificDataSchema = t.Object(
  { mastercard: MastercardNetworkSpecificDataSchema, visa: VisaNetworkSpecificDataSchema },
  { title: 'Network Specific Data' },
)

export const RuleResultSchema = t.Object(
  {
    auth_rule_token: t.Union([t.Null(), t.String({ format: 'uuid' })], {
      description:
        'The Auth Rule Token associated with the rule from which the decline originated. If this is set to null, then the decline was not associated with a customer-configured Auth Rule. This may happen in cases where a transaction is declined due to a Lithic-configured security or compliance rule, for example.',
    }),
    result: DetailedResultSchema,
    name: t.Union([t.Null(), t.String()], {
      description: 'The name for the rule, if any was configured.',
    }),
    explanation: t.Union([t.Null(), t.String()], {
      description: "A human-readable explanation outlining the motivation for the rule's decline.",
    }),
  },
  { title: 'Detailed Rule Result' },
)

export const DeclineResultSchema = t.UnionEnum(
  [
    'ACCOUNT_PAUSED',
    'ACCOUNT_STATE_TRANSACTION_FAIL',
    'APPROVED',
    'BANK_CONNECTION_ERROR',
    'BANK_NOT_VERIFIED',
    'CARD_CLOSED',
    'CARD_PAUSED',
    'DECLINED',
    'FRAUD_ADVICE',
    'IGNORED_TTL_EXPIRY',
    'SUSPECTED_FRAUD',
    'INACTIVE_ACCOUNT',
    'INCORRECT_PIN',
    'INVALID_CARD_DETAILS',
    'INSUFFICIENT_FUNDS',
    'INSUFFICIENT_FUNDS_PRELOAD',
    'INVALID_TRANSACTION',
    'MERCHANT_BLACKLIST',
    'ORIGINAL_NOT_FOUND',
    'PREVIOUSLY_COMPLETED',
    'SINGLE_USE_RECHARGED',
    'SWITCH_INOPERATIVE_ADVICE',
    'UNAUTHORIZED_MERCHANT',
    'UNKNOWN_HOST_TIMEOUT',
    'USER_TRANSACTION_LIMIT',
  ],
  { example: 'APPROVED', title: 'Result of the transaction', default: undefined },
)

export const TransactionEventSchema = t.Object(
  {
    account_type: t.Optional(AccountTypeSchema),
    amount: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description: 'Amount of the event in the settlement currency.',
      deprecated: true,
    }),
    amounts: TransactionEventAmountsSchema,
    created: t.Date({
      example: '2023-09-26T21:14:28.637Z',
      description: 'RFC 3339 date and time this event entered the system. UTC time zone.',
    }),
    network_info: NetworkInfoSchema,
    network_specific_data: t.Optional(t.Union([t.Null(), NetworkSpecificDataSchema])),
    detailed_results: t.Array(DetailedResultSchema),
    rule_results: t.Array(RuleResultSchema),
    effective_polarity: t.UnionEnum(['CREDIT', 'DEBIT'], {
      example: 'DEBIT',
      description: 'Indicates whether the transaction event is a credit or debit to the account.',
      default: undefined,
    }),
    result: DeclineResultSchema,
    token: t.String({
      format: 'uuid',
      example: '0c2adae9-f535-4505-8c35-421dad9bd0b6',
      description: 'Transaction event identifier.',
    }),
    type: t.UnionEnum(
      [
        'AUTHORIZATION',
        'AUTHORIZATION_ADVICE',
        'AUTHORIZATION_EXPIRY',
        'AUTHORIZATION_REVERSAL',
        'BALANCE_INQUIRY',
        'CLEARING',
        'CORRECTION_CREDIT',
        'CORRECTION_DEBIT',
        'CREDIT_AUTHORIZATION',
        'CREDIT_AUTHORIZATION_ADVICE',
        'FINANCIAL_AUTHORIZATION',
        'FINANCIAL_CREDIT_AUTHORIZATION',
        'RETURN',
        'RETURN_REVERSAL',
      ],
      { example: 'CLEARING', description: 'Type of transaction event', default: undefined },
    ),
  },
  { title: 'Transaction Event' },
)

export const MerchantSchema = t.Object(
  {
    acceptor_id: t.String({
      example: '333301802529120',
      description: 'Unique alphanumeric identifier for the payment card acceptor (merchant).',
    }),
    acquiring_institution_id: t.String({
      example: '191231',
      description: 'Unique numeric identifier of the acquiring institution.',
    }),
    city: t.String({
      example: 'NEW YORK',
      description:
        'City of card acceptor. Note that in many cases, particularly in card-not-present transactions, merchants may send through a phone number or URL in this field.',
    }),
    country: t.String({
      example: 'USA',
      description:
        'Country or entity of card acceptor. Possible values are: (1) all ISO 3166-1 alpha-3 country codes, (2) QZZ for Kosovo, and (3) ANT for Netherlands Antilles.',
    }),
    descriptor: t.String({
      example: 'COFFEE SHOP',
      description: 'Short description of card acceptor.',
    }),
    mcc: t.String({
      example: '5812',
      description:
        'Merchant category code (MCC). A four-digit number listed in ISO 18245. An MCC is used to classify a business by the types of goods or services it provides.',
    }),
    state: t.String({ example: 'NY', description: 'Geographic state of card acceptor.' }),
  },
  { title: 'Merchant' },
)

export const TransactionMerchantSchema = t.Intersect(
  [
    MerchantSchema,
    t.Object({
      postal_code: t.Union([
        t.String({ example: '10001', description: 'Postal code of card acceptor.' }),
        t.Null(),
      ]),
      street_address: t.Union([
        t.String({ example: '123 MAIN ST', description: 'Street address of card acceptor.' }),
        t.Null(),
      ]),
      phone_number: t.Union([
        t.String({ example: '5551234567', description: 'Phone number of card acceptor.' }),
        t.Null(),
      ]),
    }),
  ],
  {
    title: 'Transaction Merchant',
    description: 'Merchant information including full location details.',
  },
)

export const ServiceLocationSchema = t.Object(
  {
    street_address: t.Union([
      t.String({ description: 'Street address of service location.' }),
      t.Null(),
    ]),
    city: t.Union([t.String({ description: 'City of service location.' }), t.Null()]),
    state: t.Union([
      t.String({ description: 'State/province code of service location, ISO 3166-2.' }),
      t.Null(),
    ]),
    country: t.Union([
      t.String({ description: 'Country code of service location, ISO 3166-1 alpha-3.' }),
      t.Null(),
    ]),
    postal_code: t.Union([t.String({ description: 'Postal code of service location.' }), t.Null()]),
  },
  {
    title: 'Service Location',
    description:
      'Where the cardholder received the service, when different from the card acceptor location. This is populated from network data elements such as Mastercard DE-122 SE1 SF9-14 and Visa F34 DS02.',
  },
)

export const MerchantCurrencySchema = t.String({
  example: 'USD',
  title: 'Merchant Currency',
  description: '3-character alphabetic ISO 4217 code for the local currency of the transaction.',
})

export const NetworkRiskScoreSchema = t.Union([
  t.Integer({
    maximum: 9007199254740991,
    title: 'Network Risk Score',
    description:
      'Network-provided score assessing risk level associated with a given authorization. Scores are on a range of 0-999, with 0 representing the lowest risk and 999 representing the highest risk. For Visa transactions, where the raw score has a range of 0-99, Lithic will normalize the score by multiplying the raw score by 10x.',
  }),
  t.Null(),
])

export const PosEntryModeSchema = t.Object(
  {
    card: t.UnionEnum(['NOT_PRESENT', 'PREAUTHORIZED', 'PRESENT', 'UNKNOWN'], {
      description: 'Card presence indicator',
      default: undefined,
    }),
    cardholder: t.UnionEnum(
      [
        'DEFERRED_BILLING',
        'ELECTRONIC_ORDER',
        'INSTALLMENT',
        'MAIL_ORDER',
        'NOT_PRESENT',
        'PREAUTHORIZED',
        'PRESENT',
        'REOCCURRING',
        'TELEPHONE_ORDER',
        'UNKNOWN',
      ],
      { description: 'Cardholder presence indicator', default: undefined },
    ),
    pan: t.UnionEnum(
      [
        'AUTO_ENTRY',
        'BAR_CODE',
        'CONTACTLESS',
        'CREDENTIAL_ON_FILE',
        'ECOMMERCE',
        'ERROR_KEYED',
        'ERROR_MAGNETIC_STRIPE',
        'ICC',
        'KEY_ENTERED',
        'MAGNETIC_STRIPE',
        'MANUAL',
        'OCR',
        'SECURE_CARDLESS',
        'UNKNOWN',
        'UNSPECIFIED',
      ],
      { description: 'Method of entry for the PAN', default: undefined },
    ),
    pin_entered: t.Boolean({
      description: 'Indicates whether the cardholder entered the PIN. True if the PIN was entered.',
    }),
  },
  { title: 'Point of Sale Entry Mode' },
)

export const PosTerminalSchema = t.Object(
  {
    attended: t.Boolean({ description: 'True if a clerk is present at the sale.' }),
    card_retention_capable: t.Boolean({
      description: 'True if the terminal is capable of retaining the card.',
    }),
    on_premise: t.Boolean({
      description: 'True if the sale was made at the place of business (vs. mobile).',
    }),
    operator: t.UnionEnum(['ADMINISTRATIVE', 'CARDHOLDER', 'CARD_ACCEPTOR', 'UNKNOWN'], {
      description: 'The person that is designated to swipe the card',
      default: undefined,
    }),
    partial_approval_capable: t.Boolean({
      description:
        'True if the terminal is capable of partial approval. Partial approval is when part of a transaction is approved and another payment must be used for the remainder. Example scenario: A $40 transaction is attempted on a prepaid card with a $25 balance. If partial approval is enabled, $25 can be authorized, at which point the POS will prompt the user for an additional payment of $15.',
    }),
    pin_capability: t.UnionEnum(['CAPABLE', 'INOPERATIVE', 'NOT_CAPABLE', 'UNSPECIFIED'], {
      description: 'Status of whether the POS is able to accept PINs',
      default: undefined,
    }),
    acceptor_terminal_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Uniquely identifies a terminal at the card acceptor location of acquiring institutions or merchant POS Systems',
        }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(
      [
        'ADMINISTRATIVE',
        'ATM',
        'AUTHORIZATION',
        'COUPON_MACHINE',
        'DIAL_TERMINAL',
        'ECOMMERCE',
        'ECR',
        'FUEL_MACHINE',
        'HOME_TERMINAL',
        'MICR',
        'OFF_PREMISE',
        'PAYMENT',
        'PDA',
        'PHONE',
        'POINT',
        'POS_TERMINAL',
        'PUBLIC_UTILITY',
        'SELF_SERVICE',
        'TELEVISION',
        'TELLER',
        'TRAVELERS_CHECK_MACHINE',
        'VENDING',
        'VOICE',
        'UNKNOWN',
      ],
      { description: 'POS Type', default: undefined },
    ),
  },
  { title: 'Point of Sale Terminal' },
)

export const PosSchema = t.Object(
  { entry_mode: PosEntryModeSchema, terminal: PosTerminalSchema },
  {
    title: 'Point of Sale',
    description:
      'Point of sale data for the transaction. Null when no point of sale data is available, such as clearing-only records that never went through authorization',
  },
)

export const TokenInfoSchema = t.Object(
  {
    wallet_type: t.UnionEnum(
      ['APPLE_PAY', 'GOOGLE_PAY', 'MASTERPASS', 'MERCHANT', 'OTHER', 'SAMSUNG_PAY'],
      {
        description:
          'The wallet_type field will indicate the source of the token. Possible token sources include digital wallets (Apple, Google, or Samsung Pay), merchant tokenization, and “other” sources like in-flight commerce. Masterpass is not currently supported and is included for future use.',
        default: undefined,
      },
    ),
  },
  { title: 'Token Info' },
)

export const CardTransactionSchema = t.Object(
  {
    acquirer_fee: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'Fee assessed by the merchant and paid for by the cardholder in the smallest unit of the currency. Will be zero if no fee is assessed. Rebates may be transmitted as a negative value to indicate credited fees.',
      }),
      t.Null(),
    ]),
    acquirer_reference_number: t.Union([
      t.String({
        minLength: 23,
        maxLength: 23,
        example: '12345678987654321234567',
        description:
          'Unique identifier assigned to a transaction by the acquirer that can be used in dispute and chargeback filing. This field has been deprecated in favor of the `acquirer_reference_number` that resides in the event-level `network_info`.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    account_token: t.String({
      format: 'uuid',
      example: 'bd5e5649-1be8-4117-9bc5-3268258d1417',
      description: 'The token for the account associated with this transaction.',
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'When the transaction is pending, this represents the authorization amount of the transaction in the anticipated settlement currency. Once the transaction has settled, this field represents the settled amount in the settlement currency.',
      deprecated: true,
    }),
    amounts: TransactionAmountsSchema,
    authorization_amount: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The authorization amount of the transaction in the anticipated settlement currency.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    authorization_code: t.Union([
      t.String({
        minLength: 6,
        maxLength: 6,
        example: '123456',
        description:
          'A fixed-width 6-digit numeric identifier that can be used to identify a transaction with networks.',
      }),
      t.Null(),
    ]),
    avs: t.Union([t.Null(), AvsSchema]),
    card_token: t.String({
      format: 'uuid',
      example: '19c22c47-7a75-43ee-9891-595419830f7e',
      description: 'Token for the card used in this transaction.',
    }),
    cardholder_authentication: t.Union([t.Null(), CardholderAuthenticationSchema]),
    created: t.Date({
      example: '2023-09-26T21:14:28.637Z',
      description: 'Date and time when the transaction first occurred. UTC time zone.',
    }),
    events: t.Optional(t.Array(TransactionEventSchema)),
    financial_account_token: t.Union([t.Null(), t.String({ format: 'uuid' })]),
    merchant: TransactionMerchantSchema,
    service_location: t.Union([t.Null(), ServiceLocationSchema]),
    merchant_amount: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: "Analogous to the 'amount', but in the merchant currency.",
        deprecated: true,
      }),
      t.Null(),
    ]),
    merchant_authorization_amount: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: "Analogous to the 'authorization_amount', but in the merchant currency.",
        deprecated: true,
      }),
      t.Null(),
    ]),
    merchant_currency: MerchantCurrencySchema,
    network: t.Union([
      t.UnionEnum(
        [
          'ALLPOINT',
          'AMEX',
          'INTERLINK',
          'MAESTRO',
          'MASTERCARD',
          'MONEYPASS',
          'NYCE',
          'UNKNOWN',
          'VISA',
        ],
        {
          example: 'MASTERCARD',
          description:
            'Card network of the authorization. Value is `UNKNOWN` when Lithic cannot determine the network code from the upstream provider.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
    network_risk_score: NetworkRiskScoreSchema,
    result: DeclineResultSchema,
    pos: t.Union([t.Null(), PosSchema]),
    settled_amount: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      title: 'Settled Amount',
      description: 'The settled amount of the transaction in the settlement currency.',
      deprecated: true,
    }),
    status: t.UnionEnum(['DECLINED', 'EXPIRED', 'PENDING', 'SETTLED', 'VOIDED'], {
      example: 'SETTLED',
      description: 'Status of the transaction.',
      default: undefined,
    }),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
    token_info: t.Union([t.Null(), TokenInfoSchema]),
    tags: TagsSchema,
    updated: t.Date({
      example: '2023-09-26T21:14:28.637Z',
      description: 'Date and time when the transaction last updated. UTC time zone.',
    }),
  },
  {
    examples: [
      {
        account_token: 'db3942f0-0627-4887-a190-1ea83b46d091',
        acquirer_fee: 0,
        acquirer_reference_number: null,
        amount: 1800,
        amounts: {
          cardholder: { amount: 0, conversion_rate: '1.000000', currency: 'USD' },
          hold: { amount: -1800, currency: 'USD' },
          merchant: { amount: 0, currency: 'USD' },
          settlement: { amount: 0, currency: 'USD' },
        },
        authorization_amount: 1800,
        authorization_code: '071471',
        avs: { zipcode: '95006', address: '123 Evergreen Terrace' },
        card_token: 'aac502f9-aecc-458a-954e-4bcf6edb6123',
        cardholder_authentication: {
          liability_shift: '3DS_AUTHENTICATED',
          authentication_result: 'SUCCESS',
          authentication_method: 'FRICTIONLESS',
          three_ds_authentication_token: 'fc60d37d-95f7-419c-b628-dd9fbf9d80d0',
          decision_made_by: 'NETWORK',
        },
        created: '2023-08-03T18:42:30Z',
        events: [
          {
            amount: 1800,
            amounts: {
              cardholder: { amount: 1800, conversion_rate: '1.000000', currency: 'USD' },
              merchant: { amount: 1800, currency: 'USD' },
              settlement: null,
            },
            created: '2023-08-03T18:42:30Z',
            detailed_results: ['APPROVED'],
            effective_polarity: 'DEBIT',
            network_info: {
              acquirer: {
                acquirer_reference_number: null,
                retrieval_reference_number: '064386558597',
              },
              amex: null,
              mastercard: {
                banknet_reference_number: 'U1HSCJ',
                switch_serial_number: null,
                original_banknet_reference_number: null,
                original_switch_serial_number: null,
              },
              visa: null,
            },
            result: 'APPROVED',
            rule_results: [],
            token: 'bbbf1e86-322d-11ee-9779-00505685a123',
            type: 'AUTHORIZATION',
          },
        ],
        financial_account_token: 'a3b113e8-01fe-42d3-b900-b9adf3f15496',
        merchant: {
          acceptor_id: '452322000053360',
          acquiring_institution_id: '333301802529120',
          city: 'gosq.com',
          country: 'USA',
          descriptor: 'SQ *SOMA EATS',
          mcc: '5812',
          state: 'CA',
          postal_code: '94107',
          street_address: null,
          phone_number: null,
        },
        service_location: null,
        merchant_amount: 1800,
        merchant_authorization_amount: 1800,
        merchant_currency: 'USD',
        network: 'MASTERCARD',
        network_risk_score: 5,
        pos: {
          entry_mode: {
            card: 'NOT_PRESENT',
            cardholder: 'NOT_PRESENT',
            pan: 'ECOMMERCE',
            pin_entered: false,
          },
          terminal: {
            attended: false,
            card_retention_capable: false,
            on_premise: false,
            operator: 'UNKNOWN',
            partial_approval_capable: false,
            pin_capability: 'NOT_CAPABLE',
            type: 'UNKNOWN',
          },
        },
        result: 'APPROVED',
        settled_amount: 0,
        status: 'PENDING',
        tags: { 'risk-level': 'high' },
        token: 'c30c2182-1e69-4e0d-b40f-eec0d2a19123',
        token_info: { wallet_type: 'APPLE_PAY' },
        updated: '2023-08-03T18:42:30Z',
      },
    ],
    title: 'Card Transaction',
  },
)

export const CardTransaction2Schema = t.Intersect(
  [
    BaseTransactionFieldsSchema,
    CardTransactionSchema,
    t.Object({ family: t.Literal('CARD', { description: 'CARD - Card Transaction' }) }),
  ],
  { title: 'Card Transaction', description: 'Card transaction with ledger base properties' },
)

export const WirePartyDetailsSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ description: 'Name of the person or company' }), t.Null()]),
    ),
    account_number: t.Optional(t.Union([t.String({ description: 'Account number' }), t.Null()])),
    agent_name: t.Optional(
      t.Union([t.String({ description: 'Name of the financial institution' }), t.Null()]),
    ),
    agent_id: t.Optional(
      t.Union([
        t.String({ description: 'Routing number or BIC of the financial institution' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Wire Party Details' },
)

export const AchMethodAttributesSchema = t.Object({
  sec_code: t.UnionEnum(['CCD', 'PPD', 'WEB', 'TEL', 'CIE', 'CTX'], {
    description: 'SEC code for ACH transaction',
    default: undefined,
  }),
  return_reason_code: t.Optional(
    t.Union([
      t.String({ description: 'Return reason code if the transaction was returned' }),
      t.Null(),
    ]),
  ),
  ach_hold_period: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of days the ACH transaction is on hold',
      }),
      t.Null(),
    ]),
  ),
  retries: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of retries attempted',
      }),
      t.Null(),
    ]),
  ),
  company_id: t.Optional(
    t.Union([t.String({ description: 'Company ID for the ACH transaction' }), t.Null()]),
  ),
  receipt_routing_number: t.Optional(
    t.Union([t.String({ description: 'Receipt routing number' }), t.Null()]),
  ),
  recipient_name: t.Optional(
    t.Union([
      t.String({
        description:
          "Name of the recipient on ACH receipts. Reflects the originating bank's record",
      }),
      t.Null(),
    ]),
  ),
  trace_numbers: t.Optional(
    t.Array(t.String(), { description: 'Trace numbers for the ACH transaction', default: [] }),
  ),
  addenda: t.Optional(t.Union([t.String({ description: 'Addenda information' }), t.Null()])),
  override_company_name: t.Optional(
    t.Union([
      t.String({
        maxLength: 512,
        description:
          'Value to override the configured company name with. Can only be used if allowed to override',
      }),
      t.Null(),
    ]),
  ),
})

export const WireMethodAttributesSchema = t.Object({
  wire_network: t.UnionEnum(['FEDWIRE', 'SWIFT'], {
    description: 'Type of wire transfer',
    default: undefined,
  }),
  wire_message_type: t.Union([t.String({ description: 'Type of wire message' }), t.Null()]),
  debtor: t.Optional(WirePartyDetailsSchema),
  creditor: t.Optional(WirePartyDetailsSchema),
  message_id: t.Optional(
    t.Union([
      t.String({
        description:
          'Point to point reference identifier, as assigned by the instructing party, used for tracking the message through the Fedwire system',
      }),
      t.Null(),
    ]),
  ),
  remittance_information: t.Optional(
    t.Union([t.String({ description: 'Payment details or invoice reference' }), t.Null()]),
  ),
})

export const StablecoinMethodAttributesSchema = t.Object({
  chain: t.String({ example: 'ETH', description: 'Blockchain the stablecoin transfer settled on' }),
  transaction_hash: t.Optional(
    t.Union([
      t.String({
        description:
          'On-chain transaction hash of the transfer. Null until the transfer has settled on chain',
      }),
      t.Null(),
    ]),
  ),
})

export const PaymentEventTypeSchema = t.UnionEnum(
  [
    'ACH_ORIGINATION_CANCELLED',
    'ACH_ORIGINATION_INITIATED',
    'ACH_ORIGINATION_PROCESSED',
    'ACH_ORIGINATION_REJECTED',
    'ACH_ORIGINATION_RELEASED',
    'ACH_ORIGINATION_REVIEWED',
    'ACH_ORIGINATION_SETTLED',
    'ACH_RECEIPT_PROCESSED',
    'ACH_RECEIPT_RELEASED',
    'ACH_RECEIPT_RELEASED_EARLY',
    'ACH_RECEIPT_SETTLED',
    'ACH_RETURN_INITIATED',
    'ACH_RETURN_PROCESSED',
    'ACH_RETURN_REJECTED',
    'ACH_RETURN_SETTLED',
    'WIRE_TRANSFER_INBOUND_RECEIVED',
    'WIRE_TRANSFER_INBOUND_SETTLED',
    'WIRE_TRANSFER_INBOUND_BLOCKED',
    'WIRE_RETURN_OUTBOUND_INITIATED',
    'WIRE_RETURN_OUTBOUND_SENT',
    'WIRE_RETURN_OUTBOUND_SETTLED',
    'WIRE_RETURN_OUTBOUND_REJECTED',
    'STABLECOIN_RECEIVED',
    'STABLECOIN_INITIATED',
    'STABLECOIN_REVIEWED',
    'STABLECOIN_SENT',
    'STABLECOIN_SETTLED',
    'STABLECOIN_REJECTED',
  ],
  {
    title: 'Payment Event Type',
    description:
      'Note: Inbound wire transfers are coming soon (availability varies by partner bank). Wire-related event types below are a preview. To learn more, contact your customer success manager.\n\nEvent types:\n\nACH events:\n* `ACH_ORIGINATION_INITIATED` - ACH origination received and pending approval/release from an ACH hold.\n* `ACH_ORIGINATION_REVIEWED` - ACH origination has completed the review process.\n* `ACH_ORIGINATION_CANCELLED` - ACH origination has been cancelled.\n* `ACH_ORIGINATION_PROCESSED` - ACH origination has been processed and sent to the Federal Reserve.\n* `ACH_ORIGINATION_SETTLED` - ACH origination has settled.\n* `ACH_ORIGINATION_RELEASED` - ACH origination released from pending to available balance.\n* `ACH_ORIGINATION_REJECTED` - ACH origination was rejected and not sent to the Federal Reserve.\n* `ACH_RECEIPT_PROCESSED` - ACH receipt pending release from an ACH holder.\n* `ACH_RECEIPT_SETTLED` - ACH receipt funds have settled.\n* `ACH_RECEIPT_RELEASED` - ACH receipt released from pending to available balance.\n* `ACH_RECEIPT_RELEASED_EARLY` - ACH receipt released early from pending to available balance.\n* `ACH_RETURN_INITIATED` - ACH initiated return for an ACH receipt.\n* `ACH_RETURN_PROCESSED` - ACH receipt returned by the Receiving Depository Financial Institution.\n* `ACH_RETURN_SETTLED` - ACH return settled by the Receiving Depository Financial Institution.\n* `ACH_RETURN_REJECTED` - ACH return was rejected by the Receiving Depository Financial Institution.\n\nWire transfer events:\n* `WIRE_TRANSFER_INBOUND_RECEIVED` - Inbound wire transfer received from the Federal Reserve and pending release to available balance.\n* `WIRE_TRANSFER_INBOUND_SETTLED` - Inbound wire transfer funds released from pending to available balance.\n* `WIRE_TRANSFER_INBOUND_BLOCKED` - Inbound wire transfer blocked and funds frozen for regulatory review.\n\nWire return events:\n* `WIRE_RETURN_OUTBOUND_INITIATED` - Outbound wire return initiated to return funds from an inbound wire transfer.\n* `WIRE_RETURN_OUTBOUND_SENT` - Outbound wire return sent to the Federal Reserve and pending acceptance.\n* `WIRE_RETURN_OUTBOUND_SETTLED` - Outbound wire return accepted by the Federal Reserve and funds returned to sender.\n* `WIRE_RETURN_OUTBOUND_REJECTED` - Outbound wire return rejected by the Federal Reserve.\n\nStablecoin events:\n* `STABLECOIN_RECEIVED` - Stablecoin pay-in received on-chain and pending release to available balance.\n* `STABLECOIN_INITIATED` - Stablecoin withdrawal initiated, with the funds placed on hold.\n* `STABLECOIN_REVIEWED` - Stablecoin pay-in or withdrawal has completed the review process.\n* `STABLECOIN_SENT` - Stablecoin withdrawal accepted for on-chain submission to the destination address, and pending confirmation.\n* `STABLECOIN_SETTLED` - Stablecoin pay-in funds released to available balance, or stablecoin withdrawal confirmed on-chain.\n* `STABLECOIN_REJECTED` - Stablecoin withdrawal failed and the hold placed at initiation has been reversed.',
    default: undefined,
  },
)

export const PaymentEventSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        "Amount of the financial event that has been settled in the currency's smallest unit (e.g., cents).",
    }),
    created: t.Date({
      description: 'Date and time when the financial event occurred. UTC time zone.',
    }),
    detailed_results: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'APPROVED',
            'DECLINED',
            'FUNDS_INSUFFICIENT',
            'ACCOUNT_INVALID',
            'PROGRAM_TRANSACTION_LIMIT_EXCEEDED',
            'PROGRAM_DAILY_LIMIT_EXCEEDED',
            'PROGRAM_MONTHLY_LIMIT_EXCEEDED',
          ],
          { default: undefined },
        ),
        { description: 'More detailed reasons for the event' },
      ),
    ),
    result: t.UnionEnum(['APPROVED', 'DECLINED'], {
      description:
        'APPROVED financial events were successful while DECLINED financial events were declined by user, Lithic, or the network.',
      default: undefined,
    }),
    token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
    type: PaymentEventTypeSchema,
    external_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Payment event external ID. For ACH transactions, this is the ACH trace number.\nFor inbound wire transfers, this is the IMAD (Input Message Accountability Data).\nFor stablecoin payments, this is the on-chain transaction hash of the transfer; it is\npresent on events that reflect on-chain activity and null on internal lifecycle events.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Payment Event',
    description:
      'Note: Inbound wire transfers are coming soon (availability varies by partner bank). Wire-related fields below are a preview. To learn more, contact your customer success manager.\n\nPayment Event',
  },
)

export const RelatedAccountTokensSchema = t.Object(
  {
    business_account_token: t.Union([
      t.String({
        format: 'uuid',
        title: 'Business Account Token',
        description: 'Globally unique identifier for the business account',
      }),
      t.Null(),
    ]),
    account_token: t.Union([
      t.String({
        format: 'uuid',
        title: 'Account Token',
        description: 'Globally unique identifier for the account',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Related Account Tokens',
    description: 'Account tokens related to a payment transaction',
  },
)

export const TransferTypeSchema = t.UnionEnum(
  [
    'ORIGINATION_CREDIT',
    'ORIGINATION_DEBIT',
    'RECEIPT_CREDIT',
    'RECEIPT_DEBIT',
    'WIRE_INBOUND_PAYMENT',
    'WIRE_INBOUND_ADMIN',
    'WIRE_OUTBOUND_PAYMENT',
    'WIRE_OUTBOUND_ADMIN',
    'WIRE_INBOUND_DRAWDOWN_REQUEST',
    'STABLECOIN_INBOUND',
    'STABLECOIN_OUTBOUND',
  ],
  { title: 'Transfer Type', default: undefined },
)

export const PaymentTransactionSchema = t.Intersect(
  [
    BaseTransactionSchema,
    t.Object({
      family: t.Literal('PAYMENT', { description: 'PAYMENT - Payment Transaction' }),
      category: TransactionCategorySchema,
      currency: t.Optional(
        t.String({ example: 'USD', description: 'Currency of the transaction in ISO 4217 format' }),
      ),
      result: TransactionResultSchema,
      method_attributes: t.Union(
        [AchMethodAttributesSchema, WireMethodAttributesSchema, StablecoinMethodAttributesSchema],
        { description: 'Method-specific attributes' },
      ),
      financial_account_token: t.String({ format: 'uuid', description: 'Financial account token' }),
      external_bank_account_token: t.Optional(
        t.Union([
          t.String({ format: 'uuid', description: 'External bank account token' }),
          t.Null(),
        ]),
      ),
      blockchain_recipient_token: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            description: 'Token of the blockchain recipient the payout is sent to',
          }),
          t.Null(),
        ]),
      ),
      direction: t.UnionEnum(['CREDIT', 'DEBIT'], {
        description: 'Transfer direction',
        default: undefined,
      }),
      source: t.UnionEnum(['LITHIC', 'EXTERNAL', 'CUSTOMER'], {
        description: 'Transaction source',
        default: undefined,
      }),
      method: t.UnionEnum(['ACH_NEXT_DAY', 'ACH_SAME_DAY', 'WIRE', 'STABLECOIN'], {
        description: 'Transfer method',
        default: undefined,
      }),
      settled_amount: t.Integer({
        maximum: 9007199254740991,
        example: 500,
        description: 'Settled amount in cents',
      }),
      pending_amount: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Pending amount in cents',
      }),
      events: t.Array(PaymentEventSchema, { description: 'List of transaction events' }),
      descriptor: t.String({ description: 'Transaction descriptor' }),
      user_defined_id: t.Optional(
        t.Union([t.String({ description: 'User-defined identifier' }), t.Null()]),
      ),
      expected_release_date: t.Optional(
        t.Union([t.Date({ description: 'Expected release date for the transaction' }), t.Null()]),
      ),
      related_account_tokens: t.Union([RelatedAccountTokensSchema, t.Null()], {
        description: 'Related account tokens for the transaction',
      }),
      type: t.Optional(TransferTypeSchema),
      tags: t.Optional(TagsSchema),
    }),
  ],
  {
    examples: [
      {
        family: 'PAYMENT',
        status: 'PENDING',
        token: 'bd4efddb-771b-49e3-9af9-49b077ab5eb8',
        created: '2025-10-27T20:12:22Z',
        updated: '2025-10-27T20:12:25Z',
        category: 'ACH',
        result: 'APPROVED',
        method_attributes: {
          sec_code: 'CCD',
          return_reason_code: null,
          ach_hold_period: 1,
          retries: 0,
          company_id: '1111111111',
          receipt_routing_number: null,
          recipient_name: null,
          trace_numbers: [],
          addenda: null,
        },
        financial_account_token: '35b0c466-a3e3-519a-9549-ead6a6a2277d',
        external_bank_account_token: 'feb4fee1-2414-4c38-a5f6-9deac293c8f4',
        direction: 'CREDIT',
        source: 'LITHIC',
        method: 'ACH_NEXT_DAY',
        settled_amount: 0,
        pending_amount: -1588,
        currency: 'USD',
        events: [
          {
            amount: -1588,
            type: 'ACH_ORIGINATION_INITIATED',
            result: 'APPROVED',
            created: '2025-10-27T20:12:22Z',
            token: '327dccc3-fe42-54d2-962c-7f8135805464',
            detailed_results: ['APPROVED'],
          },
          {
            amount: -1588,
            type: 'ACH_ORIGINATION_REVIEWED',
            result: 'APPROVED',
            created: '2025-10-27T20:12:25Z',
            token: 'f9165477-7cfc-53c6-98f1-84e9ec856a60',
            detailed_results: ['APPROVED'],
          },
        ],
        descriptor: 'ach_origination_credit',
        user_defined_id: null,
        expected_release_date: null,
        related_account_tokens: null,
        type: 'ORIGINATION_CREDIT',
      },
      {
        family: 'PAYMENT',
        status: 'PENDING',
        token: 'cb35759d-8c18-4b7f-bb91-7c37936662c2',
        created: '2025-10-27T20:12:15Z',
        updated: '2025-10-27T20:12:18Z',
        category: 'ACH',
        result: 'APPROVED',
        method_attributes: {
          sec_code: 'CCD',
          return_reason_code: null,
          ach_hold_period: 2,
          retries: 0,
          company_id: '1111111111',
          receipt_routing_number: null,
          recipient_name: null,
          trace_numbers: [],
          addenda: null,
        },
        financial_account_token: 'f012262b-d18f-5c26-ad63-a09a11e633a6',
        external_bank_account_token: 'feb4fee1-2414-4c38-a5f6-9deac293c8f4',
        direction: 'DEBIT',
        source: 'LITHIC',
        method: 'ACH_NEXT_DAY',
        settled_amount: 0,
        pending_amount: 1588,
        currency: 'USD',
        events: [
          {
            amount: 1588,
            type: 'ACH_ORIGINATION_INITIATED',
            result: 'APPROVED',
            created: '2025-10-27T20:12:15Z',
            token: '38dc6bc5-d18f-594e-9ab9-ef1cfdcfbf82',
            detailed_results: ['APPROVED'],
          },
          {
            amount: 1588,
            type: 'ACH_ORIGINATION_REVIEWED',
            result: 'APPROVED',
            created: '2025-10-27T20:12:18Z',
            token: 'e466f34a-d648-5a8f-8bc7-1d4d1e703db3',
            detailed_results: ['APPROVED'],
          },
        ],
        descriptor: 'ach_origination_debit',
        user_defined_id: null,
        expected_release_date: null,
        related_account_tokens: {
          business_account_token: null,
          account_token: 'd11bca22-39e2-475c-bbb3-6ba21e38b0d3',
        },
        type: 'ORIGINATION_DEBIT',
      },
      {
        family: 'PAYMENT',
        status: 'SETTLED',
        token: 'dd72f435-9633-46f3-b871-47d4af684654',
        created: '2024-10-08T21:39:27Z',
        updated: '2024-10-08T21:39:28Z',
        category: 'ACH',
        result: 'APPROVED',
        method_attributes: {
          sec_code: 'CCD',
          return_reason_code: null,
          ach_hold_period: 2,
          retries: 0,
          company_id: '1111111111',
          receipt_routing_number: '1234567890',
          recipient_name: 'ACME CORP',
          trace_numbers: ['316779406684861'],
          addenda: null,
        },
        financial_account_token: '0d6b1b9f-b90f-5f03-9c45-8930d5a6aac0',
        external_bank_account_token: null,
        direction: 'DEBIT',
        source: 'LITHIC',
        method: 'ACH_SAME_DAY',
        settled_amount: 1000,
        pending_amount: 0,
        currency: 'USD',
        events: [
          {
            amount: 1000,
            type: 'ACH_RECEIPT_PROCESSED',
            result: 'APPROVED',
            created: '2024-10-08T21:39:27Z',
            token: '99ff8ea0-2355-57fc-aa9d-0e953f64ba4f',
            detailed_results: ['APPROVED'],
          },
          {
            amount: 1000,
            type: 'ACH_RECEIPT_SETTLED',
            result: 'APPROVED',
            created: '2024-10-08T21:39:28Z',
            token: '33d0ae98-310c-5b50-a012-1bcd8edb9254',
            detailed_results: ['APPROVED'],
          },
        ],
        descriptor: 'ach_receipt_credit',
        user_defined_id: null,
        expected_release_date: null,
        related_account_tokens: null,
        type: 'RECEIPT_CREDIT',
      },
      {
        family: 'PAYMENT',
        status: 'PENDING',
        token: '7d15d545-1211-4d51-9fc1-8e3f57846b7f',
        created: '2026-08-12T15:02:11Z',
        updated: '2026-08-12T15:02:11Z',
        category: 'STABLECOIN',
        result: 'APPROVED',
        method_attributes: { chain: 'ETHEREUM', transaction_hash: null },
        financial_account_token: '35b0c466-a3e3-519a-9549-ead6a6a2277d',
        external_bank_account_token: null,
        blockchain_recipient_token: '1e3fdb71-4b52-4a30-a7a9-52c85e26a1d9',
        direction: 'CREDIT',
        source: 'CUSTOMER',
        method: 'STABLECOIN',
        settled_amount: 0,
        pending_amount: -1588,
        currency: 'USD',
        events: [
          {
            amount: -1588,
            type: 'STABLECOIN_INITIATED',
            result: 'APPROVED',
            created: '2026-08-12T15:02:11Z',
            token: '5c07e150-1f95-52a8-b06e-1d3ffab5a1b9',
            detailed_results: ['APPROVED'],
          },
        ],
        descriptor: 'Vendor payout',
        user_defined_id: null,
        expected_release_date: null,
        related_account_tokens: null,
        type: 'STABLECOIN_OUTBOUND',
      },
    ],
    title: 'Payment Transaction',
    description: 'Payment transaction',
  },
)

export const ExternalPaymentCategorySchema = t.UnionEnum(
  [
    'EXTERNAL_WIRE',
    'EXTERNAL_ACH',
    'EXTERNAL_CHECK',
    'EXTERNAL_FEDNOW',
    'EXTERNAL_RTP',
    'EXTERNAL_STABLECOIN',
    'EXTERNAL_TRANSFER',
  ],
  { title: 'External Payment Category', default: undefined },
)

export const ExternalPaymentEventTypeSchema = t.UnionEnum(
  [
    'EXTERNAL_WIRE_INITIATED',
    'EXTERNAL_WIRE_CANCELED',
    'EXTERNAL_WIRE_SETTLED',
    'EXTERNAL_WIRE_REVERSED',
    'EXTERNAL_WIRE_RELEASED',
    'EXTERNAL_ACH_INITIATED',
    'EXTERNAL_ACH_CANCELED',
    'EXTERNAL_ACH_SETTLED',
    'EXTERNAL_ACH_REVERSED',
    'EXTERNAL_ACH_RELEASED',
    'EXTERNAL_TRANSFER_INITIATED',
    'EXTERNAL_TRANSFER_CANCELED',
    'EXTERNAL_TRANSFER_SETTLED',
    'EXTERNAL_TRANSFER_REVERSED',
    'EXTERNAL_TRANSFER_RELEASED',
    'EXTERNAL_CHECK_INITIATED',
    'EXTERNAL_CHECK_CANCELED',
    'EXTERNAL_CHECK_SETTLED',
    'EXTERNAL_CHECK_REVERSED',
    'EXTERNAL_CHECK_RELEASED',
    'EXTERNAL_FEDNOW_INITIATED',
    'EXTERNAL_FEDNOW_CANCELED',
    'EXTERNAL_FEDNOW_SETTLED',
    'EXTERNAL_FEDNOW_REVERSED',
    'EXTERNAL_FEDNOW_RELEASED',
    'EXTERNAL_RTP_INITIATED',
    'EXTERNAL_RTP_CANCELED',
    'EXTERNAL_RTP_SETTLED',
    'EXTERNAL_RTP_REVERSED',
    'EXTERNAL_RTP_RELEASED',
    'EXTERNAL_STABLECOIN_INITIATED',
    'EXTERNAL_STABLECOIN_CANCELED',
    'EXTERNAL_STABLECOIN_SETTLED',
    'EXTERNAL_STABLECOIN_REVERSED',
    'EXTERNAL_STABLECOIN_RELEASED',
  ],
  { title: 'External Payment Event Type', default: undefined },
)

export const ExternalPaymentEventSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991 }),
    type: ExternalPaymentEventTypeSchema,
    result: TransactionResultSchema,
    detailed_results: t.Array(DetailedResultsSchema),
    created: t.Date(),
    token: t.String({ format: 'uuid' }),
    memo: t.String(),
    effective_date: t.Date(),
  },
  { title: 'External Payment Event' },
)

export const ExternalPaymentDirectionSchema = t.UnionEnum(['DEPOSIT', 'WITHDRAWAL'], {
  title: 'External Payment Direction',
  default: undefined,
})

export const ExternalPaymentResponseSchema = t.Intersect(
  [
    BaseTransactionSchema,
    t.Object({
      family: t.Optional(
        t.Literal('EXTERNAL_PAYMENT', {
          description: 'EXTERNAL_PAYMENT - External Payment Response',
        }),
      ),
      result: t.Optional(TransactionResultSchema),
      category: t.Optional(ExternalPaymentCategorySchema),
      settled_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      pending_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      currency: t.Optional(t.String()),
      events: t.Optional(t.Array(ExternalPaymentEventSchema)),
      user_defined_id: t.Optional(t.Union([t.String(), t.Null()])),
      financial_account_token: t.Optional(t.String({ format: 'uuid' })),
      payment_type: t.Optional(ExternalPaymentDirectionSchema),
    }),
  ],
  { title: 'External Payment Response' },
)

export const ManagementOperationCategorySchema = t.UnionEnum(
  [
    'MANAGEMENT_FEE',
    'MANAGEMENT_DISPUTE',
    'MANAGEMENT_REWARD',
    'MANAGEMENT_ADJUSTMENT',
    'MANAGEMENT_DISBURSEMENT',
  ],
  { title: 'Management Operation Category', default: undefined },
)

export const ManagementOperationEventTypeSchema = t.UnionEnum(
  [
    'LOSS_WRITE_OFF',
    'CASH_BACK',
    'CASH_BACK_REVERSAL',
    'CURRENCY_CONVERSION',
    'CURRENCY_CONVERSION_REVERSAL',
    'INTEREST',
    'INTEREST_REVERSAL',
    'INSTALLMENT_FEE',
    'INSTALLMENT_FEE_REVERSAL',
    'LATE_PAYMENT',
    'LATE_PAYMENT_REVERSAL',
    'BILLING_ERROR',
    'BILLING_ERROR_REVERSAL',
    'PROVISIONAL_CREDIT',
    'PROVISIONAL_CREDIT_REVERSAL',
    'RETURNED_PAYMENT',
    'RETURNED_PAYMENT_REVERSAL',
    'DISPUTE_WON',
    'DISPUTE_WON_REVERSAL',
    'DISBURSE',
    'DISBURSE_REVERSAL',
    'ANNUAL',
    'ANNUAL_REVERSAL',
    'QUARTERLY',
    'QUARTERLY_REVERSAL',
    'MONTHLY',
    'MONTHLY_REVERSAL',
    'FEE',
    'FEE_REVERSAL',
  ],
  { title: 'Management Operation Event Type', default: undefined },
)

export const ManagementOperationEventSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991 }),
    type: ManagementOperationEventTypeSchema,
    subtype: t.Optional(t.Union([t.String(), t.Null()])),
    result: TransactionResultSchema,
    detailed_results: t.Array(DetailedResultsSchema),
    created: t.Date(),
    token: t.String({ format: 'uuid' }),
    memo: t.String(),
    effective_date: t.Date(),
  },
  { title: 'Management Operation Event' },
)

export const ManagementOperationDirectionSchema = t.UnionEnum(['CREDIT', 'DEBIT'], {
  title: 'Management Operation Direction',
  default: undefined,
})

export const ManagementOperationTransactionSchema = t.Intersect(
  [
    BaseTransactionSchema,
    t.Object({
      family: t.Optional(
        t.Literal('MANAGEMENT_OPERATION', {
          description: 'MANAGEMENT_OPERATION - Management Operation Transaction',
        }),
      ),
      result: t.Optional(TransactionResultSchema),
      category: t.Optional(ManagementOperationCategorySchema),
      settled_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      pending_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      currency: t.Optional(t.String()),
      events: t.Optional(t.Array(ManagementOperationEventSchema)),
      user_defined_id: t.Optional(t.Union([t.String(), t.Null()])),
      financial_account_token: t.Optional(t.String({ format: 'uuid' })),
      direction: t.Optional(ManagementOperationDirectionSchema),
      transaction_series: t.Optional(t.Union([TransactionSeriesSchema, t.Null()])),
      external_resource: t.Optional(t.Union([ExternalResourceSchema, t.Null()])),
    }),
  ],
  { title: 'Management Operation Transaction' },
)

export const BaseTransactionResponseSchema = t.Union(
  [
    FinancialTransactionSchema,
    BookTransferTransactionSchema,
    CardTransaction2Schema,
    PaymentTransactionSchema,
    ExternalPaymentResponseSchema,
    ManagementOperationTransactionSchema,
    HoldTransactionSchema,
  ],
  {
    title: 'Transaction Response',
    description:
      'Response containing multiple transaction types. The `family` field determines which transaction type is returned: INTERNAL returns FinancialTransaction, TRANSFER returns BookTransferTransaction, CARD returns CardTransaction, PAYMENT returns PaymentTransaction, EXTERNAL_PAYMENT returns ExternalPaymentResponse, MANAGEMENT_OPERATION returns ManagementOperationTransaction, and HOLD returns HoldTransaction',
  },
)

export const BaseTransactionsResponseSchema = t.Object(
  {
    has_more: t.Boolean({
      description: 'Indicates if there are more transactions available for pagination',
    }),
    data: t.Array(BaseTransactionResponseSchema),
  },
  { title: 'Activity Response', description: 'A response containing a list of transactions' },
)

export const PaymentMethodRequestAttributesSchema = t.Object(
  {
    sec_code: t.UnionEnum(['CCD', 'PPD', 'WEB'], { title: 'SEC Code', default: undefined }),
    ach_hold_period: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 0,
        title: 'ACH Hold Period',
        description: 'Number of days to hold the ACH payment',
      }),
    ),
    addenda: t.Optional(t.Union([t.String({ title: 'Addenda' }), t.Null()])),
    override_company_name: t.Optional(
      t.Union([
        t.String({
          maxLength: 512,
          title: 'Override Company Name',
          description:
            'Value to override the configured company name with. Can only be used if allowed to override',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PaymentMethodRequestAttributes' },
)

export const CreatePaymentRequestSchema = t.Object(
  {
    amount: t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Amount' }),
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
    financial_account_token: t.String({ format: 'uuid', title: 'Financial Account Token' }),
    memo: t.Optional(
      t.String({ pattern: '^[0-9A-Za-z \\x20-\\x7e\\x40-\\xff]*$', maxLength: 512, title: 'Memo' }),
    ),
    method: t.UnionEnum(['ACH_NEXT_DAY', 'ACH_SAME_DAY'], {
      title: 'Payment Method',
      default: undefined,
    }),
    method_attributes: PaymentMethodRequestAttributesSchema,
    token: t.Optional(
      t.String({
        format: 'uuid',
        title: 'Token',
        description:
          'Customer-provided token that will serve as an idempotency token. This token will become the transaction token.',
      }),
    ),
    type: t.UnionEnum(['COLLECTION', 'PAYMENT'], { title: 'Payment Type', default: undefined }),
    user_defined_id: t.Optional(t.String({ maxLength: 512, title: 'User Defined Id' })),
    hold: t.Optional(
      t.Object(
        {
          token: t.String({
            format: 'uuid',
            description: 'Token of the hold to settle when this payment is initiated.',
          }),
        },
        { description: 'Optional hold to settle when this payment is initiated.' },
      ),
    ),
  },
  { title: 'CreatePaymentRequest' },
)

export const PostPaymentResponseSchema = t.Intersect(
  [PaymentTransactionSchema, t.Object({ balance: t.Optional(BalanceSchema) })],
  { title: 'PostPaymentResponse' },
)

export const CreateStablecoinPaymentRequestSchema = t.Object(
  {
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      title: 'Amount',
      description: 'Payout amount in cents',
    }),
    blockchain_recipient_token: t.String({
      format: 'uuid',
      title: 'Blockchain Recipient Token',
      description:
        'Token of the blockchain recipient to send the payout to. The recipient must be in the `ENABLED` verification state',
    }),
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Token of the financial account the payout is funded from',
    }),
    hold: t.Optional(
      t.Object(
        {
          token: t.String({
            format: 'uuid',
            description: 'Token of the hold to settle when this payout is initiated',
          }),
        },
        { description: 'Optional hold to settle when this payout is initiated' },
      ),
    ),
    memo: t.Optional(
      t.String({
        pattern: '^[0-9A-Za-z \\x20-\\x7e\\x40-\\xff]*$',
        maxLength: 512,
        title: 'Memo',
        description:
          'Memo recorded on the payout. Defaults to `Stablecoin payout on <chain>` when omitted',
      }),
    ),
    token: t.Optional(
      t.String({
        format: 'uuid',
        title: 'Token',
        description:
          'Customer-provided token that will serve as an idempotency token. This token will become the transaction token',
      }),
    ),
    type: t.Literal('PAYMENT', {
      title: 'Payment Type',
      description: 'Direction of the payment. Stablecoin supports payouts only',
    }),
  },
  { title: 'CreateStablecoinPaymentRequest' },
)

export const RetryPaymentRequestSchema = t.Object(
  {
    method: t.Optional(
      t.UnionEnum(['ACH_NEXT_DAY', 'ACH_SAME_DAY'], {
        example: 'ACH_SAME_DAY',
        title: 'Payment Method',
        description:
          "Settlement speed to retry the payment at. Defaults to the original payment's method.\nAn `ACH_SAME_DAY` retry is rejected if the payment is for $1,000,000.00 or more, or if\nit is submitted after the same day ACH cutoff\n",
        default: undefined,
      }),
    ),
  },
  {
    title: 'RetryPaymentRequest',
    description: 'Optional overrides to apply when retrying a returned origination',
  },
)

export const PaymentReturnRequestSchema = t.Object(
  {
    financial_account_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the financial account',
    }),
    return_reason_code: t.String({
      pattern: '^R(0[1-9]|[1-4][0-9]|5[0-3]|8[0-5])$',
      example: 'R01',
      description:
        'ACH return reason code indicating the reason for returning the payment. Supported codes include R01-R53 and R80-R85. For a complete list of return codes and their meanings, see [ACH Return Reasons](https://docs.lithic.com/docs/ach-overview#ach-return-reasons)',
    }),
    memo: t.Optional(
      t.Union([
        t.String({
          maxLength: 10,
          description: 'Optional memo for the return. Limited to 10 characters',
        }),
        t.Null(),
      ]),
    ),
    addenda: t.Optional(
      t.Union([
        t.String({
          maxLength: 44,
          description: 'Optional additional information about the return. Limited to 44 characters',
        }),
        t.Null(),
      ]),
    ),
    date_of_death: t.Optional(
      t.Union([
        t.Date({
          example: '2025-01-15',
          description:
            'Date of death in YYYY-MM-DD format. Required when using return codes **R14** (representative payee deceased) or **R15** (beneficiary or account holder deceased)',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Payment Return Request', description: 'Request to return an ACH payment' },
)

export const SettlementDetailSchema = t.Object({
  account_token: t.Union([
    t.String({
      format: 'uuid',
      example: 'e34a817f-119d-4976-9fb3-8b020b8bbec3',
      description:
        'Globally unique identifier denoting the account that the associated transaction occurred on.',
    }),
    t.Null(),
  ]),
  card_program_token: t.Union([
    t.String({
      format: 'uuid',
      example: 'e34a817f-119d-4976-9fb3-8b020b8bbec3',
      description:
        'Globally unique identifier denoting the card program that the associated transaction occurred on.',
    }),
    t.Null(),
  ]),
  card_token: t.Union([
    t.String({
      format: 'uuid',
      example: 'e34a817f-119d-4976-9fb3-8b020b8bbec3',
      description:
        'Globally unique identifier denoting the card that the associated transaction occurred on.',
    }),
    t.Null(),
  ]),
  created: t.Date({
    example: '2023-06-01T00:00:00',
    description: 'Date and time when the transaction first occurred. UTC time zone.',
  }),
  currency: t.String({
    minLength: 3,
    maxLength: 3,
    example: 'USD',
    description: 'Three-character alphabetic ISO 4217 code.',
  }),
  disputes_gross_amount: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'The total gross amount of disputes settlements.',
  }),
  event_tokens: t.Array(t.String(), {
    example: ['e34a817f-119d-4976-9fb3-8b020b8bbec3'],
    description:
      'Array of globally unique identifiers for the financial events that comprise this settlement. Use these tokens to access detailed event-level information.',
  }),
  fee_description: t.Optional(
    t.String({
      example: 'INTERCHANGE COMPLIANCE ADJUSTMENT FOR : 11/12/24',
      description: "Network's description of a fee, only present on records with type `FEE`.",
    }),
  ),
  institution: t.String({
    example: '00001',
    description:
      'The most granular ID the network settles with (e.g., ICA for Mastercard, FTSRE for Visa).',
  }),
  interchange_fee_extended_precision: t.Integer({
    maximum: 9007199254740991,
    example: -70000,
    description: 'The total amount of interchange in six-digit extended precision.',
  }),
  interchange_gross_amount: t.Integer({
    maximum: 9007199254740991,
    example: -7,
    description: 'The total amount of interchange.',
  }),
  network: t.UnionEnum(
    ['ALLPOINT', 'AMEX', 'INTERLINK', 'MAESTRO', 'MASTERCARD', 'UNKNOWN', 'VISA'],
    {
      example: 'MASTERCARD',
      description: 'Card network where the transaction took place.',
      default: undefined,
    },
  ),
  other_fees_details: t.Object(
    { ISA: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'ISA' })) },
    { description: 'The total gross amount of other fees by type.' },
  ),
  other_fees_gross_amount: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'Total amount of gross other fees outside of interchange.',
  }),
  report_date: t.String({
    example: '2023-06-01',
    description: 'Date of when the report was first generated.',
  }),
  settlement_date: t.String({
    example: '2023-06-01',
    description:
      'Date of when money movement is triggered for the transaction. One exception applies - for Mastercard dual message settlement, this is the settlement advisement date, which is distinct from the date of money movement.',
  }),
  token: t.String({
    format: 'uuid',
    example: 'e34a817f-119d-4976-9fb3-8b020b8bbec3',
    description: 'Globally unique identifier denoting the Settlement Detail.',
  }),
  transaction_token: t.Union([
    t.String({
      format: 'uuid',
      example: 'e34a817f-119d-4976-9fb3-8b020b8bbec3',
      description:
        'Globally unique identifier denoting the associated transaction. For settlement records with type `CLEARING`, `FINANCIAL`, or `NON_FINANCIAL`, this references a card transaction token. For settlement records with type `CHARGEBACK`, `REPRESENTMENT`, `PREARBITRATION`, `ARBITRATION`, or `COLLABORATION`, this references the dispute transaction token. May be null for certain settlement types.',
    }),
    t.Null(),
  ]),
  transactions_gross_amount: t.Integer({
    maximum: 9007199254740991,
    example: 1900,
    description:
      'The total amount of settlement impacting transactions (excluding interchange, fees, and disputes).',
  }),
  type: t.UnionEnum(
    [
      'ADJUSTMENT',
      'ARBITRATION',
      'CHARGEBACK',
      'CLEARING',
      'COLLABORATION',
      'FEE',
      'FINANCIAL',
      'NON_FINANCIAL',
      'PREARBITRATION',
      'REPRESENTMENT',
    ],
    { example: 'CLEARING', description: 'The type of settlement record.', default: undefined },
  ),
  updated: t.Date({
    example: '2023-06-01T00:00:00',
    description: 'Date and time when the transaction first occurred. UTC time zone.',
  }),
})

export const SettlementSummaryDetailsSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        description: '3-character alphabetic ISO 4217 code.',
      }),
    ),
    disputes_gross_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The total gross amount of disputes settlements.',
      }),
    ),
    institution: t.Optional(
      t.String({
        example: '00001',
        description:
          'The most granular ID the network settles with (e.g., ICA for Mastercard, FTSRE for Visa).',
      }),
    ),
    interchange_gross_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: -7,
        description: 'The total amount of interchange.',
      }),
    ),
    network: t.Optional(
      t.UnionEnum(['ALLPOINT', 'AMEX', 'INTERLINK', 'MAESTRO', 'MASTERCARD', 'UNKNOWN', 'VISA'], {
        example: 'MASTERCARD',
        description: 'Card network where the transaction took place',
        default: undefined,
      }),
    ),
    other_fees_gross_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Total amount of gross other fees outside of interchange.',
      }),
    ),
    settled_net_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1893,
        description:
          'The total net amount of cash moved. (net value of settled_gross_amount, interchange, fees).',
      }),
    ),
    transactions_gross_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1900,
        description:
          'The total amount of settlement impacting transactions (excluding interchange, fees, and disputes).',
      }),
    ),
  },
  { title: 'settlement Summary Details' },
)

export const SettlementReportSchema = t.Object(
  {
    created: t.Date({
      example: '2023-06-01T00:00:00',
      description: 'Date and time when the transaction first occurred. UTC time zone.',
    }),
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      description:
        '3-character alphabetic ISO 4217 code. (This field is deprecated and will be removed in a future version of the API.)',
      deprecated: true,
    }),
    details: t.Array(SettlementSummaryDetailsSchema),
    disputes_gross_amount: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The total gross amount of disputes settlements. (This field is deprecated and will be removed in a future version of the API. To compute total amounts, Lithic recommends that customers sum the relevant settlement amounts found within `details`.)',
      deprecated: true,
    }),
    interchange_gross_amount: t.Integer({
      maximum: 9007199254740991,
      example: -7,
      description:
        'The total amount of interchange. (This field is deprecated and will be removed in a future version of the API. To compute total amounts, Lithic recommends that customers sum the relevant settlement amounts found within `details`.)',
      deprecated: true,
    }),
    is_complete: t.Boolean({
      description: 'Indicates that all data expected on the given report date is available.',
    }),
    other_fees_gross_amount: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'Total amount of gross other fees outside of interchange. (This field is deprecated and will be removed in a future version of the API. To compute total amounts, Lithic recommends that customers sum the relevant settlement amounts found within `details`.)',
      deprecated: true,
    }),
    report_date: t.String({
      example: '2023-06-01',
      description: 'Date of when the report was first generated.',
    }),
    settled_net_amount: t.Integer({
      maximum: 9007199254740991,
      example: 1893,
      description:
        'The total net amount of cash moved. (net value of settled_gross_amount, interchange, fees). (This field is deprecated and will be removed in a future version of the API. To compute total amounts, Lithic recommends that customers sum the relevant settlement amounts found within `details`.)',
      deprecated: true,
    }),
    transactions_gross_amount: t.Integer({
      maximum: 9007199254740991,
      example: 1900,
      description:
        'The total amount of settlement impacting transactions (excluding interchange, fees, and disputes). (This field is deprecated and will be removed in a future version of the API. To compute total amounts, Lithic recommends that customers sum the relevant settlement amounts found within `details`.)',
      deprecated: true,
    }),
    updated: t.Date({
      example: '2023-06-01T00:00:00',
      description: 'Date and time when the transaction first occurred. UTC time zone.',
    }),
  },
  { title: 'Settlement Report' },
)

export const NetworkTotalSchema = t.Object(
  {
    token: t.String({ format: 'uuid', description: 'Globally unique identifier.' }),
    network: t.UnionEnum(['ALLPOINT', 'AMEX', 'VISA', 'MASTERCARD', 'MAESTRO', 'INTERLINK'], {
      description:
        'Card network where the transaction took place. ALLPOINT, AMEX, VISA, MASTERCARD, MAESTRO, or INTERLINK.',
      default: undefined,
    }),
    institution_id: t.String({
      description:
        'The institution that activity occurred on. For Mastercard: ICA (Interbank Card Association). For Maestro: institution ID. For Visa: lowest level SRE (Settlement Reporting Entity).',
    }),
    settlement_institution_id: t.String({
      description:
        'The institution responsible for settlement. For Mastercard: same as `institution_id`. For Maestro: billing ICA. For Visa: Funds Transfer SRE (FTSRE).',
    }),
    settlement_service: t.String({ description: 'Settlement service.' }),
    report_date: t.Date({
      description: 'Date that the network total record applies to. YYYY-MM-DD format.',
    }),
    cycle: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The clearing cycle that the network total record applies to. Mastercard only.',
      }),
    ),
    currency: t.String({ description: '3-character alphabetic ISO 4217 code.' }),
    is_complete: t.Boolean({
      description:
        'Indicates that all settlement records related to this Network Total are available in the details endpoint.',
    }),
    amounts: t.Object({
      gross_settlement: t.Integer({
        maximum: 9007199254740991,
        description: "Total settlement amount excluding interchange, in currency's smallest unit.",
      }),
      interchange_fees: t.Integer({
        maximum: 9007199254740991,
        description: "Interchange amount, in currency's smallest unit.",
      }),
      visa_charges: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Charges specific to Visa/Interlink, in currency's smallest unit.",
        }),
      ),
      net_settlement: t.Integer({
        maximum: 9007199254740991,
        description:
          "`gross_settlement` net of `interchange_fees` and `visa_charges` (if applicable), in currency's smallest unit.",
      }),
    }),
    created: t.Date({
      description: 'RFC 3339 timestamp for when the record was created. UTC time zone.',
    }),
    updated: t.Date({
      description: 'RFC 3339 timestamp for when the record was last updated. UTC time zone.',
    }),
  },
  {
    examples: [
      {
        token: '12cf7505-06a8-435e-b1c7-4c430d02f6c3',
        network: 'VISA',
        institution_id: '1000000000',
        settlement_institution_id: '1000000001',
        settlement_service: '015',
        report_date: '2025-02-25',
        currency: 'CAD',
        is_complete: true,
        amounts: {
          gross_settlement: 100,
          interchange_fees: -25,
          visa_charges: 10,
          net_settlement: 85,
        },
        created: '2025-02-25T13:07:31.419631Z',
        updated: '2025-02-25T13:07:31.419631Z',
      },
    ],
    title: 'Network Total',
  },
)

export const NetworkTotalsListSchema = t.Object(
  {
    data: t.Array(NetworkTotalSchema),
    has_more: t.Boolean({
      description: 'Indicates whether there are more network total records to be retrieved.',
    }),
  },
  {
    examples: [
      {
        data: [
          {
            token: '12cf7505-06a8-435e-b1c7-4c430d02f6c3',
            network: 'VISA',
            institution_id: '1000000000',
            settlement_institution_id: '1000000001',
            settlement_service: '015',
            report_date: '2025-02-25',
            currency: 'CAD',
            is_complete: true,
            amounts: {
              gross_settlement: 100,
              interchange_fees: -25,
              visa_charges: 10,
              net_settlement: 85,
            },
            created: '2025-02-25T13:07:31.419631Z',
            updated: '2025-02-25T13:07:31.419631Z',
          },
          {
            token: '0604c316-17f0-456d-9ac7-7d94252acb1a',
            network: 'INTERLINK',
            institution_id: '1000000000',
            settlement_institution_id: '1000000001',
            settlement_service: '001',
            report_date: '2025-02-25',
            currency: 'USD',
            is_complete: true,
            amounts: {
              gross_settlement: 200,
              interchange_fees: -50,
              visa_charges: 10,
              net_settlement: 160,
            },
            created: '2025-02-25T13:07:31.419631Z',
            updated: '2025-02-25T13:07:31.419631Z',
          },
          {
            token: '700a1c78-04ed-47e2-8160-b1e18914ec7b',
            network: 'MASTERCARD',
            institution_id: '031511',
            settlement_institution_id: '031511',
            settlement_service: 'US00000001',
            report_date: '2025-02-25',
            currency: 'USD',
            cycle: 1,
            is_complete: false,
            amounts: { gross_settlement: 100, interchange_fees: -25, net_settlement: 75 },
            created: '2025-02-25T13:07:31.419631Z',
            updated: '2025-02-25T13:07:31.419631Z',
          },
          {
            token: 'e05d5448-210e-4cc3-bd0d-d54d3c6c9a9f',
            network: 'MASTERCARD',
            institution_id: '031511',
            settlement_institution_id: '031511',
            settlement_service: 'US00000001',
            report_date: '2025-02-25',
            currency: 'USD',
            cycle: 2,
            is_complete: true,
            amounts: { gross_settlement: 100, interchange_fees: -25, net_settlement: 75 },
            created: '2025-02-25T13:07:31.419631Z',
            updated: '2025-02-25T13:07:31.419631Z',
          },
        ],
        has_more: false,
      },
    ],
    title: 'Network Totals Response',
  },
)

export const SimulateReceiptRequestSchema = t.Object(
  {
    financial_account_token: t.String({ format: 'uuid', description: 'Financial Account Token' }),
    token: t.String({
      format: 'uuid',
      description:
        'Customer-generated payment token used to uniquely identify the simulated payment',
    }),
    receipt_type: t.UnionEnum(['RECEIPT_CREDIT', 'RECEIPT_DEBIT'], {
      description: 'Receipt Type',
      default: undefined,
    }),
    amount: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Amount' }),
    memo: t.Optional(t.String({ description: 'Memo' })),
  },
  { title: 'Simulate Receipt Request' },
)

export const ResultSchema = t.UnionEnum(['APPROVED', 'DECLINED'], {
  title: 'Result',
  default: undefined,
})

export const SimulatePaymentResponseSchema = t.Object(
  {
    result: ResultSchema,
    transaction_event_token: t.String({ format: 'uuid', description: 'Transaction Event Token' }),
    debugging_request_id: t.String({ format: 'uuid', description: 'Debugging Request Id' }),
  },
  { title: 'Simulate Payment Response' },
)

export const SimulateOriginationReleaseRequestSchema = t.Object(
  { payment_token: t.String({ format: 'uuid', description: 'Payment Token' }) },
  { title: 'Simulate Origination Release Request' },
)

export const SimulateOriginationReturnRequestSchema = t.Object(
  {
    payment_token: t.String({ format: 'uuid', description: 'Payment Token' }),
    return_reason_code: t.Optional(
      t.String({ pattern: '^R[0-9][0-9]$', description: 'Return Reason Code', default: 'R01' }),
    ),
  },
  { title: 'Simulate Origination Return Request' },
)

export const SupportedSimulationTypesSchema = t.UnionEnum(
  [
    'ACH_ORIGINATION_REVIEWED',
    'ACH_ORIGINATION_RELEASED',
    'ACH_ORIGINATION_PROCESSED',
    'ACH_ORIGINATION_SETTLED',
    'ACH_RECEIPT_SETTLED',
    'ACH_RECEIPT_RELEASED',
    'ACH_RECEIPT_RELEASED_EARLY',
    'ACH_RETURN_INITIATED',
    'ACH_RETURN_PROCESSED',
    'ACH_RETURN_SETTLED',
    'STABLECOIN_REVIEWED',
  ],
  { title: 'Supported Simulation Types', default: undefined },
)

export const SupportedSimulationDeclineReasonsSchema = t.UnionEnum(
  [
    'PROGRAM_TRANSACTION_LIMIT_EXCEEDED',
    'PROGRAM_DAILY_LIMIT_EXCEEDED',
    'PROGRAM_MONTHLY_LIMIT_EXCEEDED',
  ],
  { title: 'Supported Simulation Decline Reasons', default: undefined },
)

export const SimulateActionRequestSchema = t.Object(
  {
    event_type: SupportedSimulationTypesSchema,
    return_reason_code: t.Optional(t.String({ description: 'Return Reason Code' })),
    decline_reason: t.Optional(SupportedSimulationDeclineReasonsSchema),
    return_addenda: t.Optional(t.String({ description: 'Return Addenda' })),
    date_of_death: t.Optional(t.Date({ description: 'Date of Death for ACH Return' })),
  },
  { title: 'Simulate Action Request' },
)

export const TokenizationEventOutcomeSchema = t.UnionEnum(
  [
    'APPROVED',
    'DECLINED',
    'NOTIFICATION_DELIVERED',
    'REQUIRE_ADDITIONAL_AUTHENTICATION',
    'TOKEN_ACTIVATED',
    'TOKEN_CREATED',
    'TOKEN_DEACTIVATED',
    'TOKEN_DELETED_FROM_CONSUMER_APP',
    'TOKEN_INACTIVE',
    'TOKEN_STATE_UNKNOWN',
    'TOKEN_SUSPENDED',
    'TOKEN_UPDATED',
  ],
  {
    title: 'Tokenization Event Outcome',
    description: 'Enum representing the result of the tokenization event',
    default: undefined,
  },
)

export const TokenizationDeclineReasonSchema = t.UnionEnum(
  [
    'ACCOUNT_SCORE_1',
    'DEVICE_SCORE_1',
    'ALL_WALLET_DECLINE_REASONS_PRESENT',
    'WALLET_RECOMMENDED_DECISION_RED',
    'CVC_MISMATCH',
    'CARD_EXPIRY_MONTH_MISMATCH',
    'CARD_EXPIRY_YEAR_MISMATCH',
    'CARD_INVALID_STATE',
    'CUSTOMER_RED_PATH',
    'INVALID_CUSTOMER_RESPONSE',
    'NETWORK_FAILURE',
    'GENERIC_DECLINE',
    'DIGITAL_CARD_ART_REQUIRED',
    'INVALID_PAN',
  ],
  {
    title: 'Tokenization Decline Reason',
    description: 'Reason code for why a tokenization was declined',
    default: undefined,
  },
)

export const TokenizationTfaReasonSchema = t.UnionEnum(
  [
    'WALLET_RECOMMENDED_TFA',
    'SUSPICIOUS_ACTIVITY',
    'DEVICE_RECENTLY_LOST',
    'TOO_MANY_RECENT_ATTEMPTS',
    'TOO_MANY_RECENT_TOKENS',
    'TOO_MANY_DIFFERENT_CARDHOLDERS',
    'OUTSIDE_HOME_TERRITORY',
    'HAS_SUSPENDED_TOKENS',
    'HIGH_RISK',
    'ACCOUNT_SCORE_LOW',
    'DEVICE_SCORE_LOW',
    'CARD_STATE_TFA',
    'HARDCODED_TFA',
    'CUSTOMER_RULE_TFA',
    'DEVICE_HOST_CARD_EMULATION',
  ],
  {
    title: 'Tokenization TFA Reason',
    description: 'Reason code for why a tokenization required two-factor authentication',
    default: undefined,
  },
)

export const TokenizationRuleResultSchema = t.Object(
  {
    auth_rule_token: t.Union([t.Null(), t.String({ format: 'uuid' })], {
      description:
        'The Auth Rule Token associated with the rule. If this is set to null, then the result was not associated with a customer-configured rule. This may happen in cases where a tokenization is declined or requires TFA due to a Lithic-configured security or compliance rule, for example.',
    }),
    result: t.UnionEnum(['APPROVED', 'DECLINED', 'REQUIRE_TFA', 'ERROR'], {
      description: 'The result associated with this rule',
      default: undefined,
    }),
    name: t.Union([t.Null(), t.String()], {
      description: 'The name for the rule, if any was configured',
    }),
    explanation: t.Union([t.Null(), t.String()], {
      description: "A human-readable explanation outlining the motivation for the rule's result",
    }),
  },
  { title: 'Tokenization Rule Result' },
)

export const TokenizationEventSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        description: 'Date and time when the tokenization event first occurred. UTC time zone.',
      }),
    ),
    result: t.Optional(TokenizationEventOutcomeSchema),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Globally unique identifier for a Tokenization Event',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'TOKENIZATION_2FA',
          'TOKENIZATION_AUTHORIZATION',
          'TOKENIZATION_DECISIONING',
          'TOKENIZATION_ELIGIBILITY_CHECK',
          'TOKENIZATION_UPDATED',
        ],
        {
          description: 'Enum representing the type of tokenization event that occurred',
          default: undefined,
        },
      ),
    ),
    tokenization_decline_reasons: t.Optional(
      t.Array(TokenizationDeclineReasonSchema, {
        description: 'List of reasons why the tokenization was declined',
      }),
    ),
    tokenization_tfa_reasons: t.Optional(
      t.Array(TokenizationTfaReasonSchema, {
        description: 'List of reasons why two-factor authentication was required',
      }),
    ),
    rule_results: t.Optional(
      t.Array(TokenizationRuleResultSchema, {
        description: 'Results from rules that were evaluated for this tokenization',
      }),
    ),
  },
  { title: 'Tokenization Event' },
)

export const TfaMethodSchema = t.Object(
  {
    method: t.UnionEnum(['SMS', 'EMAIL'], {
      description: 'Method used to deliver the one-time authentication code',
      default: undefined,
    }),
    destination: t.String({
      example: 'XXXX1234',
      description: 'Destination for the authentication code, as provided by the card network',
    }),
  },
  { title: 'Tokenization TFA Method' },
)

export const TokenizationSchema = t.Object(
  {
    account_token: t.String({
      format: 'uuid',
      description: 'The account token associated with the card being tokenized.',
    }),
    card_token: t.String({
      format: 'uuid',
      description: 'The card token associated with the card being tokenized.',
    }),
    created_at: t.Date({
      description: 'Date and time when the tokenization first occurred. UTC time zone.',
    }),
    device_id: t.Optional(
      t.Union([
        t.String({ description: 'The device identifier associated with the tokenization.' }),
        t.Null(),
      ]),
    ),
    digital_card_art_token: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Specifies the digital card art displayed in the user's digital wallet after tokenization. This will be null if the tokenization was created without an associated digital card art. See [Flexible Card Art Guide](https://docs.lithic.com/docs/about-digital-wallets#flexible-card-art).",
        }),
        t.Null(),
      ]),
    ),
    events: t.Optional(
      t.Array(TokenizationEventSchema, {
        description: 'A list of events related to the tokenization.',
      }),
    ),
    status: t.UnionEnum(
      [
        'ACTIVE',
        'DEACTIVATED',
        'INACTIVE',
        'PAUSED',
        'PENDING_2FA',
        'PENDING_ACTIVATION',
        'UNKNOWN',
      ],
      { description: 'The status of the tokenization request', default: undefined },
    ),
    tfa_methods: t.Optional(
      t.Array(TfaMethodSchema, {
        description:
          'Available authentication methods for an agent tokenization pending two-factor authentication. Empty when no methods are available or authentication is no longer pending',
      }),
    ),
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for a Tokenization',
    }),
    token_requestor_name: t.Union(
      [
        t.UnionEnum(
          [
            'AMAZON_ONE',
            'ANDROID_PAY',
            'APPLE_PAY',
            'FACEBOOK',
            'FITBIT_PAY',
            'GARMIN_PAY',
            'GOOGLE_PAY',
            'MICROSOFT_PAY',
            'NETFLIX',
            'SAMSUNG_PAY',
            'UNKNOWN',
            'VISA_CHECKOUT',
          ],
          { title: 'Digital wallet type', description: 'Digital wallet type', default: undefined },
        ),
        t.String({
          title: 'Merchant name',
          description: 'Merchant name for merchant tokenizations',
        }),
      ],
      {
        description:
          'The entity that requested the tokenization. For digital wallets, this will be one of the defined wallet types. For merchant tokenizations, this will be a free-form merchant name string.',
      },
    ),
    token_unique_reference: t.String({
      description: "The network's unique reference for the tokenization.",
    }),
    dpan: t.Union([
      t.String({ description: 'The dynamic pan assigned to the token by the network.' }),
      t.Null(),
    ]),
    payment_account_reference_id: t.Optional(
      t.Union([
        t.String({ description: "The network's unique reference for the card that is tokenized." }),
        t.Null(),
      ]),
    ),
    tokenization_channel: t.UnionEnum(['DIGITAL_WALLET', 'MERCHANT', 'AGENT_PAY'], {
      description: 'The channel through which the tokenization was made.',
      default: undefined,
    }),
    updated_at: t.Date({
      description: 'Latest date and time when the tokenization was updated. UTC time zone.',
    }),
  },
  { title: 'Tokenization' },
)

export const SimulateEnrollmentReviewRequestSchema = t.Object(
  {
    account_holder_token: t.Optional(
      t.String({ description: 'The account holder which to perform the simulation upon.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['ACCEPTED', 'REJECTED', 'PENDING_REVIEW'], {
        description: "An account holder's status for use within the simulation.",
        default: undefined,
      }),
    ),
    status_reasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'PRIMARY_BUSINESS_ENTITY_ID_VERIFICATION_FAILURE',
            'PRIMARY_BUSINESS_ENTITY_ADDRESS_VERIFICATION_FAILURE',
            'PRIMARY_BUSINESS_ENTITY_NAME_VERIFICATION_FAILURE',
            'PRIMARY_BUSINESS_ENTITY_BUSINESS_OFFICERS_NOT_MATCHED',
            'PRIMARY_BUSINESS_ENTITY_SOS_FILING_INACTIVE',
            'PRIMARY_BUSINESS_ENTITY_SOS_NOT_MATCHED',
            'PRIMARY_BUSINESS_ENTITY_CMRA_FAILURE',
            'PRIMARY_BUSINESS_ENTITY_WATCHLIST_FAILURE',
            'PRIMARY_BUSINESS_ENTITY_REGISTERED_AGENT_FAILURE',
            'CONTROL_PERSON_BLOCKLIST_ALERT_FAILURE',
            'CONTROL_PERSON_ID_VERIFICATION_FAILURE',
            'CONTROL_PERSON_DOB_VERIFICATION_FAILURE',
            'CONTROL_PERSON_NAME_VERIFICATION_FAILURE',
            'BENEFICIAL_OWNER_INDIVIDUAL_DOB_VERIFICATION_FAILURE',
            'BENEFICIAL_OWNER_INDIVIDUAL_BLOCKLIST_ALERT_FAILURE',
            'BENEFICIAL_OWNER_INDIVIDUAL_ID_VERIFICATION_FAILURE',
            'BENEFICIAL_OWNER_INDIVIDUAL_NAME_VERIFICATION_FAILURE',
          ],
          { default: undefined },
        ),
        {
          description:
            'Status reason that will be associated with the simulated account holder status. Only required for a `REJECTED` status.',
        },
      ),
    ),
  },
  { title: 'Simulate account holder enrollment review request body' },
)

export const AccountHolderResponseSchema = t.Object(
  {
    token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Globally unique identifier for the account holder.',
      }),
    ),
    account_token: t.Optional(
      t.String({ format: 'uuid', description: 'Globally unique identifier for the account.' }),
    ),
    business_account_token: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only applicable for customers using the KYC-Exempt workflow to enroll authorized users of businesses. Pass the account_token of the enrolled business associated with the AUTHORIZED_USER in this field.',
        }),
        t.Null(),
      ]),
    ),
    created: t.Optional(
      t.Date({ description: 'Timestamp of when the account holder was created.' }),
    ),
    exemption_type: t.Optional(
      t.Union([
        t.UnionEnum(['AUTHORIZED_USER', 'PREPAID_CARD_USER'], {
          description:
            'The type of KYC exemption for a KYC-Exempt Account Holder. `null` if the account holder is not KYC-Exempt.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Customer-provided token that indicates a relationship with an object outside of the Lithic ecosystem.',
        }),
        t.Null(),
      ]),
    ),
    user_type: t.Optional(
      t.UnionEnum(['BUSINESS', 'INDIVIDUAL'], {
        description:
          'The type of Account Holder. If the type is "INDIVIDUAL", the "individual" attribute will be present.\n\nIf the type is "BUSINESS" then the "business_entity", "control_person", "beneficial_owner_individuals",\n"naics_code", "nature_of_business", and "website_url" attributes will be present.',
        default: undefined,
      }),
    ),
    verification_application: t.Optional(VerificationApplicationSchema),
    individual: t.Optional(Individual2Schema),
    business_entity: t.Optional(KybBusinessEntitySchema),
    beneficial_owner_individuals: t.Optional(
      t.Array(Individual2Schema, {
        minItems: 0,
        description:
          'Only present when user_type == "BUSINESS". You must submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information. See [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
      }),
    ),
    control_person: t.Optional(Individual2Schema),
    naics_code: t.Optional(
      t.Union([
        t.String({
          description:
            'Only present when user_type == "BUSINESS". 6-digit North American Industry Classification System (NAICS) code for the business.',
        }),
        t.Null(),
      ]),
    ),
    nature_of_business: t.Optional(
      t.String({
        description:
          'Only present when user_type == "BUSINESS". User-submitted description of the business.',
      }),
    ),
    website_url: t.Optional(
      t.String({
        description: 'Only present when user_type == "BUSINESS". Business\'s primary website.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          '(Deprecated. Use control_person.email when user_type == "BUSINESS".\nUse individual.phone_number when user_type == "INDIVIDUAL".)\nPrimary email of Account Holder.\n',
      }),
    ),
    phone_number: t.Optional(
      t.String({
        description:
          '(Deprecated. Use control_person.phone_number when user_type == "BUSINESS".\nUse individual.phone_number when user_type == "INDIVIDUAL".)\nPrimary phone of Account Holder, entered in E.164 format.\n',
      }),
    ),
    status: t.Optional(StatusSchema),
    status_reasons: t.Optional(
      t.Array(StatusReasonsSchema, {
        description:
          '(Deprecated. Use verification_application.status_reasons)\nReason for the evaluation status.',
      }),
    ),
    required_documents: t.Optional(
      t.Array(RequiredDocumentSchema, {
        description:
          'Only present for "KYB_BASIC" and "KYC_ADVANCED" workflows. A list of documents required for the account holder to be approved.',
      }),
    ),
  },
  { title: 'Account Holder' },
)

export const SimulateEnrollmentDocumentReviewRequestSchema = t.Object(
  {
    document_upload_token: t.String({
      description: 'The account holder document upload which to perform the simulation upon.',
    }),
    status: t.UnionEnum(['UPLOADED', 'ACCEPTED', 'REJECTED', 'PARTIAL_APPROVAL'], {
      description: "An account holder document's upload status for use within the simulation.",
      default: undefined,
    }),
    status_reason: t.Optional(DocumentUploadStatusReasonsSchema),
    accepted_entity_status_reasons: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of status reasons associated with a KYB account holder in PENDING_REVIEW',
      }),
    ),
  },
  { title: 'Simulate account holder enrollment document review request body' },
)

export const SimulateAuthenticationRequestSchema = t.Object(
  {
    merchant: t.Object(
      {
        country: t.String({
          example: 'USA',
          description:
            'Country of the address provided by the cardholder in ISO 3166-1 alpha-3 format (e.g. USA)',
        }),
        id: t.String({
          minLength: 1,
          maxLength: 15,
          example: 'OODKZAPJVN4YS7O',
          description:
            'Unique identifier to identify the payment card acceptor. Corresponds to `merchant_acceptor_id` in authorization.',
        }),
        mcc: t.String({
          example: '5812',
          description:
            'Merchant category code for the transaction to be simulated. A four-digit number listed in ISO 18245. Supported merchant category codes can be found [here](https://docs.lithic.com/docs/transactions#merchant-category-codes-mccs).',
        }),
        name: t.String({
          minLength: 1,
          maxLength: 25,
          example: 'COFFEE SHOP',
          description:
            'Merchant descriptor, corresponds to `descriptor` in authorization. If CHALLENGE keyword is included, Lithic will trigger a challenge.',
        }),
      },
      { description: 'Merchant information for the simulated transaction' },
    ),
    pan: t.String({
      minLength: 16,
      maxLength: 16,
      example: '4111111289144142',
      description: 'Sixteen digit card number.',
    }),
    transaction: t.Object(
      {
        amount: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Amount (in cents) to authenticate.',
        }),
        currency: t.String({
          example: 'GBP',
          description: '3-character alphabetic ISO 4217 currency code.',
        }),
      },
      { description: 'Transaction details for the simulation' },
    ),
    card_expiry_check: t.Optional(
      t.UnionEnum(['MATCH', 'MISMATCH', 'NOT_PRESENT'], {
        description:
          'When set will use the following values as part of the Simulated Authentication. When not set defaults to MATCH',
        default: undefined,
      }),
    ),
  },
  {
    title: '3DS Simulation Request object',
    description: 'Request object for simulating a 3DS authentication',
  },
)

export const AddressMatchResultSchema = t.UnionEnum(
  ['MATCH', 'MATCH_ADDRESS_ONLY', 'MATCH_ZIP_ONLY', 'MISMATCH', 'NOT_PRESENT'],
  {
    title: 'Address Match Result',
    description:
      "Lithic's evaluation result comparing the transaction's address data with the cardholder KYC data if it exists. In the event Lithic does not have any Cardholder KYC data, or the transaction does not contain any address data, NOT_PRESENT will be returned",
    default: undefined,
  },
)

export const AuthenticationSchema = t.Object(
  {
    account_type: t.Union([
      t.Union([t.Literal('CREDIT'), t.Literal('DEBIT'), t.Literal('NOT_APPLICABLE'), t.Null()], {
        description:
          'Type of account/card that is being used for the transaction. Maps to EMV 3DS field `acctType`.',
      }),
      t.Null(),
    ]),
    additional_data: t.Optional(
      t.Union([
        t.Object(
          {
            network_decision: t.Optional(
              t.Union([
                t.Union([t.Literal('LOW_RISK'), t.Literal('NOT_LOW_RISK'), t.Null()], {
                  description:
                    'Mastercard only: Indicates whether the network would have considered the authentication request to be low risk or not.',
                }),
                t.Null(),
              ]),
            ),
            network_risk_score: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Mastercard only: Assessment by the network of the authentication risk level, with a higher value indicating a higher amount of risk. Permitted values: Integer between 0-950, in increments of 50.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Object containing additional data about the 3DS request that is beyond the EMV 3DS standard spec (e.g., specific fields that only certain card networks send but are not required across all 3DS requests).',
          },
        ),
        t.Null(),
      ]),
    ),
    app: t.Optional(
      t.Union([
        t.Object(
          {
            device_info: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Raw device information - base64-encoded JSON object. Maps to EMV 3DS field `deviceInfo`.',
                }),
                t.Null(),
              ]),
            ),
            ip: t.Optional(
              t.Union([t.String({ description: 'IP address of the device.' }), t.Null()]),
            ),
            platform: t.Optional(
              t.Union([
                t.String({ description: 'Device platform: Android, iOS, Windows, etc.' }),
                t.Null(),
              ]),
            ),
            device: t.Optional(
              t.Union([
                t.String({ description: 'Device model: e.g. "Apple iPhone 16".' }),
                t.Null(),
              ]),
            ),
            os: t.Optional(
              t.Union([
                t.String({ description: 'Operating System: e.g. "Android 12", "iOS 17.1".' }),
                t.Null(),
              ]),
            ),
            locale: t.Optional(
              t.Union([t.String({ description: 'Device locale: e.g. "en-US".' }), t.Null()]),
            ),
            time_zone: t.Optional(
              t.Union([
                t.String({
                  description: 'Time zone offset in minutes between UTC and device local time.',
                }),
                t.Null(),
              ]),
            ),
            screen_width: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Screen width in pixels.' }),
                t.Null(),
              ]),
            ),
            screen_height: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'Screen height in pixels.' }),
                t.Null(),
              ]),
            ),
            latitude: t.Optional(
              t.Union([
                t.Number({
                  minimum: -90,
                  maximum: 90,
                  description: 'Latitude coordinate of current device location.',
                }),
                t.Null(),
              ]),
            ),
            longitude: t.Optional(
              t.Union([
                t.Number({
                  minimum: -180,
                  maximum: 180,
                  description: 'Longitude coordinate of current device location.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              "Object containing data about the app used in the e-commerce transaction. Present if the channel is 'APP_BASED'.",
          },
        ),
        t.Null(),
      ]),
    ),
    authentication_request_type: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('ADD_CARD'),
            t.Literal('BILLING_AGREEMENT'),
            t.Literal('DELAYED_SHIPMENT'),
            t.Literal('EMV_TOKEN_CARDHOLDER_VERIFICATION'),
            t.Literal('INSTALLMENT_TRANSACTION'),
            t.Literal('MAINTAIN_CARD'),
            t.Literal('PAYMENT_TRANSACTION'),
            t.Literal('RECURRING_TRANSACTION'),
            t.Literal('SPLIT_PAYMENT'),
            t.Literal('SPLIT_SHIPMENT'),
            t.Null(),
          ],
          {
            description:
              'Type of authentication request - i.e., the type of transaction or interaction is causing the merchant to request an authentication. Maps to EMV 3DS field `threeDSRequestorAuthenticationInd`.',
          },
        ),
        t.Null(),
      ]),
    ),
    authentication_result: t.UnionEnum(
      ['DECLINE', 'SUCCESS', 'PENDING_CHALLENGE', 'PENDING_DECISION'],
      {
        description: 'Indicates the outcome of the 3DS authentication process.',
        default: undefined,
      },
    ),
    browser: t.Optional(
      t.Union([
        t.Object(
          {
            accept_header: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Content of the HTTP accept headers as sent from the cardholder's browser to the 3DS requestor (e.g., merchant or digital wallet).",
                }),
                t.Null(),
              ]),
            ),
            ip: t.Optional(
              t.Union([t.String({ format: 'ipv4' }), t.String({ format: 'ipv6' }), t.Null()], {
                description:
                  'IP address of the browser as returned by the HTTP headers to the 3DS requestor (e.g., merchant or digital wallet). Maps to EMV 3DS field `browserIP`.',
              }),
            ),
            java_enabled: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    "Indicates whether the cardholder's browser has the ability to execute Java. Maps to EMV 3DS field `browserJavaEnabled`.",
                }),
                t.Null(),
              ]),
            ),
            javascript_enabled: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    "Indicates whether the cardholder's browser has the ability to execute JavaScript. Maps to EMV 3DS field `browserJavascriptEnabled`.",
                }),
                t.Null(),
              ]),
            ),
            language: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Language of the cardholder's browser as defined in IETF BCP47. Maps to EMV 3DS field `browserLanguage`.",
                }),
                t.Null(),
              ]),
            ),
            time_zone: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Time zone offset in minutes between UTC and browser local time. Maps to EMV 3DS field `browserTz`.',
                }),
                t.Null(),
              ]),
            ),
            user_agent: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Content of the HTTP user-agent header. Maps to EMV 3DS field `browserUserAgent`.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              "Object containing data about the browser used in the e-commerce transaction. Present if the channel is 'BROWSER'.",
          },
        ),
        t.Null(),
      ]),
    ),
    card_expiry_check: t.UnionEnum(['MATCH', 'MISMATCH', 'NOT_PRESENT'], {
      description:
        "Indicates whether the expiration date provided by the cardholder during checkout matches Lithic's record of the card's expiration date.",
      default: undefined,
    }),
    card_token: t.String({
      format: 'uuid',
      description:
        'Globally unique identifier for the card on which the 3DS authentication has occurred. Permitted values: 36-digit version 4 UUID (including hyphens).',
    }),
    cardholder: t.Object(
      {
        address_match: t.Optional(
          t.Union([
            t.Boolean({
              description:
                'Indicates whether the shipping address and billing address provided by the cardholder are the same. This value - and assessment of whether the addresses match - is provided directly in the 3DS request and is not determined by Lithic. Maps to EMV 3DS field `addrMatch`.',
            }),
            t.Null(),
          ]),
        ),
        address_on_file_match: t.Optional(AddressMatchResultSchema),
        billing_address: t.Optional(
          t.Object(
            {
              address1: t.Optional(
                t.Union([
                  t.String({
                    description: 'First line of the street address provided by the cardholder.',
                  }),
                  t.Null(),
                ]),
              ),
              address2: t.Optional(
                t.Union([
                  t.String({
                    description: 'Second line of the street address provided by the cardholder.',
                  }),
                  t.Null(),
                ]),
              ),
              address3: t.Optional(
                t.Union([
                  t.String({
                    description: 'Third line of the street address provided by the cardholder.',
                  }),
                  t.Null(),
                ]),
              ),
              city: t.Optional(
                t.Union([
                  t.String({ description: 'City of the address provided by the cardholder.' }),
                  t.Null(),
                ]),
              ),
              country: t.Optional(
                t.Union([
                  t.String({
                    minLength: 3,
                    maxLength: 3,
                    description:
                      'Country of the address provided by the cardholder in ISO 3166-1 alpha-3 format (e.g. USA)',
                  }),
                  t.Null(),
                ]),
              ),
              postal_code: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Postal code (e.g., ZIP code) of the address provided by the cardholder',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Object containing data on the billing address provided during the transaction.',
            },
          ),
        ),
        email: t.Optional(
          t.Union([
            t.String({
              minLength: 1,
              maxLength: 254,
              description:
                'Email address that is either provided by the cardholder or is on file with the merchant in a 3RI request. Maps to EMV 3DS field `email`.',
            }),
            t.Null(),
          ]),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              minLength: 1,
              maxLength: 45,
              description: 'Name of the cardholder. Maps to EMV 3DS field `cardholderName`.',
            }),
            t.Null(),
          ]),
        ),
        phone_number_home: t.Optional(
          t.Union([
            t.String({
              minLength: 1,
              maxLength: 16,
              description:
                'Home phone number in E.164 format provided by the cardholder. Maps to EMV 3DS fields `homePhone.cc` and `homePhone.subscriber`.',
            }),
            t.Null(),
          ]),
        ),
        phone_number_mobile: t.Optional(
          t.Union([
            t.String({
              minLength: 1,
              maxLength: 16,
              description:
                'Mobile/cell phone number in E.164 format provided by the cardholder. Maps to EMV 3DS fields `mobilePhone.cc` and `mobilePhone.subscriber`.',
            }),
            t.Null(),
          ]),
        ),
        phone_number_work: t.Optional(
          t.Union([
            t.String({
              minLength: 1,
              maxLength: 16,
              description:
                'Work phone number in E.164 format provided by the cardholder. Maps to EMV 3DS fields `workPhone.cc` and `workPhone.subscriber`.',
            }),
            t.Null(),
          ]),
        ),
        shipping_address: t.Optional(
          t.Object(
            {
              address1: t.Optional(
                t.Union([
                  t.String({
                    description: 'First line of the street address provided by the cardholder.',
                  }),
                  t.Null(),
                ]),
              ),
              address2: t.Optional(
                t.Union([
                  t.String({
                    description: 'Second line of the street address provided by the cardholder.',
                  }),
                  t.Null(),
                ]),
              ),
              address3: t.Optional(
                t.Union([
                  t.String({
                    description: 'Third line of the street address provided by the cardholder.',
                  }),
                  t.Null(),
                ]),
              ),
              city: t.Optional(
                t.Union([
                  t.String({ description: 'City of the address provided by the cardholder.' }),
                  t.Null(),
                ]),
              ),
              country: t.Optional(
                t.Union([
                  t.String({
                    minLength: 3,
                    maxLength: 3,
                    description:
                      'Country of the address provided by the cardholder in ISO 3166-1 alpha-3 format (e.g. USA)',
                  }),
                  t.Null(),
                ]),
              ),
              postal_code: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'Postal code (e.g., ZIP code) of the address provided by the cardholder',
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Object containing data on the shipping address provided during the transaction.',
            },
          ),
        ),
      },
      {
        description: 'Object containing data about the cardholder provided during the transaction.',
      },
    ),
    challenge_metadata: t.Optional(
      t.Union([
        t.Object(
          {
            method_type: t.UnionEnum(['SMS_OTP', 'OUT_OF_BAND'], {
              description: 'The type of challenge method used for authentication.',
              default: undefined,
            }),
            phone_number: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The phone number used for delivering the OTP. Relevant only for SMS_OTP method.',
                }),
                t.Null(),
              ]),
            ),
            status: t.UnionEnum(
              [
                'SUCCESS',
                'PENDING',
                'SMS_DELIVERY_FAILED',
                'CARDHOLDER_TIMEOUT',
                'CANCELED_VIA_CHALLENGE_UI',
                'CANCELED_OOB',
                'ATTEMPTS_EXCEEDED',
                'ABORTED',
                'ERROR',
              ],
              {
                description:
                  'Indicates the status of the challenge\n\n* SUCCESS - Cardholder completed the challenge successfully\n* PENDING - Challenge was issued to the cardholder and was not completed yet\n* SMS_DELIVERY_FAILED - Lithic confirmed undeliverability of the SMS to the provided phone number. Relevant only for SMS_OTP method\n* CARDHOLDER_TIMEOUT - Cardholder failed to complete the challenge within the given challenge TTL\n* CANCELED_VIA_CHALLENGE_UI - Cardholder canceled the challenge by selecting "cancel" on the challenge UI\n* CANCELED_OOB - Cardholder canceled the challenge out of band\n* ATTEMPTS_EXCEEDED - Cardholder failed the challenge by either entering an incorrect OTP more than the allowed number of times or requesting a new OTP more than the allowed number of times\n* ABORTED - Merchant aborted authentication after a challenge was requested\n* ERROR - The challenge failed for a reason different than those documented',
                default: undefined,
              },
            ),
          },
          {
            description:
              'Metadata about the challenge method and delivery. Only present when a challenge is triggered.',
          },
        ),
        t.Null(),
      ]),
    ),
    challenge_orchestrated_by: t.Optional(
      t.Union([
        t.Union([t.Literal('LITHIC'), t.Literal('CUSTOMER'), t.Literal('NO_CHALLENGE'), t.Null()], {
          description:
            "Entity that orchestrates the challenge. This won't be set for authentications for which a decision has not yet been made (e.g. in-flight customer decisioning request).",
        }),
        t.Null(),
      ]),
    ),
    channel: t.UnionEnum(['APP_BASED', 'BROWSER', 'THREE_DS_REQUESTOR_INITIATED'], {
      description:
        'Channel in which the authentication occurs. Maps to EMV 3DS field `deviceChannel`.',
      default: undefined,
    }),
    created: t.Date({
      description:
        "Date and time when the authentication was created in Lithic's system. Permitted values: Date string in the ISO 8601 format yyyy-MM-dd'T'hh:mm:ssZ.",
    }),
    decision_made_by: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('LITHIC_RULES'),
            t.Literal('LITHIC_DEFAULT'),
            t.Literal('CUSTOMER_RULES'),
            t.Literal('CUSTOMER_ENDPOINT'),
            t.Literal('NETWORK'),
            t.Literal('UNKNOWN'),
            t.Null(),
          ],
          {
            description:
              "Entity that made the authentication decision. This won't be set for authentications for which a decision has not yet been made (e.g. in-flight customer decisioning request).",
          },
        ),
        t.Null(),
      ]),
    ),
    merchant: t.Object(
      {
        country: t.Optional(
          t.Union([
            t.String({
              minLength: 3,
              maxLength: 3,
              description:
                'Country code of the merchant requesting 3DS authentication. Maps to EMV 3DS field `merchantCountryCode`. Permitted values: ISO 3166-1 alpha-3 country code (e.g., USA). May not be present for non-payment authentications.',
            }),
            t.Null(),
          ]),
        ),
        id: t.Optional(
          t.Union([
            t.String({
              description:
                'Merchant identifier as assigned by the acquirer. Maps to EMV 3DS field `acquirerMerchantId`. May not be present for non-payment authentications.',
            }),
            t.Null(),
          ]),
        ),
        mcc: t.Optional(
          t.Union([
            t.String({
              minLength: 4,
              maxLength: 4,
              description:
                'Merchant category code assigned to the merchant that describes its business activity type. Maps to EMV 3DS field `mcc`. May not be present for non-payment authentications.',
            }),
            t.Null(),
          ]),
        ),
        name: t.Optional(
          t.Union([
            t.String({
              description:
                'Name of the merchant. Maps to EMV 3DS field `merchantName`. May not be present for non-payment authentications.',
            }),
            t.Null(),
          ]),
        ),
        risk_indicator: t.Object(
          {
            delivery_email_address: t.Optional(
              t.Union([
                t.String({
                  description:
                    'In transactions with electronic delivery, email address to which merchandise is delivered. Maps to EMV 3DS field `deliveryEmailAddress`.',
                }),
                t.Null(),
              ]),
            ),
            delivery_time_frame: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.Literal('ELECTRONIC_DELIVERY'),
                    t.Literal('OVERNIGHT_SHIPPING'),
                    t.Literal('SAME_DAY_SHIPPING'),
                    t.Literal('TWO_DAY_OR_MORE_SHIPPING'),
                    t.Null(),
                  ],
                  {
                    description:
                      'The delivery time frame for the merchandise. Maps to EMV 3DS field `deliveryTimeframe`.',
                  },
                ),
                t.Null(),
              ]),
            ),
            gift_card_amount: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'In prepaid or gift card purchase transactions, purchase amount total in major units (e.g., a purchase of USD $205.10 would be 205). Maps to EMV 3DS field `giftCardAmount`.',
                }),
                t.Null(),
              ]),
            ),
            gift_card_count: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'In prepaid or gift card purchase transactions, count of individual prepaid or gift cards/codes purchased. Maps to EMV 3DS field `giftCardCount`.',
                }),
                t.Null(),
              ]),
            ),
            gift_card_currency: t.Optional(
              t.Union([
                t.String({
                  minLength: 3,
                  maxLength: 3,
                  description:
                    'In prepaid or gift card purchase transactions, currency code of the gift card. Maps to EMV 3DS field `giftCardCurr`. Permitted values: ISO 4217 three-character currency code (e.g., USD).',
                }),
                t.Null(),
              ]),
            ),
            order_availability: t.Optional(
              t.Union([
                t.Union(
                  [t.Literal('FUTURE_AVAILABILITY'), t.Literal('MERCHANDISE_AVAILABLE'), t.Null()],
                  {
                    description:
                      'Indicates whether the purchase is for merchandise that is available now or at a future date. Maps to EMV 3DS field `preOrderPurchaseInd`.',
                  },
                ),
                t.Null(),
              ]),
            ),
            pre_order_available_date: t.Optional(
              t.Union([
                t.Date({
                  description:
                    "In pre-order purchase transactions, the expected date that the merchandise will be available. Maps to EMV 3DS field `preOrderDate`. Permitted values: Date string in the ISO 8601 format yyyy-MM-dd'T'hh:mm:ssZ",
                }),
                t.Null(),
              ]),
            ),
            reorder_items: t.Optional(
              t.Union([
                t.Union([t.Literal('FIRST_TIME_ORDERED'), t.Literal('REORDERED'), t.Null()], {
                  description:
                    'Indicates whether the cardholder is reordering previously purchased merchandise. Maps to EMV 3DS field `reorderItemsInd`.',
                }),
                t.Null(),
              ]),
            ),
            shipping_method: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.Literal('DIGITAL_GOODS'),
                    t.Literal('LOCKER_DELIVERY'),
                    t.Literal('OTHER'),
                    t.Literal('PICK_UP_AND_GO_DELIVERY'),
                    t.Literal('SHIP_TO_BILLING_ADDRESS'),
                    t.Literal('SHIP_TO_NON_BILLING_ADDRESS'),
                    t.Literal('SHIP_TO_OTHER_VERIFIED_ADDRESS'),
                    t.Literal('SHIP_TO_STORE'),
                    t.Literal('TRAVEL_AND_EVENT_TICKETS'),
                    t.Null(),
                  ],
                  {
                    description:
                      'Shipping method that the cardholder chose for the transaction. If purchase includes one or more item, this indicator is used for the physical goods; if the purchase only includes digital goods, this indicator is used to describe the most expensive item purchased. Maps to EMV 3DS field `shipIndicator`.',
                  },
                ),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Object containing additional data indicating additional risk factors related to the e-commerce transaction.',
          },
        ),
      },
      {
        description:
          'Object containing data about the merchant involved in the e-commerce transaction.',
      },
    ),
    message_category: t.UnionEnum(['NON_PAYMENT_AUTHENTICATION', 'PAYMENT_AUTHENTICATION'], {
      description:
        'Either PAYMENT_AUTHENTICATION or NON_PAYMENT_AUTHENTICATION. For NON_PAYMENT_AUTHENTICATION, additional_data and transaction fields are not populated.',
      default: undefined,
    }),
    psd2_context: t.Optional(
      t.Union([
        t.Object(
          {
            acquirer_exemption: t.Optional(
              t.UnionEnum(
                [
                  'NONE',
                  'TRANSACTION_RISK_ANALYSIS',
                  'LOW_VALUE',
                  'RECURRING_PAYMENT',
                  'MERCHANT_INITIATED_TRANSACTION',
                  'TRUSTED_BENEFICIARY',
                  'STRONG_CUSTOMER_AUTHENTICATION_DELEGATION',
                  'SECURE_CORPORATE_PAYMENT',
                  'AUTHENTICATION_OUTAGE_EXCEPTION',
                  'BUNDLED',
                ],
                {
                  description:
                    "SCA exemption declared by the acquirer in the 3DS authentication request.\n\n* `NONE` - No exemption claimed\n* `TRANSACTION_RISK_ANALYSIS` - Transaction Risk Analysis (TRA) exemption; acquirer asserts low fraud risk\n* `LOW_VALUE` - Low-value payment exemption; transaction is below the EUR 30 threshold\n* `RECURRING_PAYMENT` - Recurring payment with a fixed amount to the same payee\n* `MERCHANT_INITIATED_TRANSACTION` - Merchant-initiated transaction (MIT); cardholder not present\n* `TRUSTED_BENEFICIARY` - Trusted beneficiary; merchant is on cardholder's whitelist\n* `STRONG_CUSTOMER_AUTHENTICATION_DELEGATION` - SCA already performed by a delegated third-party authenticator\n* `SECURE_CORPORATE_PAYMENT` - Secure corporate payment using a dedicated corporate card or process\n* `AUTHENTICATION_OUTAGE_EXCEPTION` - Authentication outage exception; scheme-level fallback during ACS downtime\n* `BUNDLED` - Mastercard only; bundled exemption code where the exact exemption type cannot be distinguished",
                  default: undefined,
                },
              ),
            ),
            lithic_exemption_validation: t.Optional(
              t.UnionEnum(['ACCEPTED', 'REJECTED', 'NOT_VALIDATED'], {
                description:
                  "Lithic's validation of the acquirer-declared exemption. Absent when no acquirer exemption was declared.\n\n* `ACCEPTED` - Lithic signals support the acquirer's claim\n* `REJECTED` - Lithic signals contradict the claim, or a required signal is missing\n* `NOT_VALIDATED` - Exemption was declared but Lithic has no basis to evaluate it; treated as `REJECTED` for challenge purposes",
                default: undefined,
              }),
            ),
          },
          {
            description:
              'PSD2/SCA context for EEA and UK transactions. Present when Lithic determines the transaction is in scope for PSD2 Strong Customer Authentication. Absent for out-of-scope transactions.',
          },
        ),
        t.Null(),
      ]),
    ),
    three_ds_requestor_challenge_indicator: t.UnionEnum(
      [
        'NO_PREFERENCE',
        'NO_CHALLENGE_REQUESTED',
        'CHALLENGE_PREFERENCE',
        'CHALLENGE_MANDATE',
        'NO_CHALLENGE_RISK_ALREADY_ASSESSED',
        'DATA_SHARE_ONLY',
        'OTHER',
      ],
      {
        description:
          'Indicates whether a challenge is requested for this transaction\n\n* `NO_PREFERENCE` - No Preference\n* `NO_CHALLENGE_REQUESTED` - No Challenge Requested\n* `CHALLENGE_PREFERENCE` - Challenge requested (3DS Requestor preference)\n* `CHALLENGE_MANDATE` - Challenge requested (Mandate)\n* `NO_CHALLENGE_RISK_ALREADY_ASSESSED` - No Challenge requested (Transactional risk analysis is already performed)\n* `DATA_SHARE_ONLY` - No Challenge requested (Data Share Only)\n* `OTHER` - Other indicators not captured by above. These are rarely used',
        default: undefined,
      },
    ),
    three_ri_request_type: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('ACCOUNT_VERIFICATION'),
            t.Literal('ADD_CARD'),
            t.Literal('BILLING_AGREEMENT'),
            t.Literal('CARD_SECURITY_CODE_STATUS_CHECK'),
            t.Literal('DELAYED_SHIPMENT'),
            t.Literal('DEVICE_BINDING_STATUS_CHECK'),
            t.Literal('INSTALLMENT_TRANSACTION'),
            t.Literal('MAIL_ORDER'),
            t.Literal('MAINTAIN_CARD_INFO'),
            t.Literal('OTHER_PAYMENT'),
            t.Literal('RECURRING_TRANSACTION'),
            t.Literal('SPLIT_PAYMENT'),
            t.Literal('SPLIT_SHIPMENT'),
            t.Literal('TELEPHONE_ORDER'),
            t.Literal('TOP_UP'),
            t.Literal('TRUST_LIST_STATUS_CHECK'),
            t.Null(),
          ],
          {
            description:
              'Type of 3DS Requestor Initiated (3RI) request — i.e., a 3DS authentication that takes place at the initiation of the merchant rather than the cardholder. The most common example of this is where a merchant is authenticating before billing for a recurring transaction such as a pay TV subscription or a utility bill. Maps to EMV 3DS field `threeRIInd`.',
          },
        ),
        t.Null(),
      ]),
    ),
    token: t.String({
      format: 'uuid',
      description:
        'Globally unique identifier for the 3DS authentication. Permitted values: 36-digit version 4 UUID (including hyphens).',
    }),
    transaction: t.Optional(
      t.Union([
        t.Object(
          {
            amount: t.Number({
              description:
                'Amount of the purchase in minor units of currency with all punctuation removed. Maps to EMV 3DS field `purchaseAmount`.',
            }),
            cardholder_amount: t.Union([
              t.Number({
                description:
                  'Approximate amount of the purchase in minor units of cardholder currency. Derived from `amount` using a daily conversion rate.',
              }),
              t.Null(),
            ]),
            currency: t.String({
              minLength: 3,
              maxLength: 3,
              description:
                'Currency of the purchase. Maps to EMV 3DS field `purchaseCurrency`. Permitted values: ISO 4217 three-character currency code (e.g., USD).',
            }),
            currency_exponent: t.Number({
              description:
                'Minor units of currency, as specified in ISO 4217 currency exponent. Maps to EMV 3DS field `purchaseExponent`.',
            }),
            date_time: t.Date({
              description:
                "Date and time when the authentication was generated by the merchant/acquirer's 3DS server. Maps to EMV 3DS field `purchaseDate`. Permitted values: Date string in the ISO 8601 format yyyy-MM-dd'T'hh:mm:ssZ.",
            }),
            type: t.Union([
              t.Union(
                [
                  t.Literal('ACCOUNT_FUNDING'),
                  t.Literal('CHECK_ACCEPTANCE'),
                  t.Literal('GOODS_SERVICE_PURCHASE'),
                  t.Literal('PREPAID_ACTIVATION_AND_LOAD'),
                  t.Literal('QUASI_CASH_TRANSACTION'),
                  t.Null(),
                ],
                {
                  description:
                    'Type of the transaction for which a 3DS authentication request is occurring. Maps to EMV 3DS field `transType`.',
                },
              ),
              t.Null(),
            ]),
          },
          {
            description:
              'Object containing data about the e-commerce transaction for which the merchant is requesting authentication.',
          },
        ),
        t.Null(),
      ]),
    ),
    updated: t.Date({
      description:
        "Date and time when the authentication was last updated in Lithic's system. Equal to `created` until the authentication is updated (e.g. a challenge is completed). Permitted values: Date string in the ISO 8601 format yyyy-MM-dd'T'hh:mm:ssZ.",
    }),
  },
  { title: '3DS Authentication object', description: 'Represents a 3DS authentication' },
)

export const ChallengeResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description:
        'Globally unique identifier for 3DS Authentication that resulted in PENDING_CHALLENGE authentication result.',
    }),
    challenge_response: t.UnionEnum(['APPROVE', 'DECLINE_BY_CUSTOMER'], {
      description: 'Whether the Cardholder has approved or declined the issued Challenge',
      default: undefined,
    }),
  },
  {
    title: 'Challenge Response object',
    description: 'Response from Card Program to a 3DS Authentication challenge',
  },
)

export const ChallengeResponseUnprocessableSchema = t.Object(
  {
    message: t.String({
      description: 'Error message explaining why the challenge could not be completed',
    }),
  },
  {
    title: 'Challenge Response Unprocessable',
    description:
      'Error response when a challenge cannot be completed because it has already been marked complete. Common causes include challenge timeout, too many attempts, or cancellation. Refer to the message parameter for the specific reason',
  },
)

export const CreateTokenizationRequestSchema = t.Object(
  {
    type: t.Literal('AGENT', { description: 'Type of tokenization to create' }),
    agent_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the active agent configured for your program',
    }),
  },
  { additionalProperties: false, title: 'Create Tokenization Request' },
)

export const MethodSchema = t.UnionEnum(['SMS', 'EMAIL'], {
  description: 'Method used to deliver the one-time authentication code',
  default: undefined,
})

export const SelectTfaMethodRequestSchema = t.Object(
  { method: MethodSchema },
  { additionalProperties: false, title: 'Select TFA Method Request' },
)

export const SelectTfaMethodResponseSchema = t.Object(
  {
    success: t.Boolean({
      description: 'Whether the card network accepted the authentication method selection',
    }),
  },
  { title: 'Select TFA Method Response' },
)

export const SubmitTfaRequestSchema = t.Object(
  {
    value: t.String({
      example: '01929',
      description:
        'One-time authentication code received by the cardholder, including any leading zeros',
    }),
  },
  { additionalProperties: false, title: 'Submit TFA Request' },
)

export const SubmitTfaResponseSchema = t.Object(
  {
    success: t.Boolean({
      description:
        'Whether the card network accepted the authentication code. A true value does not mean the tokenization is already active',
    }),
  },
  { title: 'Submit TFA Response' },
)

export const PaymentCredentialsTypeSchema = t.UnionEnum(
  ['AUTONOMOUS', 'HUMAN_IN_THE_LOOP', 'RECURRING'],
  {
    title: 'Payment Credentials Type',
    description: 'Type of purchase for which payment credentials are requested',
    default: undefined,
  },
)

export const PaymentCredentialsMandateSchema = t.Object(
  {
    frequency: t.UnionEnum(['ONE_TIME', 'WEEKLY', 'MONTHLY', 'YEARLY'], {
      description: 'Purchase frequency. RECURRING purchases require WEEKLY, MONTHLY, or YEARLY',
      default: undefined,
    }),
    expires_at: t.Date({
      description:
        "Date and time when the mandate expires, independent of the payment credentials' expiration",
    }),
    amount: t.Integer({
      maximum: 9007199254740991,
      example: 1250,
      description: 'Purchase amount and mandate limit in USD cents',
    }),
    merchant: t.Object(
      {
        name: t.String({ description: 'Merchant name' }),
        url: t.String({ description: 'Merchant website URL' }),
      },
      { additionalProperties: false },
    ),
  },
  { title: 'Payment Credentials Mandate' },
)

export const PaymentCredentialsDeviceSchema = t.Object(
  {
    ip_address: t.String({ description: 'IP address of the device' }),
    type: t.String({ example: 'Mobile', description: 'Device type' }),
    brand: t.String({ description: 'Device brand' }),
    application_name: t.String({ description: 'Name of the application used for the purchase' }),
  },
  {
    additionalProperties: false,
    title: 'Payment Credentials Device',
    description: 'Device used for the purchase',
  },
)

export const CreatePaymentCredentialsRequestSchema = t.Object(
  {
    type: PaymentCredentialsTypeSchema,
    mandate: PaymentCredentialsMandateSchema,
    device: PaymentCredentialsDeviceSchema,
  },
  { additionalProperties: false, title: 'Create Payment Credentials Request' },
)

export const PaymentCredentialsMandateResponseSchema = t.Intersect(
  [
    PaymentCredentialsMandateSchema,
    t.Object({
      token: t.String({
        format: 'uuid',
        description: 'Globally unique identifier for the mandate',
      }),
      status: t.UnionEnum(['PENDING', 'COMPLETED', 'CANCELLED'], {
        description: 'Status of the mandate. New mandates have status PENDING',
        default: undefined,
      }),
    }),
  ],
  { title: 'Payment Credentials Mandate Response' },
)

export const PaymentCredentialsSchema = t.Object(
  {
    value: t.String({
      minLength: 1,
      description: 'Payment credential to use as the card number for the purchase',
    }),
    expiration_month: t.String({
      example: '12',
      description: 'Expiration month of the payment credential',
    }),
    expiration_year: t.String({
      example: '2027',
      description: 'Expiration year of the payment credential',
    }),
    cvv: t.String({ description: 'Dynamic card security code for the purchase' }),
    expires_at: t.Date({ description: 'Date and time when the dynamic security code expires' }),
  },
  {
    title: 'Payment Credentials',
    description: 'Payment credential and dynamic security code for the purchase',
  },
)

export const CreatePaymentCredentialsResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the payment credential resource',
    }),
    tokenization_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the associated tokenization',
    }),
    agent_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the associated agent',
    }),
    status: t.UnionEnum(['ACTIVE', 'DEACTIVATED', 'COMPLETED', 'CANCELLED'], {
      description: 'Status of the payment credential resource. New credentials have status ACTIVE',
      default: undefined,
    }),
    type: PaymentCredentialsTypeSchema,
    mandate: PaymentCredentialsMandateResponseSchema,
    credentials: PaymentCredentialsSchema,
    created_at: t.Date({
      description: 'Date and time when the payment credential resource was created',
    }),
    updated_at: t.Date({
      description: 'Date and time when the payment credential resource was last updated',
    }),
  },
  { title: 'Create Payment Credentials Response' },
)

export const CardTransactionStatusFilterSchema = t.UnionEnum(
  ['PENDING', 'VOIDED', 'SETTLED', 'DECLINED', 'EXPIRED'],
  { title: 'Card Transaction Status Filter', default: undefined },
)

export const ListTransactionsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(CardTransactionSchema)),
    has_more: t.Optional(
      t.Boolean({ description: 'Indicates whether there are more transactions to be retrieved.' }),
    ),
  },
  {
    examples: [
      {
        data: [
          {
            account_token: 'db3942f0-0627-4887-a190-1ea83b46d091',
            acquirer_fee: 0,
            acquirer_reference_number: null,
            amount: 1800,
            amounts: {
              cardholder: { amount: 0, conversion_rate: '1.000000', currency: 'USD' },
              hold: { amount: -1800, currency: 'USD' },
              merchant: { amount: 0, currency: 'USD' },
              settlement: { amount: 0, currency: 'USD' },
            },
            authorization_amount: 1800,
            authorization_code: '071471',
            avs: { zipcode: '95006', address: '123 Evergreen Terrace' },
            card_token: 'aac502f9-aecc-458a-954e-4bcf6edb6123',
            cardholder_authentication: {
              liability_shift: '3DS_AUTHENTICATED',
              authentication_result: 'SUCCESS',
              authentication_method: 'FRICTIONLESS',
              three_ds_authentication_token: 'fc60d37d-95f7-419c-b628-dd9fbf9d80d0',
              decision_made_by: 'NETWORK',
            },
            created: '2023-08-03T18:42:30Z',
            events: [
              {
                amount: 1800,
                amounts: {
                  cardholder: { amount: 1800, conversion_rate: '1.000000', currency: 'USD' },
                  merchant: { amount: 1800, currency: 'USD' },
                  settlement: null,
                },
                created: '2023-08-03T18:42:30Z',
                detailed_results: ['APPROVED'],
                effective_polarity: 'DEBIT',
                network_info: {
                  acquirer: {
                    acquirer_reference_number: null,
                    retrieval_reference_number: '064386558597',
                  },
                  amex: null,
                  mastercard: {
                    banknet_reference_number: 'U1HSCJ',
                    switch_serial_number: null,
                    original_banknet_reference_number: null,
                    original_switch_serial_number: null,
                  },
                  visa: null,
                },
                result: 'APPROVED',
                rule_results: [],
                token: 'bbbf1e86-322d-11ee-9779-00505685a123',
                type: 'AUTHORIZATION',
              },
            ],
            financial_account_token: 'a3b113e8-01fe-42d3-b900-b9adf3f15496',
            merchant: {
              acceptor_id: '452322000053360',
              acquiring_institution_id: '333301802529120',
              city: 'gosq.com',
              country: 'USA',
              descriptor: 'SQ *SOMA EATS',
              mcc: '5812',
              state: 'CA',
              postal_code: '94107',
              street_address: null,
              phone_number: null,
            },
            service_location: null,
            merchant_amount: 1800,
            merchant_authorization_amount: 1800,
            merchant_currency: 'USD',
            network: 'MASTERCARD',
            network_risk_score: 5,
            pos: {
              entry_mode: {
                card: 'NOT_PRESENT',
                cardholder: 'NOT_PRESENT',
                pan: 'ECOMMERCE',
                pin_entered: false,
              },
              terminal: {
                attended: false,
                card_retention_capable: false,
                on_premise: false,
                operator: 'UNKNOWN',
                partial_approval_capable: false,
                pin_capability: 'NOT_CAPABLE',
                type: 'UNKNOWN',
              },
            },
            result: 'APPROVED',
            settled_amount: 0,
            status: 'PENDING',
            tags: { 'risk-level': 'high' },
            token: 'c30c2182-1e69-4e0d-b40f-eec0d2a19123',
            token_info: { wallet_type: 'APPLE_PAY' },
            updated: '2023-08-03T18:42:30Z',
          },
        ],
        has_more: false,
      },
    ],
    title: 'List Transactions Response',
  },
)

export const CaseStatusSchema = t.UnionEnum(
  ['OPEN', 'ASSIGNED', 'IN_REVIEW', 'ESCALATED', 'RESOLVED', 'CLOSED'],
  {
    title: 'Case Status',
    description:
      'Status of a case as it progresses through the review workflow:\n  - `OPEN` - The case has been created and is still collecting matching transactions\n  - `ASSIGNED` - An analyst has been assigned and transaction collection has stopped\n  - `IN_REVIEW` - The case is actively being investigated\n  - `ESCALATED` - The case has been reviewed and requires additional oversight\n  - `RESOLVED` - A determination has been made and a resolution recorded\n  - `CLOSED` - The case is finalized\n',
    default: undefined,
  },
)

export const CaseSortBySchema = t.UnionEnum(
  ['CREATED_ASC', 'CREATED_DESC', 'PRIORITY_DESC', 'PRIORITY_ASC', 'STATUS_DESC', 'STATUS_ASC'],
  {
    title: 'Case Sort Order',
    description:
      'Sort order for listing cases. Defaults to `CREATED_DESC` (newest first):\n  - `CREATED_ASC` - Oldest first\n  - `CREATED_DESC` - Newest first\n  - `PRIORITY_DESC` - Highest priority first\n  - `PRIORITY_ASC` - Lowest priority first\n  - `STATUS_DESC` - Furthest workflow stage first\n  - `STATUS_ASC` - Earliest workflow stage first\n',
    default: undefined,
  },
)

export const PrioritySchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
  title: 'Case Priority',
  description: 'Priority level of a case, controlling queue ordering and SLA urgency',
  default: undefined,
})

export const EntityType2Schema = t.UnionEnum(['CARD', 'ACCOUNT', 'FINANCIAL_ACCOUNT', 'PROGRAM'], {
  title: 'Entity Type',
  description:
    'The type of entity a case is associated with:\n  - `CARD` - The case is associated with a card\n  - `ACCOUNT` - The case is associated with an account\n  - `FINANCIAL_ACCOUNT` - The case is associated with a financial account\n  - `PROGRAM` - The case is associated with the whole program\n',
  default: undefined,
})

export const CaseEntitySchema = t.Object(
  {
    entity_type: EntityType2Schema,
    entity_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Globally unique identifier for the associated entity: the card token for `CARD`, the\naccount token for `ACCOUNT`, and the financial account token for `FINANCIAL_ACCOUNT`.\nNull for `PROGRAM`, which is not scoped to an individual entity',
      }),
      t.Null(),
    ]),
  },
  { title: 'Case Entity', description: 'The entity a case is associated with' },
)

export const MonitoringCaseSchema = t.Object(
  {
    token: t.String({ format: 'uuid', description: 'Globally unique identifier for the case' }),
    title: t.Union([
      t.String({ description: 'Short, human-readable summary of the case' }),
      t.Null(),
    ]),
    status: CaseStatusSchema,
    queue_token: t.String({
      format: 'uuid',
      description: 'Token of the queue the case belongs to',
    }),
    priority: PrioritySchema,
    assignee: t.Union([
      t.String({ description: 'Identifier of the user the case is currently assigned to' }),
      t.Null(),
    ]),
    rule_token: t.Union([
      t.String({
        format: 'uuid',
        description: 'Token of the transaction monitoring rule that triggered the case',
      }),
      t.Null(),
    ]),
    resolution: t.Union([
      t.String({
        description:
          "Outcome recorded when the case was resolved, from the `allowed_resolutions`\nconfigured on the case's queue",
      }),
      t.Null(),
    ]),
    resolution_notes: t.Union([
      t.String({ description: 'Free-form notes describing the resolution' }),
      t.Null(),
    ]),
    sla_deadline: t.Union([
      t.Date({ description: 'Deadline by which the case is expected to be resolved' }),
      t.Null(),
    ]),
    tags: t.Record(t.String(), t.String(), {
      description: 'Arbitrary key-value metadata associated with the case',
    }),
    created: t.Date({ description: 'Date and time at which the case was created' }),
    updated: t.Date({ description: 'Date and time at which the case was last updated' }),
    resolved: t.Union([
      t.Date({ description: 'Date and time at which the case was resolved' }),
      t.Null(),
    ]),
    collection_stopped: t.Union([
      t.Date({ description: 'Date and time at which transaction collection stopped for the case' }),
      t.Null(),
    ]),
    entity: t.Union([t.Null(), CaseEntitySchema], {
      description: 'The entity the case is associated with',
    }),
    pending_transactions: t.Boolean({
      description: 'Whether the case still has transaction scopes pending resolution',
    }),
  },
  { title: 'Monitoring Case', description: 'A transaction monitoring case' },
)

export const UpdateCaseRequestSchema = t.Object(
  {
    status: t.Optional(CaseStatusSchema),
    title: t.Optional(
      t.Union([
        t.String({ description: 'New title for the case, or `null` to clear it' }),
        t.Null(),
      ]),
    ),
    assignee: t.Optional(
      t.Union([
        t.String({ description: 'New assignee for the case, or `null` to unassign' }),
        t.Null(),
      ]),
    ),
    resolution: t.Optional(
      t.String({
        description:
          "Resolution to record on the case. Must be one of the\n`allowed_resolutions` configured on the case's queue, otherwise the request is\nrejected with a `400`",
      }),
    ),
    resolution_notes: t.Optional(t.String({ description: 'Notes describing the resolution' })),
    tags: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Arbitrary key-value metadata to set on the case',
      }),
    ),
    priority: t.Optional(PrioritySchema),
    sla_deadline: t.Optional(
      t.Union([
        t.Date({ description: 'New SLA deadline for the case, or `null` to clear it' }),
        t.Null(),
      ]),
    ),
    actor_token: t.Optional(
      t.String({
        description:
          'Optional client-provided identifier for the actor performing this action,\nrecorded on the resulting activity entry. This value is supplied by the\nclient (for example, your own internal user ID) and is not authenticated\nby Lithic\n',
      }),
    ),
  },
  {
    title: 'Update Case Request',
    description:
      'Parameters for updating a case. All fields are optional; omitted fields are left unchanged.\nThe nullable fields `title`, `assignee`, and `sla_deadline` can be cleared by sending `null`.\n',
  },
)

export const CaseActivityTypeSchema = t.UnionEnum(
  [
    'STATUS',
    'TITLE',
    'ASSIGNED_TO',
    'RESOLUTION_OUTCOME',
    'RESOLUTION_NOTES',
    'TAGS',
    'PRIORITY',
    'COMMENT',
    'FILE',
  ],
  {
    title: 'Case Activity Type',
    description:
      'The case field that changed, or the action that was taken, in an activity entry:\n  - `STATUS` - The case status changed\n  - `TITLE` - The case title changed\n  - `ASSIGNED_TO` - The case assignee changed\n  - `RESOLUTION_OUTCOME` - The resolution outcome was set or changed\n  - `RESOLUTION_NOTES` - The resolution notes were set or changed\n  - `TAGS` - The case tags changed\n  - `PRIORITY` - The case priority changed\n  - `COMMENT` - A comment was added or edited\n  - `FILE` - A file was attached to the case\n',
    default: undefined,
  },
)

export const CaseActivitySchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the activity entry',
    }),
    entry_type: CaseActivityTypeSchema,
    actor_token: t.Union([
      t.String({ description: 'Identifier of the actor that produced the activity entry' }),
      t.Null(),
    ]),
    previous_value: t.Union([
      t.String({ description: 'Previous value of the changed field, when applicable' }),
      t.Null(),
    ]),
    new_value: t.Union([
      t.String({ description: 'New value of the changed field, when applicable' }),
      t.Null(),
    ]),
    created: t.Date({ description: 'Date and time at which the activity entry was created' }),
  },
  { title: 'Case Activity Entry', description: "A single entry in a case's activity feed" },
)

export const CardCaseTransactionSchema = t.Object(
  {
    category: t.Literal('CARD'),
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the card transaction',
    }),
    card_token: t.String({
      format: 'uuid',
      description: 'Token of the card the transaction was made on',
    }),
    account_token: t.String({
      format: 'uuid',
      description: 'Token of the account the transaction belongs to',
    }),
    transaction_created_at: t.Date({
      description: 'Date and time at which the transaction was created',
    }),
    added_at: t.Date({
      description: 'Date and time at which the transaction was added to the case',
    }),
  },
  { title: 'Card Case Transaction', description: 'A card transaction associated with a case' },
)

export const PaymentCaseTransactionSchema = t.Object(
  {
    category: t.Literal('PAYMENT'),
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the payment transaction',
    }),
    financial_account_token: t.String({
      format: 'uuid',
      description: 'Token of the financial account the payment belongs to',
    }),
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Token of the account the payment belongs to, if applicable',
      }),
    ),
    transaction_created_at: t.Date({
      description: 'Date and time at which the transaction was created',
    }),
    added_at: t.Date({
      description: 'Date and time at which the transaction was added to the case',
    }),
  },
  {
    title: 'Payment Case Transaction',
    description: 'A payment (ACH) transaction associated with a case',
  },
)

export const CaseTransactionSchema = t.Union(
  [CardCaseTransactionSchema, PaymentCaseTransactionSchema],
  {
    title: 'Case Transaction',
    description:
      'A single transaction associated with a case. The `category` field identifies whether this is a\ncard transaction or a payment transaction.\n',
  },
)

export const CaseCardSchema = t.Object(
  {
    card_token: t.String({ format: 'uuid', description: 'Token of the card' }),
    account_token: t.String({
      format: 'uuid',
      description: 'Token of the account the card belongs to',
    }),
    transaction_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "Number of the card's transactions associated with the case",
    }),
  },
  {
    title: 'Case Card',
    description:
      "Summary of a card's involvement in a case, aggregated across the case's transactions",
  },
)

export const AddCommentRequestSchema = t.Object(
  {
    comment: t.String({ description: 'Text of the comment' }),
    actor_token: t.Optional(
      t.String({
        description:
          'Optional client-provided identifier for the actor performing this action,\nrecorded on the resulting activity entry. This value is supplied by the\nclient (for example, your own internal user ID) and is not authenticated\nby Lithic\n',
      }),
    ),
  },
  { title: 'Add Comment Request', description: 'Parameters for adding a comment to a case' },
)

export const EditCommentRequestSchema = t.Object(
  {
    comment: t.String({ description: 'New text of the comment' }),
    actor_token: t.Optional(
      t.String({
        description:
          'Optional client-provided identifier for the actor performing this action,\nrecorded on the resulting activity entry. This value is supplied by the\nclient (for example, your own internal user ID) and is not authenticated\nby Lithic\n',
      }),
    ),
  },
  {
    title: 'Edit Comment Request',
    description: 'Parameters for editing an existing comment on a case',
  },
)

export const FileStatusSchema = t.UnionEnum(['PENDING', 'READY', 'REJECTED'], {
  title: 'File Status',
  description:
    'Lifecycle status of a case file:\n  - `PENDING` - An upload URL has been issued and the file is awaiting upload\n  - `READY` - The file has been uploaded and validated; a download URL is available\n  - `REJECTED` - File validation failed; see `failure_reason` for details\n',
  default: undefined,
})

export const UploadConstraintsSchema = t.Object(
  {
    accepted_mime_types: t.Array(t.String(), { description: 'MIME types accepted for the upload' }),
    max_size_bytes: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Maximum accepted file size, in bytes',
    }),
  },
  {
    title: 'Upload Constraints',
    description:
      'Constraints applied to a file upload, returned alongside the upload URL so clients can validate before uploading',
  },
)

export const FileSchema = t.Object(
  {
    token: t.String({ format: 'uuid', description: 'Globally unique identifier for the file' }),
    name: t.String({ description: 'Name of the file' }),
    mime_type: t.Union([
      t.String({ description: 'MIME type of the file, available once the file is ready' }),
      t.Null(),
    ]),
    size_bytes: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size of the file in bytes, available once the file is ready',
      }),
      t.Null(),
    ]),
    status: FileStatusSchema,
    upload_url: t.Union([
      t.String({ description: 'Presigned URL the client uses to upload the file' }),
      t.Null(),
    ]),
    upload_url_expires: t.Union([
      t.Date({ description: 'Date and time at which the upload URL expires' }),
      t.Null(),
    ]),
    upload_constraints: t.Union([t.Null(), UploadConstraintsSchema], {
      description: 'Constraints that the uploaded file must satisfy',
    }),
    download_url: t.Union([
      t.String({ description: 'Presigned URL the client uses to download the file' }),
      t.Null(),
    ]),
    download_url_expires: t.Union([
      t.Date({ description: 'Date and time at which the download URL expires' }),
      t.Null(),
    ]),
    failure_reason: t.Union([
      t.String({ description: 'Reason the file was rejected, when applicable' }),
      t.Null(),
    ]),
    created: t.Date({ description: 'Date and time at which the file record was created' }),
    updated: t.Date({ description: 'Date and time at which the file record was last updated' }),
  },
  {
    title: 'Case File',
    description:
      'A file attached to a case. Status-dependent fields are always present but may be `null`:\n  - `upload_url`, `upload_url_expires`, and `upload_constraints` are populated when `status` is `PENDING` or `REJECTED`\n  - `download_url` and `download_url_expires` are populated when `status` is `READY`\n  - `failure_reason` is populated when `status` is `REJECTED`\n',
  },
)

export const CreateFileRequestSchema = t.Object(
  { name: t.String({ description: 'Name of the file to upload' }) },
  {
    title: 'Create File Request',
    description: 'Parameters for creating a case file and starting an upload',
  },
)

export const QueueSchema = t.Object(
  {
    token: t.String({ format: 'uuid', description: 'Globally unique identifier for the queue' }),
    name: t.String({ description: 'Human-readable name of the queue' }),
    description: t.Union([
      t.String({ description: 'Optional description of the queue' }),
      t.Null(),
    ]),
    allowed_resolutions: t.Array(t.String(), {
      description:
        "Resolutions that can be recorded on cases in this queue. Always the effective\nlist: the queue's own values when it defines them, otherwise the default list",
    }),
    created: t.Date({ description: 'Date and time at which the queue was created' }),
    updated: t.Date({ description: 'Date and time at which the queue was last updated' }),
    case_counts: t.Object(
      {
        OPEN: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of cases in the queue with status `OPEN`',
          }),
        ),
        ASSIGNED: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of cases in the queue with status `ASSIGNED`',
          }),
        ),
        IN_REVIEW: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of cases in the queue with status `IN_REVIEW`',
          }),
        ),
        ESCALATED: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of cases in the queue with status `ESCALATED`',
          }),
        ),
        RESOLVED: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of cases in the queue with status `RESOLVED`',
          }),
        ),
        CLOSED: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of cases in the queue with status `CLOSED`',
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'Number of cases in the queue, broken down by status. A status is omitted\nwhen the queue has no cases in that status\n',
      },
    ),
  },
  { title: 'Queue', description: 'A queue that groups transaction monitoring cases for review' },
)

export const CreateQueueRequestSchema = t.Object(
  {
    name: t.String({ description: 'Human-readable name of the queue' }),
    description: t.Optional(
      t.Union([t.String({ description: 'Optional description of the queue' }), t.Null()]),
    ),
    allowed_resolutions: t.Optional(
      t.Union([
        t.Array(t.String({ minLength: 1 }), {
          minItems: 1,
          uniqueItems: true,
          description:
            'Resolutions that can be recorded on cases in this queue. Omit or send `null` to\nuse the default list. Values are free-form labels and must be non-empty and unique',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Create Queue Request', description: 'Parameters for creating a queue' },
)

export const UpdateQueueRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'New name for the queue' })),
    description: t.Optional(
      t.Union([
        t.String({ description: 'New description for the queue, or `null` to clear it' }),
        t.Null(),
      ]),
    ),
    allowed_resolutions: t.Optional(
      t.Union([
        t.Array(t.String({ minLength: 1 }), {
          minItems: 1,
          uniqueItems: true,
          description:
            'New list of resolutions that can be recorded on cases in this queue, or `null` to\nrevert to the default list. Values are free-form labels and must be non-empty and\nunique. Changing the list only affects what is selectable going forward; the\n`resolution` already stored on a case is preserved as-is',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Update Queue Request',
    description:
      'Parameters for updating a queue. All fields are optional; omitted fields are left unchanged',
  },
)

export const TransferSchema = t.Object({
  category: t.Optional(
    t.Literal('TRANSFER', {
      description:
        'Status types:\n* `TRANSFER` - Internal transfer of funds between financial accounts in your program.\n',
    }),
  ),
  created: t.Optional(
    t.Date({ description: 'Date and time when the transfer occurred. UTC time zone.' }),
  ),
  currency: t.Optional(
    t.String({
      description:
        '3-character alphabetic ISO 4217 code for the settling currency of the transaction.',
    }),
  ),
  descriptor: t.Optional(
    t.String({
      description:
        'A string that provides a description of the transfer; may be useful to display to users.',
    }),
  ),
  events: t.Optional(
    t.Array(FinancialEventSchema, {
      description: 'A list of all financial events that have modified this trasnfer.',
    }),
  ),
  from_balance: t.Optional(
    t.Array(BalanceSchema, {
      description: 'The updated balance of the sending financial account.',
    }),
  ),
  pending_amount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Pending amount of the transaction in the currency's smallest unit (e.g., cents), including any acquirer fees.\nThe value of this field will go to zero over time once the financial transaction is settled.\n",
    }),
  ),
  result: t.Optional(
    t.UnionEnum(['APPROVED', 'DECLINED'], {
      description:
        'APPROVED transactions were successful while DECLINED transactions were declined by user, Lithic, or the network.',
      default: undefined,
    }),
  ),
  settled_amount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Amount of the transaction that has been settled in the currency's smallest unit (e.g., cents).",
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['DECLINED', 'EXPIRED', 'PENDING', 'SETTLED', 'VOIDED'], {
      description:
        'Status types:\n* `DECLINED` - The transfer was declined.\n* `EXPIRED` - The transfer was held in pending for too long and expired.\n* `PENDING` - The transfer is pending release from a hold.\n* `SETTLED` - The transfer is completed.\n* `VOIDED` - The transfer was reversed before it settled.\n',
      default: undefined,
    }),
  ),
  to_balance: t.Optional(
    t.Array(BalanceSchema, {
      description: 'The updated balance of the receiving financial account.',
    }),
  ),
  token: t.Optional(
    t.String({ format: 'uuid', description: 'Globally unique identifier for the transfer event.' }),
  ),
  updated: t.Optional(
    t.Date({
      description: 'Date and time when the financial transaction was last updated. UTC time zone.',
    }),
  ),
})

export const LimitWithProgressSchema = t.Object(
  {
    limit: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'The limit amount' }),
    amount_originated: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Amount originated towards limit',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Limit With Progress' },
)

export const DirectionalLimitsSchema = t.Object(
  { credit: LimitWithProgressSchema, debit: LimitWithProgressSchema },
  { title: 'Directional Limits' },
)

export const TransferLimitItemSchema = t.Object(
  {
    company_id: t.String({ description: 'Company ID' }),
    financial_entity_id: t.String({
      format: 'uuid',
      description: 'Financial entity ID the limits are scoped to',
    }),
    is_fbo: t.Boolean({
      description: 'Whether the company is a FBO; based on the company ID prefix',
    }),
    date: t.Date({ description: 'The date for the limit view (ISO format)' }),
    program_limit_per_transaction: DirectionalLimitsSchema,
    daily_limit: DirectionalLimitsSchema,
    monthly_limit: DirectionalLimitsSchema,
  },
  { title: 'Transfer Limit Item' },
)

export const TransferLimitsResponseSchema = t.Object(
  {
    data: t.Array(TransferLimitItemSchema, { description: 'List of transfer limits' }),
    has_more: t.Boolean({ description: 'Whether there are more transfer limits' }),
  },
  { title: 'Transfer Limits Response' },
)

export const OnClosedAccountSchema = t.UnionEnum(['FAIL', 'USE_SUSPENSE'], {
  title: 'On Closed Account',
  description: 'What to do if the financial account is closed when posting an operation',
  default: 'FAIL',
})

export const CreateBookTransferRequestSchema = t.Object(
  {
    amount: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        "Amount to be transferred in the currency's smallest unit (e.g., cents for USD). This should always be a positive value.",
    }),
    category: BookTransferCategorySchema,
    from_financial_account_token: t.String({
      format: 'uuid',
      description:
        "Globally unique identifier for the financial account or card that will send the funds. Accepted type dependent on the program's use case.",
    }),
    memo: t.Optional(
      t.String({ maxLength: 512, description: 'Optional descriptor for the transfer.' }),
    ),
    subtype: t.String({
      description: 'The program specific subtype code for the specified category/type.',
    }),
    to_financial_account_token: t.String({
      format: 'uuid',
      description:
        "Globally unique identifier for the financial account or card that will receive the funds. Accepted type dependent on the program's use case.",
    }),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Customer-provided token that will serve as an idempotency token. This token will become the transaction token.',
      }),
    ),
    type: BookTransferTypeSchema,
    external_id: t.Optional(t.String({ description: 'External ID defined by the customer' })),
    on_closed_account: t.Optional(OnClosedAccountSchema),
    hold_token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Token of an existing hold to settle when this transfer is initiated',
      }),
    ),
  },
  { title: 'Create Book Transfer Request' },
)

export const RetryBookTransferRequestSchema = t.Object(
  {
    retry_token: t.String({
      format: 'uuid',
      description:
        'Customer-provided token that will serve as an idempotency token. This token will become the transaction token.',
    }),
  },
  { title: 'Retry Book Transfer Request' },
)

export const ExternalPaymentsResponseSchema = t.Object(
  { data: t.Array(ExternalPaymentResponseSchema), has_more: t.Boolean() },
  { title: 'External Payments Response' },
)

export const ExternalPaymentProgressToSchema = t.UnionEnum(['SETTLED', 'RELEASED'], {
  title: 'External Payment Progress To',
  default: undefined,
})

export const CreateExternalPaymentRequestSchema = t.Object(
  {
    category: ExternalPaymentCategorySchema,
    financial_account_token: t.String({ format: 'uuid' }),
    amount: t.Integer({ maximum: 9007199254740991 }),
    memo: t.Optional(t.String({ maxLength: 512 })),
    user_defined_id: t.Optional(t.String()),
    effective_date: t.Date(),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Customer-provided token that will serve as an idempotency token. This token will become the transaction token.',
      }),
    ),
    payment_type: ExternalPaymentDirectionSchema,
    progress_to: t.Optional(ExternalPaymentProgressToSchema),
  },
  { title: 'Create External Payment Request' },
)

export const ExternalPaymentActionWithProgressToRequestSchema = t.Object(
  {
    memo: t.Optional(t.String({ maxLength: 512 })),
    effective_date: t.Date(),
    progress_to: t.Optional(ExternalPaymentProgressToSchema),
  },
  { title: 'External Payment Action with Progress to Request' },
)

export const ExternalPaymentActionRequestSchema = t.Object(
  { memo: t.Optional(t.String({ maxLength: 512 })), effective_date: t.Date() },
  { title: 'External Payment Action Request' },
)

export const ManagementOperationTransactionsResponseSchema = t.Object(
  { data: t.Array(ManagementOperationTransactionSchema), has_more: t.Boolean() },
  { title: 'Management Operation Transactions Response' },
)

export const CreateManagementOperationEventTypeSchema = t.UnionEnum(
  [
    'CASH_BACK',
    'CURRENCY_CONVERSION',
    'INSTALLMENT_FEE',
    'LATE_PAYMENT',
    'BILLING_ERROR',
    'PROVISIONAL_CREDIT',
    'RETURNED_PAYMENT',
    'DISPUTE_WON',
    'DISBURSE',
    'ANNUAL',
    'QUARTERLY',
    'MONTHLY',
    'FEE',
  ],
  { title: 'Create Management Operation Event Type', default: undefined },
)

export const CreateManagementOperationPublicRequestSchema = t.Object(
  {
    category: ManagementOperationCategorySchema,
    event_type: CreateManagementOperationEventTypeSchema,
    subtype: t.Optional(t.String()),
    financial_account_token: t.String({ format: 'uuid' }),
    amount: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    memo: t.Optional(t.String({ maxLength: 512 })),
    user_defined_id: t.Optional(t.String()),
    effective_date: t.Date(),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Client-provided token that will serve as an idempotency token. This token will become the transaction token.',
      }),
    ),
    direction: ManagementOperationDirectionSchema,
    on_closed_account: t.Optional(OnClosedAccountSchema),
  },
  { title: 'Create Management Operation Request' },
)

export const ManagementOperationActionRequestSchema = t.Object(
  { memo: t.Optional(t.String({ maxLength: 512 })), effective_date: t.Date() },
  { title: 'Management Operation Action Request' },
)

export const NetworkProgramSchema = t.Object({
  token: t.String({
    format: 'uuid',
    description: 'Lithic-generated unique identifier for the program',
  }),
  registered_program_identification_number: t.String({
    description: 'RPIN value assigned by the network.',
  }),
  name: t.String({ description: 'The name of the network program.' }),
  default_product_code: t.String({
    description: 'Network product ID associated with this program.',
  }),
})

export const FundingEventSettlementSchema = t.Object(
  {
    settled_gross_amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    network_settlement_date: t.Date({ example: '2024-01-01' }),
  },
  { title: 'Funding Event Settlement' },
)

export const FundingEventResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      example: 'b68b7424-aa69-4cbc-a946-30d90181b621',
      description: 'Unique token ID',
    }),
    collection_tokens: t.Array(
      t.String({ format: 'uuid', example: 'b68b7424-aa69-4cbc-a946-30d90181b621' }),
      {
        description:
          'IDs of collections, further information can be gathered from the appropriate collection API based on collection_resource_type',
      },
    ),
    previous_high_watermark: t.Date({
      example: '2024-01-01T00:00:00Z',
      description: 'Time of the previous high watermark',
    }),
    high_watermark: t.Date({
      example: '2024-01-01T00:00:00Z',
      description: 'Time of the high watermark',
    }),
    collection_resource_type: t.UnionEnum(['BOOK_TRANSFER', 'PAYMENT'], {
      example: 'PAYMENT',
      description: 'Collection resource type',
      default: undefined,
    }),
    network_settlement_summary: t.Array(FundingEventSettlementSchema, {
      description: 'Network settlement summary breakdown by network settlement date',
    }),
    created: t.Date({ example: '2024-01-01T00:00:00Z', description: 'Time of the creation' }),
    updated: t.Date({ example: '2024-01-01T00:00:00Z', description: 'Time of the update' }),
  },
  { title: 'Funding Event Response' },
)

export const FundingEventResponsesSchema = t.Object(
  {
    data: t.Array(FundingEventResponseSchema, { description: 'Funding Event Response' }),
    has_more: t.Boolean(),
  },
  { title: 'Funding Event Responses' },
)

export const FundingEventDetailsResponseSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      example: 'b68b7424-aa69-4cbc-a946-30d90181b621',
      description: 'Unique token ID',
    }),
    settlement_summary_url: t.String({
      format: 'uri',
      description: 'URL of the settlement summary',
    }),
    settlement_details_url: t.String({
      format: 'uri',
      description: 'URL of the settlement details',
    }),
  },
  { title: 'Funding Event Details Response' },
)

export const TransactionSeries2Schema = t.Object(
  {
    type: t.Literal('DISPUTE', {
      description:
        'The type of transaction series associating the dispute and the original transaction. Always set to DISPUTE',
    }),
    related_transaction_token: t.String({
      format: 'uuid',
      description: 'Token of the original transaction being disputed, in UUID format',
    }),
    related_transaction_event_token: t.Union([t.String({ format: 'uuid' }), t.Null()], {
      description:
        'Token of the specific event in the original transaction being disputed, in UUID format; null if no event can be identified',
    }),
  },
  {
    title: 'Transaction Series',
    description:
      'Contains identifiers for the transaction and specific event within being disputed; null if no transaction can be identified',
  },
)

export const LiabilityAllocationSchema = t.Object(
  {
    original_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The initial amount disputed',
    }),
    recovered_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'The amount that has been recovered from the merchant through the dispute process',
    }),
    written_off_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The amount the issuer has chosen to write off',
    }),
    denied_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The amount that has been denied to the cardholder',
    }),
    remaining_amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Any disputed amount that is still outstanding, i.e. has not been recovered, written off, or denied',
    }),
  },
  {
    title: 'Liability Allocation',
    description: 'Current breakdown of how liability is allocated for the disputed amount',
  },
)

export const WorkflowEventDataSchema = t.Object(
  {
    stage: t.Literal('CLAIM', { description: 'Current stage of the dispute workflow' }),
    action: t.UnionEnum(['OPENED', 'CLOSED', 'REOPENED'], {
      description: 'Action taken in this stage',
      default: undefined,
    }),
    reason: t.Union([t.String({ description: 'Reason for the action' }), t.Null()]),
    amount: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Amount in minor units' }),
      t.Null(),
    ]),
    disposition: t.Union([
      t.Union(
        [
          t.Literal('WON'),
          t.Literal('LOST'),
          t.Literal('PARTIALLY_WON'),
          t.Literal('WITHDRAWN'),
          t.Literal('DENIED'),
          t.Null(),
        ],
        { description: 'Dispute resolution outcome' },
      ),
      t.Null(),
    ]),
  },
  { title: 'Workflow Event Data', description: 'Details specific to workflow events' },
)

export const FinancialEventDataSchema = t.Object(
  {
    stage: t.UnionEnum(
      ['CHARGEBACK', 'REPRESENTMENT', 'PREARBITRATION', 'ARBITRATION', 'COLLABORATION'],
      { description: 'Stage at which the financial event occurred', default: undefined },
    ),
    amount: t.Integer({ maximum: 9007199254740991, description: 'Amount in minor units' }),
    polarity: t.UnionEnum(['CREDIT', 'DEBIT'], {
      description: 'Direction of funds flow',
      default: undefined,
    }),
  },
  { title: 'Financial Event Data', description: 'Details specific to financial events' },
)

export const CardholderLiabilityEventDataSchema = t.Object(
  {
    action: t.UnionEnum(
      [
        'PROVISIONAL_CREDIT_GRANTED',
        'PROVISIONAL_CREDIT_REVERSED',
        'WRITTEN_OFF',
        'WRITE_OFF_REVERSED',
      ],
      { description: 'Action taken regarding cardholder liability', default: undefined },
    ),
    amount: t.Integer({ maximum: 9007199254740991, description: 'Amount in minor units' }),
    reason: t.Union([t.String({ description: 'Reason for the action' }), t.Null()]),
  },
  {
    title: 'Cardholder Liability Event Data',
    description: 'Details specific to cardholder liability events',
  },
)

export const WorkflowEventSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Unique identifier for the event, in UUID format',
    }),
    type: t.Literal('WORKFLOW', { description: 'Type of event. Always `WORKFLOW`' }),
    created: t.Date({ description: 'When the event occurred' }),
    data: WorkflowEventDataSchema,
  },
  { title: 'Workflow Event', description: "Event tracking the dispute's case management workflow" },
)

export const FinancialEvent2Schema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Unique identifier for the event, in UUID format',
    }),
    type: t.Literal('FINANCIAL', { description: 'Type of event. Always `FINANCIAL`' }),
    created: t.Date({ description: 'When the event occurred' }),
    data: FinancialEventDataSchema,
  },
  {
    title: 'Financial Event',
    description: 'Event tracking a funds movement between issuer and acquirer',
  },
)

export const CardholderLiabilityEventSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Unique identifier for the event, in UUID format',
    }),
    type: t.Literal('CARDHOLDER_LIABILITY', {
      description: 'Type of event. Always `CARDHOLDER_LIABILITY`',
    }),
    created: t.Date({ description: 'When the event occurred' }),
    data: CardholderLiabilityEventDataSchema,
  },
  {
    title: 'Cardholder Liability Event',
    description: 'Event tracking a change in cardholder liability',
  },
)

export const Event2Schema = t.Union(
  [WorkflowEventSchema, FinancialEvent2Schema, CardholderLiabilityEventSchema],
  {
    title: 'Event',
    description:
      'Event that occurred in the dispute lifecycle. The `type` field identifies the event variant and determines the shape of `data`',
  },
)

export const DisputeSchema = t.Object(
  {
    case_id: t.Union([
      t.String({ description: 'Identifier assigned by the network for this dispute.' }),
      t.Null(),
    ]),
    token: t.String({
      format: 'uuid',
      description: 'Token assigned by Lithic for the dispute, in UUID format.',
    }),
    card_token: t.String({
      format: 'uuid',
      description: 'Token for the card used in the dispute, in UUID format.',
    }),
    account_token: t.String({
      format: 'uuid',
      description: 'Token for the account associated with the dispute, in UUID format.',
    }),
    claim_token: t.Union([
      t.String({
        format: 'uuid',
        description:
          'Token for the claim this dispute was filed under, in UUID format. Null for disputes not initiated through the Dispute Intake API.',
      }),
      t.Null(),
    ]),
    network: t.UnionEnum(['VISA', 'MASTERCARD', 'AMEX'], {
      description: 'Card network handling the dispute.',
      default: undefined,
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      description: 'Three-letter ISO 4217 currency code.',
    }),
    created: t.Date({ description: 'When the dispute was created.' }),
    updated: t.Date({ description: 'When the dispute was last updated.' }),
    merchant: MerchantSchema,
    transaction_series: t.Union([TransactionSeries2Schema, t.Null()]),
    liability_allocation: LiabilityAllocationSchema,
    status: t.Union([
      t.Union([t.Literal('OPEN'), t.Literal('CLOSED'), t.Null()], {
        description: 'Current status of the dispute.',
      }),
      t.Null(),
    ]),
    disposition: t.Union([
      t.Union(
        [
          t.Literal('WON'),
          t.Literal('LOST'),
          t.Literal('PARTIALLY_WON'),
          t.Literal('WITHDRAWN'),
          t.Literal('DENIED'),
          t.Null(),
        ],
        { description: 'Dispute resolution outcome' },
      ),
      t.Null(),
    ]),
    events: t.Array(Event2Schema, {
      description: 'Chronological list of events that have occurred in the dispute lifecycle',
    }),
  },
  {
    title: 'Dispute',
    description: 'The Dispute object tracks the progression of a dispute throughout its lifecycle.',
  },
)

export const DisputesResponseSchema = t.Object(
  {
    data: t.Array(DisputeSchema, { description: 'Array of dispute objects' }),
    has_more: t.Boolean({ description: 'Whether there are more results available' }),
  },
  { title: 'Disputes Response', description: 'Response for listing disputes' },
)

export const AccountHolderCreatedSchema = t.Object(
  {
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000001',
        description: 'The token of the account that was created.',
      }),
    ),
    created: t.Optional(t.Date({ description: 'When the account_holder was created' })),
    status: t.Optional(
      t.UnionEnum(['ACCEPTED', 'PENDING_REVIEW'], {
        example: 'ACCEPTED',
        description: 'The status of the account_holder that was created.',
        default: undefined,
      }),
    ),
    status_reason: t.Optional(
      t.Array(
        t.String({
          description:
            'If status is not ACCEPTED, status_reason provides the reasons an account_holder is REJECTED or PENDING_REVIEW.',
        }),
      ),
    ),
    token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000001',
        description: 'The token of the account_holder that was created.',
      }),
    ),
    required_documents: t.Optional(t.Array(RequiredDocumentSchema)),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-26 16:41:40.530987',
        status: 'ACCEPTED',
        status_reason: [],
        token: '00000000-0000-0000-0000-000000000001',
        required_documents: [],
      },
      {
        account_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-26 16:41:40.530987',
        status: 'PENDING_REVIEW',
        status_reason: ['PRIMARY_BUSINESS_ENTITY_ADDRESS_VERIFICATION_FAILURE'],
        token: '00000000-0000-0000-0000-000000000001',
        required_documents: [
          {
            entity_token: '83cf25ae-c14f-4d10-9fa2-0119f36c7286',
            status_reasons: ['PRIMARY_BUSINESS_ENTITY_ADDRESS_VERIFICATION_FAILURE'],
            valid_documents: [
              'EIN_LETTER',
              'TAX_RETURN',
              'CERTIFICATE_OF_GOOD_STANDING',
              'ARTICLES_OF_INCORPORATION',
              'ARTICLES_OF_ORGANIZATION',
              'CERTIFICATE_OF_FORMATION',
              'BYLAWS',
              'GOVERNMENT_BUSINESS_LICENSE',
              'PARTNERSHIP_AGREEMENT',
              'BANK_STATEMENT',
              'UTILITY_BILL_STATEMENT',
            ],
          },
        ],
      },
    ],
    title: 'Account Holder Created',
  },
)

export const AccountHolderUpdatedSchema = t.Union(
  [
    t.Object(
      {
        token: t.String({
          format: 'uuid',
          example: '00000000-0000-0000-0000-000000000001',
          description: 'The token of the account_holder that was created.',
        }),
        update_request: t.Object(
          {
            beneficial_owner_individuals: t.Optional(
              t.Array(Individual2Schema, {
                minItems: 0,
                description:
                  'You must submit a list of all direct and indirect individuals with 25% or more ownership in the company. A maximum of 4 beneficial owners can be submitted. If no individual owns 25% of the company you do not need to send beneficial owner information.\nSee [FinCEN requirements](https://www.fincen.gov/sites/default/files/shared/CDD_Rev6.7_Sept_2017_Certificate.pdf) (Section I) for more background on individuals that should be included.',
              }),
            ),
            business_entity: t.Optional(KybBusinessEntitySchema),
            control_person: t.Optional(Individual2Schema),
          },
          { description: 'Original request to update the account holder.' },
        ),
        external_id: t.Optional(
          t.String({
            description:
              'A user provided id that can be used to link an account holder with an external system',
          }),
        ),
        naics_code: t.Optional(
          t.String({
            example: '541512',
            description:
              '6-digit North American Industry Classification System (NAICS) code for the business. Only present if naics_code was included in the update request.',
          }),
        ),
        nature_of_business: t.Optional(
          t.String({
            example: 'Software company selling solutions to the restaurant industry',
            description:
              "Short description of the company's line of business (i.e., what does the company do?). Values longer than 255 characters will be truncated before KYB verification",
          }),
        ),
        website_url: t.Optional(
          t.String({ example: 'www.mybusiness.com', description: 'Company website URL.' }),
        ),
      },
      {
        additionalProperties: false,
        title: 'KYB Payload',
        description: 'KYB payload for an updated account holder.',
      },
    ),
    t.Object(
      {
        token: t.String({
          format: 'uuid',
          example: '00000000-0000-0000-0000-000000000001',
          description: 'The token of the account_holder that was created.',
        }),
        update_request: t.Object(
          { individual: t.Optional(Individual2Schema) },
          { description: 'Original request to update the account holder.' },
        ),
        external_id: t.Optional(
          t.String({
            description:
              'A user provided id that can be used to link an account holder with an external system',
          }),
        ),
      },
      {
        additionalProperties: false,
        title: 'KYC Payload',
        description: 'KYC payload for an updated account holder.',
      },
    ),
    t.Object(
      {
        business_account_token: t.Optional(
          t.Union([
            t.String({
              format: 'uuid',
              example: '00000000-0000-0000-0000-000000000001',
              description:
                'If applicable, represents the business account token associated with the account_holder.',
            }),
            t.Null(),
          ]),
        ),
        created: t.Optional(
          t.Date({ description: 'When the account_holder updated event was created' }),
        ),
        email: t.Optional(
          t.String({
            example: 'johnny@lithic.com',
            description:
              'If updated, the newly updated email associated with the account_holder otherwise the existing email is provided.',
          }),
        ),
        external_id: t.Optional(
          t.Union([
            t.String({
              example: '00000000-0000-0000-0000-000000000001',
              description:
                'If applicable, represents the external_id associated with the account_holder.',
            }),
            t.Null(),
          ]),
        ),
        first_name: t.Optional(
          t.String({
            example: 'Johnny',
            description: "If applicable, represents the account_holder's first name.",
          }),
        ),
        last_name: t.Optional(
          t.String({
            example: 'Appleseed',
            description: "If applicable, represents the account_holder's last name.",
          }),
        ),
        legal_business_name: t.Optional(
          t.String({
            example: 'Lithic',
            description: "If applicable, represents the account_holder's business name.",
          }),
        ),
        phone_number: t.Optional(
          t.String({
            example: '+15555555555',
            description:
              'If updated, the newly updated phone_number associated with the account_holder otherwise the existing phone_number is provided.',
          }),
        ),
        token: t.String({
          format: 'uuid',
          example: '00000000-0000-0000-0000-000000000001',
          description: 'The token of the account_holder that was created.',
        }),
      },
      { title: 'Legacy Payload', description: 'Legacy payload for an updated account holder.' },
    ),
  ],
  { title: 'Account Holder Updated' },
)

export const AccountHolderVerificationSchema = t.Object(
  {
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000001',
        description: 'The token of the account being verified.',
      }),
    ),
    created: t.Optional(
      t.Date({ description: 'When the account_holder verification status was updated' }),
    ),
    status: t.Optional(
      t.UnionEnum(['ACCEPTED', 'PENDING_REVIEW', 'REJECTED'], {
        example: 'ACCEPTED',
        description: 'The status of the account_holder that was created',
        default: undefined,
      }),
    ),
    status_reasons: t.Optional(
      t.Array(
        t.String({
          description:
            'If status is not ACCEPTED, status_reasons provides the reasons an account_holder was REJECTED or is PENDING_REVIEW.',
        }),
      ),
    ),
    token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000001',
        description: 'The token of the account_holder being verified.',
      }),
    ),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-26 16:41:40.530938',
        status: 'ACCEPTED',
        status_reasons: [],
        token: '00000000-0000-0000-0000-000000000001',
      },
    ],
    title: 'Account Holder Verification',
  },
)

export const AccountHolderDocumentUpdatedSchema = t.Object(
  {
    account_holder_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '2b52494a-ae73-4ab1-97e8-2dd1d51d18b0',
        description: 'The token of the account_holder that the document belongs to',
      }),
    ),
    created: t.Optional(t.Date({ description: 'When the account_holder was created' })),
    document_type: t.Optional(DocumentTypeSchema),
    entity_token: t.Optional(
      t.String({
        format: 'uuid',
        example: 'c5f2d594-d957-4781-8877-fbea31f5944a',
        description: 'The token of the entity that the document belongs to',
      }),
    ),
    required_document_uploads: t.Optional(
      t.Array(
        t.Object(
          {
            created: t.Optional(t.Date({ description: 'When the document upload was created' })),
            image_type: t.Optional(
              t.UnionEnum(['FRONT', 'BACK'], {
                description: 'The type of image that was uploaded',
                default: undefined,
              }),
            ),
            status: t.Optional(DocumentUploadStatusSchema),
            status_reasons: t.Optional(
              t.Array(
                t.String({
                  description:
                    'If status is REJECTED, status_reasons provides the reasons the document was rejected.',
                }),
              ),
            ),
            accepted_entity_status_reasons: t.Optional(
              t.Array(
                t.String({
                  description:
                    'A list of status reasons associated with a KYB account holder that have been satisfied by the document upload',
                }),
              ),
            ),
            rejected_entity_status_reasons: t.Optional(
              t.Array(
                t.String({
                  description:
                    'A list of status reasons associated with a KYB account holder that have not been satisfied by the document upload',
                }),
              ),
            ),
            token: t.Optional(
              t.String({ format: 'uuid', description: 'The token of the document upload' }),
            ),
            updated: t.Optional(
              t.Date({ description: 'When the document upload was last updated' }),
            ),
          },
          { description: 'A document upload that belongs to the overall account holder document' },
        ),
      ),
    ),
    token: t.Optional(
      t.String({
        format: 'uuid',
        example: '9175a05c-a9da-4082-8e14-9296427ebba7',
        description: 'The token of the account holder document',
      }),
    ),
  },
  {
    examples: [
      {
        account_holder_token: '2b52494a-ae73-4ab1-97e8-2dd1d51d18b0',
        created: '2023-09-26 16:41:40.530987',
        document_type: 'EIN_LETTER',
        entity_token: 'c5f2d594-d957-4781-8877-fbea31f5944a',
        required_document_uploads: [
          {
            accepted_entity_status_reasons: [],
            created: '2024-08-05 20:48:51.746833',
            image_type: 'FRONT',
            rejected_entity_status_reasons: [],
            status: 'UPLOADED',
            status_reasons: [],
            token: '9e1d69a1-377b-463a-b991-01b3c81519b6',
            updated: '2024-08-05 21:08:23.635573',
          },
          {
            accepted_entity_status_reasons: [],
            created: '2024-08-04 01:32:44.113765',
            image_type: 'FRONT',
            rejected_entity_status_reasons: [
              'PRIMARY_BUSINESS_ENTITY_ADDRESS_VERIFICATION_FAILURE',
            ],
            status: 'REJECTED',
            status_reasons: ['DOCUMENT_MISSING_REQUIRED_DATA'],
            token: '9e1d69a1-377b-463a-b991-01b3c81519b6',
            updated: '2024-08-04 02:18:47.113773',
          },
        ],
        token: '9175a05c-a9da-4082-8e14-9296427ebba7',
      },
    ],
    title: 'Account Holder Document Updated',
  },
)

export const AsaNetworkSpecificDataMastercardSchema = t.Object({
  transaction_type_identifier: t.Optional(
    t.Union([
      t.Null(),
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'Indicates the type of additional transaction purpose.',
      }),
    ]),
  ),
  ecommerce_security_level_indicator: t.Optional(
    t.Union([
      t.Null(),
      t.String({
        minLength: 3,
        maxLength: 3,
        description: 'Indicates the electronic commerce security level and UCAF collection.',
      }),
    ]),
  ),
  on_behalf_service_result: t.Optional(
    t.Union([
      t.Null(),
      t.Array(
        t.Object({
          service: t.String({
            minLength: 2,
            maxLength: 2,
            description: 'Indicates the service performed on the transaction.',
          }),
          result_1: t.String({
            minLength: 1,
            maxLength: 1,
            description: 'Indicates the results of the service processing.',
          }),
          result_2: t.String({
            minLength: 1,
            maxLength: 1,
            description: 'Identifies the results of the service processing.',
          }),
        }),
        {
          maxItems: 10,
          description:
            'The On-behalf Service performed on the transaction and the results. Contains all applicable, on-behalf service results that were performed on a given transaction.',
        },
      ),
    ]),
  ),
})

export const AsaNetworkSpecificDataVisaSchema = t.Object({
  business_application_identifier: t.Optional(
    t.Union([
      t.Null(),
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'Identifies the purpose or category of a transaction, used to classify and process transactions according to Visa’s rules.',
      }),
    ]),
  ),
})

export const CardTypeSchema = t.UnionEnum(
  ['SINGLE_USE', 'MERCHANT_LOCKED', 'UNLOCKED', 'PHYSICAL', 'DIGITAL_WALLET', 'VIRTUAL'],
  { default: undefined },
)

export const AsaRequestCardSchema = t.Object(
  {
    last_four: t.String({ description: 'Last four digits of the card number' }),
    memo: t.String({ description: 'Customizable name to identify the card' }),
    spend_limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Amount (in cents) to limit approved authorizations. Purchase requests above the spend limit will be declined (refunds and credits will be approved).\n\nNote that while spend limits are enforced based on authorized and settled volume on a card, they are not recommended to be used for balance or reconciliation-level accuracy. Spend limits also cannot block force posted charges (i.e., when a merchant sends a clearing message without a prior authorization).',
    }),
    spend_limit_duration: t.UnionEnum(['ANNUALLY', 'FOREVER', 'MONTHLY', 'TRANSACTION'], {
      description:
        'Note that to support recurring monthly payments, which can occur on different day every month, the time window we consider for MONTHLY velocity starts 6 days after the current calendar date one month prior.',
      default: undefined,
    }),
    state: t.UnionEnum(['CLOSED', 'OPEN', 'PAUSED', 'PENDING_ACTIVATION', 'PENDING_FULFILLMENT'], {
      default: undefined,
    }),
    tags: TagsSchema,
    type: CardTypeSchema,
    token: t.String({ format: 'uuid', description: 'Globally unique identifier for the card.' }),
  },
  { description: 'Card object in ASA' },
)

export const AsaRequestPosEntryModeSchema = t.Object(
  {
    card: t.Optional(
      t.UnionEnum(['PRESENT', 'NOT_PRESENT', 'UNKNOWN'], {
        description: 'Card Presence Indicator',
        default: undefined,
      }),
    ),
    cardholder: t.Optional(
      t.UnionEnum(
        [
          'DEFERRED_BILLING',
          'ELECTRONIC_ORDER',
          'INSTALLMENT',
          'MAIL_ORDER',
          'NOT_PRESENT',
          'PRESENT',
          'REOCCURRING',
          'TELEPHONE_ORDER',
          'UNKNOWN',
        ],
        { description: 'Cardholder Presence Indicator', default: undefined },
      ),
    ),
    pan: t.Optional(
      t.UnionEnum(
        [
          'AUTO_ENTRY',
          'BAR_CODE',
          'CONTACTLESS',
          'ECOMMERCE',
          'ERROR_KEYED',
          'ERROR_MAGNETIC_STRIPE',
          'ICC',
          'KEY_ENTERED',
          'MAGNETIC_STRIPE',
          'MANUAL',
          'OCR',
          'SECURE_CARDLESS',
          'UNSPECIFIED',
          'UNKNOWN',
          'CREDENTIAL_ON_FILE',
          'ECOMMERCE',
        ],
        { description: 'Method of entry for the PAN', default: undefined },
      ),
    ),
    pin_entered: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the cardholder entered the PIN. True if the PIN was entered.',
      }),
    ),
  },
  { description: 'POS > Entry Mode object in ASA' },
)

export const AsaPosTerminalSchema = t.Object(
  {
    acceptor_terminal_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^[ -~]*$',
          minLength: 8,
          maxLength: 8,
          description:
            'Uniquely identifies a terminal at the card acceptor location of acquiring institutions or merchant POS Systems. Left justified with trailing spaces.',
        }),
        t.Null(),
      ]),
    ),
    attended: t.Boolean({ description: 'True if a clerk is present at the sale.' }),
    card_retention_capable: t.Boolean({
      description: 'True if the terminal is capable of retaining the card.',
    }),
    on_premise: t.Boolean({
      description: 'True if the sale was made at the place of business (vs. mobile).',
    }),
    operator: t.UnionEnum(['ADMINISTRATIVE', 'CARDHOLDER', 'CARD_ACCEPTOR', 'UNKNOWN'], {
      description: 'The person that is designated to swipe the card',
      default: undefined,
    }),
    partial_approval_capable: t.Boolean({
      description:
        'True if the terminal is capable of partial approval. Partial approval is when part of a transaction is approved and another payment must be used for the remainder. Example scenario: A $40 transaction is attempted on a prepaid card with a $25 balance. If partial approval is enabled, $25 can be authorized, at which point the POS will prompt the user for an additional payment of $15.',
    }),
    pin_capability: t.UnionEnum(['CAPABLE', 'INOPERATIVE', 'NOT_CAPABLE', 'UNSPECIFIED'], {
      description: 'Status of whether the POS is able to accept PINs',
      default: undefined,
    }),
    type: t.UnionEnum(
      [
        'ADMINISTRATIVE',
        'ATM',
        'AUTHORIZATION',
        'COUPON_MACHINE',
        'DIAL_TERMINAL',
        'ECOMMERCE',
        'ECR',
        'FUEL_MACHINE',
        'HOME_TERMINAL',
        'MICR',
        'OFF_PREMISE',
        'PAYMENT',
        'PDA',
        'PHONE',
        'POINT',
        'POS_TERMINAL',
        'PUBLIC_UTILITY',
        'SELF_SERVICE',
        'TELEVISION',
        'TELLER',
        'TRAVELERS_CHECK_MACHINE',
        'VENDING',
        'VOICE',
        'UNKNOWN',
      ],
      { description: 'POS Type', default: undefined },
    ),
  },
  { title: 'Point of Sale Terminal' },
)

export const ConvertedAmountSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount in the smallest unit of the applicable currency (e.g., cents)',
    }),
    conversion_rate: t.String({
      example: '1.000000',
      description: 'Exchange rate used for currency conversion',
    }),
    currency: CurrencySchema,
  },
  { title: 'Converted Amount' },
)

export const AmountSchema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      description: 'Amount in the smallest unit of the applicable currency (e.g., cents)',
    }),
    currency: CurrencySchema,
  },
  { title: 'Amount' },
)

export const AsaRequestStatusSchema = t.UnionEnum(
  [
    'AUTHORIZATION',
    'CREDIT_AUTHORIZATION',
    'FINANCIAL_AUTHORIZATION',
    'FINANCIAL_CREDIT_AUTHORIZATION',
    'BALANCE_INQUIRY',
  ],
  {
    description:
      'The type of authorization request that this request is for. Note that `CREDIT_AUTHORIZATION` and `FINANCIAL_CREDIT_AUTHORIZATION` is only available to users with credit decisioning via ASA enabled.',
    default: undefined,
  },
)

export const AsaRequestFleetInfoSchema = t.Union([
  t.Object(
    {
      driver_number: t.Optional(
        t.Union([t.Null(), t.String({ description: 'Number representing the driver' })]),
      ),
      vehicle_number: t.Optional(
        t.Union([t.Null(), t.String({ description: 'Number associated with the vehicle' })]),
      ),
      fleet_restriction_code: t.UnionEnum(['NO_RESTRICTIONS', 'FUEL_ONLY'], {
        description:
          'Code indicating which restrictions, if any, there are on purchase. This is configured at a program level and is a static configuration, and does not change on a request to request basis',
        default: undefined,
      }),
      fleet_prompt_code: t.UnionEnum(['NO_PROMPT', 'VEHICLE_NUMBER', 'DRIVER_NUMBER'], {
        description:
          'Code indicating what the driver was prompted to enter at time of purchase. This is configured at a program level and is a static configuration, and does not change on a request to request basis',
        default: undefined,
      }),
    },
    {
      title: 'Fleet Info',
      description:
        'Optional Object containing information if the Card is a part of a Fleet managed program',
    },
  ),
  t.Null(),
])

export const AsaNetworkSpecificDataSchema = t.Union([
  t.Object(
    {
      mastercard: t.Optional(t.Union([t.Null(), AsaNetworkSpecificDataMastercardSchema])),
      visa: t.Optional(t.Union([t.Null(), AsaNetworkSpecificDataVisaSchema])),
    },
    {
      title: 'Network Specific Data',
      description:
        'Contains raw data provided by the card network, including attributes that provide further context about the authorization. If populated by the network, data is organized by Lithic and passed through without further modification. Please consult the official network documentation for more details about these values and how to use them. This object is only available to certain programs- contact your Customer Success Manager to discuss enabling access.',
    },
  ),
  t.Null(),
])

export const NameValidationResultSchema = t.Object(
  {
    full_name: t.UnionEnum(['MATCH', 'PARTIAL_MATCH', 'NO_MATCH', 'UNVERIFIED'], {
      description: 'Overall name match result.',
      default: undefined,
    }),
  },
  {
    title: 'Name Validation Result',
    description:
      'Name match result comparing the cardholder name provided by the card network with the name on file from KYC data. Unverified is returned when Lithic does not have KYC data on file.',
  },
)

export const AuthorizationSchema = t.Object(
  {
    merchant: TransactionMerchantSchema,
    service_location: t.Union([t.Null(), ServiceLocationSchema]),
    avs: t.Object({
      address: t.String({ description: 'Cardholder address' }),
      zipcode: t.String({ description: 'Cardholder ZIP code' }),
      address_on_file_match: AddressMatchResultSchema,
    }),
    card: AsaRequestCardSchema,
    cardholder_authentication: t.Optional(CardholderAuthenticationSchema),
    pos: t.Optional(
      t.Object({
        entry_mode: t.Optional(AsaRequestPosEntryModeSchema),
        terminal: t.Optional(AsaPosTerminalSchema),
      }),
    ),
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Deprecated, use `amounts`. Authorization amount of the transaction (in cents), including any acquirer fees. The contents of this field are identical to `authorization_amount`.',
      deprecated: true,
    }),
    acquirer_fee: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Fee (in cents) assessed by the merchant and paid for by the cardholder. Will be zero if no fee is assessed. Rebates may be transmitted as a negative value to indicate credited fees.',
    }),
    authorization_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Deprecated, use `amounts`. The base transaction amount (in cents) plus the acquirer fee field. This is the amount the issuer should authorize against unless the issuer is paying the acquirer fee on behalf of the cardholder.',
      deprecated: true,
    }),
    cardholder_currency: t.String({
      description:
        "Deprecated, use `amounts`. 3-character alphabetic ISO 4217 code for cardholder's billing currency.",
      deprecated: true,
    }),
    cash_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        "The amount of cash requested by the cardholder, in the cardholder billing currency's smallest unit. For purchase-with-cashback transactions this is the cashback portion only; for ATM transactions this is the full amount. This amount includes all acquirer fees.\n\nIf no cash was requested, the value of this field will be 0, and the field will always be present.",
    }),
    cashback: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Deprecated, use `cash_amount`.',
      }),
    ),
    token_info: t.Optional(t.Union([t.Null(), TokenInfoSchema])),
    ttl: t.Optional(
      t.Date({ description: 'Deprecated: approximate time-to-live for the authorization.' }),
    ),
    conversion_rate: t.Optional(
      t.Number({
        description:
          'Deprecated, use `amounts`. If the transaction was requested in a currency other than the settlement currency, this field will be populated to indicate the rate used to translate the merchant_amount to the amount (i.e., `merchant_amount` x `conversion_rate` = `amount`). Note that the `merchant_amount` is in the local currency and the amount is in the settlement currency.',
        deprecated: true,
      }),
    ),
    created: t.Date({ description: 'Date and time when the transaction first occurred in UTC.' }),
    merchant_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Deprecated, use `amounts`. The amount that the merchant will receive, denominated in `merchant_currency` and in the smallest currency unit. Note the amount includes `acquirer_fee`, similar to `authorization_amount`. It will be different from `authorization_amount` if the merchant is taking payment in a different currency.',
      deprecated: true,
    }),
    merchant_currency: MerchantCurrencySchema,
    network: t.Optional(
      t.UnionEnum(
        [
          'ALLPOINT',
          'AMEX',
          'INTERLINK',
          'MAESTRO',
          'MASTERCARD',
          'MONEYPASS',
          'NYCE',
          'UNKNOWN',
          'VISA',
        ],
        { description: 'Card network of the authorization.', default: undefined },
      ),
    ),
    network_risk_score: t.Optional(NetworkRiskScoreSchema),
    settled_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Deprecated, use `amounts`. Amount (in cents) of the transaction that has been settled, including any acquirer fees.',
      deprecated: true,
    }),
    amounts: t.Object(
      {
        cardholder: ConvertedAmountSchema,
        merchant: AmountSchema,
        settlement: t.Union([t.Null(), AmountSchema]),
        hold: t.Union([t.Null(), AmountSchema]),
      },
      {
        description:
          'Structured amounts for this authorization. The `cardholder` and `merchant` amounts reflect the original network authorization values. For programs with hold adjustments enabled (e.g., automated fuel dispensers or tipping MCCs), the `hold` amount may exceed the `cardholder` and `merchant` amounts to account for anticipated final transaction amounts such as tips or fuel fill-ups',
      },
    ),
    status: AsaRequestStatusSchema,
    token: t.String({
      format: 'uuid',
      description: 'The provisional transaction group uuid associated with the authorization',
    }),
    event_token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The event token associated with the authorization. This field is only set for programs enrolled into the beta.',
      }),
    ),
    fleet_info: t.Optional(AsaRequestFleetInfoSchema),
    network_specific_data: t.Optional(AsaNetworkSpecificDataSchema),
    account_type: t.Optional(AccountTypeSchema),
    transaction_initiator: t.UnionEnum(['CARDHOLDER', 'MERCHANT', 'UNKNOWN'], {
      description: 'The entity that initiated the transaction.',
      default: undefined,
    }),
    latest_challenge: t.Optional(
      t.Object(
        {
          status: t.UnionEnum(['COMPLETED', 'DECLINED', 'PENDING', 'EXPIRED', 'ERROR'], {
            description:
              'The status of the Authorization Challenge\n\n* `COMPLETED` - Challenge was successfully completed by the cardholder\n* `DECLINED` - Challenge was declined by the cardholder\n* `PENDING` - Challenge is still open\n* `EXPIRED` - Challenge has expired without being completed\n* `ERROR` - There was an error processing the challenge',
            default: undefined,
          }),
          method: t.UnionEnum(['SMS', 'OUT_OF_BAND'], {
            description:
              'The method used to deliver the challenge to the cardholder\n\n* `SMS` - Challenge was delivered via SMS\n* `OUT_OF_BAND` - Challenge was delivered via an out-of-band method',
            default: undefined,
          }),
          phone_number: t.Union([
            t.String({
              description:
                'The phone number used for sending the Authorization Challenge. Present only when the challenge method is `SMS`.',
            }),
            t.Null(),
          ]),
          created: t.Date({
            description: 'The date and time when the Authorization Challenge was created in UTC',
          }),
          completed_at: t.Union([
            t.Date({
              description:
                'The date and time when the Authorization Challenge was completed in UTC. Filled only if the challenge has been completed.',
            }),
            t.Null(),
          ]),
        },
        {
          description:
            'The latest Authorization Challenge that was issued to the cardholder for this merchant.',
        },
      ),
    ),
    name_validation: t.Union([
      t.Object(
        {
          name: t.Object(
            {
              first: t.String({ description: 'First name' }),
              middle: t.Union([t.String({ description: 'Middle name' }), t.Null()]),
              last: t.String({ description: 'Last name' }),
            },
            { description: 'Cardholder name as provided by the card network.' },
          ),
          name_on_file_match: NameValidationResultSchema,
        },
        {
          description:
            "Network name validation data, present when the card network requested name validation for this transaction. Contains the cardholder name provided by the network and Lithic's computed match result against KYC data on file.",
        },
      ),
      t.Null(),
    ]),
  },
  { title: 'Card Authorization', description: 'Card Authorization' },
)

export const AsaResponseSchema = t.Object(
  {
    result: t.UnionEnum(
      [
        'APPROVED',
        'AVS_INVALID',
        'CARD_PAUSED',
        'INSUFFICIENT_FUNDS',
        'UNAUTHORIZED_MERCHANT',
        'VELOCITY_EXCEEDED',
        'DRIVER_NUMBER_INVALID',
        'VEHICLE_NUMBER_INVALID',
        'SUSPECTED_FRAUD',
        'CHALLENGE',
      ],
      {
        description:
          'Result of the Authorization decision. Provide `APPROVED` to accept the authorization. Any other response will decline the authorization. Result `CHALLENGE` is valid only for cardholder-initiated transactions. If a value not present in the enumeration is returned the transaction will be declined with the `CUSTOM_ASA_RESULT` detailed result.',
        default: undefined,
      },
    ),
    token: t.Optional(
      t.String({ format: 'uuid', description: 'The transaction token from the ASA request.' }),
    ),
    approved_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount approved for the transaction. Note that setting this implies a partial approval. This property should not be present if the intention is to fully approve the transaction. See: https://docs.lithic.com/docs/partial-approval#partial-approval',
      }),
    ),
    avs_result: t.Optional(
      t.UnionEnum(['FAIL', 'MATCH', 'MATCH_ADDRESS_ONLY', 'MATCH_ZIP_ONLY'], {
        description:
          'The ASA responder may return an address verification (AVS) match indicator for evaluation by the acquirer. The merchant can choose whether to proceed with the transaction in the case of an approval with AVS failure. When they do not, this typically appears as a subsequent AUTHORIZATION_REVERSAL event following the AUTHORIZATION. Note that AVS data submitted by merchants can be variable in quality, and we recommend card programs exercise adjust their decisioning logic accordingly.',
        default: undefined,
      }),
    ),
    balance: t.Optional(
      t.Object(
        {
          amount: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The balance held on the card.',
              }),
              t.Null(),
            ]),
          ),
          available: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'The balance available for the cardholder to spend. This is calculated as the settled amount minus any pending authorizations on the card.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Respective available amount and settled amount values (in cents). These values can be used by merchants for authorization decisions as well as balance display at point of sale or ATM.',
        },
      ),
    ),
    challenge_phone_number: t.Optional(
      t.String({
        description:
          'The phone number to use for sending an Authorization Challenge SMS. Relevant only when the result is `CHALLENGE`. The expected format is E.164 without hyphens. For example, "+15555555555" for a US phone number.',
      }),
    ),
    name_validation_result: t.Optional(NameValidationResultSchema),
  },
  {
    description:
      'The Auth Stream Access response payload that an ASA responder may respond with in response to a request.',
  },
)

export const AuthorizationChallengeSchema = t.Object(
  {
    event_token: t.String({
      format: 'uuid',
      description:
        'Globally unique identifier for the event that triggered the challenge. Use this token when calling the challenge response endpoint',
    }),
    start_time: t.Date({ description: 'ISO-8601 time at which the challenge was issued' }),
    expiry_time: t.Date({ description: 'ISO-8601 time at which the challenge expires' }),
  },
  {
    title: 'Authorization Challenge',
    description: 'Details of the Authorization Challenge issued during card authorization',
  },
)

export const AuthorizationChallengeEventSchema = t.Object(
  { authorization: AuthorizationSchema, challenge: AuthorizationChallengeSchema },
  {
    title: 'Authorization Challenge webhook event',
    description:
      'Webhook event emitted when an Out of Band Authorization Challenge is issued during card authorization',
  },
)

export const CardAuthorizationChallengeResponseSchema = t.Object(
  {
    event_type: t.Literal('card_authorization.challenge_response', {
      example: 'card_authorization.challenge_response',
      description: 'Event type',
    }),
    event_token: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Globally unique identifier for the event',
    }),
    transaction_token: t.Union([
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000002',
        description:
          'The token of the transaction associated with the authorization event being challenged',
      }),
      t.Null(),
    ]),
    card_token: t.Union([
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000003',
        description: 'The token of the card associated with the challenge',
      }),
      t.Null(),
    ]),
    challenge_method: t.UnionEnum(['SMS', 'OUT_OF_BAND'], {
      example: 'SMS',
      description: 'The method used to deliver the challenge to the cardholder',
      default: undefined,
    }),
    response: t.UnionEnum(['APPROVE', 'DECLINE'], {
      example: 'APPROVE',
      description: "The cardholder's response to the challenge",
      default: undefined,
    }),
    created: t.Date({
      example: '2025-07-17T07:07:29Z',
      description: 'The timestamp of when the challenge was created',
    }),
    completed: t.Union([
      t.Date({
        example: '2025-07-17T07:08:15Z',
        description: 'The timestamp of when the challenge was completed',
      }),
      t.Null(),
    ]),
  },
  {
    examples: [
      {
        event_type: 'card_authorization.challenge_response',
        event_token: '00000000-0000-0000-0000-000000000001',
        transaction_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000003',
        challenge_method: 'SMS',
        response: 'APPROVE',
        created: '2025-07-17T07:07:29Z',
        completed: '2025-07-17T07:08:15Z',
      },
    ],
    title: 'Card Authorization Challenge Response',
  },
)

export const BacktestReportSchema = BacktestResultsSchema

export const BalanceUpdatedSchema = t.Object(
  { data: t.Array(FinancialAccountBalanceSchema) },
  {
    examples: [
      {
        data: [
          {
            available_amount: 10000,
            created: '2023-09-14T12:52:44Z',
            currency: 'USD',
            last_transaction_event_token: '10265fe1-7058-451a-bfdf-db6f0ece177c',
            last_transaction_token: '1e338050-295e-477b-884a-4f87d7d4b648',
            pending_amount: 0,
            token: '1e338050-295e-477b-884a-4f87d7d4b648',
            total_amount: 10000,
            type: 'ISSUING',
            updated: '2023-09-14T12:52:44Z',
          },
        ],
      },
    ],
    title: 'Balance Updated',
  },
)

export const BookTransferTransactionCreatedSchema = BookTransferTransactionSchema

export const BookTransferTransactionUpdatedSchema = BookTransferTransactionSchema

export const CardCreatedSchema = t.Object(
  {
    card_token: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-0000-000000000001',
      description: 'The token of the card that was created.',
    }),
    replacement_for: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '00000000-0000-0000-0000-000000000000',
          description:
            'The token of the card that was replaced, if the new card is a replacement card.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    examples: [
      {
        card_token: '00000000-0000-0000-0000-000000000001',
        replacement_for: '00000000-0000-0000-0000-000000000000',
      },
    ],
    title: 'Card Created',
  },
)

export const CardConvertedSchema = t.Object(
  {
    card_token: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-0000-000000000001',
      description: 'The token of the card that was created.',
    }),
  },
  { examples: [{ card_token: '00000000-0000-0000-0000-000000000001' }], title: 'Card Converted' },
)

export const CardPinUpdatedSchema = t.Object(
  {
    card_token: t.String({
      format: 'uuid',
      example: '4df9a19c-9e1e-40d1-b27a-05e01152ee07',
      description: 'The token of the card whose PIN or PIN status was updated',
    }),
    pin_status: t.UnionEnum(['OK', 'BLOCKED'], {
      example: 'OK',
      description: "The card's PIN status after the update",
      default: undefined,
    }),
    status_reason: t.UnionEnum(
      ['PIN_SET', 'PIN_CHANGED', 'PIN_UNBLOCKED', 'EXCESSIVE_PIN_ATTEMPTS'],
      {
        example: 'PIN_SET',
        description:
          'The reason for the PIN update:\n  * `PIN_SET` - The PIN was set for the first time; `pin_status` is `OK`\n  * `PIN_CHANGED` - The PIN was changed, including when changing a blocked PIN; `pin_status` is `OK`\n  * `PIN_UNBLOCKED` - The PIN was unblocked without changing it; `pin_status` is `OK`\n  * `EXCESSIVE_PIN_ATTEMPTS` - The PIN was blocked due to excessive incorrect PIN attempts; `pin_status` is `BLOCKED`\n',
        default: undefined,
      },
    ),
  },
  {
    examples: [
      {
        card_token: '4df9a19c-9e1e-40d1-b27a-05e01152ee07',
        pin_status: 'OK',
        status_reason: 'PIN_SET',
      },
    ],
    title: 'Card PIN Updated',
  },
)

export const CardRenewedSchema = t.Object(
  {
    card_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000001',
        description: 'The token of the card that was renewed.',
      }),
    ),
    exp_month: t.Optional(
      t.String({ example: '01', description: 'The new expiration month of the card.' }),
    ),
    exp_year: t.Optional(
      t.String({ example: '2030', description: 'The new expiration year of the card.' }),
    ),
    previous_exp_month: t.Optional(
      t.String({ example: '01', description: 'The previous expiration month of the card.' }),
    ),
    previous_exp_year: t.Optional(
      t.String({ example: '2024', description: 'The previous expiration year of the card.' }),
    ),
  },
  {
    examples: [
      {
        card_token: '00000000-0000-0000-0000-000000000001',
        exp_month: '01',
        exp_year: '2030',
        previous_exp_month: '01',
        previous_exp_year: '2024',
      },
    ],
    title: 'Card Renewed',
  },
)

export const CardReissuedSchema = t.Object(
  {
    card_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000001',
        description: 'The token of the card that was reissued.',
      }),
    ),
  },
  { examples: [{ card_token: '00000000-0000-0000-0000-000000000001' }], title: 'Card Reissued' },
)

export const CardShippedSchema = t.Object(
  {
    card_token: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-0000-000000000001',
      description: 'The token of the card that was shipped.',
    }),
    bulk_order_token: t.Union([
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000002',
        description:
          'The token of the bulk order associated with this card shipment, if applicable.',
      }),
      t.Null(),
    ]),
    shipping_method: t.UnionEnum(
      [
        'Ex-US expedited with tracking',
        'Ex-US standard with tracking',
        'Ex-US standard without tracking',
        'FedEx 2 days',
        'FedEx express',
        'FedEx overnight',
        'USPS priority',
        'USPS with tracking',
        'USPS without tracking envelope',
        'USPS without tracking envelope non-machine',
        'USPS without tracking flat',
      ],
      {
        example: 'USPS without tracking envelope',
        description: 'The specific shipping method used to ship the card.',
        default: undefined,
      },
    ),
    tracking_number: t.Union([
      t.String({
        example: '1Z9999999999999999',
        description: 'The tracking number of the shipment.',
      }),
      t.Null(),
    ]),
  },
  {
    examples: [
      {
        card_token: '00000000-0000-0000-0000-000000000001',
        shipping_method: 'USPS without tracking envelope',
        tracking_number: '1Z9999999999999999',
        bulk_order_token: null,
      },
    ],
    title: 'Card Shipped',
  },
)

export const CardUpdatedSchema = t.Object(
  {
    previous_fields: t.Object(
      {},
      {
        example: { state: 'PAUSED' },
        description: 'The previous values of the fields that were updated.',
      },
    ),
    state: t.String({ example: 'OPEN', description: 'The current state of the card.' }),
    card_token: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-0000-000000000000',
      description: 'The token of the card that was updated.',
    }),
  },
  {
    examples: [
      {
        previous_fields: { state: 'PAUSED' },
        state: 'OPEN',
        card_token: '00000000-0000-0000-0000-000000000000',
      },
    ],
    title: 'Card Updated',
  },
)

export const CardTransactionEnhancedDataCreatedSchema = EnhancedDataSchema

export const CardTransactionEnhancedDataUpdatedSchema = EnhancedDataSchema

export const DisputedTransactionSchema = t.Object(
  {
    transaction_token: t.String({
      format: 'uuid',
      description: 'Token for the transaction being disputed, in UUID format',
    }),
    event_tokens: t.Array(t.String({ format: 'uuid' }), {
      description:
        'Tokens for the specific events within the transaction being disputed. Lithic creates one dispute per event token',
    }),
  },
  {
    title: 'Disputed Transaction',
    description:
      'A transaction included in a claim, along with the specific events being disputed.',
  },
)

export const ClaimSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Unique identifier for the claim, in UUID format',
    }),
    reference_id: t.Union([
      t.String({
        description:
          "Identifier for the claim as displayed in the Lithic dashboard. Populated depending on your program's setup, null otherwise. Use it to match claims received through the API and webhooks to the dashboard. This is not the claim `token`, which is the identifier to use in API requests",
      }),
      t.Null(),
    ]),
    card_tokens: t.Array(t.String({ format: 'uuid' }), {
      description: 'Tokens for the cards associated with the disputed transactions',
    }),
    account_token: t.Union([
      t.String({ format: 'uuid', description: 'Token for the account associated with the claim' }),
      t.Null(),
    ]),
    account_holder_token: t.Union([
      t.String({
        format: 'uuid',
        description: 'Token for the account holder that filed the claim',
      }),
      t.Null(),
    ]),
    created: t.Date({ description: 'When the claim was created' }),
    updated: t.Date({ description: 'When the claim was last updated' }),
    disputed_transactions: t.Array(DisputedTransactionSchema, {
      description: 'Transactions included in this claim',
    }),
    reason: t.UnionEnum(
      [
        'CARD_NOT_PRESENT',
        'CARD_LOST',
        'CARD_STOLEN',
        'CARD_NEVER_RECEIVED',
        'COUNTERFEIT',
        'ACCOUNT_TAKEOVER',
        'PRODUCT_NOT_RECEIVED',
        'NOT_AS_DESCRIBED',
        'CREDIT_NOT_PROCESSED',
        'CANCELLED_RECURRING',
        'PAID_BY_OTHER_MEANS',
        'DUPLICATE_CHARGE',
        'LATE_PRESENTMENT',
        'INCORRECT_TRANSACTION_CODE',
        'NO_AUTHORIZATION',
        'DECLINED',
        'INCORRECT_AMOUNT',
        'ATM_CASH_NOT_DISPENSED',
        'ATM_DEPOSIT_WRONG_AMOUNT',
        'ATM_DEPOSIT_MISSING',
      ],
      { description: 'Dispute reason code provided when creating the claim', default: undefined },
    ),
    status: t.UnionEnum(['INITIALIZING', 'AWAITING_INFO', 'SUBMITTED', 'RESOLVED', 'ABANDONED'], {
      description: 'Current lifecycle status of the claim',
      default: undefined,
    }),
    outstanding_requirements: t.Array(
      t.UnionEnum(['QUESTIONNAIRE', 'DOCUMENTS'], { default: undefined }),
      {
        description:
          'What the client still needs to provide for the claim. The claim can be submitted once `QUESTIONNAIRE` is no longer in the array. `DOCUMENTS` stays in the array, before and after submission, while any required document is still outstanding',
      },
    ),
    submitted: t.Union([
      t.Date({
        description:
          'When the claim was submitted. Null until the claim reaches `SUBMITTED` status',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Claim',
    description: 'A claim represents a dispute filing initiated through the Dispute Intake API.',
  },
)

export const UploadConstraints2Schema = t.Object(
  {
    accepted_mime_types: t.Array(t.String(), { description: 'MIME types accepted for upload' }),
    max_size_bytes: t.Union([
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum file size in bytes. Null if there is no enforced size limit',
      }),
      t.Null(),
    ]),
  },
  { title: 'Upload Constraints', description: 'Constraints that an uploaded file must satisfy.' },
)

export const ClaimDocumentSchema = t.Object(
  {
    token: t.String({
      format: 'uuid',
      description: 'Unique identifier for the document, in UUID format',
    }),
    created: t.Date({ description: 'When the document was created' }),
    updated: t.Date({ description: 'When the document was last updated' }),
    requirement_id: t.Union([
      t.String({
        description:
          'Identifier of the document requirement this document satisfies. Null for supplemental documents\nnot tied to a specific requirement\n',
      }),
      t.Null(),
    ]),
    name: t.String({ description: 'Name provided when the upload intent was created' }),
    status: t.UnionEnum(['PENDING', 'VALIDATING', 'ACCEPTED', 'REJECTED'], {
      description: 'Current validation status of the document',
      default: undefined,
    }),
    failure_reason: t.Union([
      t.Union(
        [
          t.Literal('INVALID_MIME_TYPE'),
          t.Literal('FILE_TOO_LARGE'),
          t.Literal('FILE_EMPTY'),
          t.Literal('CORRUPT_FILE'),
          t.Literal('OTHER'),
          t.Null(),
        ],
        {
          description: 'Reason the document failed validation. Null unless `status` is `REJECTED`',
        },
      ),
      t.Null(),
    ]),
    upload_url: t.Union([
      t.String({
        description:
          'Presigned URL for uploading the file via HTTP PUT. Null after the upload window expires or after\nthe document has been validated\n',
      }),
      t.Null(),
    ]),
    upload_url_expires_at: t.Union([
      t.Date({ description: 'When the upload URL expires' }),
      t.Null(),
    ]),
    upload_constraints: t.Union([UploadConstraints2Schema, t.Null()], {
      description: 'Constraints the uploaded file must satisfy',
    }),
    download_url: t.Union([
      t.String({
        description:
          'Presigned URL for downloading the uploaded document. Available once the document is being validated\nor has been accepted (`VALIDATING` or `ACCEPTED`)\n',
      }),
      t.Null(),
    ]),
    download_url_expires_at: t.Union([
      t.Date({ description: 'When the download URL expires' }),
      t.Null(),
    ]),
  },
  { title: 'Claim Document', description: 'A document uploaded as evidence for a claim.' },
)

export const DeviceSchema = t.Object({
  imei: t.Union([
    t.String({
      maxLength: 64,
      example: '123456789012345',
      description:
        'The IMEI number of the device being provisioned. For Amex, this field contains device ID instead as IMEI is not provided',
    }),
    t.Null(),
  ]),
  ip_address: t.Union([
    t.String({
      maxLength: 64,
      example: '1.1.1.1',
      description: 'The IP address of the device initiating the request',
    }),
    t.Null(),
  ]),
  location: t.Union([
    t.String({
      maxLength: 64,
      example: '37.3860517/-122.0838511',
      description:
        'Latitude and longitude where the device is located during the authorization attempt',
    }),
    t.Null(),
  ]),
})

export const WalletDecisioningInfoSchema = t.Object({
  account_score: t.Union([
    t.String({
      maxLength: 64,
      example: '100',
      description: 'Score given to the account by the Wallet Provider',
    }),
    t.Null(),
  ]),
  device_score: t.Union([
    t.String({
      maxLength: 64,
      example: '100',
      description: 'Score given to the device by the Wallet Provider',
    }),
    t.Null(),
  ]),
  recommendation_reasons: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Reasons provided to the Wallet Provider on how the recommended decision was reached',
      }),
      t.Null(),
    ]),
  ),
  recommended_decision: t.Union([
    t.String({
      maxLength: 64,
      example: 'Decision1',
      description: 'The decision recommended by the Wallet Provider',
    }),
    t.Null(),
  ]),
})

export const TokenizationRequestBaseSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Unique identifier for the user tokenizing a card',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Unique identifier for the card being tokenized',
    }),
    created: t.Date({
      description: 'Indicate when the request was received from Mastercard or Visa',
    }),
    device: t.Optional(DeviceSchema),
    issuer_decision: t.UnionEnum(['APPROVED', 'DENIED', 'VERIFICATION_REQUIRED'], {
      example: 'APPROVED',
      description:
        'Whether Lithic decisioned on the token, and if so, what the decision was. APPROVED/VERIFICATION_REQUIRED/DENIED.',
      default: undefined,
    }),
    tokenization_channel: t.UnionEnum(['DIGITAL_WALLET', 'MERCHANT'], {
      example: 'DIGITAL_WALLET',
      description: 'The channel through which the tokenization was made.',
      default: undefined,
    }),
    tokenization_source: t.Optional(
      t.UnionEnum(
        [
          'ACCOUNT_ON_FILE',
          'CONTACTLESS_TAP',
          'MANUAL_PROVISION',
          'PUSH_PROVISION',
          'TOKEN',
          'UNKNOWN',
        ],
        {
          example: 'PUSH_PROVISION',
          description: 'The source of the tokenization.',
          default: undefined,
        },
      ),
    ),
    tokenization_token: t.String({
      description: 'Unique identifier for the digital wallet token attempt',
    }),
    wallet_decisioning_info: WalletDecisioningInfoSchema,
  },
  {
    description:
      'Base properties shared by both tokenization decisioning requests (with response) and without',
  },
)

export const DigitalWalletTokenMetadataSchema = t.Object(
  {
    payment_account_info: t.Object(
      {
        account_holder_data: t.Object(
          {
            phone_number: t.Optional(
              t.Union([
                t.String({
                  maxLength: 20,
                  description:
                    'The phone number, may contain country code along with phone number when countryDialInCode is not present',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Additional information that can be used to identify the account holder, such as name, address, etc',
          },
        ),
        pan_unique_reference: t.Optional(
          t.Union([
            t.String({
              maxLength: 64,
              description: 'Reference to the PAN that is unique per Wallet Provider',
            }),
            t.Null(),
          ]),
        ),
        payment_account_reference: t.Optional(
          t.Union([
            t.String({
              maxLength: 29,
              description: 'The unique account reference assigned to the PAN',
            }),
            t.Null(),
          ]),
        ),
        token_unique_reference: t.Optional(
          t.Union([
            t.String({
              maxLength: 64,
              description:
                'A unique reference assigned following the allocation of a token used to identify the token for the duration of its lifetime.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Contains the information of the account responsible for the payment.' },
    ),
    payment_app_instance_id: t.Optional(
      t.Union([
        t.String({
          maxLength: 48,
          description:
            'The identifier of the Payment App instance within a device that will be provisioned with a token',
        }),
        t.Null(),
      ]),
    ),
    status: t.String({
      description: 'The current status of the digital wallet token. Pending or declined.',
    }),
    token_requestor_id: t.Optional(
      t.String({
        minLength: 11,
        maxLength: 11,
        description: 'The party that requested the digitization',
      }),
    ),
    token_requestor_name: t.Optional(
      t.UnionEnum(
        [
          'AMAZON_ONE',
          'ANDROID_PAY',
          'APPLE_PAY',
          'FACEBOOK',
          'FITBIT_PAY',
          'GARMIN_PAY',
          'GOOGLE_PAY',
          'MICROSOFT_PAY',
          'NETFLIX',
          'SAMSUNG_PAY',
          'UNKNOWN',
          'VISA_CHECKOUT',
        ],
        {
          example: 'APPLE_PAY',
          description: 'Human-readable name of the wallet that the token_requestor_id maps to.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Contains the metadata for the digital wallet being tokenized.' },
)

export const CustomerTokenizationDecisionSchema = t.Object(
  {
    latency: t.Optional(
      t.String({
        example: '100',
        description: "Time in ms it took for the customer's URL to respond",
      }),
    ),
    outcome: t.UnionEnum(
      [
        'APPROVED',
        'DECLINED',
        'ERROR',
        'INVALID_RESPONSE',
        'REQUIRE_ADDITIONAL_AUTHENTICATION',
        'TIMEOUT',
      ],
      {
        example: 'APPROVED',
        description: "The outcome of the customer's decision",
        default: undefined,
      },
    ),
    responder_url: t.String({
      example: 'https://example.com',
      description: "The customer's subscribed URL",
    }),
    response_code: t.Optional(
      t.String({ example: '123456', description: 'The response code that the customer provided' }),
    ),
  },
  { description: 'Contains the metadata for the customer tokenization decision.' },
)

export const DigitalWalletTokenizationApprovalRequestSchema = t.Intersect(
  [
    TokenizationRequestBaseSchema,
    t.Object({
      digital_wallet_token_metadata: DigitalWalletTokenMetadataSchema,
      customer_tokenization_decision: t.Optional(
        t.Union([t.Null(), CustomerTokenizationDecisionSchema], {
          description:
            "The customer's tokenization decision outcome. Only populated in webhook events (after decisioning), not in the initial decisioning request",
        }),
      ),
      event_type: t.Literal('digital_wallet.tokenization_approval_request', {
        example: 'digital_wallet.tokenization_approval_request',
        description: 'The name of this event',
      }),
      tokenization_decline_reasons: t.Optional(
        t.Array(TokenizationDeclineReasonSchema, {
          description:
            'List of reasons why the tokenization was declined. Only populated in webhook events, not in the initial decisioning request',
        }),
      ),
      tokenization_tfa_reasons: t.Optional(
        t.Array(TokenizationTfaReasonSchema, {
          description:
            'List of reasons why two-factor authentication was required. Only populated in webhook events, not in the initial decisioning request',
        }),
      ),
      rule_results: t.Optional(
        t.Array(TokenizationRuleResultSchema, {
          description:
            'Results from rules that were evaluated for this tokenization. Only populated in webhook events, not in the initial decisioning request',
        }),
      ),
    }),
  ],
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-18T12:34:56Z',
        device: {
          imei: '123456789012345',
          ip_address: '1.1.1.1',
          location: '37.3860517/-122.0838511',
        },
        digital_wallet_token_metadata: {
          payment_account_info: {
            account_holder_data: { phone_number: '+15555555555' },
            pan_unique_reference: 'pan_unique_ref_1234567890123456789012345678',
            payment_account_reference: 'ref_1234567890123456789012',
            token_unique_reference: 'token_unique_ref_1234567890123456789012345678',
          },
          payment_app_instance_id: 'app_instance_123456789012345678901234567890',
          status: 'Pending',
          token_requestor_id: '12345678901',
          token_requestor_name: 'APPLE_PAY',
        },
        event_type: 'digital_wallet.tokenization_approval_request',
        issuer_decision: 'APPROVED',
        tokenization_channel: 'DIGITAL_WALLET',
        tokenization_source: 'PUSH_PROVISION',
        tokenization_token: 'tok_1234567890abcdef',
        wallet_decisioning_info: {
          account_score: '100',
          device_score: '100',
          recommendation_reasons: ['Reason1'],
          recommended_decision: 'Decision1',
        },
      },
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-18T12:34:56Z',
        customer_tokenization_decision: {
          latency: '100',
          outcome: 'APPROVED',
          responder_url: 'https://example.com',
          response_code: '123456',
        },
        device: {
          imei: '123456789012345',
          ip_address: '1.1.1.1',
          location: '37.3860517/-122.0838511',
        },
        digital_wallet_token_metadata: {
          payment_account_info: {
            account_holder_data: { phone_number: '+15555555555' },
            pan_unique_reference: 'pan_unique_ref_1234567890123456789012345678',
            payment_account_reference: 'ref_1234567890123456789012',
            token_unique_reference: 'token_unique_ref_1234567890123456789012345678',
          },
          payment_app_instance_id: 'app_instance_123456789012345678901234567890',
          status: 'Pending',
          token_requestor_id: '12345678901',
          token_requestor_name: 'APPLE_PAY',
        },
        event_type: 'digital_wallet.tokenization_approval_request',
        issuer_decision: 'APPROVED',
        tokenization_channel: 'DIGITAL_WALLET',
        tokenization_source: 'PUSH_PROVISION',
        tokenization_token: 'tok_1234567890abcdef',
        wallet_decisioning_info: {
          account_score: '100',
          device_score: '100',
          recommendation_reasons: ['Reason1'],
          recommended_decision: 'Decision1',
        },
        tokenization_decline_reasons: ['ACCOUNT_SCORE_1'],
        tokenization_tfa_reasons: [],
        rule_results: [
          {
            auth_rule_token: '550e8400-e29b-41d4-a716-446655440003',
            result: 'DECLINED',
            name: 'CustomerAccountRule',
            explanation: 'Account risk too high',
          },
        ],
      },
    ],
    description:
      "Payload for digital wallet tokenization approval requests. Used for both the decisioning responder request (sent to the customer's endpoint for a real-time decision) and the subsequent webhook event (sent after the decision is made). Fields like customer_tokenization_decision, tokenization_decline_reasons, tokenization_tfa_reasons, and rule_results are only populated in the webhook event, not in the initial decisioning request.",
  },
)

export const TokenizationDecisioningResponseSchema = t.Object(
  {
    tokenization_decision: t.UnionEnum(['APPROVE', 'AUTHENTICATE', 'DECLINE'], {
      example: 'APPROVE',
      description: 'The decision for tokenization',
      default: undefined,
    }),
    phone_number: t.String({
      example: '15555555555',
      description:
        'Phone number of the end user attempting a tokenization. Lithic must pass this to the card networks to pass to the wallets to display for the user as they select an authentication option in their digital wallet. Lithic will always default to using this value for authentication over the account holder information on file. E.164 format without hyphens. For example, "+15555555555" for a US phone number.',
    }),
    email: t.String({
      format: 'email',
      example: 'test@example.com',
      description:
        'Email address of the end user attempting a tokenization to be used for authentication. Lithic must pass this to the card networks to pass to the wallets to display for the user as they select an authentication option in their digital wallet. Lithic will always default to using this value for authentication over the account holder information on file. Permitted values: Valid email address. For example, "johnny@appleseed.com".',
    }),
    mobile_application_name: t.String({
      example: 'Wells Fargo',
      description:
        'Name of the mobile application that the digital wallet will open for the end user to complete authentication. For example, "Wells Fargo".',
    }),
  },
  {
    examples: [
      {
        tokenization_decision: 'AUTHENTICATE',
        phone_number: '+15555555555',
        email: 'test@example.com',
        mobile_application_name: 'Wells Fargo',
      },
    ],
    description:
      'The response payload that a Tokenization Decisioning responder may respond with in response to a request.',
  },
)

export const DigitalWalletTokenizationResultSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Account token',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Card token',
    }),
    created: t.Date({ example: '2020-01-01T00:00:00Z', description: 'Created date' }),
    tokenization_result_details: t.Object(
      {
        customer_decision: t.Optional(
          t.Union([
            t.String({ description: "The customer's tokenization decision if applicable." }),
            t.Null(),
          ]),
        ),
        issuer_decision: t.String({ description: "Lithic's tokenization decision." }),
        token_activated_date_time: t.Optional(
          t.Union([
            t.Date({
              example: '2020-01-01T00:00:00Z',
              description: 'An RFC 3339 timestamp indicating when the tokenization succeeded.',
            }),
            t.Null(),
          ]),
        ),
        tokenization_decline_reasons: t.Array(
          t.UnionEnum(
            [
              'ACCOUNT_SCORE_1',
              'ALL_WALLET_DECLINE_REASONS_PRESENT',
              'CARD_EXPIRY_MONTH_MISMATCH',
              'CARD_EXPIRY_YEAR_MISMATCH',
              'CARD_INVALID_STATE',
              'CUSTOMER_RED_PATH',
              'CVC_MISMATCH',
              'DEVICE_SCORE_1',
              'GENERIC_DECLINE',
              'INVALID_CUSTOMER_RESPONSE',
              'NETWORK_FAILURE',
              'WALLET_RECOMMENDED_DECISION_RED',
            ],
            { default: undefined },
          ),
          {
            example: ['ACCOUNT_SCORE_1', 'DEVICE_SCORE_1'],
            description: 'List of reasons why the tokenization was declined',
          },
        ),
        tokenization_tfa_reasons: t.Optional(
          t.Array(TokenizationTfaReasonSchema, {
            description: 'List of reasons why two-factor authentication was required',
          }),
        ),
        rule_results: t.Optional(
          t.Array(TokenizationRuleResultSchema, {
            description: 'Results from rules that were evaluated for this tokenization',
          }),
        ),
        wallet_decision: t.Optional(
          t.Union([
            t.String({ example: 'APPROVED', description: "The wallet's recommended decision." }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false, description: 'The result of the tokenization request.' },
    ),
    tokenization_token: t.String({
      example: '00000000-0000-0000-0000-000000000003',
      description: 'Tokenization token',
    }),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2020-01-01T00:00:00Z',
        tokenization_result_details: {
          issuer_decision: 'APPROVED',
          tokenization_decline_reasons: ['ACCOUNT_SCORE_1', 'DEVICE_SCORE_1'],
          wallet_decision: 'APPROVED',
        },
        tokenization_token: '00000000-0000-0000-0000-000000000003',
      },
    ],
    title: 'Digital Wallet Tokenization Result',
  },
)

export const DigitalWalletTokenizationTwoFactorAuthenticationCodeSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Unique identifier for the user tokenizing a card',
    }),
    activation_method: t.Object(
      {
        type: t.UnionEnum(['EMAIL_TO_CARDHOLDER_ADDRESS', 'TEXT_TO_CARDHOLDER_NUMBER'], {
          example: 'TEXT_TO_CARDHOLDER_NUMBER',
          description:
            'The communication method that the user has selected to use to receive the authentication code.\nSupported Values: Sms = "TEXT_TO_CARDHOLDER_NUMBER". Email = "EMAIL_TO_CARDHOLDER_ADDRESS"',
          default: undefined,
        }),
        value: t.String({
          example: '+15555555555',
          description:
            'The location where the user wants to receive the authentication code.\nThe format depends on the ActivationMethod.Type field. If Type is Email, the Value will be the email address. If the Type is Sms, the Value will be the phone number.',
        }),
      },
      { description: '' },
    ),
    authentication_code: t.String({
      example: '123456',
      description: 'Authentication code to provide to the user tokenizing a card.',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Unique identifier for the card being tokenized',
    }),
    created: t.Date({
      example: '2020-01-01T00:00:00Z',
      title: 'Created',
      description: 'Indicate when the request was received from Mastercard or Visa',
    }),
    tokenization_token: t.String({
      example: '00000000-0000-0000-0000-000000000003',
      description: 'Unique identifier for the tokenization',
    }),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        activation_method: { type: 'TEXT_TO_CARDHOLDER_NUMBER', value: '+15555555555' },
        authentication_code: '123456',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2020-01-01T00:00:00Z',
        tokenization_token: '00000000-0000-0000-0000-000000000003',
      },
    ],
    title: 'Digital Wallet Tokenization Two Factor Authentication Code',
    description: 'Self Serve 2FA Code Schema',
  },
)

export const DigitalWalletTokenizationTwoFactorAuthenticationCodeSentSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Unique identifier for the user tokenizing a card',
    }),
    activation_method: t.Object(
      {
        type: t.UnionEnum(['EMAIL_TO_CARDHOLDER_ADDRESS', 'TEXT_TO_CARDHOLDER_NUMBER'], {
          example: 'TEXT_TO_CARDHOLDER_NUMBER',
          description:
            'The communication method that the user has selected to use to receive the authentication code.\nSupported Values: Sms = "TEXT_TO_CARDHOLDER_NUMBER". Email = "EMAIL_TO_CARDHOLDER_ADDRESS"',
          default: undefined,
        }),
        value: t.String({
          example: '+15555555555',
          description:
            'The location to which the authentication code was sent.\nThe format depends on the ActivationMethod.Type field. If Type is Email, the Value will be the email address. If the Type is Sms, the Value will be the phone number.',
        }),
      },
      { description: '' },
    ),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Unique identifier for the card being tokenized',
    }),
    created: t.Date({
      example: '2020-01-01T00:00:00Z',
      title: 'Created',
      description: 'Indicate when the request was received from Mastercard or Visa',
    }),
    tokenization_token: t.String({
      example: '00000000-0000-0000-0000-000000000003',
      description: 'Unique identifier for the tokenization',
    }),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        activation_method: { type: 'TEXT_TO_CARDHOLDER_NUMBER', value: '+15555555555' },
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2020-01-01T00:00:00Z',
        tokenization_token: '00000000-0000-0000-0000-000000000003',
      },
    ],
    title: 'Digital Wallet Tokenization Two Factor Authentication Code Sent',
    description: '2FA Code Sent Schema',
  },
)

export const DigitalWalletTokenizationUpdatedSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Account token',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Card token',
    }),
    created: t.Date({ example: '2020-01-01T00:00:00Z', description: 'Created date' }),
    tokenization: TokenizationSchema,
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-13T16:05:09.893241',
        tokenization: {
          account_token: '61c3acef-3c2c-4d61-9352-941397b92ca3',
          card_token: '16a410c9-7f5c-43e9-8108-bb8a72c063f7',
          tokenization_channel: 'DIGITAL_WALLET',
          created_at: '2023-09-13T15:30:11.948371',
          events: [
            {
              created_at: '2023-09-13T16:05:09.893241',
              result: 'TOKEN_ACTIVATED',
              token: 'a690b617-d3d4-4976-82f6-901f817ad98a',
              type: 'TOKENIZATION_UPDATED',
            },
            {
              created_at: '2023-09-13T16:01:13.643241',
              result: 'APPROVED',
              token: '2b2a1038-45f3-42e4-98bb-e745be3f1de1',
              type: 'TOKENIZATION_AUTHORIZATION',
            },
          ],
          status: 'ACTIVE',
          token: '3e9a10da-11be-4a62-a510-d43548bfcec1',
          token_requestor_name: 'APPLE_PAY',
          token_unique_reference: 'DM4MMC0000332872ef1029f38fa0184b5c9260383da192b22',
          dpan: '5489123487251234',
          device_id: 'ba6f05c312d4a5789b2e04f05c1f9d3b81GJ4AG1',
          payment_account_reference_id: '50019T0AL7DEFGJ4AGGT8BQDOABCD',
          updated_at: '2023-09-13T16:05:09.893241',
        },
      },
    ],
    title: 'Digital Wallet Tokenization Updated',
  },
)

export const DisputeUpdatedSchema = DisputeV1Schema

export const DisputeEvidenceUploadFailedSchema = DisputeEvidenceSchema

export const EmbedDeviceDetailsSchema = t.Object(
  {
    ip_address: t.String({
      example: '192.0.2.1',
      description: 'The IP address recorded for the request that generated the event',
    }),
  },
  {
    title: 'Embed Device Details',
    description: 'Device details about the request associated with an embed webhook event.',
  },
)

export const EmbedSessionGeneratedSchema = t.Object(
  {
    event_type: t.Literal('embed.session_generated', {
      example: 'embed.session_generated',
      description: 'The type of event',
    }),
    session_id: t.String({
      format: 'uuid',
      example: '4273ff06-3ce4-4092-8a1f-0340e33b6375',
      description: 'The identifier shared by webhook events for the same embed session.',
    }),
    card_token: t.String({
      format: 'uuid',
      example: '4df9a19c-9e1e-40d1-b27a-05e01152ee07',
      description: 'The token of the card associated with the embed session',
    }),
    account_token: t.String({
      format: 'uuid',
      example: '9a352526-4e69-469a-80b8-e22c71ba3cf0',
      description: 'The token of the account associated with the card',
    }),
    session_type: t.UnionEnum(['CARD_EMBED', 'PIN_SETTING_EMBED'], {
      example: 'CARD_EMBED',
      description: 'The type of embed session that was generated',
      default: undefined,
    }),
    device_details: EmbedDeviceDetailsSchema,
  },
  {
    examples: [
      {
        event_type: 'embed.session_generated',
        session_id: '4273ff06-3ce4-4092-8a1f-0340e33b6375',
        card_token: '4df9a19c-9e1e-40d1-b27a-05e01152ee07',
        account_token: '9a352526-4e69-469a-80b8-e22c71ba3cf0',
        session_type: 'CARD_EMBED',
        device_details: { ip_address: '192.0.2.1' },
      },
    ],
    title: 'Embed Session Generated',
    description: 'Notification that a card embed session was successfully generated.',
  },
)

export const EmbedViewedSchema = t.Object(
  {
    event_type: t.Literal('embed.viewed', {
      example: 'embed.viewed',
      description: 'The type of event',
    }),
    session_id: t.String({
      format: 'uuid',
      example: '4273ff06-3ce4-4092-8a1f-0340e33b6375',
      description: 'The identifier shared by webhook events for the same embed session.',
    }),
    card_token: t.String({
      format: 'uuid',
      example: '4df9a19c-9e1e-40d1-b27a-05e01152ee07',
      description: 'The token of the card whose details were revealed',
    }),
    account_token: t.String({
      format: 'uuid',
      example: '9a352526-4e69-469a-80b8-e22c71ba3cf0',
      description: 'The token of the account associated with the card',
    }),
    embed_type: t.UnionEnum(['PAN', 'CVV', 'EXP_MONTH', 'EXP_YEAR'], {
      example: 'PAN',
      description: 'The type of card detail that was revealed',
      default: undefined,
    }),
    device_details: EmbedDeviceDetailsSchema,
  },
  {
    examples: [
      {
        event_type: 'embed.viewed',
        session_id: '4273ff06-3ce4-4092-8a1f-0340e33b6375',
        card_token: '4df9a19c-9e1e-40d1-b27a-05e01152ee07',
        account_token: '9a352526-4e69-469a-80b8-e22c71ba3cf0',
        embed_type: 'PAN',
        device_details: { ip_address: '192.0.2.1' },
      },
    ],
    title: 'Embed Viewed',
    description: 'Notification that card details were successfully revealed through an embed.',
  },
)

export const FundingEventsCreatedWebhookSchema = FundingEventResponseSchema

export const InternalAdjustmentEventSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991 }),
    type: t.Literal('INTERNAL_ADJUSTMENT'),
    result: TransactionResultSchema,
    created: t.Date(),
    token: t.String({ format: 'uuid' }),
  },
  { title: 'Internal Adjustment Event' },
)

export const InternalAdjustmentTransactionSchema = t.Object(
  {
    token: t.String({ format: 'uuid' }),
    result: TransactionResultSchema,
    category: t.Literal('INTERNAL'),
    status: TransactionStatusSchema,
    settled_amount: t.Integer({ maximum: 9007199254740991 }),
    pending_amount: t.Integer({ maximum: 9007199254740991 }),
    currency: t.String(),
    events: t.Array(InternalAdjustmentEventSchema),
    created: t.Date(),
    updated: t.Date(),
    descriptor: t.String(),
  },
  { title: 'Internal Adjustment Transaction' },
)

export const PaymentTransactionCreatedSchema = PaymentTransactionSchema

export const PaymentTransactionUpdatedSchema = PaymentTransactionSchema

export const StatementsCreatedWebhookSchema = StatementResponseSchema

export const ChallengeSchema = t.Object(
  {
    challenge_method_type: t.Literal('OUT_OF_BAND', {
      description: 'The type of challenge method issued to the cardholder',
    }),
    start_time: t.Date({ description: 'ISO-8601 time at which the challenge has started' }),
    expiry_time: t.Date({ description: 'ISO-8601 time at which the challenge expires' }),
    app_requestor_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description:
            'Fully qualified app URL of the merchant app. This should be used to redirect the cardholder back to the merchant app after completing an app-based challenge. This URL will only be populated if the 3DS Requestor App is provided to the 3DS SDK.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: '3DS Challenge object',
    description: 'Represents a challenge object for 3DS authentication',
  },
)

export const ChallengeEventSchema = t.Object(
  {
    authentication_object: AuthenticationSchema,
    challenge: ChallengeSchema,
    created: t.Date({
      description:
        "Date and time when the challenge event was emitted. Permitted values: Date string in the ISO 8601 format yyyy-MM-dd'T'hh:mm:ssZ.",
    }),
    event_type: t.Literal('three_ds_authentication.challenge'),
  },
  {
    title: '3DS Challenge webhook event',
    description: 'Represents a challenge event that is emitted after issuing a 3DS challenge',
  },
)

export const TokenizationApprovalRequestSchema = t.Intersect(
  [
    TokenizationRequestBaseSchema,
    t.Object({
      token_metadata: DigitalWalletTokenMetadataSchema,
      customer_tokenization_decision: t.Union([t.Null(), CustomerTokenizationDecisionSchema]),
      event_type: t.Literal('tokenization.approval_request', {
        example: 'tokenization.approval_request',
        description: 'The name of this event',
      }),
      tokenization_decline_reasons: t.Optional(
        t.Array(TokenizationDeclineReasonSchema, {
          description: 'List of reasons why the tokenization was declined',
        }),
      ),
      tokenization_tfa_reasons: t.Optional(
        t.Array(TokenizationTfaReasonSchema, {
          description: 'List of reasons why two-factor authentication was required',
        }),
      ),
      rule_results: t.Optional(
        t.Array(TokenizationRuleResultSchema, {
          description: 'Results from rules that were evaluated for this tokenization',
        }),
      ),
    }),
  ],
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-18T12:34:56Z',
        customer_tokenization_decision: {
          latency: '100',
          outcome: 'APPROVED',
          responder_url: 'https://example.com',
          response_code: '123456',
        },
        device: {
          imei: '123456789012345',
          ip_address: '1.1.1.1',
          location: '37.3860517/-122.0838511',
        },
        token_metadata: {
          payment_account_info: {
            account_holder_data: { phone_number: '+15555555555' },
            pan_unique_reference: 'pan_unique_ref_1234567890123456789012345678',
            payment_account_reference: 'ref_1234567890123456789012',
            token_unique_reference: 'token_unique_ref_1234567890123456789012345678',
          },
          payment_app_instance_id: 'app_instance_123456789012345678901234567890',
          status: 'Pending',
          token_requestor_id: '12345678901',
          token_requestor_name: 'APPLE_PAY',
        },
        event_type: 'tokenization.approval_request',
        issuer_decision: 'APPROVED',
        tokenization_channel: 'DIGITAL_WALLET',
        tokenization_source: 'PUSH_PROVISION',
        tokenization_token: 'tok_1234567890abcdef',
        wallet_decisioning_info: {
          account_score: '100',
          device_score: '100',
          recommendation_reasons: ['Reason1'],
          recommended_decision: 'Decision1',
        },
        tokenization_decline_reasons: [],
        tokenization_tfa_reasons: ['WALLET_RECOMMENDED_TFA'],
        rule_results: [
          {
            auth_rule_token: '550e8400-e29b-41d4-a716-446655440001',
            result: 'REQUIRE_TFA',
            name: 'CustomerRiskRule',
            explanation: 'High risk transaction detected',
          },
        ],
      },
    ],
    description:
      'An event webhook (no responder) to inform that a Tokenization Request was decisioned on.',
  },
)

export const TokenizationResultSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Account token',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Card token',
    }),
    created: t.Date({ example: '2020-01-01T00:00:00Z', description: 'Created date' }),
    tokenization_result_details: t.Object(
      {
        customer_decision: t.Optional(
          t.Union([
            t.String({ description: "The customer's tokenization decision if applicable." }),
            t.Null(),
          ]),
        ),
        issuer_decision: t.String({ description: "Lithic's tokenization decision." }),
        token_activated_date_time: t.Optional(
          t.Union([
            t.Date({
              example: '2020-01-01T00:00:00Z',
              description: 'An RFC 3339 timestamp indicating when the tokenization succeeded.',
            }),
            t.Null(),
          ]),
        ),
        tokenization_decline_reasons: t.Array(
          t.UnionEnum(
            [
              'ACCOUNT_SCORE_1',
              'ALL_WALLET_DECLINE_REASONS_PRESENT',
              'CARD_EXPIRY_MONTH_MISMATCH',
              'CARD_EXPIRY_YEAR_MISMATCH',
              'CARD_INVALID_STATE',
              'CUSTOMER_RED_PATH',
              'CVC_MISMATCH',
              'DEVICE_SCORE_1',
              'GENERIC_DECLINE',
              'INVALID_CUSTOMER_RESPONSE',
              'NETWORK_FAILURE',
              'WALLET_RECOMMENDED_DECISION_RED',
            ],
            { default: undefined },
          ),
          {
            example: ['ACCOUNT_SCORE_1', 'DEVICE_SCORE_1'],
            description: 'List of reasons why the tokenization was declined',
          },
        ),
        tokenization_tfa_reasons: t.Optional(
          t.Array(TokenizationTfaReasonSchema, {
            description: 'List of reasons why two-factor authentication was required',
          }),
        ),
        rule_results: t.Optional(
          t.Array(TokenizationRuleResultSchema, {
            description: 'Results from rules that were evaluated for this tokenization',
          }),
        ),
        wallet_decision: t.Optional(
          t.Union([
            t.String({ example: 'APPROVED', description: "The wallet's recommended decision." }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false, description: 'The result of the tokenization request.' },
    ),
    tokenization_token: t.String({
      example: '00000000-0000-0000-0000-000000000003',
      description: 'Tokenization token',
    }),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2020-01-01T00:00:00Z',
        tokenization_result_details: {
          issuer_decision: 'APPROVED',
          tokenization_decline_reasons: ['ACCOUNT_SCORE_1', 'DEVICE_SCORE_1'],
          wallet_decision: 'APPROVED',
        },
        tokenization_token: '00000000-0000-0000-0000-000000000003',
      },
    ],
    title: 'Tokenization Result',
  },
)

export const TokenizationTwoFactorAuthenticationCodeSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Unique identifier for the user tokenizing a card',
    }),
    activation_method: t.Object(
      {
        type: t.UnionEnum(['EMAIL_TO_CARDHOLDER_ADDRESS', 'TEXT_TO_CARDHOLDER_NUMBER'], {
          example: 'TEXT_TO_CARDHOLDER_NUMBER',
          description:
            'The communication method that the user has selected to use to receive the authentication code.\nSupported Values: Sms = "TEXT_TO_CARDHOLDER_NUMBER". Email = "EMAIL_TO_CARDHOLDER_ADDRESS"',
          default: undefined,
        }),
        value: t.String({
          example: '+15555555555',
          description:
            'The location where the user wants to receive the authentication code.\nThe format depends on the ActivationMethod.Type field. If Type is Email, the Value will be the email address. If the Type is Sms, the Value will be the phone number.',
        }),
      },
      { description: '' },
    ),
    authentication_code: t.String({
      example: '123456',
      description: 'Authentication code to provide to the user tokenizing a card.',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Unique identifier for the card being tokenized',
    }),
    created: t.Date({
      example: '2020-01-01T00:00:00Z',
      title: 'Created',
      description: 'Indicate when the request was received from Mastercard or Visa',
    }),
    tokenization_token: t.String({
      example: '00000000-0000-0000-0000-000000000003',
      description: 'Unique identifier for the tokenization',
    }),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        activation_method: { type: 'TEXT_TO_CARDHOLDER_NUMBER', value: '+15555555555' },
        authentication_code: '123456',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2020-01-01T00:00:00Z',
        tokenization_token: '00000000-0000-0000-0000-000000000003',
      },
    ],
    title: 'Tokenization Two Factor Authentication Code',
    description: 'Self Serve 2FA Code Schema',
  },
)

export const TokenizationTwoFactorAuthenticationCodeSentSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Unique identifier for the user tokenizing a card',
    }),
    activation_method: t.Object(
      {
        type: t.UnionEnum(['EMAIL_TO_CARDHOLDER_ADDRESS', 'TEXT_TO_CARDHOLDER_NUMBER'], {
          example: 'TEXT_TO_CARDHOLDER_NUMBER',
          description:
            'The communication method that the user has selected to use to receive the authentication code.\nSupported Values: Sms = "TEXT_TO_CARDHOLDER_NUMBER". Email = "EMAIL_TO_CARDHOLDER_ADDRESS"',
          default: undefined,
        }),
        value: t.String({
          example: '+15555555555',
          description:
            'The location to which the authentication code was sent.\nThe format depends on the ActivationMethod.Type field. If Type is Email, the Value will be the email address. If the Type is Sms, the Value will be the phone number.',
        }),
      },
      { description: '' },
    ),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Unique identifier for the card being tokenized',
    }),
    created: t.Date({
      example: '2020-01-01T00:00:00Z',
      title: 'Created',
      description: 'Indicate when the request was received from Mastercard or Visa',
    }),
    tokenization_token: t.String({
      example: '00000000-0000-0000-0000-000000000003',
      description: 'Unique identifier for the tokenization',
    }),
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        activation_method: { type: 'TEXT_TO_CARDHOLDER_NUMBER', value: '+15555555555' },
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2020-01-01T00:00:00Z',
        tokenization_token: '00000000-0000-0000-0000-000000000003',
      },
    ],
    title: 'Tokenization Two Factor Authentication Code Sent',
    description: '2FA Code Sent Schema',
  },
)

export const TokenizationUpdatedSchema = t.Object(
  {
    account_token: t.String({
      example: '00000000-0000-0000-0000-000000000002',
      description: 'Account token',
    }),
    card_token: t.String({
      example: '00000000-0000-0000-0000-000000000001',
      description: 'Card token',
    }),
    created: t.Date({ example: '2020-01-01T00:00:00Z', description: 'Created date' }),
    tokenization: TokenizationSchema,
  },
  {
    examples: [
      {
        account_token: '00000000-0000-0000-0000-000000000002',
        card_token: '00000000-0000-0000-0000-000000000001',
        created: '2023-09-13T16:05:09.893241',
        tokenization: {
          account_token: '61c3acef-3c2c-4d61-9352-941397b92ca3',
          card_token: '16a410c9-7f5c-43e9-8108-bb8a72c063f7',
          tokenization_channel: 'DIGITAL_WALLET',
          created_at: '2023-09-13T15:30:11.948371',
          events: [
            {
              created_at: '2023-09-13T16:05:09.893241',
              result: 'TOKEN_ACTIVATED',
              token: 'a690b617-d3d4-4976-82f6-901f817ad98a',
              type: 'TOKENIZATION_UPDATED',
            },
            {
              created_at: '2023-09-13T16:01:13.643241',
              result: 'APPROVED',
              token: '2b2a1038-45f3-42e4-98bb-e745be3f1de1',
              type: 'TOKENIZATION_AUTHORIZATION',
            },
          ],
          status: 'ACTIVE',
          token: '3e9a10da-11be-4a62-a510-d43548bfcec1',
          token_requestor_name: 'APPLE_PAY',
          token_unique_reference: 'DM4MMC0000332872ef1029f38fa0184b5c9260383da192b22',
          dpan: '5489123487251234',
          device_id: 'ba6f05c312d4a5789b2e04f05c1f9d3b81GJ4AG1',
          payment_account_reference_id: '50019T0AL7DEFGJ4AGGT8BQDOABCD',
          updated_at: '2023-09-13T16:05:09.893241',
        },
      },
    ],
    title: 'Tokenization Updated',
  },
)

export const ThreeDsDecisioningSchema = t.Object(
  {
    three_ds_authentication_decision: t.UnionEnum(['APPROVE', 'DECLINE', 'CHALLENGE_REQUESTED'], {
      description:
        '* `APPROVE` - Approve the 3DS Transaction and proceed to Authorization\n* `DECLINE` - Decline the 3DS Transaction ending the transaction\n* `CHALLENGE_REQUESTED` - Conditional Approval for the 3DS Transaction where a follow-up Challenge will be triggered to further authenticate the Cardholder',
      default: undefined,
    }),
    oob_url: t.Optional(
      t.String({
        description:
          'URL which may be used in the presentation of a 3DS Challenge UI to the cardholder. This value will be used by the ACS as the OOB App URL. When applicable, this URL may be used for automatic app switching or rendered directly as an element in the Challenge UI.\nThis field is only used with CHALLENGE_REQUESTED decision and when customer orchestrates the 3DS challenge on their own.',
      }),
    ),
    exemption_applied: t.Optional(
      t.UnionEnum(['TRANSACTION_RISK_ANALYSIS', 'RECURRING_PAYMENT'], {
        description:
          "SCA exemption the card program asserts on an `APPROVE` decision. Ignored for `DECLINE` or `CHALLENGE_REQUESTED`.\n\nWhen `psd2_context` is present in the decisioning request, this field must be set to approve with\nan exemption. The card program would do this when they have their own grounds or knowledge that\noverride Lithic's validation. Lithic passes the value to the ACS to generate the correct ECI and\nauthentication value.\n\nOmit (or send `NONE`) for full SCA with no exemption asserted.\n\n* `TRANSACTION_RISK_ANALYSIS` - Transaction Risk Analysis (TRA); card program has independent fraud scoring that supports frictionless approval\n* `RECURRING_PAYMENT` - Recurring payment with a fixed amount to the same payee; card program has explicit mandate data",
        default: undefined,
      }),
    ),
  },
  {
    title: '3DS Decision Response object',
    description:
      'Information on whether the Authentication should be approved, declined or challenged.',
  },
)
