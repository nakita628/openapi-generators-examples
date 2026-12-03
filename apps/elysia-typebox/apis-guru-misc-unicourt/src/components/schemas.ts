import { t } from 'elysia'

export const AccessTokenIdResponseSchema = t.Object({
  issueAddress: t.String({
    minLength: 7,
    maxLength: 15,
    example: '192.0.2.1',
    description: 'Ip address.',
  }),
  issuedDate: t.Date({
    example: '2022-11-10T10:17:56+00:00',
    description: 'Date when access token was created.',
  }),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'AccessTokenIdResponse',
    description: 'Name of the object.',
    default: 'AccessTokenIdResponse',
  }),
  tokenId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'TKID384a057WFC3Dp3',
    description: 'Unique Id for the access token.',
  }),
})

export const AccessTokenIdListResponseSchema = t.Object({
  AccessTokenIdArray: t.Array(AccessTokenIdResponseSchema, {
    minItems: 0,
    maxItems: 10,
    description: 'Array of access tokens Id.',
  }),
  object: t.String({
    minLength: 25,
    maxLength: 25,
    example: 'AccessTokenIdListResponse',
    description: 'Name of the object.',
    default: 'AccessTokenIdListResponse',
  }),
})

export const AccessTokenRequestSchema = t.Object({
  clientId: t.String({
    minLength: 32,
    maxLength: 32,
    example: 'G3cfixgetVzfaoszGOBp5LPGtih1nMJ9',
    description: 'Your Client ID obtainable by logging into your UniCourt account.',
  }),
  clientSecret: t.String({
    minLength: 64,
    maxLength: 64,
    example: 'u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw',
    description: 'Your Client Secret ID obtainable by logging into your UniCourt account.',
  }),
})

export const AccessTokenResponseSchema = t.Object({
  accessToken: t.String({
    minLength: 700,
    maxLength: 2000,
    example:
      'eyJhbG44ciOiJS111UzI1NiIsInR5cCI6IkpXVCIsImtpZCI6I11111ktfX2NsOVhLUDJYMmtBVGRBSVkzQiJ9.eyJodHRwczovL3VuaWNvdXJ0LmNvbS9jbGllbnRfaWQiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2RCIsImh0dHBzOi8vdW5pY291cnQuY29tL2NsaWVudF9uYW1lIjoiYXBvbGxvIiwiaHR0cHM6Ly91bmljb3VydC5jb20vYWNjb3VudF9pZCI6IkFQTzAwMDBBMSIsImlzcyI6Imh0dHBzOi8vdGVzdHVjLnVzLmF1dGgwLmNvbS8iLCJzdWIiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2REBjbGllbnRzIiwiYXVkIjoiaHR0cHM6Ly85dGxsbG1oZnhkLmV4ZWN1dGUtYXBpLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tIiwiaWF0IjoxNjIwNzA4NjAzLCJleHAiOjE2MjA3OTUwMDMsImF6cCI6IjFtZU5wdEF5clRQU3ZSMFJtVXF0SHZBU2h4NWpWYjZEIiwic2NvcGUiOiJleHRyYSIsImd0eSI6ImNsaWVudC1jcmVkZW50aWFscyJ9.TjhNCPvt5bRDW5Kp9OW9-epch9ggoYiK-85f6l7illLtKMeEoD3myllyIXo_ltZv7TDbmSg9tmHZ2V4mPiGvn-Fc9MwGXyUN7LjFF0tpnwysqgTVq_pvnCNe-xLOR_clmkl881QlUfXwB0R0PjhU00_c63ImSISC1Tv4GfawYLQwBy1Q22-rqB4ZsrSszRMo0rTOCu4d7KVc9MgcjA_idz45E9BxR2UbZ6lAbAXp-C1AqR8Dm40BHeUy5oJFFpzoP46sqTcdQHzwuMX5AhK6uGugVqlHpUbwRy9SDCxCldArz5j0Ab_aaZ7zIbuqgE-XueSlug_n2MenElUAeBKe-g',
    description: 'Access token for API.',
  }),
  object: t.String({
    minLength: 19,
    maxLength: 19,
    example: 'AccessTokenResponse',
    description: 'Name of the object.',
    default: 'AccessTokenResponse',
  }),
  tokenId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'TKID384a057WFC3Dp3',
    description: 'Unique Id for the access token.',
  }),
  tokenType: t.String({
    minLength: 6,
    maxLength: 6,
    example: 'Bearer',
    description: 'Token type.',
  }),
})

export const AdditionalLevelsSchema = t.Union([
  t.Object(
    {
      level1: t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()]),
      level2: t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()]),
      level3: t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()]),
      level4: t.Union([t.String({ minLength: 1, maxLength: 255 }), t.Null()]),
      object: t.String({
        minLength: 16,
        maxLength: 16,
        example: 'AdditionalLevels',
        default: 'AdditionalLevels',
      }),
    },
    { example: null, title: 'AdditionalLevels' },
  ),
  t.Null(),
])

export const AddressSchema = t.Object(
  {
    city: t.Union([
      t.String({ minLength: 1, maxLength: 100, example: 'SPOKANE', description: 'City' }),
      t.Null(),
    ]),
    countryCode: t.Union([
      t.String({
        minLength: 2,
        maxLength: 3,
        example: 'USA',
        description:
          'ISO 3166-1 alpha-3 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3#Officially_assigned_code_elements). Code of the country if country name is present.',
      }),
      t.Null(),
    ]),
    countryName: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'CANADA',
      description: 'Country Name if present else default value.',
      default: 'UNKNOWN',
    }),
    firstFetchDate: t.Date({
      example: '2017-07-21T17:32:28+00:00',
      description: 'Date at which this record is created in UniCourt.',
    }),
    isVisible: t.Boolean({
      example: false,
      description: 'Boolean indicating if the address is visible or not.',
    }),
    lastFetchDate: t.Date({
      example: '2017-07-21T17:32:28+00:00',
      description: 'Date at which this record was updated in UniCourt.',
    }),
    latitude: t.Union([
      t.Number({
        minimum: -90,
        maximum: 90,
        example: 26.93852,
        description: 'Coordinates at geographic coordinate system.',
      }),
      t.Null(),
    ]),
    longitude: t.Union([
      t.Number({
        minimum: -180,
        maximum: 180,
        example: -82.04752,
        description: 'Coordinates at geographic coordinate system.',
      }),
      t.Null(),
    ]),
    object: t.String({ minLength: 7, maxLength: 7, example: 'Address', default: 'Address' }),
    stateCode: t.Union([
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'NY',
        description: 'State Code if the state is a US state else contains null.',
      }),
      t.Null(),
    ]),
    stateName: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'NEW YORK',
      description: 'State Name if present else default value.',
      default: 'UNKNOWN',
    }),
    streetAddress1: t.Union([
      t.String({
        minLength: 1,
        maxLength: 250,
        example: '4407 N DIVISION ST',
        description: '1st part of the street address.',
      }),
      t.Null(),
    ]),
    streetAddress2: t.Union([
      t.String({
        minLength: 1,
        maxLength: 150,
        example: 'STE 516',
        description: '2nd part of the street address.',
      }),
      t.Null(),
    ]),
    zip: t.Union([
      t.String({
        minLength: 1,
        maxLength: 10,
        example: '99207',
        description: 'Zip code of the address.',
      }),
      t.Null(),
    ]),
    zip4: t.Union([
      t.String({
        minLength: 4,
        maxLength: 4,
        example: '1005',
        description: '4 digit extension of the zip code if the address is a US address.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Address object Data Schema' },
)

export const AreaOfLawSchema = t.Object(
  {
    areaOfLawId: t.String({ minLength: 18, maxLength: 18, example: 'AOFLGAd9Ah5qkTRNw9' }),
    caseClass: t.String({ minLength: 1, maxLength: 255, example: 'Civil' }),
    caseClassId: t.String({ minLength: 18, maxLength: 18, example: 'CSCLNjbKTN7Yfo2wdb' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'Tax and Revenue' }),
    object: t.String({ minLength: 9, maxLength: 9, example: 'AreaOfLaw', default: 'AreaOfLaw' }),
  },
  { title: 'AreaOfLaw' },
)

export const AreaOfLawResponseSchema = t.Object({
  areaOfLawArray: t.Array(AreaOfLawSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2140,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 17,
    maxLength: 17,
    example: 'AreaOfLawResponse',
    default: 'AreaOfLawResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2139,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CaseTimelineSchema = t.Object(
  {
    firstCaseFiledDate: t.Date({
      description:
        'The first date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    }),
    lastCaseFiledDate: t.Date({
      description:
        'The last date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    }),
    object: t.String({ maxLength: 12, default: 'CaseTimeline' }),
  },
  { title: 'CaseTimeline' },
)

export const BarRecordPreviewSchema = t.Object(
  {
    barNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    barSourceType: t.Union([t.String({ maxLength: 70 }), t.Null()]),
    object: t.String({ maxLength: 16, default: 'BarRecordPreview' }),
    stateCode: t.String({ maxLength: 2 }),
  },
  { title: 'BarRecordPreview' },
)

export const AssociatedNormAttorneySchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to related cases for this association.',
    }),
    caseTimeline: CaseTimelineSchema,
    firstName: t.String({ maxLength: 500 }),
    lastName: t.String({ maxLength: 500 }),
    middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    name: t.String({ maxLength: 500 }),
    normAttorneyAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to details for the Attorney.',
    }),
    normAttorneyId: t.String({ minLength: 17, maxLength: 18 }),
    object: t.String({ maxLength: 22, default: 'AssociatedNormAttorney' }),
    stateBarDataArray: t.Array(BarRecordPreviewSchema),
  },
  { title: 'AssociatedNormAttorney' },
)

export const AssociatedNormAttorneyResponseSchema = t.Object(
  {
    associatedNormAttorneyArray: t.Array(AssociatedNormAttorneySchema),
    nextPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2173,
        description: 'Next page of results if applicable.',
      }),
      t.Null(),
    ]),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Previous page of results if applicable.',
      }),
      t.Null(),
    ]),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of results for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'AssociatedNormAttorneyResponse' },
)

export const AssociatedNormJudgeSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to related cases for this association.',
    }),
    caseTimeline: CaseTimelineSchema,
    firstName: t.String({ maxLength: 500 }),
    lastName: t.String({ maxLength: 500 }),
    middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    name: t.String({ maxLength: 500 }),
    normJudgeAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details from the Judge.',
    }),
    normJudgeId: t.String({ minLength: 17, maxLength: 18 }),
    object: t.String({ maxLength: 19, default: 'AssociatedNormJudge' }),
    version: t.String({ maxLength: 7 }),
  },
  { title: 'AssociatedNormJudge', description: 'Associated Judge' },
)

export const AssociatedNormJudgeResponseSchema = t.Object(
  {
    associatedNormJudgeArray: t.Array(AssociatedNormJudgeSchema),
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Previous page of results if applicable.',
      }),
      t.Null(),
    ]),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of results for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'AssociatedNormJudgeResponse' },
)

export const SOSDataPreviewSchema = t.Object(
  {
    object: t.String({ maxLength: 14, default: 'SOSDataPreview' }),
    sosNumber: t.String({ maxLength: 250 }),
    stateCode: t.String({ maxLength: 2 }),
  },
  { title: 'SOSDataPreview' },
)

export const AssociatedNormLawFirmSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to related cases for this association.',
    }),
    caseTimeline: CaseTimelineSchema,
    name: t.String({ maxLength: 500 }),
    normLawFirmAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details for this Law Firm.',
    }),
    normLawFirmId: t.String({ minLength: 17, maxLength: 18 }),
    object: t.String({ maxLength: 21, default: 'AssociatedNormLawFirm' }),
    sosDataArray: t.Array(SOSDataPreviewSchema),
  },
  { title: 'AssociatedNormLawFirm' },
)

export const AssociatedNormLawFirmResponseSchema = t.Object(
  {
    associatedNormLawFirmArray: t.Array(AssociatedNormLawFirmSchema),
    nextPageAPI: t.Union([
      t.String({ format: 'uri', maxLength: 2173, description: 'Link to next page of results.' }),
      t.Null(),
    ]),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of results for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'AssociatedNormLawFirmResponse' },
)

export const AssociatedNormPartySchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to related cases for this association.',
    }),
    caseTimeline: CaseTimelineSchema,
    name: t.String({ maxLength: 500 }),
    normPartyAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details for the Party.',
    }),
    normPartyId: t.String({ minLength: 17, maxLength: 18 }),
    object: t.String({ maxLength: 19, default: 'AssociatedNormParty' }),
    sosDataArray: t.Array(SOSDataPreviewSchema),
  },
  { title: 'AssociatedNormParty' },
)

export const AssociatedNormPartyResponseSchema = t.Object(
  {
    associatedNormPartyArray: t.Array(AssociatedNormPartySchema),
    nextPageAPI: t.Union([
      t.String({ format: 'uri', maxLength: 2173, description: 'Link to next page of results.' }),
      t.Null(),
    ]),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of results for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'AssociatedNormPartyResponse' },
)

export const EmailSchema = t.Object(
  {
    emailId: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'mike@smitch.com',
      description: 'email id',
    }),
    firstFetchDate: t.Date({
      example: '2017-07-21T17:32:28+00:00',
      description: 'Date at which this record is created in UniCourt.',
    }),
    isVisible: t.Boolean({
      example: false,
      description: 'Boolean indicating if the email is visible or not.',
    }),
    lastFetchDate: t.Date({
      example: '2017-07-21T17:32:28+00:00',
      description: 'Date at which this record was updated in UniCourt.',
    }),
    object: t.String({ minLength: 5, maxLength: 5, example: 'Email', default: 'Email' }),
  },
  { description: 'Email object data schema.' },
)

export const PhoneSchema = t.Object(
  {
    firstFetchDate: t.Date({
      example: '2017-07-21T17:32:28+00:00',
      description: 'Date at which this record is created in UniCourt.',
    }),
    isVisible: t.Boolean({
      example: false,
      description: 'Boolean indicating if the phone is visible or not.',
    }),
    lastFetchDate: t.Date({
      example: '2017-07-21T17:32:28+00:00',
      description: 'Date at which this record was updated in UniCourt.',
    }),
    object: t.String({ minLength: 5, maxLength: 5, example: 'Phone', default: 'Phone' }),
    phoneNumber: t.String({
      minLength: 1,
      maxLength: 30,
      example: '(123) 42344424',
      description: 'Phone Number',
    }),
    phoneType: t.UnionEnum(['DEFAULT', 'OFFICE', 'FAX', 'PHONE'], {
      example: 'OFFICE',
      description: 'Resolved phone type (ideally from master data).',
      default: undefined,
    }),
  },
  { description: 'Phone object data schema.' },
)

export const ContactSchema = t.Object(
  {
    addressArray: t.Union([
      t.Array(AddressSchema, { description: 'List of available addresses.' }),
      t.Null(),
    ]),
    emailArray: t.Union([
      t.Array(EmailSchema, { description: 'List of available emails.' }),
      t.Null(),
    ]),
    object: t.String({ minLength: 7, maxLength: 7, example: 'Contact', default: 'Contact' }),
    phoneNumberArray: t.Union([
      t.Array(PhoneSchema, { description: 'List of available phone numbers.' }),
      t.Null(),
    ]),
  },
  { description: 'Contact object data schema.' },
)

export const AssociatedSoSPersonSchema = t.Object(
  {
    contact: ContactSchema,
    entityName: t.String({ maxLength: 500 }),
    entityType: t.UnionEnum(
      ['Partner', 'Agent', 'CEO', 'Partner/General Member', 'Partner/GeneralMember'],
      { default: undefined },
    ),
    object: t.String({ maxLength: 19, default: 'AssociatedSoSPerson' }),
  },
  { title: 'AssociatedSoSPerson' },
)

export const AttorneyLawFirmSchema = t.Union([
  t.Object(
    {
      attorneyLawFirmId: t.Union([
        t.String({
          minLength: 17,
          maxLength: 18,
          example: 'ALFIgu26ce47ad7674',
          description:
            'ID for the law firm of an attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
        }),
        t.Null(),
      ]),
      firstFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'Is the date when the document was first fetched from the court site.',
      }),
      isVisible: t.Boolean({
        example: true,
        description:
          'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
      }),
      lastFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'Is the date when the document was last fetched from the court site.',
      }),
      name: t.String({
        minLength: 1,
        maxLength: 250,
        example: 'BUTLER & HOSCH PA',
        description: 'Name of the law firm as provided by Court.',
      }),
      object: t.String({
        minLength: 15,
        maxLength: 15,
        description: 'Name of the object',
        default: 'AttorneyLawFirm',
      }),
    },
    {
      description:
        "Name of the attorney's law firm as provided by Court. This can be null as some Courts do not provide this as a separate field.",
    },
  ),
  t.Null(),
])

export const AttorneyTypeSchema = t.Union([
  t.Object(
    {
      attorneyTypeId: t.String({ minLength: 18, maxLength: 18, example: 'ATYPWXtARwvzu5HLcf' }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Lead Attorney' }),
      object: t.String({
        minLength: 12,
        maxLength: 12,
        example: 'AttorneyType',
        default: 'AttorneyType',
      }),
    },
    { title: 'AttorneyType' },
  ),
  t.Null(),
])

export const PartyAttorneyAssociationSchema = t.Union([
  t.Object({
    attorneyId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'ATTYgu01be2e4de654',
      description:
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
    }),
    isVisible: t.Boolean({
      example: true,
      description:
        'Signifies if this party attorney relationship is currently isVisible or not for the case.',
    }),
    object: t.String({
      minLength: 24,
      maxLength: 24,
      description: 'Name of the object',
      default: 'PartyAttorneyAssociation',
    }),
    partyAttorneyAssociationId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'PATMguccbcb5acb4a7',
      description: 'ID of the association',
    }),
    partyId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'PRTYgu537f3901f406',
      description:
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
    }),
  }),
  t.Null(),
])

export const PartyAttorneyAssociationsSchema = t.Union([
  t.Object({
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 25,
      maxLength: 25,
      description: 'Name of the object',
      default: 'PartyAttorneyAssociations',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    partyAttorneyAssociationArray: t.Array(PartyAttorneyAssociationSchema, { maxItems: 25 }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const PossibleNormAttorneySchema = t.Union([
  t.Object(
    {
      associatedNormJudgesAPI: t.String({ format: 'uri', maxLength: 255 }),
      associatedNormLawFirmsAPI: t.String({ format: 'uri', maxLength: 255 }),
      associatedNormPartiesAPI: t.String({ format: 'uri', maxLength: 255 }),
      bestMatch: t.Boolean({ default: false }),
      caseCountAnalyticsByNormAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
      caseCountAnalyticsByOpposingNormAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
      confidenceScore: t.Number({ format: 'float' }),
      normAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
      normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
      normAttorneyName: t.String({ maxLength: 500 }),
      object: t.String({
        minLength: 20,
        maxLength: 20,
        description: 'Name of the object',
        default: 'PossibleNormAttorney',
      }),
      scoreConstituents: t.Object({
        address: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        barId: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        email: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        lawFirm: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        nameSimilarityScore: t.Number({ format: 'float' }),
        otherPotentialNormAttorneys: t.Integer({ maximum: 9007199254740991 }),
        phone: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
      }),
    },
    { title: 'PossibleNormAttorney' },
  ),
  t.Null(),
])

export const PossibleNormLawFirmSchema = t.Union([
  t.Object(
    {
      associatedNormAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
      associatedNormJudgeAPI: t.String({ format: 'uri', maxLength: 255 }),
      associatedNormPartiesAPI: t.String({ format: 'uri', maxLength: 255 }),
      bestMatch: t.Boolean({ default: false }),
      caseCountAnalyticsByNormLawFirmAPI: t.String({ format: 'uri', maxLength: 255 }),
      caseCountAnalyticsByOpposingNormLawFirmAPI: t.String({ format: 'uri', maxLength: 255 }),
      confidenceScore: t.Number({ format: 'float' }),
      normLawFirmAPI: t.String({ format: 'uri', maxLength: 255 }),
      normLawFirmId: t.String({ minLength: 18, maxLength: 18 }),
      normLawFirmName: t.String({ maxLength: 500 }),
      object: t.String({
        minLength: 19,
        maxLength: 19,
        description: 'Name of the object',
        default: 'PossibleNormLawFirm',
      }),
      scoreConstituents: t.Object({
        address: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        email: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        nameSimilarityScore: t.Number({ format: 'float' }),
        otherPotentialNormLawFirms: t.Integer({ maximum: 9007199254740991 }),
        phone: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        secretaryOfStateId: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
      }),
      sourceDetails: t.Object({
        linkedNormAttorneyIdArray: t.Array(t.String({ minLength: 18, maxLength: 18 })),
        source: t.Union([
          t.UnionEnum(
            ['Case_Attorney_Linked_In_Other_Cases', 'Case_Attorney_Field_Contains_Law_Firm'],
            { default: undefined },
          ),
          t.Null(),
        ]),
      }),
    },
    { title: 'PossibleNormLawFirm' },
  ),
  t.Null(),
])

export const AttorneySchema = t.Union([
  t.Object({
    attorneyId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'ATTYgu01be2e4de654',
      description:
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
    }),
    attorneyLawFirmArray: t.Array(AttorneyLawFirmSchema, { maxItems: 25 }),
    attorneyType: AttorneyTypeSchema,
    barNumber: t.Union([
      t.String({ maxLength: 250, description: 'The bar enrollment number of an attorney.' }),
      t.Null(),
    ]),
    contact: ContactSchema,
    firstFetchDate: t.Date({
      example: '2021-10-10T10:10:24+00:00',
      description: 'When was the attorney first fetched from the court site.',
    }),
    firstName: t.Union([
      t.String({
        maxLength: 250,
        example: 'POMERANTZ',
        description: 'First name of the attorney. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    isVisible: t.Boolean({
      example: true,
      description:
        'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
    }),
    lastFetchDate: t.Date({
      example: '2021-10-10T10:10:24+00:00',
      description: 'When was the attorney last fetched from the court site.',
    }),
    lastName: t.Union([
      t.String({
        maxLength: 100,
        example: 'SLONE',
        description: 'Last name of the attorney. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    middleName: t.Union([
      t.String({
        maxLength: 100,
        example: 'ANDREW',
        description: 'Middle name of the attorney. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    name: t.String({
      minLength: 1,
      maxLength: 250,
      example: 'POMERANTZ ANDREW SLONE',
      description: 'Name of the attorney as provided by Court.',
    }),
    namePrefix: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    nameSuffix: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    object: t.String({
      minLength: 8,
      maxLength: 8,
      description: 'Name of the object',
      default: 'Attorney',
    }),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyRoleGroupIdArray: t.Array(t.String({ minLength: 18, maxLength: 18 }), {
      description: 'Party Role Group Id for a Attorney.',
    }),
    partyRoleIdArray: t.Array(t.String({ minLength: 18, maxLength: 18 }), {
      description: 'Party Role Id for a Attorney.',
    }),
    possibleNormAttorneyArray: t.Array(PossibleNormAttorneySchema),
    possibleNormLawFirmArray: t.Array(PossibleNormLawFirmSchema, {
      description: 'Possible Norm Lawfirm array for a Attorney.',
    }),
    sourceAttorneyType: t.String({
      maxLength: 250,
      example: 'atty',
      description: 'Attorney Type as provided by Court.',
    }),
  }),
  t.Null(),
])

export const AttorneyAnalyticsAPISchema = t.Object(
  {
    associatedNormJudgesAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormLawFirmsAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormPartiesAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByOpposingNormAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByOpposingNormLawFirmAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    caseCountAnalyticsByOpposingNormPartyAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    normAttorneyAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details for the Attorney.',
    }),
    object: t.String({ maxLength: 20, default: 'AttorneyAnalyticsAPI' }),
  },
  { title: 'AttorneyAnalyticsAPI' },
)

export const AttorneyRepresentationTypeSchema = t.Union([
  t.Object(
    {
      attorneyRepresentationTypeId: t.String({
        minLength: 18,
        maxLength: 18,
        example: 'ATRPYgPMGJufoCsR6Q',
      }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Self Represented' }),
      object: t.String({
        minLength: 26,
        maxLength: 26,
        example: 'AttorneyRepresentationType',
        default: 'AttorneyRepresentationType',
      }),
    },
    { title: 'AttorneyRepresentationType' },
  ),
  t.Null(),
])

export const AttorneyRepresentationTypeResponseSchema = t.Object({
  attorneyRepresentationTypeArray: t.Array(AttorneyRepresentationTypeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2159,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 34,
    maxLength: 34,
    example: 'AttorneyRepresentationTypeResponse',
    default: 'AttorneyRepresentationTypeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2158,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const AttorneyTypeResponseSchema = t.Object({
  attorneyTypeArray: t.Array(AttorneyTypeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2145,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 20,
    maxLength: 20,
    example: 'AttorneyTypeResponse',
    default: 'AttorneyTypeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2144,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const AttorneysSchema = t.Union([
  t.Object({
    attorneyArray: t.Array(AttorneySchema, { maxItems: 25 }),
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/attorneys/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 9,
      maxLength: 9,
      description: 'Name of the object',
      default: 'Attorneys',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const BarSourceDataSchema = t.Object(
  {
    administrativeActionsArray: t.Array(
      t.Object({
        caseNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        description: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        effectiveDate: t.Union([t.Date(), t.Null()]),
        resultingStatus: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        type: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    admissionType: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    advancedDegreeArray: t.Array(
      t.Object({
        area: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        degree: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    appellateCourtDistrict: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    appellateDivisionDepartment: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    attorneyGroup: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    authorized: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    barLawFirm: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    barServiceClass: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    barStatusArray: t.Array(
      t.Object({
        date: t.Union([t.String({ maxLength: 25 }), t.Null()]),
        status: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    bio: t.Union([t.String({ maxLength: 5000 }), t.Null()]),
    boardCertificationsArray: t.Array(
      t.Object({
        area: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        year: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    boardDistrict: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    circuit: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    clientsRepresentedArray: t.Array(t.String({ maxLength: 250 })),
    comments: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    committeesArray: t.Array(
      t.Object({
        committee: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        office: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        term: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    courtHistoryArray: t.Array(
      t.Object({
        action: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        actionComments: t.Union([t.String({ maxLength: 2000 }), t.Null()]),
        reinstatedDate: t.Union([t.Date(), t.Null()]),
        startDate: t.Union([t.Date(), t.Null()]),
      }),
    ),
    courtOfAdmissions: t.Union([
      t.Object({
        courtStateArray: t.Array(t.String({ maxLength: 250 })),
        federalArray: t.Array(t.String({ maxLength: 250 })),
        otherCourtsArray: t.Array(t.String({ maxLength: 500 })),
      }),
      t.Null(),
    ]),
    courtServiceEmail: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    disciplinaryHistoryArray: t.Array(
      t.Object({
        action: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        caseNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        complaint: t.Union([t.String({ maxLength: 1000 }), t.Null()]),
        contactId: t.Union([t.String({ minLength: 1, maxLength: 250 }), t.Null()]),
        dateOfAction: t.Union([t.Date(), t.Null()]),
        definition: t.Union([t.String({ maxLength: 1000 }), t.Null()]),
        disciplinaryDecision: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        entryDate: t.Union([t.Date(), t.Null()]),
        information: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        link: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        note: t.Union([t.String({ maxLength: 1000 }), t.Null()]),
        probationDate: t.Union([t.Date(), t.Null()]),
        reinstatedDate: t.Union([t.Date(), t.Null()]),
        rule: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        ruleNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        sectionDate: t.Union([t.Date(), t.Null()]),
        status: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        stayDate: t.Union([t.Date(), t.Null()]),
        supremeCourt: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        term: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        typeOfAction: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    disciplineSummariesArray: t.Array(
      t.Object({
        date: t.Union([t.Date(), t.Null()]),
        link: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        title: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    dismissalsArray: t.Array(t.String({ maxLength: 250 })),
    district: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    employmentHistoryArray: t.Array(
      t.Object({
        employer: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        endDate: t.Union([t.Date(), t.Null()]),
        startDate: t.Union([t.Date(), t.Null()]),
      }),
    ),
    expirationDate: t.Union([t.Date(), t.Null()]),
    feesOptionsArray: t.Array(
      t.Object({
        contingencyFees: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        flatFees: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        hourlyRate: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        paymentPlans: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        slidingScaleFees: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    firmSize: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    firmWebsite: t.Union([t.String({ maxLength: 1000 }), t.Null()]),
    firstAdmittedDate: t.Union([
      t.Date({
        description:
          'The firstAdmittedDate is the date when an attorney was admitted to the bar for the very first time regardless of which U.S state.',
      }),
      t.Null(),
    ]),
    firstAdmittedYear: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    homeCounty: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    inGoodStanding: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    insurance: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    involvementsArray: t.Array(
      t.Object({
        name: t.Union([t.String({ maxLength: 500 }), t.Null()]),
        position: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        type: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    judicialDistrict: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    jurisType: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    languagesArray: t.Array(t.String({ maxLength: 1000 })),
    lastRenewalDate: t.Union([t.Date(), t.Null()]),
    lawSchoolArray: t.Array(
      t.Object({
        lawSchool: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        lawSchoolGraduatedDate: t.Union([t.Date(), t.Null()]),
      }),
    ),
    legalSpecialityArray: t.Array(t.String({ maxLength: 250 })),
    licenseType: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    name: t.Object({
      firstName: t.String({ maxLength: 500 }),
      lastName: t.String({ maxLength: 500 }),
      middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
      name: t.String({ maxLength: 500 }),
      prefix: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      suffix: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    }),
    nextRegistration: t.Union([t.Date(), t.Null()]),
    nextRenewalDate: t.Union([t.Date(), t.Null()]),
    object: t.String({ maxLength: 13, default: 'BarSourceData' }),
    openActionStatusArray: t.Array(
      t.Object({
        date: t.Union([t.Date(), t.Null()]),
        reason: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    otherJurisdictionArray: t.Array(
      t.Object({
        barNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        state: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    otherNameArray: t.Array(t.String({ maxLength: 500 })),
    parish: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    pendingProceedingArray: t.Array(t.String({ maxLength: 250 })),
    position: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    practiceAreaArray: t.Array(t.String({ maxLength: 250 })),
    practiceLocationArray: t.Array(t.String({ maxLength: 250 })),
    privateLawPractice: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    profileLastCertified: t.Union([t.Date(), t.Null()]),
    publicHearingArray: t.Array(
      t.Object({
        conduct: t.Union([t.String({ maxLength: 500 }), t.Null()]),
        date: t.Union([t.Date(), t.Null()]),
        issuedBy: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        order: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        respondent: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    reasonForInactivation: t.Union([
      t.Object({
        caseNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        link: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
      t.Null(),
    ]),
    relatedCasesArray: t.Array(
      t.Object({
        caseDetails: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        caseId: t.Union([t.String({ minLength: 1, maxLength: 250 }), t.Null()]),
      }),
    ),
    sectionsArray: t.Array(t.String({ maxLength: 250 })),
    servicesArray: t.Array(t.String({ maxLength: 250 })),
    sourceInfo: t.Union([
      t.Object({ url: t.Union([t.String({ format: 'uri', maxLength: 250 }), t.Null()]) }),
      t.Null(),
    ]),
    statewideGrievanceCommitteeHistoryArray: t.Array(
      t.Object({
        finalDecision: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        finalDecisionDate: t.Union([t.Date(), t.Null()]),
        grievanceComplaintNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        publicComments: t.Union([t.String({ maxLength: 1000 }), t.Null()]),
      }),
    ),
    status: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    statusDate: t.Union([t.Date(), t.Null()]),
    statusHint: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    statusHistoryArray: t.Array(
      t.Object({
        effectiveDate: t.Union([t.Date(), t.Null()]),
        statusChange: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    tenYearDisciplineArray: t.Array(
      t.Object({
        actionDate: t.Union([t.Date(), t.Null()]),
        description: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        reference: t.Union([t.String({ maxLength: 250 }), t.Null()]),
      }),
    ),
    undergraduateSchool: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    yearsOfPractice: t.Union([t.String({ maxLength: 250 }), t.Null()]),
  },
  { title: 'BarSourceData' },
)

export const BarRecordSchema = t.Object(
  {
    admittedDate: t.Union([
      t.Date({
        description:
          'The admittedDate is the date when an attorney was admitted to the bar of a given state.',
      }),
      t.Null(),
    ]),
    barNumber: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    barSourceData: BarSourceDataSchema,
    barSourceType: t.String({ maxLength: 70 }),
    contact: ContactSchema,
    firstFetchDate: t.Date(),
    inactivationDate: t.Union([t.Date(), t.Null()]),
    lastFetchDate: t.Date(),
    lastFetchDateWithUpdates: t.Date({ description: 'Last Fetch Date of the Attorney Update.' }),
    object: t.String({ maxLength: 9, default: 'BarRecord' }),
    stateCode: t.String({ maxLength: 2 }),
    status: t.UnionEnum(['Active', 'Inactive', 'Not Classified', 'Unknown'], {
      default: undefined,
    }),
  },
  {
    title: 'BarRecord',
    description:
      'This contains the Attorney details that is obtained from the State Bar where the attorney is registered.',
  },
)

export const BillingCycleUsageResponseSchema = t.Object({
  apiCallsBillable: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total API calls billed  for the billing cycle',
      }),
      lastUpdated: t.Union([
        t.String({
          minLength: 25,
          maxLength: 25,
          example: '2022-11-10T10:17:56+00:00',
          description: 'Last Updated date and time for the field apiCallsBillable',
        }),
        t.Null(),
      ]),
    },
    { description: 'Total number of API calls billed for the billing cycle.' },
  ),
  apiCallsCredited: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total API calls credited back for the billing cycle',
      }),
      lastUpdated: t.Union([
        t.String({
          minLength: 25,
          maxLength: 25,
          example: '2022-11-10T10:17:56+00:00',
          description: 'Last Updated date and time for the field apiCallsCredited',
        }),
        t.Null(),
      ]),
    },
    {
      description:
        'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
    },
  ),
  apiCallsMade: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total API calls made for the billing cycle',
      }),
      lastUpdated: t.Union([
        t.String({
          minLength: 25,
          maxLength: 25,
          example: '2022-11-10T10:17:56+00:00',
          description: 'Last Updated date and time for the field apiCallsMade',
        }),
        t.Null(),
      ]),
    },
    { description: 'Total API calls made for the billing cycle.' },
  ),
  apiUsage: t.Object({}, { description: 'StartDate and endDate of the billing cycle.' }),
  billingCycle: t.Object(
    {
      endDate: t.Date({
        example: '2022-08-22T00:00:00+00:00',
        description: 'End date of the billing cycle.',
      }),
      startDate: t.Date({
        example: '2022-08-22T00:00:00+00:00',
        description: 'Start date of the billing cycle.',
      }),
    },
    { description: 'StartDate and endDate of the billing cycle.' },
  ),
  days: t.Object({}, { description: 'Billing cycle days.' }),
  object: t.String({
    minLength: 25,
    maxLength: 25,
    example: 'BillingCycleUsageResponse',
    description: 'Name of the object.',
    default: 'BillingCycleUsageResponse',
  }),
  totalCasesTracked: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'Total number of successful case tracks.',
  }),
})

export const BillingCyclesResponseSchema = t.Object({
  billingCycleArray: t.Union([
    t.Array(t.Union([t.Date({ example: '2023-01-10to2023-02-09' }), t.Null()]), {
      minItems: 0,
      maxItems: 12,
      description: 'Array of previous 12 Billing Cycles.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'BillingCyclesResponse',
    description: 'Name of the object.',
    default: 'BillingCyclesResponse',
  }),
})

export const CallbackListResponseSchema = t.Object({
  caseDocumentOrderCallbacks: t.Object({
    count: t.Integer({ maximum: 9007199254740991, example: 7 }),
    link: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example:
        'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks?date=2022-03-08T10:17:56+00:00',
    }),
  }),
  caseExportCallbacks: t.Object({
    count: t.Integer({ maximum: 9007199254740991, example: 10 }),
    link: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example:
        'https://enterpriseapi.unicourt.com/caseExport/callbacks?date=2022-03-08T10:17:56+00:00',
    }),
  }),
  object: t.String({
    minLength: 20,
    maxLength: 20,
    example: 'CallbackListResponse',
    description: 'Name of the object.',
    default: 'CallbackListResponse',
  }),
})

export const PreviewDocumentSchema = t.Union([
  t.Object({
    addedToLibraryDate: t.Union([
      t.String({
        minLength: 25,
        maxLength: 25,
        example: '2018-02-16T11:43:56+00:00',
        description:
          'Date and time when the preview document was downloaded and added to the UniCourt CrowdSourced Library.',
      }),
      t.Null(),
    ]),
    downloadAPI: t.Union([
      t.String({
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/caseDocument/CDOC3Ygn4oovIn33T/download/?isPreviewDocument=true',
        description:
          'Link to get the file url for the preview document which is already present in the UniCourt CrowdSourced Library.',
      }),
      t.Null(),
    ]),
    inLibrary: t.Boolean({
      example: true,
      description: 'Determines if the preview document is present in the UniCourt Library or not.',
    }),
    object: t.String({
      minLength: 15,
      maxLength: 15,
      description: 'Name of the object',
      default: 'PreviewDocument',
    }),
  }),
  t.Null(),
])

export const CaseDocumentSchema = t.Union([
  t.Object({
    addedToLibraryDate: t.Union([
      t.String({
        minLength: 25,
        maxLength: 25,
        example: '2018-02-16T11:43:56+00:00',
        description:
          'Date and time when the document was downloaded and added to the UniCourt Crowd Source Library.',
      }),
      t.Null(),
    ]),
    caseDocumentId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'CDOCdg1e994374fda7',
      description: "UniCourt's Case Document ID.",
    }),
    childDocumentIdArray: t.Array(t.Union([t.String({ minLength: 18, maxLength: 18 }), t.Null()]), {
      description: "List of child document ID's if exists or else it will be an empty lsit.",
    }),
    description: t.Union([
      t.String({ maxLength: 100000, example: null, description: 'Description of the document.' }),
      t.Null(),
    ]),
    documentFiledDate: t.Union([
      t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description:
          'Document Date when it was filed. The document date will be either explicitly provided byt the court or if the document is associatated to a docket entry then the document date will be of docket entry date.',
      }),
      t.Null(),
    ]),
    downloadAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOC3Ygn47Yuteq3R',
        description:
          'Link to either view the document if it is downloaded and already present in the UniCourt CrowdSourced Library.',
      }),
      t.Null(),
    ]),
    estimatedOrderDuration: t.UnionEnum(
      ['estimateUnavailable', 'withinMinutes', 'withinHours', 'withinDays', 'withinWeeks'],
      {
        example: 'withinMinutes',
        description: 'Estimated duration of a Order.',
        default: 'estimateUnavailable',
      },
    ),
    firstFetchDate: t.String({
      minLength: 25,
      maxLength: 25,
      example: '2021-10-10T10:10:24+00:00',
      description: 'Is the date when the document was first fetched from the court site.',
    }),
    inLibrary: t.Boolean({
      example: true,
      description: 'Determines if the document is present in the UniCourt Library or not.',
    }),
    isPreviewAvailable: t.Boolean({
      example: true,
      description: 'Determines if a preview is available for the case document.',
    }),
    name: t.Union([
      t.String({ maxLength: 255, example: '204', description: 'Document name.' }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 12,
      maxLength: 12,
      description: 'Name of the object',
      default: 'CaseDocument',
    }),
    pages: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Total number of pages in the document.',
      }),
      t.Null(),
    ]),
    parentDocumentId: t.Union([
      t.String({
        minLength: 18,
        maxLength: 18,
        example: 'CDOC3Ygn4ooAvNjHv',
        description:
          'Document ID which is the parent document for the current document. This will be null if the current document is a parent document.',
      }),
      t.Null(),
    ]),
    previewDocument: PreviewDocumentSchema,
    price: t.Union([t.Number({ example: 0.8, description: 'Price of the document.' }), t.Null()]),
    sortOrder: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Order of documents how it is being stored in UniCourt.',
      }),
      t.Null(),
    ]),
    sourceDataStatus: t.Union([
      t.Union(
        [
          t.Literal('NO_LONGER_AVAILABLE_IN_COURT'),
          t.Literal('SOURCE_DEPRECATED'),
          t.Literal('SEALED'),
          t.Null(),
        ],
        {
          example: 'SOURCE_DEPRECATED',
          description:
            'The status of source data of document. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Document has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
        },
      ),
      t.Null(),
    ]),
  }),
  t.Null(),
])

export const CaseDocumentsSchema = t.Union([
  t.Object({
    caseDocumentArray: t.Array(CaseDocumentSchema, { maxItems: 100 }),
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 13,
      maxLength: 13,
      description: 'Name of the object',
      default: 'CaseDocuments',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const CaseStatsSchema = t.Object(
  {
    allCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 379,
      description: 'Count which includes the freeCaseDocumentCount and paidCaseDocumentCount.',
    }),
    attorneyCount: t.Integer({
      maximum: 9007199254740991,
      example: 232,
      description: 'Count of number of attornies available in the case being requested for.',
    }),
    caseDocumentInLibraryCount: t.Integer({
      maximum: 9007199254740991,
      example: 13,
      description:
        'Count of number of documents that are available in the UniCourt CrowdSourced Library for the case being requested for.',
    }),
    docketEntryCount: t.Integer({
      maximum: 9007199254740991,
      example: 8503,
      description: 'Count of number of docket entries available in the case being requested for.',
    }),
    freeCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 254,
      description: 'Count of number of free documents available in the case being requested for.',
    }),
    hearingCount: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Count of number of hearings available in the case being requested for.',
    }),
    judgeCount: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Count of number of judges available in the case being requested for.',
    }),
    object: t.String({
      minLength: 9,
      maxLength: 9,
      description: 'Name of the object',
      default: 'CaseStats',
    }),
    paidCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 125,
      description: 'Count of number of paid documents available in the case being requested for.',
    }),
    partyCount: t.Integer({
      maximum: 9007199254740991,
      example: 860,
      description: 'Count of number of parties available in the case being requested for.',
    }),
    relatedCaseCount: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Count of related cases that are available in the case being requested.',
    }),
  },
  {
    description:
      'Count of each entitiy of a case is mentioned here so that you can calculate the number of requests needs to be done to obtain each entity results completely.',
  },
)

export const CaseStatusSchema = t.Union([
  t.Object(
    {
      caseClassArray: t.Union([
        t.Array(t.String({ minLength: 1, maxLength: 255 }), { example: ['Civil', 'Criminal'] }),
        t.Null(),
      ]),
      caseStatusGroup: t.String({ minLength: 1, maxLength: 255, example: 'Closed' }),
      caseStatusGroupId: t.String({ minLength: 18, maxLength: 18, example: 'CSSG6ERqyFdydo52WK' }),
      caseStatusId: t.String({ minLength: 18, maxLength: 18, example: 'CSSTBtqf3R2LYFt4j4' }),
      createdDate: t.Date({
        example: '2021-11-25T10:17:38+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.Union([t.String({ minLength: 1, maxLength: 255, example: 'Dismissed' }), t.Null()]),
      object: t.String({
        minLength: 10,
        maxLength: 10,
        example: 'CaseStatus',
        default: 'CaseStatus',
      }),
    },
    { title: 'CaseStatus' },
  ),
  t.Null(),
])

export const CaseTypeSchema = t.Union([
  t.Object(
    {
      areaOfLaw: t.Union([
        t.String({ minLength: 1, maxLength: 255, example: 'Tax and Revenue' }),
        t.Null(),
      ]),
      areaOfLawId: t.Union([
        t.String({ minLength: 18, maxLength: 18, example: 'AOFLGAd9Ah5qkTRNw9' }),
        t.Null(),
      ]),
      caseClass: t.String({ minLength: 1, maxLength: 255, example: 'Civil' }),
      caseClassId: t.String({ minLength: 18, maxLength: 18, example: 'CSCLNjbKTN7Yfo2wdb' }),
      caseTypeGroup: t.Union([
        t.String({ minLength: 1, maxLength: 255, example: 'Tax and Revenue' }),
        t.Null(),
      ]),
      caseTypeGroupId: t.Union([
        t.String({ minLength: 18, maxLength: 18, example: 'CTYGSpWaVityBQndsv' }),
        t.Null(),
      ]),
      caseTypeId: t.String({ minLength: 18, maxLength: 18, example: 'CTYPoLU7sWaGjWtkBx' }),
      caseTypeTag: t.Union([t.String({ minLength: 1, maxLength: 255, example: null }), t.Null()]),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.Union([t.String({ minLength: 1, maxLength: 255, example: 'Tax Claim' }), t.Null()]),
      object: t.String({ minLength: 8, maxLength: 8, example: 'CaseType', default: 'CaseType' }),
      saliCode: t.Union([t.String({ minLength: 1, maxLength: 255, example: 'TAXR' }), t.Null()]),
    },
    { title: 'CaseType' },
  ),
  t.Null(),
])

export const CauseOfActionSchema = t.Union([
  t.Object(
    {
      causeOfActionGroup: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'Consumer Credit and Unfair Debt Collection Claims',
      }),
      causeOfActionGroupId: t.String({
        minLength: 18,
        maxLength: 18,
        example: 'CAGPiHoKn66p3bkcNs',
      }),
      causeOfActionId: t.String({ minLength: 18, maxLength: 18, example: 'CATNiHoKn66p3bkcNs' }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Fair Credit Reporting Claim' }),
      object: t.String({
        minLength: 13,
        maxLength: 13,
        example: 'CauseOfAction',
        default: 'CauseOfAction',
      }),
    },
    { title: 'CauseOfAction' },
  ),
  t.Null(),
])

export const CauseOfActionAdditionalDataSchema = t.Object(
  {
    causeOfActionAdditionalDataId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'CAADiHoKn66p3bkcNs',
    }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    object: t.String({
      minLength: 27,
      maxLength: 27,
      example: 'CauseOfActionAdditionalData',
      default: 'CauseOfActionAdditionalData',
    }),
    type: t.String({ minLength: 1, maxLength: 255, example: 'ActName' }),
    value: t.String({ minLength: 1, maxLength: 255, example: 'Fair Credit Reporting Act' }),
  },
  { title: 'CauseOfActionAdditionalData' },
)

export const CaseCauseOfActionSchema = t.Union([
  t.Object({
    causeOfAction: CauseOfActionSchema,
    causeOfActionAdditionalDataArray: t.Array(CauseOfActionAdditionalDataSchema),
    object: t.String({
      minLength: 17,
      maxLength: 17,
      description: 'Name of the object',
      default: 'CaseCauseOfAction',
    }),
  }),
  t.Null(),
])

export const ChargeSchema = t.Union([
  t.Object(
    {
      chargeGroup: t.String({ minLength: 1, maxLength: 255, example: 'Burglary' }),
      chargeGroupId: t.String({ minLength: 18, maxLength: 18, example: 'CHGPiHoKn66p3bkcNs' }),
      chargeId: t.String({ minLength: 18, maxLength: 18, example: 'CHRGiHoKn66p3bkcNs' }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Assault Battery' }),
      object: t.String({ minLength: 6, maxLength: 6, example: 'Charge', default: 'Charge' }),
    },
    { title: 'Charge' },
  ),
  t.Null(),
])

export const ChargeAdditionalDataSchema = t.Object(
  {
    chargeAdditionalDataId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'CHADiHoKn66p3bkcNs',
    }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    object: t.String({
      minLength: 20,
      maxLength: 20,
      example: 'ChargeAdditionalData',
      default: 'ChargeAdditionalData',
    }),
    type: t.String({ minLength: 1, maxLength: 255, example: 'AgeModifier' }),
    value: t.String({ minLength: 1, maxLength: 255, example: 'Under 21' }),
  },
  { title: 'ChargeAdditionalData' },
)

export const ChargeDegreeSchema = t.Union([
  t.Object(
    {
      chargeDegreeId: t.String({ minLength: 18, maxLength: 18, example: 'CHDGiHoKn66p3bkcNs' }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Burglary' }),
      object: t.String({
        minLength: 12,
        maxLength: 12,
        example: 'ChargeDegree',
        default: 'ChargeDegree',
      }),
    },
    { title: 'ChargeDegree' },
  ),
  t.Null(),
])

export const ChargeSeveritySchema = t.Union([
  t.Object(
    {
      chargeSeverityId: t.String({ minLength: 18, maxLength: 18, example: 'CHSEiHoKn66p3bkcNs' }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Burglary' }),
      object: t.String({
        minLength: 14,
        maxLength: 14,
        example: 'ChargeSeverity',
        default: 'ChargeSeverity',
      }),
    },
    { title: 'ChargeSeverity' },
  ),
  t.Null(),
])

export const CaseChargeSchema = t.Union([
  t.Object({
    charge: ChargeSchema,
    chargeAdditionalDataArray: t.Array(ChargeAdditionalDataSchema),
    chargeDegree: ChargeDegreeSchema,
    chargeSeverity: ChargeSeveritySchema,
    object: t.String({
      minLength: 10,
      maxLength: 10,
      description: 'Name of the object',
      default: 'CaseCharge',
    }),
  }),
  t.Null(),
])

export const CourtSchema = t.Union([
  t.Object(
    {
      additionalLevels: AdditionalLevelsSchema,
      appealCourtsForCourtAPI: t.Union([
        t.String({
          format: 'uri',
          minLength: 1,
          maxLength: 255,
          example:
            'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
        }),
        t.Null(),
      ]),
      container: t.Union([t.String({ minLength: 1, maxLength: 255, example: null }), t.Null()]),
      containerType: t.Union([t.String({ minLength: 1, maxLength: 255, example: null }), t.Null()]),
      courtId: t.String({ minLength: 18, maxLength: 18, example: 'CORTV4vCEaKrhystBz' }),
      courtLocationsForCourtAPI: t.Union([
        t.String({
          format: 'uri',
          minLength: 1,
          maxLength: 255,
          example:
            'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
        }),
        t.Null(),
      ]),
      courtServiceStatusAPI: t.Union([
        t.String({
          format: 'uri',
          minLength: 1,
          maxLength: 2048,
          example:
            'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(Court%3A(courtId%3A%22CORTV4vCEaKrhystBz%22))',
        }),
        t.Null(),
      ]),
      courtSystemId: t.String({ minLength: 18, maxLength: 18, example: 'COSYACHBdMewtaG5DY' }),
      courtTypeId: t.String({ minLength: 18, maxLength: 18, example: 'COTPm8jjc2PAydpFhq' }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      jurisdictionGeoForCourtAPI: t.Union([
        t.String({
          format: 'uri',
          minLength: 1,
          maxLength: 255,
          example:
            'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/jurisdictionGeo',
        }),
        t.Null(),
      ]),
      name: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'Los Angeles County Superior Court',
      }),
      nameAka: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'Los Angeles County Superior Court of California',
      }),
      object: t.String({ minLength: 5, maxLength: 5, example: 'Court', default: 'Court' }),
      system: t.String({ minLength: 1, maxLength: 255, example: 'California Superior Courts' }),
      type: t.String({ minLength: 1, maxLength: 255, example: 'State' }),
    },
    { title: 'Court' },
  ),
  t.Null(),
])

export const CourtLocationSchema = t.Union([
  t.Object(
    {
      city: t.Union([
        t.String({ maxLength: 100, example: 'SPOKANE', description: 'City' }),
        t.Null(),
      ]),
      courtLocationId: t.String({ minLength: 18, maxLength: 18, example: 'COLOV75AKgqMqnfVhM' }),
      courtServiceStatusAPI: t.Union([
        t.String({
          format: 'uri',
          minLength: 1,
          maxLength: 2048,
          example:
            'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(CourtLocation%3A(courtLocationId%3A%22COLOV75AKgqMqnfVhM%22))',
        }),
        t.Null(),
      ]),
      courtsForCourtLocationAPI: t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOV75AKgqMqnfVhM/courts',
      }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Airport Courthouse' }),
      object: t.String({
        minLength: 13,
        maxLength: 13,
        example: 'CourtLocation',
        default: 'CourtLocation',
      }),
      stateName: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'NEW YORK',
        description: 'State Name if present else default value.',
        default: 'UNKNOWN',
      }),
      streetAddress1: t.Union([
        t.String({
          minLength: 1,
          maxLength: 250,
          example: '4407 N DIVISION ST',
          description: '1st part of the street address.',
        }),
        t.Null(),
      ]),
      streetAddress2: t.Union([
        t.String({
          maxLength: 150,
          example: 'STE 516',
          description: '2nd part of the street address.',
        }),
        t.Null(),
      ]),
    },
    { title: 'CourtLocation' },
  ),
  t.Null(),
])

export const DocketEntryPrimaryDocumentsSchema = t.Union([
  t.Object(
    {
      caseDocumentArray: t.Array(CaseDocumentSchema, { maxItems: 100 }),
      nextPageAPI: t.Union([
        t.String({
          maxLength: 255,
          example:
            'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
          description: 'Link to next page of a particular entity in a Case.',
        }),
        t.Null(),
      ]),
      object: t.String({
        minLength: 27,
        maxLength: 27,
        description: 'Name of the object',
        default: 'DocketEntryPrimaryDocuments',
      }),
      pageNumber: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Page number for which results where obtained.',
      }),
      totalCount: t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'Total number of parties of the Case. entity in a Case.',
      }),
      totalPages: t.Integer({
        maximum: 9007199254740991,
        example: 120,
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
      }),
    },
    {
      description:
        'Primary Documents refers to documents that are directly related to a docket entry. Primary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the primary document is one which is attached to the docket number. Because in district for a primary document it can have many attachments associatated to it. PACER Appeal Courts - Here the attachments for a docket entry are the primary documents. Because in appeal for those attachments there is no primary documents.',
    },
  ),
  t.Null(),
])

export const DocketEntrySecondaryDocumentsSchema = t.Union([
  t.Object(
    {
      caseDocumentArray: t.Array(CaseDocumentSchema, { maxItems: 100 }),
      nextPageAPI: t.Union([
        t.String({
          maxLength: 255,
          example:
            'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
          description: 'Link to next page of a particular entity in a Case.',
        }),
        t.Null(),
      ]),
      object: t.String({
        minLength: 29,
        maxLength: 29,
        description: 'Name of the object',
        default: 'DocketEntrySecondaryDocuments',
      }),
      pageNumber: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Page number for which results where obtained.',
      }),
      totalCount: t.Integer({
        maximum: 9007199254740991,
        example: 150,
        description: 'Total number of parties of the Case. entity in a Case.',
      }),
      totalPages: t.Integer({
        maximum: 9007199254740991,
        example: 120,
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
      }),
    },
    {
      description:
        'Secondary Documents refers to documents that are attached to a docket entry. Secondary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the secondary document is one which is attached in the docket entry.',
    },
  ),
  t.Null(),
])

export const ReferencedDocketNumberSchema = t.Union([
  t.Object(
    {
      docketEntriesAPI: t.Union([
        t.String({
          maxLength: 255,
          example:
            'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/docketEntries?docketNumber=172',
          description:
            'Link to Docket Entries API with the current docket number. The response of this API will give all the primary documents and secondary documents that are associated to it.',
        }),
        t.Null(),
      ]),
      docketNumber: t.Integer({
        maximum: 9007199254740991,
        example: 172,
        description: 'Each referenced docket number',
      }),
      object: t.String({
        minLength: 22,
        maxLength: 22,
        description: 'Name of the object',
        default: 'ReferencedDocketNumber',
      }),
    },
    {
      description: 'Object consisiting of each docket entry number and its corresponding API call.',
    },
  ),
  t.Null(),
])

export const ExtractedFieldsSchema = t.Union([
  t.Object({
    key: t.Optional(
      t.Union([
        t.String({
          description:
            'This can be an field that is extracted from rawOrderedDataArray on request of different users.',
        }),
        t.Null(),
      ]),
    ),
  }),
  t.Null(),
])

export const RawOrderedDataChildSchema = t.Union([
  t.Object({
    childArray: t.Array(
      t.Union([
        t.Object(
          {
            childArray: t.Array(t.Object({})),
            lbl: t.Union([
              t.String({
                maxLength: 500,
                example: 'name',
                description: 'Label of the docket from the source.',
              }),
              t.Null(),
            ]),
            ord: t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Structure order.',
            }),
            val: t.Union([
              t.String({
                maxLength: 1000000,
                example: 'Proietti, Donald',
                description: 'List of available addresses.',
              }),
              t.Null(),
            ]),
          },
          { description: 'Contact object Data Schema.' },
        ),
        t.Null(),
      ]),
      {
        description: 'Any docket text that belongs to the main docket text is added in the child.',
      },
    ),
    lbl: t.Union([
      t.String({
        maxLength: 255,
        example: '',
        description: 'Label of the docket from the source.',
      }),
      t.Null(),
    ]),
    ord: t.Integer({ maximum: 9007199254740991, example: 0, description: 'Structure order.' }),
    val: t.Union([
      t.String({
        maxLength: 100000,
        example: 'Proietti, Donald',
        description: 'List of available addresses.',
      }),
      t.Null(),
    ]),
  }),
  t.Null(),
])

export const RawOrderedDataSchema = t.Union([
  t.Object({
    childArray: t.Array(RawOrderedDataChildSchema, {
      description: 'Any docket text that belongs to the main docket text is added in the child.',
    }),
    lbl: t.Union([
      t.String({
        maxLength: 100000,
        example: 'name',
        description: 'Label of the docket from the source.',
      }),
      t.Null(),
    ]),
    ord: t.Integer({ maximum: 9007199254740991, example: 0, description: 'Structure order' }),
    val: t.Union([
      t.String({
        maxLength: 1000000,
        example: 'Proietti, Donald',
        description: 'List of available addresses.',
      }),
      t.Null(),
    ]),
  }),
  t.Null(),
])

export const SourceStructuredDataSchema = t.Union([
  t.Object({
    extractedFields: ExtractedFieldsSchema,
    rawOrderedDataArray: t.Array(RawOrderedDataSchema),
  }),
  t.Null(),
])

export const DocketEntrySchema = t.Union([
  t.Object({
    boundary: t.Union([
      t.Union([t.Literal('first'), t.Literal('last'), t.Literal('single_docket_entry'), t.Null()], {
        example: 'last',
        description:
          'Determines if it is the first docket entry or the last docket entry. This value will be set only for the first and last docket entry. For other docket entries it will be null. However, this will be set as single_docket_entry when the Case contains only one docket entry.',
      }),
      t.Null(),
    ]),
    docketBadge: t.UnionEnum(
      [
        'DOCKET',
        'CHARGE',
        'HEARING',
        'JUDGEMENT',
        'FINANCIAL',
        'DISPOSITION',
        'SENTENCE',
        'BOND',
        'BAIL',
        'CAUSE_OF_ACTION',
        'ARREST',
        'WARRANT',
        'SUMMON',
        'TICKLER',
        'OPINION',
      ],
      {
        example: 'DOCKET',
        description: 'Docket Badge helps you to know what type of a docket entry it is.',
        default: undefined,
      },
    ),
    docketEntryDate: t.Date({
      example: '2020-04-28T11:51:27+00:00',
      description: 'Docket Action Date',
    }),
    docketEntryPrimaryDocuments: DocketEntryPrimaryDocumentsSchema,
    docketEntrySecondaryDocuments: DocketEntrySecondaryDocumentsSchema,
    docketNumber: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 204,
        description: 'The respective docket entry number which is defined in the court website.',
      }),
      t.Null(),
    ]),
    lastFetchDate: t.String({
      minLength: 25,
      maxLength: 25,
      example: '2020-04-28T11:51:27+00:00',
      description: 'When this docket entry was last fetched from the source.',
    }),
    object: t.String({
      minLength: 11,
      maxLength: 11,
      description: 'Name of the object',
      default: 'DocketEntry',
    }),
    referencedDocketNumberArray: t.Array(ReferencedDocketNumberSchema, {
      description: 'Other Docket Numbers that referenced for a particular docket entry.',
    }),
    sortOrder: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Order number how the dockets have stored in UniCourt.',
    }),
    text: t.String({
      maxLength: 1000000,
      example:
        'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
      description: 'Source Docket Entry',
    }),
    textStructured: SourceStructuredDataSchema,
  }),
  t.Null(),
])

export const DocketEntriesSchema = t.Union([
  t.Object({
    docketEntryArray: t.Array(DocketEntrySchema, { maxItems: 100 }),
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 13,
      maxLength: 13,
      description: 'Name of the object',
      default: 'DocketEntries',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const HearingSchema = t.Union([
  t.Object({
    firstFetchDate: t.String({
      minLength: 25,
      maxLength: 25,
      example: '2020-04-28T11:51:27+00:00',
      description: 'When this hearing was first fetched from the source.',
    }),
    hearingDate: t.Date({ example: '2020-04-28T11:51:27+00:00', description: 'Hearing Date' }),
    hearingDescription: t.Union([
      t.String({
        maxLength: 100000,
        example:
          'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
        description: 'Source Hearing Description Text',
      }),
      t.Null(),
    ]),
    hearingStructured: SourceStructuredDataSchema,
    lastFetchDate: t.String({
      minLength: 25,
      maxLength: 25,
      example: '2020-04-28T11:51:27+00:00',
      description: 'When this hearing was last fetched from the source.',
    }),
    location: t.Union([
      t.String({
        maxLength: 250,
        example: 'Los Angeles',
        description: 'Location where the hearing will takeplace.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 7,
      maxLength: 7,
      description: 'Name of the object',
      default: 'Hearing',
    }),
  }),
  t.Null(),
])

export const HearingsSchema = t.Union([
  t.Object({
    hearingArray: t.Array(HearingSchema),
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 8,
      maxLength: 8,
      description: 'Name of the object',
      default: 'Hearings',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const JudgeTypeSchema = t.Union([
  t.Object(
    {
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      judgeTypeId: t.String({ minLength: 18, maxLength: 18, example: 'JGTPkwrfzkDJUvxpN9' }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Judge' }),
      object: t.String({ minLength: 9, maxLength: 9, example: 'JudgeType', default: 'JudgeType' }),
    },
    { title: 'JudgeType' },
  ),
  t.Null(),
])

export const PossibleNormJudgeSchema = t.Union([
  t.Object(
    {
      associatedNormAttorneysAPI: t.String({
        format: 'uri',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormAttorneys?pageNumber=1',
      }),
      associatedNormLawFirmsAPI: t.String({
        format: 'uri',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormLawFirms?pageNumber=1',
      }),
      associatedNormPartiesAPI: t.String({
        format: 'uri',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormParties?pageNumber=1',
      }),
      bestMatch: t.Boolean({ default: false }),
      caseCountAnalyticsByNormJudgeAPI: t.String({ format: 'uri', maxLength: 250 }),
      confidenceScore: t.Union([t.Number({ format: 'float' }), t.Null()]),
      normJudgeAPI: t.String({
        format: 'uri',
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/normJudge/NJUD3Ygn4ooAvNxAmd',
        description: 'Link to Details For the Judge.',
      }),
      normJudgeId: t.String({ minLength: 18, maxLength: 18 }),
      normJudgeName: t.String({ maxLength: 500 }),
      object: t.String({
        minLength: 17,
        maxLength: 17,
        description: 'Name of the object',
        default: 'PossibleNormJudge',
      }),
      scoreConstituents: t.Union([
        t.Object({
          address: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
            default: undefined,
          }),
          email: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
            default: undefined,
          }),
          nameSimilarityScore: t.Number({ format: 'float' }),
          otherPotentialNormJudges: t.Integer({ maximum: 9007199254740991 }),
          phone: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
            default: undefined,
          }),
        }),
        t.Null(),
      ]),
    },
    { title: 'PossibleNormJudge' },
  ),
  t.Null(),
])

export const JudgeSchema = t.Union([
  t.Object({
    contact: ContactSchema,
    firstFetchDate: t.Date({
      example: '2021-10-10T10:10:24+00:00',
      description: 'When was the judge first fetched from the court site.',
    }),
    firstName: t.Union([
      t.String({
        maxLength: 250,
        example: 'Donald',
        description: 'First name of the judge. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    isVisible: t.Boolean({
      example: true,
      description:
        'Signifies if the judge as this judge type is currently isVisible or not for the case.',
    }),
    judgeId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'JUDGgue04d2894de7a',
      description:
        'ID for the judge in this case. This ID is unique within a case and NOT across cases. If the same Judge were to appear in another case this ID would be different.',
    }),
    judgeType: JudgeTypeSchema,
    lastFetchDate: t.Date({
      example: '2021-10-10T10:10:24+00:00',
      description: 'When was the judge last fetched from the court site.',
    }),
    lastName: t.Union([
      t.String({
        maxLength: 100,
        example: 'Grincewicz',
        description: 'Last name of the judge. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    middleName: t.Union([
      t.String({
        maxLength: 100,
        example: 'E',
        description: 'Middle name of the judge. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    name: t.String({
      minLength: 1,
      maxLength: 250,
      example: 'Donald E Grincewicz',
      description: 'Name of the judge as provided by Court.',
    }),
    namePrefix: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    nameSuffix: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    object: t.String({
      minLength: 5,
      maxLength: 5,
      description: 'Name of the object',
      default: 'Judge',
    }),
    possibleNormJudgeArray: t.Array(PossibleNormJudgeSchema),
    sourceJudgeType: t.String({ maxLength: 50, example: 'judge' }),
  }),
  t.Null(),
])

export const JudgesSchema = t.Union([
  t.Object({
    judgeArray: t.Array(JudgeSchema, { maxItems: 25 }),
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 6,
      maxLength: 6,
      description: 'Name of the object',
      default: 'Judges',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const PartyRoleSchema = t.Union([
  t.Object(
    {
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      description: t.Union([t.String({ minLength: 1, maxLength: 255, example: null }), t.Null()]),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Plaintiff' }),
      object: t.String({ minLength: 9, maxLength: 9, example: 'PartyRole', default: 'PartyRole' }),
      partyRoleGroup: t.String({ minLength: 1, maxLength: 255, example: 'Party Offensive' }),
      partyRoleGroupId: t.String({ minLength: 18, maxLength: 18, example: 'PTYGBnjxbx6tKNfVEP' }),
      partyRoleId: t.String({ minLength: 18, maxLength: 18, example: 'PTYRiP8nMgPxBsPc5i' }),
    },
    { title: 'PartyRole' },
  ),
  t.Null(),
])

export const PossibleNormPartySchema = t.Union([
  t.Object(
    {
      associatedNormAttorneysAPI: t.String({
        format: 'url',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormAttorneys?pageNumber=1',
      }),
      associatedNormJudgesAPI: t.String({
        format: 'url',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormJudges?pageNumber=1',
      }),
      associatedNormLawFirmsAPI: t.String({
        format: 'url',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormLawFirms?pageNumber=1',
      }),
      bestMatch: t.Boolean({ default: false }),
      caseCountAnalyticsByNormPartyAPI: t.String({ format: 'uri', maxLength: 255 }),
      caseCountAnalyticsByOpposingNormPartyAPI: t.String({
        format: 'url',
        maxLength: 255,
        example:
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/caseCountAnalyticsByOpposingNormParty?pageNumber=1',
      }),
      confidenceScore: t.Number({ format: 'float' }),
      normPartyAPI: t.String({
        format: 'url',
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAmd',
        description: 'Link to Details For the Party.',
      }),
      normPartyId: t.String({ minLength: 18, maxLength: 18 }),
      normPartyName: t.String({ maxLength: 500 }),
      object: t.String({
        minLength: 17,
        maxLength: 17,
        description: 'Name of the object',
        default: 'PossibleNormParty',
      }),
      scoreConstituents: t.Object({
        address: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        email: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        nameSimilarityScore: t.Number({ format: 'float' }),
        otherPotentialNormParties: t.Integer({ maximum: 9007199254740991 }),
        phone: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
        secretaryOfStateId: t.UnionEnum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source'], {
          default: undefined,
        }),
      }),
    },
    { title: 'PossibleNormParty' },
  ),
  t.Null(),
])

export const PartySchema = t.Union([
  t.Object({
    attorneyRepresentationType: AttorneyRepresentationTypeSchema,
    contact: ContactSchema,
    firstFetchDate: t.Date({
      example: '2021-10-10T10:10:24+00:00',
      description: 'When was the party first fetched from the court site.',
    }),
    firstName: t.Union([
      t.String({
        maxLength: 250,
        example: 'LA',
        description: 'First name of the party. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    isVisible: t.Boolean({
      example: true,
      description:
        'Signifies if the party as this party type is currently isVisible or not for the case.',
    }),
    lastFetchDate: t.Date({
      example: '2021-10-10T10:10:24+00:00',
      description: 'When was the party last fetched from the court site.',
    }),
    lastName: t.Union([
      t.String({
        maxLength: 100,
        example: 'DE',
        description: 'Last name of the party. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    middleName: t.Union([
      t.String({
        maxLength: 100,
        example: 'FUENTE JOE',
        description: 'Middle name of the party. This is normalized by UniCourt.',
      }),
      t.Null(),
    ]),
    name: t.String({
      minLength: 1,
      maxLength: 250,
      example: 'DE LA FUENTE JOE',
      description: 'Name of the party as provided by Court.',
    }),
    namePrefix: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    nameSuffix: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    object: t.String({
      minLength: 5,
      maxLength: 5,
      description: 'Name of the object',
      default: 'Party',
    }),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyClassificationType: t.UnionEnum(['INDIVIDUAL', 'COMPANY', 'OTHER'], {
      description:
        'To know the type of an entity in a case, if it is an Individual, Company or Other. An entity to a case could be the parties, attorneys or judges involved.',
      default: undefined,
    }),
    partyId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'PRTYgu537f3901f406',
      description:
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same party were to appear in another case this ID would be different.',
    }),
    partyRole: PartyRoleSchema,
    possibleNormPartyArray: t.Array(PossibleNormPartySchema),
    sourcePartyRole: t.String({
      maxLength: 50,
      example: 'ptf',
      description: 'Party Type as provided by Court.',
    }),
  }),
  t.Null(),
])

export const PartiesSchema = t.Union([
  t.Object({
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 7,
      maxLength: 7,
      description: 'Name of the object',
      default: 'Parties',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    partyArray: t.Array(PartySchema, { maxItems: 25 }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const CaseRelationshipTypeSchema = t.Union([
  t.Object(
    {
      caseRelationshipTypeId: t.String({
        minLength: 18,
        maxLength: 18,
        example: 'CRTPgkmnzpiBXstT3s',
      }),
      createdDate: t.Date({
        example: '2020-05-07T10:17:56+00:00',
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      }),
      name: t.String({ minLength: 1, maxLength: 255, example: 'Child Case' }),
      object: t.String({
        minLength: 20,
        maxLength: 20,
        example: 'CaseRelationshipType',
        default: 'CaseRelationshipType',
      }),
    },
    { title: 'CaseRelationshipType' },
  ),
  t.Null(),
])

export const RelatedCaseSchema = t.Union([
  t.Object({
    additionalSourceData: SourceStructuredDataSchema,
    caseAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/',
        description: 'Link to the Case API of the current related case.',
      }),
      t.Null(),
    ]),
    caseId: t.Union([
      t.String({
        minLength: 18,
        maxLength: 18,
        example: 'CASEjr6533d15dc165',
        description:
          'Case ID of the related Case. This can be null if this case in not found in our database. However the meta information of the related case will be present.',
      }),
      t.Null(),
    ]),
    caseName: t.Union([
      t.String({
        maxLength: 250,
        example: 'Richard Jacob vs Johnson & Johnson',
        description: 'Case Name of the related Case.',
      }),
      t.Null(),
    ]),
    caseNumber: t.String({
      minLength: 3,
      maxLength: 50,
      example: 'CAC/3:19-cv-0001',
      description: 'Case Number of the related Case.',
    }),
    caseRelationshipType: CaseRelationshipTypeSchema,
    isVisible: t.Boolean({
      example: true,
      description:
        'This specifies if the related cases is still related to the parent case or not.',
    }),
    object: t.String({
      minLength: 11,
      maxLength: 11,
      description: 'Name of the object',
      default: 'RelatedCase',
    }),
    sourceCaseRelationshipType: t.String({
      minLength: 3,
      maxLength: 250,
      example: 'PARENT CASE',
      description: 'Case Relationship Type provided by court.',
    }),
  }),
  t.Null(),
])

export const RelatedCasesSchema = t.Union([
  t.Object({
    nextPageAPI: t.Union([
      t.String({
        maxLength: 255,
        example: 'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        description: 'Link to next page of a particular entity in a Case.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 12,
      maxLength: 12,
      description: 'Name of the object',
      default: 'RelatedCases',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    relatedCaseArray: t.Array(RelatedCaseSchema, { maxItems: 100 }),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'Total number of parties of the Case entity in a Case.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 120,
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
    }),
  }),
  t.Null(),
])

export const NatureOfSuitSchema = t.Union([
  t.Object(
    {
      code: t.Integer({
        maximum: 9007199254740991,
        example: 62,
        description: 'Nos Code from the source site which is extracted from the sourceText.',
      }),
      name: t.Union([
        t.String({
          maxLength: 255,
          example: 'Dischargeability',
          description: 'Code Name from the source site which is extracted from the sourceText.',
        }),
        t.Null(),
      ]),
      object: t.String({
        minLength: 12,
        maxLength: 12,
        description: 'Name of the object',
        default: 'NatureOfSuit',
      }),
      section: t.Union([
        t.String({
          maxLength: 255,
          example: '523(a)(2), false pretenses, false representation, actual fraud',
          description: 'Section of a nos code extracted from the sourceText.',
        }),
        t.Null(),
      ]),
      sourceText: t.Union([
        t.String({
          maxLength: 500,
          example:
            '62 Dischargeability - 523(a)(2), false pretenses, false representation, actual fraud',
          description: 'Source nos code data from the court site.',
        }),
        t.Null(),
      ]),
    },
    { description: 'Nature Of Suit for a case.' },
  ),
  t.Null(),
])

export const SourceCauseOfActionSchema = t.Union([
  t.Object(
    {
      firstFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'When this Cause of Action was first fetched from the court site.',
      }),
      isVisible: t.Boolean({
        example: true,
        description: 'Signifies if the cause of action is currently isVisible or not for the case.',
      }),
      lastFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'When this Cause of Action was last fetched from the court site.',
      }),
      object: t.String({
        minLength: 19,
        maxLength: 19,
        description: 'Name of the object',
        default: 'SourceCauseOfAction',
      }),
      sourceCauseOfAction: t.Union([
        t.String({
          maxLength: 250,
          example: 'Trademark Infringement',
          description: 'Cause of Action data from the source site.',
        }),
        t.Null(),
      ]),
      sourceCauseOfActionRaw: t.Union([
        t.String({
          maxLength: 500,
          example: '15:44 Trademark Infringement',
          description: 'Raw Cause of Action data from the source site.',
        }),
        t.Null(),
      ]),
      sourceStatute: t.Union([
        t.String({
          maxLength: 250,
          example: '15:44',
          description: 'Statute of a Cause of Action.',
        }),
        t.Null(),
      ]),
    },
    { description: 'Source Cause of Action data from the source site.' },
  ),
  t.Null(),
])

export const SourceChargeAdditionalDataSchema = t.Union([
  t.Object(
    {
      object: t.String({
        minLength: 26,
        maxLength: 26,
        description: 'Name of the object',
        default: 'SourceChargeAdditionalData',
      }),
      type: t.String({ maxLength: 255, description: 'Describes what type of additional data.' }),
      value: t.Union([
        t.String({ maxLength: 255, description: 'Value of additional data.' }),
        t.Null(),
      ]),
    },
    { description: 'Additional data that enchances the information of a given charge.' },
  ),
  t.Null(),
])

export const SourceChargeSchema = t.Union([
  t.Object(
    {
      firstFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'When this charge was first fetched from the court site.',
      }),
      isVisible: t.Boolean({
        example: true,
        description: 'Signifies if the charge is currently isVisible or not for the case.',
      }),
      lastFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'When this charge was last fetched from the court site.',
      }),
      object: t.String({
        minLength: 12,
        maxLength: 12,
        description: 'Name of the object',
        default: 'SourceCharge',
      }),
      sourceCharge: t.Union([
        t.String({
          maxLength: 255,
          example: 'COMMIT ASSAULT OR BATTERY DURING BURGLARY',
          description: 'Charge data from the source site.',
        }),
        t.Null(),
      ]),
      sourceChargeAdditionalDataArray: t.Array(SourceChargeAdditionalDataSchema, {
        description: 'Additional data related to the charge which is available in the source site.',
      }),
      sourceChargeDegree: t.Union([
        t.String({
          maxLength: 255,
          example: 'First Degree',
          description: 'Charge degree data from the source site.',
        }),
        t.Null(),
      ]),
      sourceChargeRaw: t.String({
        maxLength: 255,
        example: '836.12.2 THREATENING A LAW ENFORCEMENT OFFICER',
        description: 'Raw charge data from the source site.',
      }),
      sourceChargeSeverity: t.Union([
        t.String({
          maxLength: 255,
          example: 'Misdemeanor',
          description: 'Charge severity data from the source site.',
        }),
        t.Null(),
      ]),
      sourceStatute: t.Union([
        t.String({ maxLength: 50, example: '836.12.2', description: 'Statute of a charge.' }),
        t.Null(),
      ]),
    },
    { description: 'Source charge data from the source site.' },
  ),
  t.Null(),
])

export const SourcePageDataSchema = t.Union([
  t.Object(
    {
      additionalSourceData: SourceStructuredDataSchema,
      firstFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'When was the page first fetched from the court site.',
      }),
      lastFetchDate: t.String({
        minLength: 25,
        maxLength: 25,
        example: '2021-10-10T10:10:24+00:00',
        description: 'When was the page last fetched from the court site.',
      }),
      object: t.String({
        minLength: 14,
        maxLength: 14,
        description: 'Name of the object',
        default: 'SourcePageData',
      }),
      pageName: t.String({
        maxLength: 100,
        example: 'PACER_CASE_QUERY',
        description:
          'Pages supported for PACER pacerCaseQuery, pacerDocketReport, pacerCaseSummary, pacerAssociatedCases, pacerCaseLocatorResults, hearing, relatedCases.',
      }),
    },
    { description: 'Source data from different pages in the court website.' },
  ),
  t.Null(),
])

export const SourceCaseDataSchema = t.Object(
  {
    natureOfSuitArray: t.Array(NatureOfSuitSchema, {
      description: 'Array of Charges for a case which is provided by the Court.',
    }),
    object: t.String({
      minLength: 14,
      maxLength: 14,
      description: 'Name of the object',
      default: 'SourceCaseData',
    }),
    sourceCaseStatus: t.String({
      maxLength: 250,
      example: 'PENDING',
      description: 'Case Status as provided by Court.',
    }),
    sourceCaseType: t.String({
      maxLength: 250,
      example: 'CHAPTER 13',
      description: 'Case Type for a case which is provided by the Court.',
    }),
    sourceCauseOfActionArray: t.Array(SourceCauseOfActionSchema, {
      description: 'Array of Cause Of Action for a case which is provided by the Court.',
    }),
    sourceChargeArray: t.Array(SourceChargeSchema, {
      description: 'Array of Charges for a case which is provided by the Court.',
    }),
    sourceCourt: t.String({
      maxLength: 250,
      example: 'U.S. Bankruptcy Courts',
      description: 'Courtrhouse as provided by Court.',
    }),
    sourcePageData: t.Array(SourcePageDataSchema),
  },
  { description: 'Source data in the court website.' },
)

export const CaseSchema = t.Union([
  t.Object({
    attorneys: AttorneysSchema,
    caseDocuments: CaseDocumentsSchema,
    caseId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'CASEgued96d541f794',
      description: 'Unique identifier of Case.',
    }),
    caseName: t.Union([
      t.String({
        maxLength: 250,
        example: 'Mark C. Bonomi and Nicole A. Bonomi',
        description: 'Case name as provided by Court.',
      }),
      t.Null(),
    ]),
    caseNumber: t.String({
      minLength: 3,
      maxLength: 50,
      example: '2:19-BK-20033',
      description: 'Case number as provided by Court.',
    }),
    caseStats: CaseStatsSchema,
    caseStatus: CaseStatusSchema,
    caseType: CaseTypeSchema,
    causeOfActionArray: t.Array(CaseCauseOfActionSchema, {
      description: 'Array of cause of Actions that are added to this case.',
    }),
    chargeArray: t.Array(CaseChargeSchema, {
      description: 'Array of charges that are added to this case.',
    }),
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    courtServiceStatusAPI: t.Union([
      t.String({
        maxLength: 250,
        example:
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus/CTSSV4vCEaKrhysQPq',
        description: 'API to get the service statuses of the given case.',
      }),
      t.Null(),
    ]),
    courtServiceStatusId: t.Union([
      t.String({
        minLength: 18,
        maxLength: 18,
        example: 'CTSSV4vCEaKrhysQPq',
        description:
          'Court Service Status ID of the requested case where we can use it to get the service status',
      }),
      t.Null(),
    ]),
    docketEntries: DocketEntriesSchema,
    exportAPI: t.String({
      maxLength: 255,
      example: 'https://enterpriseapi.unicourt.com/caseExport/CASEgued96d541f794',
      description:
        'When a case is beyond the threshold of entities we provide this link so that the user can request and get all the data of the case with one additional call. This data will be zipped and sent via a webhoook.',
    }),
    filedDate: t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'Filing date for the case provided by the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz',
    }),
    firstFetchDate: t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was first fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,.',
    }),
    hasDocumentsWithPreview: t.Boolean({
      example: true,
      description: 'This field will be set to TRUE if atleast one document has a preview.',
    }),
    hasOnlyMetaInfo: t.Boolean({
      example: false,
      description:
        'This field determines if this case object has only meta information. If the value is true and if the full information is required you would need to call the updateCase API.',
    }),
    hearings: HearingsSchema,
    judges: JudgesSchema,
    lastFetchDate: t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    }),
    lastFetchDateWithUpdates: t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    }),
    object: t.String({
      minLength: 4,
      maxLength: 4,
      description: 'Name of the object',
      default: 'Case',
    }),
    participantsLastFetchDate: t.Union([
      t.Date({
        example: '2020-05-16T11:51:27+00:00',
        description:
          'The date and time when parties/attorneys were last updated from the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: This is currently applicable for Federal PACER cases since we have an option to exclude parties and fetch only latest docket entries when updating cases to save PACER fees.',
      }),
      t.Null(),
    ]),
    parties: PartiesSchema,
    relatedCases: RelatedCasesSchema,
    sourceCaseData: SourceCaseDataSchema,
    sourceDataStatus: t.Union([
      t.Union(
        [t.Literal('NO_LONGER_AVAILABLE_IN_COURT'), t.Literal('SOURCE_DEPRECATED'), t.Null()],
        {
          example: 'SOURCE_DEPRECATED',
          description:
            'The status of source data of case. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Case has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
        },
      ),
      t.Null(),
    ]),
    url: t.Union([
      t.String({
        format: 'uri',
        maxLength: 500,
        example:
          'https://unicourt.com/case/pc-bk1-osceola-clinic-pharmacy-llc-do-not-docket-in-this-case-jointly-administered-under-17-32186-this-message-does-not-apply-to-proofs-of-claims-271749',
        description: 'URL to the case page in UniCourt Application.',
      }),
      t.Null(),
    ]),
  }),
  t.Null(),
])

export const CaseAnalyticsAPISchema = t.Object(
  {
    caseCountAnalyticsByAreaOfLawAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCaseClassAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCaseTypeAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCaseTypeGroupAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCourtAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCourtLocationAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCourtSystemAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByCourtTypeAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByJurisdictionGeoAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByPartyRoleAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    caseCountAnalyticsByPartyRoleGroupAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    object: t.String({ maxLength: 16, default: 'CaseAnalyticsAPI' }),
    totalCases: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    title: 'CaseAnalyticsAPI',
    description: 'Provides Court Data per State Jurisdiction for an entity.',
  },
)

export const CaseClassSchema = t.Object(
  {
    caseClassId: t.String({ minLength: 18, maxLength: 18, example: 'CSCLNjbKTN7Yfo2wdb' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'Civil' }),
    object: t.String({ minLength: 9, maxLength: 9, example: 'CaseClass', default: 'CaseClass' }),
  },
  { title: 'CaseClass' },
)

export const CaseClassCoverageSchema = t.Union([
  t.Object({
    caseClass: CaseClassSchema,
    caseCount: t.Integer({
      maximum: 9007199254740991,
      example: 1480157,
      description: 'Total Cases for a specific CourtLocation.',
    }),
    caseDocumentInLibraryCount: t.Integer({
      maximum: 9007199254740991,
      example: 1256,
      description:
        'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocationy.',
    }),
    caseDocumentInLibraryInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 1480157,
      description:
        'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocation in last 30 days.',
    }),
    casesInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 8889,
      description: 'Cases in last 30 days that were added to UniCourt for a specific CourtLocation',
    }),
    courtServiceStatusAPI: t.String({
      minLength: 50,
      maxLength: 250,
      example:
        'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=((Court:(courtId:"CORTV4vCEaKrhystBz")) AND (CaseClass:(caseClassId:"CSCLNjbKTN7Yfo2wdb")))',
      description: 'API Link to the Court Service status with filters of court and case class',
    }),
    freeCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 12545,
      description: 'Free Case Documents for a specific CourtLocation.',
    }),
    freeCaseDocumentsInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 12545,
      description:
        'Free Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
    }),
    object: t.String({
      minLength: 17,
      maxLength: 17,
      description: 'Name of the object',
      default: 'CaseClassCoverage',
    }),
    paidCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 12545,
      description: 'Paid Case Documents for a specific CourtLocation.',
    }),
    paidCaseDocumentsInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 125,
      description:
        'Paid Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
    }),
  }),
  t.Null(),
])

export const CaseClassResponseSchema = t.Object({
  caseClassArray: t.Array(CaseClassSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2140,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 17,
    maxLength: 17,
    example: 'CaseClassResponse',
    default: 'CaseClassResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2140,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CaseCountAnalyticsByAreaOfLawSchema = t.Object(
  {
    areaOfLaw: AreaOfLawSchema,
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    object: t.String({ maxLength: 29, default: 'CaseCountAnalyticsByAreaOfLaw' }),
  },
  { title: 'CaseCountAnalyticsByAreaOfLaw' },
)

export const CaseCountAnalyticsByAreaOfLawResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 37, default: 'CaseCountAnalyticsByAreaOfLawResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByAreaOfLawSchema),
    totalAreaOfLawCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Area Of Law for this criteria.',
    }),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByAreaOfLawResponse',
    description: 'Case Counts by Area Of Law Response.',
  },
)

export const CaseCountAnalyticsByCaseClassSchema = t.Object(
  {
    caseClass: CaseClassSchema,
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    object: t.String({ maxLength: 29, default: 'CaseCountAnalyticsByCaseClass' }),
  },
  { title: 'CaseCountAnalyticsByCaseClass' },
)

export const CaseCountAnalyticsByCaseClassResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 37, default: 'CaseCountAnalyticsByCaseClassResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCaseClassSchema),
    totalCaseClassCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Case Class for this criteria.',
    }),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByCaseClassResponse',
    description: 'Case Counts by Case Class Response.',
  },
)

export const CaseCountAnalyticsByCaseFiledDateSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    groupedBy: t.UnionEnum(['Yearly', 'Quarterly', 'Monthly', 'Weekly'], { default: 'Yearly' }),
    monthInt: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    monthString: t.Union([
      t.Union([
        t.Literal('January'),
        t.Literal('February'),
        t.Literal('March'),
        t.Literal('April'),
        t.Literal('May'),
        t.Literal('June'),
        t.Literal('July'),
        t.Literal('August'),
        t.Literal('September'),
        t.Literal('October'),
        t.Literal('November'),
        t.Literal('December'),
        t.Null(),
      ]),
      t.Null(),
    ]),
    object: t.String({ maxLength: 33, default: 'CaseCountAnalyticsByCaseFiledDate' }),
    quarter: t.Union([
      t.Union([t.Literal('Q1'), t.Literal('Q2'), t.Literal('Q3'), t.Literal('Q4'), t.Null()]),
      t.Null(),
    ]),
    weekOfMonth: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    weekOfYear: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    year: t.Integer({ maximum: 9007199254740991 }),
  },
  { title: 'CaseCountAnalyticsByCaseFiledDate' },
)

export const CaseCountAnalyticsByCaseFiledDateResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 41, default: 'CaseCountAnalyticsByCaseFiledDateResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCaseFiledDateSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCaseFiledDateCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Case File Date for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByCaseFiledDateResponse',
    description: 'Response for Case Count by filing date.',
  },
)

export const CaseCountAnalyticsByCaseTypeSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    caseType: CaseTypeSchema,
    object: t.String({ maxLength: 28, default: 'CaseCountAnalyticsByCaseType' }),
  },
  { title: 'CaseCountAnalyticsByCaseType' },
)

export const CaseTypeGroupSchema = t.Object(
  {
    areaOfLaw: t.String({ minLength: 1, maxLength: 255, example: 'Tax and Revenue' }),
    areaOfLawId: t.String({ minLength: 18, maxLength: 18, example: 'AOFLGAd9Ah5qkTRNw9' }),
    caseClass: t.String({ minLength: 1, maxLength: 255, example: 'Civil' }),
    caseClassId: t.String({ minLength: 18, maxLength: 18, example: 'CSCLNjbKTN7Yfo2wdb' }),
    caseTypeGroupId: t.String({ minLength: 18, maxLength: 18, example: 'CTYGSpWaVityBQndsv' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'Tax and Revenue' }),
    object: t.String({
      minLength: 13,
      maxLength: 13,
      example: 'CaseTypeGroup',
      default: 'CaseTypeGroup',
    }),
  },
  { title: 'CaseTypeGroup' },
)

export const CaseCountAnalyticsByCaseTypeGroupSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    caseTypeGroup: CaseTypeGroupSchema,
    object: t.String({ maxLength: 33, default: 'CaseCountAnalyticsByCaseTypeGroup' }),
  },
  { title: 'CaseCountAnalyticsByCaseTypeGroup' },
)

export const CaseCountAnalyticsByCaseTypeGroupResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 41, default: 'CaseCountAnalyticsByCaseTypeGroupResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCaseTypeGroupSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCaseTypeGroupCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Case Type Group for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByCaseTypeGroupResponse',
    description: 'Case Counts by Case Type Group Response.',
  },
)

export const CaseCountAnalyticsByCaseTypeResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 36, default: 'CaseCountAnalyticsByCaseTypeResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCaseTypeSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCaseTypeCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of CaseType for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByCaseTypeResponse',
    description: 'Case Counts by Case Types Response.',
  },
)

export const CaseCountAnalyticsByCourtSchema = t.Object(
  {
    Geo: t.Union([
      t.Object({
        latitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
        longitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
      }),
      t.Null(),
    ]),
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'link to cases for this criteria.',
    }),
    court: CourtSchema,
    object: t.String({ maxLength: 25, default: 'CaseCountAnalyticsByCourt' }),
  },
  { title: 'CaseCountAnalyticsByCourt' },
)

export const CaseCountAnalyticsByCourtLocationSchema = t.Object(
  {
    Geo: t.Union([
      t.Object({
        latitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
        longitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
      }),
      t.Null(),
    ]),
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'link to cases for this criteria.',
    }),
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    object: t.String({ maxLength: 33, default: 'CaseCountAnalyticsByCourtLocation' }),
  },
  { title: 'CaseCountAnalyticsByCourtLocation' },
)

export const CaseCountAnalyticsByCourtLocationResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 41, default: 'CaseCountAnalyticsByCourtLocationResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCourtLocationSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCourtLocationCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Court Location for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByCourtLocationResponse',
    description: 'Case Counts by Court Location Response.',
  },
)

export const CaseCountAnalyticsByCourtResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 33, default: 'CaseCountAnalyticsByCourtResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCourtSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCourtCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Court for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByCourtResponse', description: 'Case Counts by Court.' },
)

export const CourtSystemSchema = t.Object(
  {
    courtSystemId: t.String({ minLength: 18, maxLength: 18, example: 'COSYACHBdMewtaG5DY' }),
    courtType: t.String({ minLength: 1, maxLength: 255, example: 'State' }),
    courtTypeId: t.String({ minLength: 18, maxLength: 18, example: 'COTPm8jjc2PAydpFhq' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'California Superior Courts' }),
    object: t.String({
      minLength: 11,
      maxLength: 11,
      example: 'CourtSystem',
      default: 'CourtSystem',
    }),
  },
  { title: 'CourtSystem' },
)

export const CaseCountAnalyticsByCourtSystemSchema = t.Object(
  {
    Geo: t.Union([
      t.Object({
        latitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
        longitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
      }),
      t.Null(),
    ]),
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'link to cases for this criteria.',
    }),
    courtSystem: CourtSystemSchema,
    object: t.String({ maxLength: 31, default: 'CaseCountAnalyticsByCourtSystem' }),
  },
  { title: 'CaseCountAnalyticsByCourtSystem' },
)

export const CaseCountAnalyticsByCourtSystemResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 39, default: 'CaseCountAnalyticsByCourtSystemResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCourtSystemSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCourtSystemCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Court System for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByCourtSystemResponse', description: 'Case Counts by Court System.' },
)

export const CourtTypeSchema = t.Object(
  {
    courtTypeId: t.String({ minLength: 18, maxLength: 18, example: 'COTPm8jjc2PAydpFhq' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'State' }),
    object: t.String({ minLength: 9, maxLength: 9, example: 'CourtType', default: 'CourtType' }),
  },
  { title: 'CourtType' },
)

export const CaseCountAnalyticsByCourtTypeSchema = t.Object(
  {
    Geo: t.Union([
      t.Object({
        latitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
        longitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
      }),
      t.Null(),
    ]),
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'link to cases for this criteria.',
    }),
    courtType: CourtTypeSchema,
    object: t.String({ maxLength: 29, default: 'CaseCountAnalyticsByCourtType' }),
  },
  { title: 'CaseCountAnalyticsByCourtType' },
)

export const CaseCountAnalyticsByCourtTypeResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 37, default: 'CaseCountAnalyticsByCourtTypeResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByCourtTypeSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalCourtTypeCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Court Type for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByCourtTypeResponse', description: 'Case Counts by Court Type.' },
)

export const JurisdictionGeoSchema = t.Object(
  {
    city: t.Union([t.String({ minLength: 1, maxLength: 255, example: null }), t.Null()]),
    country: t.String({ minLength: 1, maxLength: 255, example: 'United States of America' }),
    county: t.Union([t.String({ minLength: 1, maxLength: 255, example: 'Los Angeles' }), t.Null()]),
    courtsForJurisdictionGeoAPI: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 255,
      example:
        'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8Mep3ckEkD2SFk/courts?pageNumber=1',
    }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    fipsCode: t.String({ minLength: 1, maxLength: 255, example: '06037' }),
    jurisdictionGeoId: t.String({ minLength: 18, maxLength: 18, example: 'JUGO8Mep3ckEkD2SFk' }),
    object: t.String({
      minLength: 15,
      maxLength: 15,
      example: 'JurisdictionGeo',
      default: 'JurisdictionGeo',
    }),
    state: t.String({ minLength: 1, maxLength: 255, example: 'California' }),
    zipCodeArray: t.Union([
      t.Array(t.String({ minLength: 1, maxLength: 255 }), { example: [] }),
      t.Null(),
    ]),
  },
  { title: 'JurisdictionGeo' },
)

export const CaseCountAnalyticsByJurisdictionGeoSchema = t.Object(
  {
    Geo: t.Union([
      t.Object({
        latitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
        longitude: t.Union([t.String({ maxLength: 15 }), t.Null()]),
      }),
      t.Null(),
    ]),
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'link to cases for this criteria.',
    }),
    jurisdictionGeo: JurisdictionGeoSchema,
    object: t.String({ maxLength: 35, default: 'CaseCountAnalyticsByJurisdictionGeo' }),
  },
  { title: 'CaseCountAnalyticsByJurisdictionGeo' },
)

export const CaseCountAnalyticsByJurisdictionGeoResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 43, default: 'CaseCountAnalyticsByJurisdictionGeoResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByJurisdictionGeoSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalJurisdictionGeoCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Jurisdiction for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  {
    title: 'CaseCountAnalyticsByJurisdictionGeoResponse',
    description: 'Case Counts by Juridiction Geo Response.',
  },
)

export const CaseCountAnalyticsByNormAttorneySchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    normAttorneyId: t.String({ minLength: 17, maxLength: 18 }),
    normAttorneyName: t.String({ maxLength: 500 }),
    object: t.String({ maxLength: 32, default: 'CaseCountAnalyticsByNormAttorney' }),
  },
  { title: 'CaseCountAnalyticsByNormAttorney' },
)

export const CaseCountAnalyticsByNormAttorneyResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 40, default: 'CaseCountAnalyticsByNormAttorneyResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByNormAttorneySchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalNormAttorneyCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of NormAttorney for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByNormAttorneyResponse' },
)

export const CaseCountAnalyticsByNormJudgeSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    normJudgeId: t.String({ minLength: 17, maxLength: 18 }),
    normJudgeName: t.String({ maxLength: 500 }),
    object: t.String({ maxLength: 29, default: 'CaseCountAnalyticsByNormJudge' }),
  },
  { title: 'CaseCountAnalyticsByNormJudge' },
)

export const CaseCountAnalyticsByNormJudgeResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 37, default: 'CaseCountAnalyticsByNormJudgeResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByNormJudgeSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalNormJudgeCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of NormJudge for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByNormJudgeResponse' },
)

export const CaseCountAnalyticsByNormLawFirmSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    normLawFirmId: t.String({ minLength: 17, maxLength: 18 }),
    normLawFirmName: t.String({ maxLength: 500 }),
    object: t.String({ maxLength: 31, default: 'CaseCountAnalyticsByNormLawFirm' }),
  },
  { title: 'CaseCountAnalyticsByNormLawFirm' },
)

export const CaseCountAnalyticsByNormLawFirmResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 39, default: 'CaseCountAnalyticsByNormLawFirmResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByNormLawFirmSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalNormLawFirmCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of NormLawFirm for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByNormLawFirmResponse' },
)

export const CaseCountAnalyticsByNormPartySchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for this criteria.',
    }),
    normPartyId: t.String({ minLength: 17, maxLength: 18 }),
    normPartyName: t.String({ maxLength: 500 }),
    object: t.String({ maxLength: 29, default: 'CaseCountAnalyticsByNormParty' }),
  },
  { title: 'CaseCountAnalyticsByNormParty' },
)

export const CaseCountAnalyticsByNormPartyResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 37, default: 'CaseCountAnalyticsByNormPartyResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByNormPartySchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalNormPartyCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of NormParty for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
  },
  { title: 'CaseCountAnalyticsByNormPartyResponse' },
)

export const CaseCountAnalyticsByPartyRoleSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for the entity involving the search criteria. TBD.',
    }),
    object: t.String({ maxLength: 29, default: 'CaseCountAnalyticsByPartyRole' }),
    partyRole: PartyRoleSchema,
  },
  { title: 'CaseCountAnalyticsByPartyRole' },
)

export const PartyRoleGroupSchema = t.Object(
  {
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    description: t.Union([t.String({ minLength: 1, maxLength: 255, example: null }), t.Null()]),
    name: t.String({ minLength: 1, maxLength: 255, example: 'Party Offensive' }),
    object: t.String({
      minLength: 14,
      maxLength: 14,
      example: 'PartyRoleGroup',
      default: 'PartyRoleGroup',
    }),
    partyRoleGroupId: t.String({ minLength: 18, maxLength: 18, example: 'PTYGBnjxbx6tKNfVEP' }),
  },
  { title: 'PartyRoleGroup' },
)

export const CaseCountAnalyticsByPartyRoleGroupSchema = t.Object(
  {
    caseCount: t.Integer({ maximum: 9007199254740991 }),
    caseSearchAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to cases for the entity involving the search criteria. TBD.',
    }),
    object: t.String({ maxLength: 34, default: 'CaseCountAnalyticsByPartyRoleGroup' }),
    partyRoleGroup: PartyRoleGroupSchema,
  },
  { title: 'CaseCountAnalyticsByPartyRoleGroup' },
)

export const CaseCountAnalyticsByPartyRoleGroupResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 42, default: 'CaseCountAnalyticsByPartyRoleGroupResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByPartyRoleGroupSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
    totalPartyRoleGroupCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Party Role Group for this criteria.',
    }),
  },
  {
    title: 'CaseCountAnalyticsByPartyRoleGroupResponse',
    description: 'Case Count by Party Type Group Response.',
  },
)

export const CaseCountAnalyticsByPartyRoleResponseSchema = t.Object(
  {
    nextPageAPI: t.Union([t.String({ format: 'uri', maxLength: 2173 }), t.Null()]),
    object: t.String({ maxLength: 37, default: 'CaseCountAnalyticsByPartyRoleResponse' }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        maxLength: 2172,
        description: 'Link to previous page of results.',
      }),
      t.Null(),
    ]),
    results: t.Array(CaseCountAnalyticsByPartyRoleSchema),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Cases for this criteria.',
    }),
    totalPages: t.Integer({ maximum: 9007199254740991, description: 'Total no. of pages.' }),
    totalPartyRoleCount: t.Integer({
      maximum: 9007199254740991,
      description: 'Total no. of Party Role for this criteria.',
    }),
  },
  {
    title: 'CaseCountAnalyticsByPartyRoleResponse',
    description: 'Case Count by Party Type Response.',
  },
)

export const ExceptionSchema = t.Union([
  t.Object(
    {
      code: t.String({
        minLength: 1,
        maxLength: 75,
        description: 'Indicates the type of error occured.',
      }),
      details: t.String({
        minLength: 1,
        maxLength: 255,
        description: 'Describes what went wrong.',
      }),
      message: t.String({
        minLength: 1,
        maxLength: 255,
        description: 'Indicates the error message that describes the error code.',
      }),
      object: t.String({ minLength: 9, maxLength: 9, example: 'Exception', default: 'Exception' }),
    },
    {
      title: 'Exception',
      description:
        'Exception object contains specific error code and its message related to the API request validation error or error occurred during API request processing.',
    },
  ),
  t.Null(),
])

export const ExportFileSchema = t.Union([
  t.Object(
    {
      expiryDate: t.String({
        minLength: 10,
        maxLength: 40,
        example: '2021-10-10T10:10:24+00:00',
        description: 'Expiry date-time for the fileUrl provided in this object.',
      }),
      fileUrl: t.String({
        minLength: 1,
        maxLength: 2048,
        example: 'https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCvkpXZC8FzBAEz.pdf',
        description: 'Link to download the file.',
      }),
      name: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'CDOCvkpXZC8FzBAEz.pdf',
        description: 'Name of the file.',
      }),
      object: t.String({
        minLength: 10,
        maxLength: 10,
        example: 'ExportFile',
        default: 'ExportFile',
      }),
    },
    { title: 'ExportFile' },
  ),
  t.Null(),
])

export const CaseDocumentOrderCallbackSchema = t.Object({
  callbackGeneratedDate: t.Union([
    t.Date({ example: '2022-03-08T10:17:56+00:00', description: 'Date when the job is run.' }),
    t.Null(),
  ]),
  caseDocument: CaseDocumentSchema,
  caseDocumentId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CDOC3Ygn4ooAvNxEr',
    description: "UniCourt's Case Document ID.",
  }),
  caseDocumentOrderCallbackAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 1024,
    example: 'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO3Ygn4ooAv_test',
  }),
  caseDocumentOrderCallbackId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CBDO3Ygn4ooAvNenww',
    description: 'Unique Id for the Case Document Order Callback.',
  }),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: t.String({
    minLength: 25,
    maxLength: 25,
    example: 'CaseDocumentOrderCallback',
    description: 'Name of the object.',
    default: 'CaseDocumentOrderCallback',
  }),
  status: t.UnionEnum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'], {
    example: 'COMPLETE',
    description: 'Status of the request.',
    default: undefined,
  }),
})

export const CaseDocumentOrderCallbackListResponseSchema = t.Object({
  callbackArray: t.Array(CaseDocumentOrderCallbackSchema, {
    minItems: 0,
    maxItems: 100,
    description: 'Array of case document order callback objects.',
  }),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 37,
    maxLength: 37,
    example: 'CaseDocumentOrderCallbackListResponse',
    description: 'Name of the object.',
    default: 'CaseDocumentOrderCallbackListResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Current page number.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of case document order callback objects available.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages available.',
  }),
})

export const CaseDocumentOrderPacerOptionsSchema = t.Object(
  {
    pacerClientCode: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 32,
          example: 'Test UniCourt API',
          description:
            'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        }),
        t.Null(),
      ]),
    ),
    pacerUserId: t.String({
      minLength: 6,
      maxLength: 40,
      example: 'URKYwer3tyh5r56gq2',
      description:
        'Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.',
    }),
  },
  { description: '**Applicable for PACER cases.**' },
)

export const CaseDocumentOrderRequestSchema = t.Object({
  caseDocumentId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CDOCcre989d654fa05',
    description: 'Document ID which you want to order.',
  }),
  isPreviewOnly: t.Boolean({
    example: true,
    description: 'Flag value to determine if the document order is a preview order or no.',
  }),
  pacerOptions: t.Optional(CaseDocumentOrderPacerOptionsSchema),
})

export const CaseExportCallbackSchema = t.Object({
  callbackGeneratedDate: t.Union([
    t.Date({ example: '2022-03-08T10:17:56+00:00', description: 'Date when the job is run.' }),
    t.Null(),
  ]),
  caseExportCallbackAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 1024,
    example: 'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEG4p62443dedRM3',
  }),
  caseExportCallbackId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CBCEG4p62443dedRM3',
    description: 'Unique Id for the Case Export Callback.',
  }),
  caseId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CASEak7aa69cdf27a1',
    description: 'Unique Id for a Case in UniCourt.',
  }),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CaseExportCallback',
    description: 'Name of the object.',
    default: 'CaseExportCallback',
  }),
  status: t.UnionEnum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'], {
    example: 'COMPLETE',
    description: 'Status of the request.',
    default: undefined,
  }),
})

export const CaseExportCallbackListResponseSchema = t.Object({
  callbackArray: t.Array(CaseExportCallbackSchema, {
    minItems: 0,
    maxItems: 100,
    description: 'Array of case export callback objects.',
  }),
  nextPageAPI: t.Union([
    t.String({
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 30,
    maxLength: 30,
    example: 'CaseExportCallbackListResponse',
    description: 'Name of the object.',
    default: 'CaseExportCallbackListResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Current page number.',
  }),
  previousPageAPI: t.Union([
    t.String({
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of case export callback objects available.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages available.',
  }),
})

export const CaseRelationshipTypeResponseSchema = t.Object({
  caseRelationshipTypeArray: t.Array(CaseRelationshipTypeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2153,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 28,
    maxLength: 28,
    example: 'CaseRelationshipTypeResponse',
    default: 'CaseRelationshipTypeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2152,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const MatchedObjectSchema = t.Union([
  t.Object({
    highlightSnippet: t.String({
      minLength: 1,
      maxLength: 10000,
      example: '<b>CASEic46ed4faeb9b8</b>',
    }),
    matchedObjectAPI: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2048,
      example: 'https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8',
    }),
    matchedObjectAttribute: t.String({ minLength: 1, maxLength: 255, example: 'caseId' }),
    matchedObjectId: t.String({ minLength: 17, maxLength: 18, example: 'CASEic46ed4faeb9b8' }),
    matchedObjectName: t.String({ minLength: 1, maxLength: 255, example: 'Case' }),
    object: t.String({
      minLength: 13,
      maxLength: 13,
      example: 'MatchedObject',
      default: 'MatchedObject',
    }),
  }),
  t.Null(),
])

export const CaseSearchResultSchema = t.Object(
  {
    caseAPI: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 255,
      example: 'https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af',
    }),
    caseId: t.String({ minLength: 18, maxLength: 18, example: 'CASEgq222a2d1239af' }),
    caseName: t.Union([
      t.String({ maxLength: 250, example: 'Salgado v. Midland Funding, LLC et al' }),
      t.Null(),
    ]),
    caseNumber: t.String({ minLength: 1, maxLength: 255, example: '1:18-cv-08559' }),
    caseStatus: CaseStatusSchema,
    caseType: CaseTypeSchema,
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    filedDate: t.Date({ example: '2018-12-31T00:00:00+00:00' }),
    firstFetchDate: t.Date({ example: '2019-01-01T11:20:09+00:00' }),
    lastFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
    lastFetchDateWithUpdates: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
    matchedObjectArray: t.Array(MatchedObjectSchema),
    object: t.String({
      minLength: 16,
      maxLength: 16,
      example: 'CaseSearchResult',
      default: 'CaseSearchResult',
    }),
    participantsLastFetchDate: t.Union([
      t.Date({ example: '2020-04-25T10:42:46+00:00' }),
      t.Null(),
    ]),
  },
  { title: 'CaseSearchResult' },
)

export const CaseSearchResponseSchema = t.Object({
  caseSearchId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CSRCg78ofjDLzhjRpW',
    description: 'Query been sent by client',
  }),
  caseSearchResultArray: t.Array(CaseSearchResultSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2138,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CaseSearchResponse',
    default: 'CaseSearchResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, example: 1 }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2138,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  q: t.String({
    minLength: 3,
    maxLength: 2048,
    example: 'caseId%3A%22CASEgq222a2d1239af%22',
    description: 'Query been sent by client',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of matches that were found in the index.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages for matches that were found in the index.',
  }),
})

export const CaseStatusGroupSchema = t.Object(
  {
    caseStatusGroupId: t.String({ minLength: 18, maxLength: 18, example: 'CSSG6ERqyFdydo52WK' }),
    createdDate: t.Date({
      example: '2021-11-25T10:17:33+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'Closed' }),
    object: t.String({
      minLength: 15,
      maxLength: 15,
      example: 'CaseStatusGroup',
      default: 'CaseStatusGroup',
    }),
  },
  { title: 'CaseStatusGroup' },
)

export const CaseStatusGroupResponseSchema = t.Object({
  caseStatusGroupArray: t.Array(CaseStatusGroupSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2148,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 23,
    maxLength: 23,
    example: 'CaseStatusGroupResponse',
    default: 'CaseStatusGroupResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2147,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CaseStatusResponseSchema = t.Object({
  caseStatusArray: t.Array(CaseStatusSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 18,
      maxLength: 2143,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CaseStatusResponse',
    default: 'CaseStatusResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 18,
      maxLength: 2142,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CaseUpdatePacerOptionsResponseSchema = t.Union([
  t.Object(
    {
      additionalPageArray: t.Union([
        t.Array(
          t.Object({
            fetchIfOlderThanDays: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 100,
                example: 30,
                description:
                  'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
                default: 0,
              }),
            ),
            page: t.Optional(
              t.UnionEnum(['associatedCases', 'caseSummary', 'listOfCreditors'], {
                example: 'caseSummary',
                default: undefined,
              }),
            ),
          }),
          {
            example: [
              { fetchIfOlderThanDays: 30, page: 'associatedCases' },
              { fetchIfOlderThanDays: 15, page: 'caseSummary' },
              { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
            ],
            description:
              'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
          },
        ),
        t.Null(),
      ]),
      fetchParticipantsIfOlderThanDays: t.Integer({
        minimum: 0,
        maximum: 100,
        example: 30,
        description:
          '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        default: 0,
      }),
      object: t.String({
        minLength: 30,
        maxLength: 30,
        example: 'CaseUpdatePacerOptionsResponse',
        description: 'Name of the object.',
        default: 'CaseUpdatePacerOptionsResponse',
      }),
      pacerClientCode: t.Union([
        t.String({
          minLength: 0,
          maxLength: 32,
          example: 'Test UniCourt API',
          description:
            'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        }),
        t.Null(),
      ]),
      pacerUserId: t.String({
        minLength: 6,
        maxLength: 40,
        example: 'URKYwer3tyh5r56gq2',
        description:
          '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
      }),
      refreshType: t.Union([
        t.UnionEnum(['fetchNewDocketEntries', 'fetchAllDocketEntries'], {
          example: 'fetchNewDocketEntries',
          description:
            'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
          default: 'fetchNewDocketEntries',
        }),
        t.Null(),
      ]),
    },
    { title: 'CaseUpdatePacerOptionsResponse', description: 'Applicable for PACER cases.' },
  ),
  t.Null(),
])

export const LastTrackedDetailsSchema = t.Object({
  lastTrackDate: t.Union([
    t.Date({
      example: '2020-05-14T11:51:27+00:00',
      description: 'The date and time when the case was tracked for this account.',
    }),
    t.Null(),
  ]),
  lastTrackException: ExceptionSchema,
  object: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'LastTrackedDetails',
    description: 'Name of the object.',
    default: 'LastTrackedDetails',
  }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
})

export const ScheduleSchema = t.Object(
  {
    days: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 3, 5],
      description:
        '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
    }),
    object: t.String({
      minLength: 8,
      maxLength: 8,
      example: 'Schedule',
      description: 'Name of the object.',
      default: 'Schedule',
    }),
    type: t.UnionEnum(['daily', 'weekly', 'monthly'], { example: 'weekly', default: undefined }),
  },
  { title: 'Schedule' },
)

export const CaseTrackSchema = t.Object({
  case: CaseSchema,
  caseAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af',
  }),
  caseId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CASEhq9d8b72d0800c',
    description: 'Unique Id for a Case in UniCourt.',
  }),
  lastFetchDate: t.Union([
    t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    }),
    t.Null(),
  ]),
  lastFetchDateWithUpdates: t.Union([
    t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    }),
    t.Null(),
  ]),
  lastTrackedDetails: LastTrackedDetailsSchema,
  object: t.String({
    minLength: 9,
    maxLength: 9,
    example: 'CaseTrack',
    description: 'Name of the object.',
    default: 'CaseTrack',
  }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export const CaseTrackPreviewSchema = t.Object({
  caseAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af',
  }),
  caseId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CASEhq9d8b72d0800c',
    description: 'Unique Id for a Case in UniCourt.',
  }),
  lastFetchDate: t.Union([
    t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    }),
    t.Null(),
  ]),
  lastFetchDateWithUpdates: t.Union([
    t.Date({
      example: '2020-05-16T11:51:27+00:00',
      description:
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    }),
    t.Null(),
  ]),
  lastTrackedDetails: LastTrackedDetailsSchema,
  object: t.String({
    minLength: 16,
    maxLength: 16,
    example: 'CaseTrackPreview',
    description: 'Name of the object.',
    default: 'CaseTrackPreview',
  }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export const CaseTrackListResponseSchema = t.Object({
  caseTrackPreviewArray: t.Array(CaseTrackPreviewSchema, {
    minItems: 0,
    maxItems: 100,
    description: 'Array of cases tracked.',
  }),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: 'https://enterpriseapi.unicourt.com/rest/v2/case/caseTrack?pageNumber=2',
      description: 'Link for the next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'CaseTrackListResponse',
    description: 'Name of the object.',
    default: 'CaseTrackListResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, description: 'Current page number.' }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of case track available.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of pages available.',
  }),
})

export const CaseUpdatePacerOptionsSchema = t.Object(
  {
    additionalPageArray: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            fetchIfOlderThanDays: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 100,
                example: 30,
                description:
                  'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
                default: 0,
              }),
            ),
            page: t.Optional(
              t.UnionEnum(['associatedCases', 'caseSummary', 'listOfCreditors'], {
                example: 'caseSummary',
                default: undefined,
              }),
            ),
          }),
          {
            example: [
              { fetchIfOlderThanDays: 30, page: 'associatedCases' },
              { fetchIfOlderThanDays: 15, page: 'caseSummary' },
              { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
            ],
            description:
              'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
          },
        ),
        t.Null(),
      ]),
    ),
    fetchParticipantsIfOlderThanDays: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        example: 30,
        description:
          '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        default: 0,
      }),
    ),
    pacerClientCode: t.Optional(
      t.Union([
        t.String({
          minLength: 0,
          maxLength: 32,
          example: 'Test UniCourt API',
          description:
            'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        }),
        t.Null(),
      ]),
    ),
    pacerUserId: t.String({
      minLength: 6,
      maxLength: 40,
      example: 'URKYwer3tyh5r56gq2',
      description:
        '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
    }),
    refreshType: t.Optional(
      t.Union([
        t.UnionEnum(['fetchNewDocketEntries', 'fetchAllDocketEntries'], {
          example: 'fetchNewDocketEntries',
          description:
            'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
          default: 'fetchNewDocketEntries',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Applicable for PACER cases.' },
)

export const CaseUpdateRequestSchema = t.Object({
  caseId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CASEhq9d8b72d0800c',
    description: "UniCourt's Case Id for update.",
  }),
  pacerOptions: t.Optional(CaseUpdatePacerOptionsSchema),
})

export const CaseTrackScheduleSchema = t.Object(
  {
    days: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: [1, 3, 5],
      description:
        '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
    }),
    type: t.UnionEnum(['daily', 'weekly', 'monthly'], { example: 'weekly', default: undefined }),
  },
  { title: 'Schedule' },
)

export const CaseTrackRequestSchema = t.Object({
  caseTrackParams: CaseUpdateRequestSchema,
  schedule: CaseTrackScheduleSchema,
})

export const CaseTypeGroupResponseSchema = t.Object({
  caseTypeGroupArray: t.Array(CaseTypeGroupSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2144,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'CaseTypeGroupResponse',
    default: 'CaseTypeGroupResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2143,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CaseTypeResponseSchema = t.Object({
  caseTypeArray: t.Array(CaseTypeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2139,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 16,
    maxLength: 16,
    example: 'CaseTypeResponse',
    default: 'CaseTypeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2138,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CaseUpdateSchema = t.Object({
  case: CaseSchema,
  caseAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af',
  }),
  caseId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CASEhq9d8b72d0800c',
    description: 'Unique Id for a Case in UniCourt.',
  }),
  exception: ExceptionSchema,
  object: t.String({
    minLength: 10,
    maxLength: 10,
    example: 'CaseUpdate',
    description: 'Name of the object.',
    default: 'CaseUpdate',
  }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: t.Date({
    example: '2020-05-16T11:51:27+00:00',
    description: 'The date and time when the case was last requested for update ',
  }),
  status: t.UnionEnum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'], {
    example: 'COMPLETE',
    description: 'Status of the request.',
    default: undefined,
  }),
})

export const CaseUpdatePreviewSchema = t.Object({
  caseAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af',
  }),
  caseId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CASEhq9d8b72d0800c',
    description: 'Unique Id for a Case in UniCourt.',
  }),
  exception: ExceptionSchema,
  object: t.String({
    minLength: 17,
    maxLength: 17,
    example: 'CaseUpdatePreview',
    description: 'Name of the object.',
    default: 'CaseUpdatePreview',
  }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: t.Date({
    example: '2020-05-16T11:51:27+00:00',
    description: 'The date and time when the case was last requested for update ',
  }),
  status: t.UnionEnum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'], {
    example: 'COMPLETE',
    description: 'Status of the request.',
    default: undefined,
  }),
})

export const CaseUpdateListResponseSchema = t.Object({
  caseUpdatePreviewArray: t.Array(CaseUpdatePreviewSchema, {
    minItems: 0,
    maxItems: 100,
    description: 'Array of case update objects.',
  }),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 22,
    maxLength: 22,
    example: 'CaseUpdateListResponse',
    description: 'Name of the object.',
    default: 'CaseUpdateListResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Current page number.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of case update objects available.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages available.',
  }),
})

export const CauseOfActionAdditionalDataResponseSchema = t.Object({
  causeOfActionAdditionalDataArray: t.Array(CauseOfActionAdditionalDataSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2160,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 35,
    maxLength: 35,
    example: 'CauseOfActionAdditionalDataResponse',
    default: 'CauseOfActionAdditionalDataResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2159,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CauseOfActionGroupSchema = t.Object(
  {
    causeOfActionGroupId: t.String({ minLength: 18, maxLength: 18, example: 'CAGPiHoKn66p3bkcNs' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'Consumer Credit and Unfair Debt Collection Claims',
    }),
    object: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'CauseOfActionGroup',
      default: 'CauseOfActionGroup',
    }),
  },
  { title: 'CauseOfActionGroup' },
)

export const CauseOfActionGroupResponseSchema = t.Object({
  causeOfActionGroupArray: t.Array(CauseOfActionGroupSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2151,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 26,
    maxLength: 26,
    example: 'CauseOfActionGroupResponse',
    default: 'CauseOfActionGroupResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2150,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CauseOfActionResponseSchema = t.Object({
  causeOfActionArray: t.Array(CauseOfActionSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2146,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'CauseOfActionResponse',
    default: 'CauseOfActionResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2145,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const ChargeAdditionalDataResponseSchema = t.Object({
  chargeAdditionalDataArray: t.Array(ChargeAdditionalDataSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2153,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 28,
    maxLength: 28,
    example: 'ChargeAdditionalDataResponse',
    default: 'ChargeAdditionalDataResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2152,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const ChargeDegreeResponseSchema = t.Object({
  chargeDegreeArray: t.Array(ChargeDegreeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2160,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 20,
    maxLength: 20,
    example: 'ChargeDegreeResponse',
    default: 'ChargeDegreeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2159,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const ChargeGroupSchema = t.Object(
  {
    chargeGroupId: t.String({ minLength: 18, maxLength: 18, example: 'CHGPiHoKn66p3bkcNs' }),
    createdDate: t.Date({
      example: '2020-05-07T10:17:56+00:00',
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    }),
    name: t.String({ minLength: 1, maxLength: 255, example: 'Burglary' }),
    object: t.String({
      minLength: 11,
      maxLength: 11,
      example: 'ChargeGroup',
      default: 'ChargeGroup',
    }),
  },
  { title: 'ChargeGroup' },
)

export const ChargeGroupResponseSchema = t.Object({
  chargeGroupArray: t.Array(ChargeGroupSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2142,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 19,
    maxLength: 19,
    example: 'ChargeGroupResponse',
    default: 'ChargeGroupResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2141,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const ChargeResponseSchema = t.Object({
  chargeArray: t.Array(ChargeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2137,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 14,
    maxLength: 14,
    example: 'ChargeResponse',
    default: 'ChargeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2136,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const ChargeSeverityResponseSchema = t.Object({
  chargeSeverityArray: t.Array(ChargeSeveritySchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2160,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 22,
    maxLength: 22,
    example: 'ChargeSeverityResponse',
    default: 'ChargeSeverityResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2159,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CourtCoverageSchema = t.Union([
  t.Object({
    caseClassCoverageArray: t.Array(CaseClassCoverageSchema),
    court: CourtSchema,
    lastUpdateCountDate: t.String({
      minLength: 25,
      maxLength: 25,
      example: '2020-08-05T17:32:28+00:00',
      description: 'Date when it was last updated.',
    }),
    object: t.String({
      minLength: 13,
      maxLength: 13,
      description: 'Name of the object',
      default: 'CourtCoverage',
    }),
    totalCaseCount: t.Integer({
      maximum: 9007199254740991,
      example: 1480157,
      description: 'Total Cases for a specific court.',
    }),
    totalCaseDocumentInLibraryCount: t.Integer({
      maximum: 9007199254740991,
      example: 25466,
      description: 'Count of total Case Documents added in UniCourt Library.',
    }),
    totalCaseDocumentInLibraryInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 25466,
      description: 'Count of total Case Documents added in UniCourt Library in last 30 days',
    }),
    totalCasesInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 8889,
      description: 'Total Cases in last 30 days that were added to UniCourt',
    }),
    totalFreeCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 12545,
      description: 'Total Free Case Documents for a specific court.',
    }),
    totalFreeCaseDocumentsInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 125,
      description: 'Total Free Case Documents in last 30 days that were added to UniCourt',
    }),
    totalPaidCaseDocumentCount: t.Integer({
      maximum: 9007199254740991,
      example: 1480157,
      description: 'Total Paid Case Documents for a specific court.',
    }),
    totalPaidCaseDocumentsInLastThirtyDaysCount: t.Integer({
      maximum: 9007199254740991,
      example: 25466,
      description: 'Total Paid Case Documents in last 30 days that were added to UniCourt',
    }),
  }),
  t.Null(),
])

export const CourtLocationResponseSchema = t.Object(
  {
    courtLocationArray: t.Array(CourtLocationSchema),
    nextPageAPI: t.Union([
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2144,
        example: null,
        description: 'Link to next page.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 21,
      maxLength: 21,
      example: 'CourtLocationResponse',
      default: 'CourtLocationResponse',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2143,
        example: null,
        description: 'Link to previous page.',
      }),
      t.Null(),
    ]),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Total number of matches found.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Total number of pages to obtain all the objects.',
    }),
  },
  { title: 'CourtLocationResponse' },
)

export const CourtResponseSchema = t.Object({
  courtArray: t.Array(CourtSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2136,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 13,
    maxLength: 13,
    example: 'CourtResponse',
    default: 'CourtResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, example: 1 }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2135,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of matches that were found in the index.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages for matches that were found in the index.',
  }),
})

export const ServiceStatusDownDetailsSchema = t.Union([
  t.Object({
    details: t.Union([
      t.String({
        maxLength: 1000,
        example:
          'The integration is broken due to changes in the structure of Case Detail page in the court site.',
        description: 'Details of the reason.',
      }),
      t.Null(),
    ]),
    eta: t.Union([
      t.String({
        minLength: 25,
        maxLength: 25,
        example: '2020-08-05T17:32:28+00:00',
        description: 'Estimated Time this Service could be Up again for the use.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 24,
      maxLength: 24,
      description: 'Name of the object',
      default: 'ServiceStatusDownDetails',
    }),
    reason: t.UnionEnum(
      ['underMaintenance', 'notIntegrated', 'brokenIntegration', 'sourceMigrated'],
      {
        example: 'brokenIntegration',
        description:
          'This field determines the reason behind status being down. Following are the possible reason for the service to be down:\n\n\tunderMaintenance: It means that the site is under scheduled maintenance.\n\n\tnotIntegrated: When an court with specific case type is not integrated in UniCourt.\n\n\tbrokenIntegration: Due to some updates made to the court site our existing Integration has broken and will require a fix to be made to support this court again for a spcific case type category.\n\n\tsourceMigrated: When a source is migrated from one site to another for a specific case type category.',
        default: undefined,
      },
    ),
  }),
  t.Null(),
])

export const ServiceStatusSchema = t.Union([
  t.Object({
    object: t.String({
      minLength: 13,
      maxLength: 13,
      description: 'Name of the object',
      default: 'ServiceStatus',
    }),
    serviceDetails: t.UnionEnum(
      [
        'acceptingCaseUpdates',
        'notAcceptingCaseUpdates',
        'acceptingCaseTrack',
        'notAcceptingCaseTrack',
        'acceptingAutoDocOrders',
        'acceptingManualDocOrders',
        'notAcceptingAutoDocOrdersLimitExceeded',
        'notAcceptingManualDocOrdersLimitExceeded',
        'notAcceptingDocOrders',
      ],
      {
        example: 'notAcceptingCaseUpdates',
        description: 'Status Details of Case Update Services Status.',
        default: undefined,
      },
    ),
    serviceStatusDownDetails: ServiceStatusDownDetailsSchema,
    serviceUp: t.Boolean({ example: false, description: 'Status of Case Update Services Status.' }),
  }),
  t.Null(),
])

export const CourtServiceStatusSchema = t.Union([
  t.Object({
    caseClassIdArray: t.Union([
      t.Array(t.Union([t.String({ minLength: 18, maxLength: 18 }), t.Null()]), {
        example: ['CACLf7txmD5m5Y8RyZ'],
        description: 'All the Case class ids associated to the service status',
      }),
      t.Null(),
    ]),
    caseDocumentOrderServiceStatus: ServiceStatusSchema,
    caseTrackServiceStatus: ServiceStatusSchema,
    caseUpdateServiceStatus: ServiceStatusSchema,
    courtIdArray: t.Union([
      t.Array(t.Union([t.String({ minLength: 18, maxLength: 18 }), t.Null()]), {
        example: ['CRSCV4vCEaKrhysQPq'],
        description: 'All the court ids associated to the service status',
      }),
      t.Null(),
    ]),
    courtLocationIdArray: t.Union([
      t.Array(t.Union([t.String({ minLength: 18, maxLength: 18 }), t.Null()]), {
        example: ['COLO35ekoDzA9iU5x4'],
        description: 'All the court location ids associated to the service status',
      }),
      t.Null(),
    ]),
    courtServiceStatusId: t.String({
      minLength: 18,
      maxLength: 18,
      example: 'CTSSV4vCEaKrhysQPq',
      description: 'Court Service Status Object ID',
    }),
    object: t.String({
      minLength: 18,
      maxLength: 18,
      description: 'Name of the object',
      default: 'CourtServiceStatus',
    }),
    serviceStatusAsOn: t.Union([
      t.String({
        minLength: 25,
        maxLength: 25,
        example: '2022-10-26T04:05:45+00:43',
        description: 'Date when the service status was last fetched.',
      }),
      t.Null(),
    ]),
  }),
  t.Null(),
])

export const CourtServiceStatusResponseSchema = t.Object({
  courtServiceStatusArray: t.Array(CourtServiceStatusSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2153,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 26,
    maxLength: 26,
    example: 'CourtServiceStatusResponse',
    default: 'CourtServiceStatusResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2152,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CourtSystemResponseSchema = t.Object({
  courtSystemArray: t.Array(CourtSystemSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2142,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 19,
    maxLength: 19,
    example: 'CourtSystemResponse',
    default: 'CourtSystemResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2141,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const CourtTypeResponseSchema = t.Object({
  courtTypeArray: t.Array(CourtTypeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2140,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 17,
    maxLength: 17,
    example: 'CourtTypeResponse',
    default: 'CourtTypeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2139,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const DailyUsageResponseSchema = t.Object({
  apiCallsBillable: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total API calls billed  for the billing cycle',
      }),
      lastUpdated: t.Union([
        t.String({
          minLength: 25,
          maxLength: 25,
          example: '2022-11-10T10:17:56+00:00',
          description: 'Last Updated date and time for the field apiCallsBillable',
        }),
        t.Null(),
      ]),
    },
    { description: 'Total number of API calls billed for the billing cycle.' },
  ),
  apiCallsCredited: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total API calls credited back for the billing cycle',
      }),
      lastUpdated: t.Union([
        t.String({
          minLength: 25,
          maxLength: 25,
          example: '2022-11-10T10:17:56+00:00',
          description: 'Last Updated date and time for the field apiCallsCredited',
        }),
        t.Null(),
      ]),
    },
    {
      description:
        'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
    },
  ),
  apiCallsMade: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total API calls made for the billing cycle',
      }),
      lastUpdated: t.Union([
        t.String({
          minLength: 25,
          maxLength: 25,
          example: '2022-11-10T10:17:56+00:00',
          description: 'Last Updated date and time for the field apiCallsMade',
        }),
        t.Null(),
      ]),
    },
    { description: 'Total API calls made for the billing cycle.' },
  ),
  apiUsage: t.Object({}, { description: 'StartDate and endDate of the billing cycle.' }),
  object: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'DailyUsageResponse',
    description: 'Name of the object.',
    default: 'DailyUsageResponse',
  }),
  usageEndTime: t.Date({
    example: '2022-11-10T23:59:59+00:00',
    description: 'End time of the usage.',
  }),
  usageStartTime: t.Date({
    example: '2022-11-10T00:00:00+00:00',
    description: 'Start time of the usage.',
  }),
})

export const DocumentDownloadSchema = t.Object({
  caseDocumentDownloadAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 1024,
    example: 'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdgc9b0531de2a0',
    description: 'API call to download the document again if the above fileUrl is expired.',
  }),
  caseDocumentId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'CDOCdgc9b0531de2a0',
    description: 'Requested Document ID.',
  }),
  expiryDate: t.String({
    minLength: 25,
    maxLength: 25,
    example: '2022-07-08T09:41:39+00:00',
    description: 'Expiry date-time for the fileUrl provided in this object.',
  }),
  fileUrl: t.String({
    minLength: 1,
    maxLength: 1024,
    example:
      'https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCdgc9b0531de2a0.pdf?Signature=iaDrqu3QdGn4Iiivj12HGE0Cd%2FU%3D&Expires=1519114632&AWSAccessKeyId=ASIAIVIPKMBFROMOG4UA&x-amz-security-token=FQoDYXdzEBAaDAFHPFrD90ZiDAXztiK3A5quX27wV0JyJ/MEZZC72CPlfmLYNblJvE9oW8nObvf1H5p%2Boj9Qsg0NQJ36qKmsV2IVFNtmqkoXufMqjpdb1S/p4rp6VPPk6fweYsqkVkjhHkkLesIq8XDAxlKSE9i9TUO8RaKl90c3RszzKhJCjkmLdKEFuwoPv1W1EDyJHsZ222TSnkOJfEJYcaVRhvNPQjSXkl%2BhwrX3Ft0Pzns1rGDtNMj6/2iRoE%2Blqqi4/uFNKbRMxaPS4xi9a7JcevwHPQhj8bVEZyIkZ35vQ4g2WFpImt1uafHPSuzE3WglbkO4yP7mP62P6qIl9xpYpYqzFLdecAkcz0ipBIJltfegTvITfxFMzlYHZimkOx9uJIGXKpD//VSc%2BW95/8JgcAPbGAdCXaxLOVbb1XPSxlO46irUaXFUSBHDy0rKuXdirRiIs583HQt2K6MvMBPzB7BbbE998V1sQsezHvvazdESDSVrjBstXrP23laQg7IiK5rbtGxYYqSEKOlaUd3eFIJwnfqYPVp%2Bl%2BWwORnbi96BtziNUABuccd3KepVMvth481k/xf12Fnakl/vS5A9ArOT7BjwY7q783Mok5Kv1AU%3D',
    description: 'Link to download the file.',
  }),
  object: t.String({
    minLength: 16,
    maxLength: 16,
    example: 'DocumentDownload',
    description: 'Name of the object.',
    default: 'DocumentDownload',
  }),
})

export const InvalidateAccessTokenRequestSchema = t.Object({
  clientId: t.String({
    minLength: 32,
    maxLength: 32,
    example: 'G3cfixgetVzfaoszGOBp5LPGtih1nMJ9',
    description: 'Your Client ID obtainable by logging into your UniCourt account.',
  }),
  clientSecret: t.String({
    minLength: 64,
    maxLength: 64,
    example: 'u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw',
    description: 'Your Client Secret ID obtainable by logging into your UniCourt account.',
  }),
  tokenId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'TKID384a057WFC3Dp3',
    description: 'The Token ID of token being invalidated',
  }),
})

export const JudgeAnalyticsAPISchema = t.Object(
  {
    associatedNormAttorneysAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormLawFirmsAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormPartiesAPI: t.String({ format: 'uri', maxLength: 255 }),
    normJudgeAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details for the Judge.',
    }),
    object: t.String({ maxLength: 17, default: 'JudgeAnalyticsAPI' }),
  },
  { title: 'JudgeAnalyticsAPI' },
)

export const JudgeTypeResponseSchema = t.Object({
  judgeTypeArray: t.Array(JudgeTypeSchema),
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2142,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 17,
    maxLength: 17,
    example: 'JudgeTypeResponse',
    default: 'JudgeTypeResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2141,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const JurisdictionGeoResponseSchema = t.Object(
  {
    jurisdictionGeoArray: t.Array(JurisdictionGeoSchema),
    nextPageAPI: t.Union([
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2147,
        example: null,
        description: 'Link to next page.',
      }),
      t.Null(),
    ]),
    object: t.String({
      minLength: 23,
      maxLength: 23,
      example: 'JurisdictionGeoResponse',
      default: 'JurisdictionGeoResponse',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Page number for which results where obtained.',
    }),
    previousPageAPI: t.Union([
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2146,
        example: null,
        description: 'Link to previous page.',
      }),
      t.Null(),
    ]),
    totalCount: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Total number of matches found.',
    }),
    totalPages: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Total number of pages to obtain all the objects.',
    }),
  },
  { title: 'JurisdictionGeoResponse' },
)

export const LawFirmAnalyticsAPISchema = t.Object(
  {
    associatedNormAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormJudgeAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormPartiesAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByOpposingNormAttorneyAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    caseCountAnalyticsByOpposingNormLawFirmAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByOpposingNormPartyAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    normLawFirmAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details for the Law Firm.',
    }),
    object: t.String({ maxLength: 19, default: 'LawFirmAnalyticsAPI' }),
  },
  { title: 'LawFirmAnalyticsAPI' },
)

export const SimilarNormAttorneySchema = t.Object(
  {
    barRecordPreviewArray: t.Array(BarRecordPreviewSchema),
    name: t.String({ minLength: 1, maxLength: 500 }),
    normAttorneyAPI: t.String({ format: 'uri', maxLength: 255 }),
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
    normAttorneySimilarityScore: t.Number({ format: 'float' }),
    object: t.String({ minLength: 19, maxLength: 19, default: 'SimilarNormAttorney' }),
  },
  { title: 'SimilarNormAttorney' },
)

export const NormAttorneySchema = t.Object(
  {
    attorneyAnalyticsAPI: AttorneyAnalyticsAPISchema,
    barRecordArray: t.Array(BarRecordSchema),
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: t.String({ format: 'uri', maxLength: 255 }),
    firstName: t.String({ maxLength: 500 }),
    hasAssociatedPublicData: t.Boolean(),
    lastName: t.String({ maxLength: 500 }),
    middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    name: t.String({ maxLength: 500 }),
    normAttorneyId: t.String({ minLength: 18, maxLength: 18 }),
    object: t.String({ maxLength: 12, default: 'NormAttorney' }),
    similarNormAttorneyArray: t.Array(SimilarNormAttorneySchema),
  },
  { title: 'NormAttorney', description: 'Norm Attorney' },
)

export const NormAttorneySearchResultSchema = t.Object({
  firstFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
  hasAssociatedPublicData: t.Boolean({ example: true }),
  lastFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
  matchedObjectArray: t.Array(MatchedObjectSchema),
  name: t.String({ minLength: 1, maxLength: 255, example: 'MARJOLEIN VAN DEN BOSCH-BROEREN' }),
  normAttorneyDetailsAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/normAttorney/NATYabUuTuEiuiRzc/',
  }),
  normAttorneyId: t.String({ minLength: 17, maxLength: 18, example: 'NATYabUuTuEiuiRzc' }),
  object: t.String({
    minLength: 24,
    maxLength: 24,
    example: 'NormAttorneySearchResult',
    default: 'NormAttorneySearchResult',
  }),
})

export const NormAttorneySearchResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2120,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  normAttorneySearchId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'ASRCe8eCknX9E8pQQ6',
    description: 'Query been sent by client',
  }),
  normAttorneySearchResultArray: t.Array(NormAttorneySearchResultSchema),
  object: t.String({
    minLength: 26,
    maxLength: 26,
    example: 'NormAttorneySearchResponse',
    default: 'NormAttorneySearchResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, example: 1 }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2119,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  q: t.String({
    minLength: 3,
    maxLength: 2048,
    example: 'normAttorneyId%3A%22NATYabUuTuEiuiRzc%22',
    description: 'Query been sent by client',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of matches that were found in the index.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages for matches that were found in the index.',
  }),
})

export const NormCorporateGroupSchema = t.Object(
  {
    normCorporateGroupId: t.Union([t.String({ minLength: 18, maxLength: 18 }), t.Null()]),
    normCorporateGroupName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    object: t.String({ maxLength: 18, default: 'NormCorporateGroup' }),
  },
  { title: 'NormCorporateGroup' },
)

export const ServiceHistorySchema = t.Object(
  {
    appointedBy: t.Union([
      t.String({
        maxLength: 100,
        description: 'The President-in-charge of the Judges appointment.',
      }),
      t.Null(),
    ]),
    fromDate: t.Union([
      t.Date({
        description: 'The year in which the Judge began practicing in his current service.',
      }),
      t.Null(),
    ]),
    fromYear: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The year in which the Judge began practicing in his current service.',
      }),
      t.Null(),
    ]),
    isVisible: t.Boolean({
      description: 'Boolean indicating if the service history  is visible or not.',
    }),
    object: t.String({ maxLength: 14, default: 'ServiceHistory' }),
    reasonForTermination: t.Union([
      t.String({
        maxLength: 50,
        description: 'The reason for the Judges termination for the current position.',
      }),
      t.Null(),
    ]),
    sourceCourt: t.Union([
      t.String({
        maxLength: 250,
        description: 'The court served by the Judge. The court is taken from source.',
      }),
      t.Null(),
    ]),
    title: t.Union([
      t.String({ maxLength: 50, description: 'Title held by the Judge.' }),
      t.Null(),
    ]),
    toDate: t.Union([
      t.Date({
        description: 'The year in which the Judge stoped practicing in his current service.',
      }),
      t.Null(),
    ]),
    toYear: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The year in which the Judge stoped practicing in his current service.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'ServiceHistory',
    description: 'A timeline of courts where the judge has been employed.',
  },
)

export const NormJudgePublicDataSchema = t.Object(
  {
    abaRatings: t.Union([
      t.Object(
        {
          rating: t.Union([t.String({ maxLength: 50, description: 'rating' }), t.Null()]),
          year: t.Union([
            t.Integer({ maximum: 9007199254740991, description: 'Year when Rating was recieved.' }),
            t.Null(),
          ]),
        },
        { description: 'American Bar Association (ABA) Rating of the Judge.' },
      ),
      t.Null(),
    ]),
    aliasArray: t.Array(t.String({ maxLength: 250 }), { description: 'Other Names of the Judge.' }),
    bio: t.Object({
      birthCity: t.Union([
        t.String({ maxLength: 50, description: 'The Birth City of the Judge.' }),
        t.Null(),
      ]),
      birthDate: t.Union([t.Date({ description: 'The Date of Birth of the Judge.' }), t.Null()]),
      birthState: t.Union([
        t.String({ maxLength: 50, description: 'The Birth State of the Judge.' }),
        t.Null(),
      ]),
      deathCity: t.Union([
        t.String({ maxLength: 50, description: 'The Death City of the Judge.' }),
        t.Null(),
      ]),
      deathDate: t.Union([
        t.Date({ description: 'The Date of the Death of the Judge.' }),
        t.Null(),
      ]),
      deathState: t.Union([
        t.String({ maxLength: 50, description: 'The Death State of the Judge.' }),
        t.Null(),
      ]),
      ethnicity: t.Union([
        t.String({ maxLength: 50, description: 'Ethnic Group of the Judge.' }),
        t.Null(),
      ]),
      politicalAffiliation: t.Union([
        t.String({ maxLength: 50, description: 'The Political Affiliation of the Judge.' }),
        t.Null(),
      ]),
    }),
    contact: ContactSchema,
    educationArray: t.Array(
      t.Object({
        degree: t.Union([
          t.String({ maxLength: 250, description: 'The Degree Awarded to the Judge' }),
          t.Null(),
        ]),
        school: t.Union([
          t.String({
            maxLength: 250,
            description: 'The University which awarded the degree to the Judge.',
          }),
          t.Null(),
        ]),
        year: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The year when the degree was awarded.',
          }),
          t.Null(),
        ]),
      }),
      { description: 'The Education History of the judge.' },
    ),
    firstFetchDate: t.Union([t.Date(), t.Null()]),
    judicialSource: t.Object(
      {
        name: t.String({ maxLength: 500, description: 'Name of the Judicial Data Source' }),
        type: t.UnionEnum(['Website', 'Other'], {
          description: 'Type of acquisition of the data source',
          default: undefined,
        }),
        url: t.Union([
          t.String({ maxLength: 150, description: 'URL of the data source, if type is Website' }),
          t.Null(),
        ]),
      },
      { description: 'The judicial source of the Judge' },
    ),
    judicialStatus: t.Union([
      t.String({ maxLength: 50, description: 'The judicial status of the Judge' }),
      t.Null(),
    ]),
    lastFetchDate: t.Union([t.Date(), t.Null()]),
    lastFetchDateWithUpdates: t.Union([
      t.Date({ description: 'Last Fetch Date of the Judge Update.' }),
      t.Null(),
    ]),
    nameHistoryArray: t.Array(
      t.Object({
        firstName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
        isVisible: t.Boolean(),
        lastName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
        middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
        prefix: t.Union([t.String({ maxLength: 5 }), t.Null()]),
        suffix: t.Union([t.String({ maxLength: 5 }), t.Null()]),
      }),
      {
        description:
          'Name changes of the Judge. Change in the official name. Other names go to Alias array.',
      },
    ),
    object: t.String({ maxLength: 19, default: 'NormJudgePublicData' }),
    professionalCareerArray: t.Array(t.String({ maxLength: 2000 }), {
      description: 'The non-judicial career history of the judge.',
    }),
    serviceHistoryArray: t.Array(ServiceHistorySchema, {
      description: 'Judicial History of the Judge.',
    }),
  },
  {
    title: 'NormJudgePublicData',
    description: 'This contains the Judge Public details that is obtained from various sources.',
  },
)

export const NormJudgeSchema = t.Object(
  {
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: t.String({ format: 'uri', maxLength: 255 }),
    firstName: t.String({ maxLength: 500 }),
    hasAssociatedPublicData: t.Boolean(),
    judgeAnalyticsAPI: JudgeAnalyticsAPISchema,
    judicialDataArray: t.Array(NormJudgePublicDataSchema),
    lastName: t.String({ maxLength: 500 }),
    middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
    name: t.String({ maxLength: 500 }),
    normJudgeId: t.String({ minLength: 18, maxLength: 18 }),
    object: t.String({ maxLength: 9, default: 'NormJudge' }),
  },
  { title: 'NormJudge', description: 'Norm Judge' },
)

export const NormJudgeSearchResultSchema = t.Object({
  firstFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
  lastFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
  matchedObjectArray: t.Array(MatchedObjectSchema),
  name: t.String({ minLength: 1, maxLength: 255, example: 'JOHN MURHPY' }),
  normJudgeDetailsAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/normJudge/NJUDXnbhERCyKSaUj',
  }),
  normJudgeId: t.String({ minLength: 17, maxLength: 18, example: 'NJUDXnbhERCyKSaUj' }),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'NormJudgeSearchResult',
    default: 'NormJudgeSearchResult',
  }),
})

export const NormJudgeSearchResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2117,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  normJudgeSearchId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'JSRCEvsmuaffjKjW9T',
    description: 'Query been sent by client',
  }),
  normJudgeSearchResultArray: t.Array(NormJudgeSearchResultSchema),
  object: t.String({
    minLength: 23,
    maxLength: 23,
    example: 'NormJudgeSearchResponse',
    default: 'NormJudgeSearchResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, example: 1 }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2116,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  q: t.String({
    minLength: 3,
    maxLength: 2048,
    example: 'normJudgeId%3A%22NJUDXnbhERCyKSaUj%22',
    description: 'Query been sent by client',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of matches that were found in the index.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages for matches that were found in the index.',
  }),
})

export const SOSNameChangeSchema = t.Object(
  {
    fromDate: t.Union([t.Date(), t.Null()]),
    name: t.String({ maxLength: 500 }),
    object: t.String({ maxLength: 13, default: 'SOSNameChange' }),
    toDate: t.Union([t.Date(), t.Null()]),
  },
  { title: 'SOSNameChange' },
)

export const SOSAssociatedNormOrganizationSchema = t.Object(
  {
    fromDate: t.Date(),
    name: t.String({ maxLength: 500 }),
    normOrganizationAPI: t.Union([t.String({ format: 'uri', maxLength: 255 }), t.Null()]),
    normOrganizationId: t.Union([t.String({ minLength: 17, maxLength: 18 }), t.Null()]),
    object: t.String({ maxLength: 29, default: 'SOSAssociatedNormOrganization' }),
    relationshipType: t.UnionEnum(['Parent', 'Child'], { default: undefined }),
    toDate: t.Union([t.Date(), t.Null()]),
  },
  { title: 'SOSAssociatedNormOrganization' },
)

export const SOSDataSchema = t.Object(
  {
    associatedSoSPersonArray: t.Array(AssociatedSoSPersonSchema),
    contact: ContactSchema,
    domesticRegistration: t.Boolean({ default: true }),
    fein: t.Union([t.String({ maxLength: 16 }), t.Null()]),
    firstFetchDate: t.Date(),
    inactivationDate: t.Union([t.Date(), t.Null()]),
    isActive: t.Boolean({ default: true }),
    lastFetchDate: t.Date(),
    lastFetchDateWithUpdates: t.Date({
      description: 'Last Fetch Date of Organization with Updates.',
    }),
    nameChangesArray: t.Array(SOSNameChangeSchema),
    object: t.String({ maxLength: 7, default: 'SOSData' }),
    registeredDate: t.Union([t.Date(), t.Null()]),
    sosAssociatedNormOrganizationArray: t.Array(SOSAssociatedNormOrganizationSchema),
    sosNumber: t.Union([t.String({ maxLength: 50 }), t.Null()]),
    stateCode: t.String({ maxLength: 2 }),
    status: t.Union([t.Literal('Active'), t.Null()]),
  },
  { title: 'SOSData' },
)

export const NormOrganizationSchema = t.Object(
  {
    cik: t.Union([t.String({ maxLength: 15 }), t.Null()]),
    isInvolvedInLitigation: t.Boolean(),
    lei: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    naics: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    naicsDescription: t.Union([t.String({ maxLength: 250 }), t.Null()]),
    name: t.String({ maxLength: 500 }),
    normCorporateGroupArray: t.Array(NormCorporateGroupSchema),
    normOrganizationId: t.String({ minLength: 18, maxLength: 18 }),
    normPartyAPI: t.String({ format: 'uri', maxLength: 255 }),
    object: t.String({ maxLength: 16, default: 'NormOrganization' }),
    organizationType: t.UnionEnum(['Business', 'GovernmentAgency'], { default: undefined }),
    sic: t.Union([t.String({ maxLength: 10 }), t.Null()]),
    sicDescription: t.Union([t.String({ maxLength: 100 }), t.Null()]),
    sosDataArray: t.Array(SOSDataSchema),
    tickerArray: t.Array(
      t.Object({
        exchange: t.Union([t.String({ maxLength: 250 }), t.Null()]),
        symbols: t.Array(t.String({ maxLength: 250 })),
      }),
    ),
  },
  { title: 'NormOrganization' },
)

export const NormLawFirmSchema = t.Object(
  {
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: t.String({ format: 'uri', maxLength: 255 }),
    lawFirmAnalyticsAPI: LawFirmAnalyticsAPISchema,
    name: t.String({ maxLength: 500 }),
    normLawFirmId: t.String({ minLength: 18, maxLength: 18 }),
    normOrganizationData: NormOrganizationSchema,
    object: t.String({ maxLength: 11, default: 'NormLawFirm' }),
  },
  {
    title: 'NormLawFirm',
    description: 'Schema for Norm Law Firm containing Organization sub-field.',
  },
)

export const NormLawFirmSearchResultSchema = t.Object({
  firstFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
  lastFetchDate: t.Date({ example: '2020-04-25T10:42:46+00:00' }),
  matchedObjectArray: t.Array(MatchedObjectSchema),
  name: t.String({ minLength: 1, maxLength: 255, example: 'MIDLAND CREDIT MANAGEMENT, INC.' }),
  normLawFirmDetailsAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/normLawFirm/NORGgooQKwAYeRhcv/',
  }),
  normLawFirmId: t.String({ minLength: 17, maxLength: 18, example: 'NORGgooQKwAYeRhcv' }),
  object: t.String({
    minLength: 23,
    maxLength: 23,
    example: 'NormLawFirmSearchResult',
    default: 'NormLawFirmSearchResult',
  }),
})

export const NormLawFirmSearchResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2119,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  normLawFirmSearchId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'LSRCTQ6CCfmFNg472y',
    description: 'Query been sent by client',
  }),
  normLawFirmSearchResultArray: t.Array(NormLawFirmSearchResultSchema),
  object: t.String({
    minLength: 25,
    maxLength: 25,
    example: 'NormLawFirmSearchResponse',
    default: 'NormLawFirmSearchResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, example: 1 }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2118,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  q: t.String({
    minLength: 3,
    maxLength: 2048,
    example: 'normLawFirmId%3A%22NORGgooQKwAYeRhcv%22',
    description: 'Query been sent by client',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of matches that were found in the index.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages for matches that were found in the index.',
  }),
})

export const PartyAnalyticsAPISchema = t.Object(
  {
    associatedNormAttorneysAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormJudgesAPI: t.String({ format: 'uri', maxLength: 255 }),
    associatedNormLawFirmsAPI: t.String({ format: 'uri', maxLength: 255 }),
    caseCountAnalyticsByOpposingNormAttorneyAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    caseCountAnalyticsByOpposingNormLawFirmAPI: t.Union([
      t.String({ format: 'uri', maxLength: 255 }),
      t.Null(),
    ]),
    caseCountAnalyticsByOpposingNormPartyAPI: t.String({ format: 'uri', maxLength: 255 }),
    normPartyAPI: t.String({
      format: 'uri',
      maxLength: 255,
      description: 'Link to Details for the Party.',
    }),
    object: t.String({ maxLength: 17, default: 'PartyAnalyticsAPI' }),
  },
  { title: 'PartyAnalyticsAPI' },
)

export const RelatedNormPartySchema = t.Object(
  {
    normPartyId: t.String({ minLength: 18, maxLength: 18 }),
    object: t.String({ maxLength: 16, default: 'RelatedNormParty' }),
    relationshipType: t.UnionEnum(['Parent', 'Child', 'Same_Corporate_Group'], {
      default: undefined,
    }),
  },
  { title: 'RelatedNormParty' },
)

export const NormPartySchema = t.Object(
  {
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: t.String({ format: 'uri', maxLength: 255 }),
    individualData: t.Union([
      t.Object(
        {
          firstName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
          lastName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
          middleName: t.Union([t.String({ maxLength: 500 }), t.Null()]),
          name: t.Union([t.String({ maxLength: 500 }), t.Null()]),
        },
        { title: 'Individual', description: '* Only applicable if the Party is an Individual.\n' },
      ),
      t.Null(),
    ]),
    name: t.String({ maxLength: 500 }),
    normOrganizationData: NormOrganizationSchema,
    normPartyId: t.String({ minLength: 18, maxLength: 18 }),
    object: t.String({ maxLength: 9, default: 'NormParty' }),
    partyAnalyticsAPI: PartyAnalyticsAPISchema,
    partyClassificationType: t.UnionEnum(['Individual', 'Organization'], { default: undefined }),
    relatedNormPartyArray: t.Array(RelatedNormPartySchema),
  },
  { title: 'NormParty', description: 'Norm Party' },
)

export const NormPartySearchResultSchema = t.Object({
  firstFetchDate: t.Date({ example: '2020-01-25T10:42:46+00:00' }),
  lastFetchDate: t.Date({ example: '2020-04-25T08:42:46+00:00' }),
  matchedObjectArray: t.Array(MatchedObjectSchema),
  name: t.String({ minLength: 1, maxLength: 255, example: 'JOHN SAUNDERS' }),
  normPartyDetailsAPI: t.String({
    format: 'uri',
    minLength: 1,
    maxLength: 255,
    example: 'https://enterpriseapi.unicourt.com/normParty/NORGSCPx3qNeJiqye/',
  }),
  normPartyId: t.String({ minLength: 17, maxLength: 18, example: 'NORGSCPx3qNeJiqye' }),
  object: t.String({
    minLength: 21,
    maxLength: 21,
    example: 'NormPartySearchResult',
    default: 'NormPartySearchResult',
  }),
  partyClassificationType: t.String({ minLength: 1, maxLength: 255, example: 'BUSINESS' }),
})

export const NormPartySearchResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2117,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  normPartySearchId: t.String({
    minLength: 18,
    maxLength: 18,
    example: 'PSRCMT69XMcMgmzyw7',
    description: 'Query been sent by client',
  }),
  normPartySearchResultArray: t.Array(NormPartySearchResultSchema),
  object: t.String({
    minLength: 23,
    maxLength: 23,
    example: 'NormPartySearchResponse',
    default: 'NormPartySearchResponse',
  }),
  pageNumber: t.Integer({ maximum: 9007199254740991, example: 1 }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2116,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  q: t.String({
    minLength: 3,
    maxLength: 2048,
    example: 'normPartyId%3A%22NORGSCPx3qNeJiqye%22',
    description: 'Query been sent by client',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of matches that were found in the index.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages for matches that were found in the index.',
  }),
})

export const PACERCaseSearchContentSchema = t.Object({
  object: t.String({
    minLength: 22,
    maxLength: 22,
    description: 'Name of the object',
    default: 'PACERCaseSearchContent',
  }),
  pclBankruptcyChapter: t.Union([
    t.String({
      maxLength: 50,
      example: '13',
      description:
        'This parameter represents the bankruptcy chapter of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCaseId: t.Integer({
    maximum: 9007199254740991,
    example: 12569,
    description: 'Sequentially generated number that identifies the case.',
  }),
  pclCaseLink: t.Union([
    t.String({
      maxLength: 255,
      example: 'https://ecf.jpml.uscourts.gov/cgi-bin/iqquerymenu.pl?375295',
      description:
        'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    }),
    t.Null(),
  ]),
  pclCaseNumber: t.Integer({
    maximum: 9007199254740991,
    example: 96,
    description: 'The sequence number of the case.',
  }),
  pclCaseNumberFull: t.Union([
    t.String({ maxLength: 50, example: '1:2002cv00096', description: 'Case Number.' }),
    t.Null(),
  ]),
  pclCaseOffice: t.Union([
    t.String({
      maxLength: 2,
      example: '1',
      description: 'The divisional office in which the case was filed.',
    }),
    t.Null(),
  ]),
  pclCaseTitle: t.Union([
    t.String({
      maxLength: 255,
      example: 'James Kelly v. Maria Poole',
      description: 'Title of the case.',
    }),
    t.Null(),
  ]),
  pclCaseType: t.Union([
    t.String({
      maxLength: 6,
      example: 'cv',
      description: 'Code that identifies the type of case.',
    }),
    t.Null(),
  ]),
  pclCaseYear: t.Integer({
    maximum: 9007199254740991,
    example: 2002,
    description: 'The year in which the case falls. Could be two or four digit.',
  }),
  pclCivilCtoNumber: t.Union([
    t.String({
      maxLength: 50,
      example: '212',
      description: 'This parameter represents the civil cto number of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilDateDisposition: t.Union([
    t.String({
      maxLength: 10,
      example: '2002-05-13',
      description:
        'This parameter represents the civil disposition date of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilDateInitiated: t.Union([
    t.String({
      maxLength: 10,
      example: '2002-04-25',
      description:
        'This parameter represents the civil initiated date of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilDateTerminated: t.Union([
    t.String({
      maxLength: 10,
      example: '2010-05-10',
      description:
        'This parameter represents the civil terminated date of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilStatDisposition: t.Union([
    t.String({
      maxLength: 50,
      example: 'CTO Final',
      description:
        'This parameter represents the civil stat disposition of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilStatInitiated: t.Union([
    t.String({
      maxLength: 50,
      example: 'CTO Filed',
      description:
        'This parameter represents the civil stat initiated of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilStatTerminated: t.Union([
    t.String({
      maxLength: 50,
      example: 'Closed',
      description:
        'This parameter represents the civil stat terminated of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCivilTransferee: t.Union([
    t.String({
      maxLength: 50,
      example: '2006-69199',
      description: 'This parameter represents the civil transferee of the case when it is present',
    }),
    t.Null(),
  ]),
  pclCourtId: t.Union([
    t.String({
      maxLength: 6,
      example: 'jpmldc',
      description:
        'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    }),
    t.Null(),
  ]),
  pclDateDischarged: t.Union([
    t.String({
      maxLength: 10,
      example: '2006-06-10',
      description: 'This parameter represents the date discharged of the case when it is present',
    }),
    t.Null(),
  ]),
  pclDateDismissed: t.Union([
    t.String({
      maxLength: 10,
      example: '2006-05-20',
      description: 'This parameter represents the date dismissed of the case when it is present',
    }),
    t.Null(),
  ]),
  pclDateFiled: t.Union([
    t.String({ maxLength: 10, example: '2002-08-15', description: 'Filing date of the case.' }),
    t.Null(),
  ]),
  pclDateReopened: t.Union([
    t.String({
      maxLength: 10,
      example: '2007-06-10',
      description: 'This parameter represents the date reopened of the case when it is present',
    }),
    t.Null(),
  ]),
  pclDateTermed: t.Union([
    t.String({
      maxLength: 10,
      example: '2006-07-10',
      description: 'This parameter represents the date termed of the case when it is present',
    }),
    t.Null(),
  ]),
  pclDisposition: t.Union([
    t.String({
      maxLength: 100,
      example: 'Dismissed for failure to pay filing fee',
      description: 'This parameter represents the disposition of the case when it is present',
    }),
    t.Null(),
  ]),
  pclDispositionMethod: t.Union([
    t.String({
      maxLength: 100,
      example: 'Dismissed for failure to pay filing fee',
      description:
        'This parameter represents the disposition method of the case when it is present',
    }),
    t.Null(),
  ]),
  pclJointBankruptcyFlag: t.Union([
    t.String({
      maxLength: 50,
      example: 'y',
      description:
        'This parameter represents the joint bankruptcy flag of the case when it is present',
    }),
    t.Null(),
  ]),
  pclJointDischargedDate: t.Union([
    t.String({
      maxLength: 10,
      example: '2008-08-08',
      description:
        'This parameter represents the joint discharged date of the case when it is present',
    }),
    t.Null(),
  ]),
  pclJointDismissedDate: t.Union([
    t.String({
      maxLength: 10,
      example: '2008-08-08',
      description:
        'This parameter represents the joint dismissed date of the case when it is present',
    }),
    t.Null(),
  ]),
  pclJointDispositionMethod: t.Union([
    t.String({
      maxLength: 100,
      example: 'Hardship Discharge',
      description:
        'This parameter represents the joint disposition method of the case when it is present',
    }),
    t.Null(),
  ]),
  pclJpmlNumber: t.Union([
    t.Integer({ maximum: 9007199254740991, example: 875, description: 'JPML Case Seed number.' }),
    t.Null(),
  ]),
  pclJurisdictionType: t.UnionEnum(
    ['Appellate', 'Bankruptcy', 'Criminal', 'Civil', 'Multi-district Litigation'],
    {
      example: 'Appellate',
      description:
        'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
      default: undefined,
    },
  ),
  pclMdlCourtId: t.Union([
    t.String({
      maxLength: 10,
      example: 'mssdce',
      description: 'Which court does this mdl belongs too.',
    }),
    t.Null(),
  ]),
  pclMdlDateOrdered: t.Union([
    t.String({
      maxLength: 10,
      example: '2002-08-15',
      description: 'This parameter represents the mdl date ordered of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlDateReceived: t.Union([
    t.String({
      maxLength: 10,
      example: '2002-08-15',
      description: 'This parameter represents the mdl date received of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlExtension: t.Union([
    t.String({
      maxLength: 50,
      description: 'This parameter represents the mdl extension of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlJudgeLastName: t.Union([
    t.String({
      maxLength: 50,
      description:
        'This parameter represents the mdl judge lastname of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlLittype: t.Union([
    t.String({
      maxLength: 50,
      description: 'This parameter represents the mdl lit type of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlStatus: t.Union([
    t.String({
      maxLength: 50,
      description: 'This parameter represents the mdl status of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlTransferee: t.Union([
    t.String({
      maxLength: 50,
      description: 'This parameter represents the mdl transferee of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMdlTransfereeDistrict: t.Union([
    t.String({
      maxLength: 50,
      description:
        'This parameter represents the mdl transferee district of the case when it is present',
    }),
    t.Null(),
  ]),
  pclNatureOfSuit: t.Union([
    t.String({
      maxLength: 50,
      example: '360',
      description: 'This parameter represents the nature of suit of the case when it is present',
    }),
    t.Null(),
  ]),
})

export const PACERCaseSearchResultsSchema = t.Object({
  hasOnlyMetaInfo: t.Boolean({
    example: false,
    description:
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
  }),
  object: t.String({
    minLength: 22,
    maxLength: 22,
    description: 'Name of the object',
    default: 'PACERCaseSearchResults',
  }),
  pacerContent: PACERCaseSearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export const PACERImportCaseResultsSchema = t.Union([
  t.Object({
    hasOnlyMetaInfo: t.Boolean({
      example: false,
      description:
        'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
    }),
    object: t.String({
      minLength: 22,
      maxLength: 22,
      description: 'Name of the object',
      default: 'PACERImportCaseResults',
    }),
    uniCourtContent: CaseSearchResultSchema,
  }),
  t.Null(),
])

export const PACERImportCaseSchema = t.Object({
  courtFee: t.Union([
    t.Number({
      example: 0.1,
      description:
        'Court Fee charged for the Find Case request. This is only applicable for Appeal Cases.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 15,
    maxLength: 15,
    description: 'Name of the object',
    default: 'PACERImportCase',
  }),
  pacerImportCaseResultsArray: t.Array(PACERImportCaseResultsSchema),
})

export const PACERPartySearchContentSchema = t.Object({
  object: t.String({
    minLength: 23,
    maxLength: 23,
    description: 'Name of the object',
    default: 'PACERPartySearchContent',
  }),
  pclCaseId: t.Integer({
    maximum: 9007199254740991,
    example: 12569,
    description: 'Sequentially generated number that identifies the case.',
  }),
  pclCaseNumber: t.Integer({
    maximum: 9007199254740991,
    example: 96,
    description: 'The sequence number of the case.',
  }),
  pclCaseNumberFull: t.Union([
    t.String({ maxLength: 50, example: '1:2002cv00096', description: 'Case Number.' }),
    t.Null(),
  ]),
  pclCaseOffice: t.Union([
    t.String({
      maxLength: 2,
      example: '1',
      description: 'The divisional office in which the case was filed.',
    }),
    t.Null(),
  ]),
  pclCaseTitle: t.Union([
    t.String({
      maxLength: 255,
      example: 'James Kelly v. Maria Poole',
      description: 'Title of the case.',
    }),
    t.Null(),
  ]),
  pclCaseType: t.Union([
    t.String({
      maxLength: 6,
      example: 'cv',
      description: 'Code that identifies the type of case.',
    }),
    t.Null(),
  ]),
  pclCaseYear: t.Integer({
    maximum: 9007199254740991,
    example: 2002,
    description: 'The year in which the case falls. Could be two or four digit.',
  }),
  pclCourtCase: PACERCaseSearchContentSchema,
  pclCourtId: t.Union([
    t.String({
      maxLength: 6,
      example: 'jpmldc',
      description:
        'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    }),
    t.Null(),
  ]),
  pclDateFiled: t.Union([
    t.String({ maxLength: 10, example: '2002-08-15', description: 'Filing date of the case.' }),
    t.Null(),
  ]),
  pclFirstName: t.Union([
    t.String({
      maxLength: 255,
      example: 'William',
      description: 'This parameter represents the first name of the case when it is present',
    }),
    t.Null(),
  ]),
  pclGeneration: t.Union([
    t.String({
      maxLength: 50,
      example: 'jr',
      description: 'This parameter represents the generation of the case when it is present',
    }),
    t.Null(),
  ]),
  pclJurisdictionType: t.UnionEnum(
    ['Appellate', 'Bankruptcy', 'Criminal', 'Civil', 'Multi-district Litigation'],
    {
      example: 'Appellate',
      description:
        'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
      default: undefined,
    },
  ),
  pclLastName: t.Union([
    t.String({
      maxLength: 255,
      example: 'Smith',
      description: 'This parameter represents the last name of the case when it is present',
    }),
    t.Null(),
  ]),
  pclMiddleName: t.Union([
    t.String({
      maxLength: 255,
      example: 'Steven',
      description: 'This parameter represents the middle name of the case when it is present',
    }),
    t.Null(),
  ]),
  pclPartyRole: t.Union([
    t.String({
      maxLength: 50,
      example: 'dft',
      description: 'This parameter represents the party role of the case when it is present',
    }),
    t.Null(),
  ]),
  pclPartyType: t.Union([
    t.String({
      maxLength: 50,
      example: 'pty',
      description: 'This parameter represents the party type of the case when it is present',
    }),
    t.Null(),
  ]),
})

export const PACERPartySearchResultsSchema = t.Object({
  hasOnlyMetaInfo: t.Boolean({
    example: false,
    description:
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
  }),
  object: t.String({
    minLength: 23,
    maxLength: 23,
    description: 'Name of the object',
    default: 'PACERPartySearchResults',
  }),
  pacerContent: PACERPartySearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export const PACERSearchPageInfoSchema = t.Object({
  first: t.Boolean({
    example: true,
    description: 'Indicates if the current page is the first page.',
  }),
  last: t.Boolean({
    example: true,
    description: 'Indicates if the current page is the last page.',
  }),
  number: t.Integer({ maximum: 9007199254740991, example: 2, description: 'Current Page number.' }),
  numberOfElements: t.Integer({
    maximum: 9007199254740991,
    example: 54,
    description: 'Number of records returned.',
  }),
  object: t.String({
    minLength: 19,
    maxLength: 19,
    description: 'Name of the object',
    default: 'PACERSearchPageInfo',
  }),
  size: t.Integer({
    maximum: 9007199254740991,
    example: 54,
    description: 'Number of results obtained in a page..',
  }),
  totalElements: t.Integer({
    maximum: 9007199254740991,
    example: 487,
    description: 'Total number of records available',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total pages of data available.',
  }),
})

export const PACERSearchReceiptSchema = t.Object({
  billablePages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'No of pages that was billed for the given PACER search.',
  }),
  clientCode: t.Union([
    t.String({
      maxLength: 100,
      example: '964758',
      description: 'client code added if any was set.',
    }),
    t.Null(),
  ]),
  csoId: t.Union([
    t.Integer({ maximum: 9007199254740991, example: 4696152, description: 'PACER Account ID.' }),
    t.Null(),
  ]),
  description: t.Union([
    t.String({
      maxLength: 100,
      example: 'Multi-district Litigation Party Search',
      description: 'Description of the search made.',
    }),
    t.Null(),
  ]),
  firmId: t.Union([
    t.String({ maxLength: 100, example: '964758', description: 'Firm ID.' }),
    t.Null(),
  ]),
  loginId: t.String({
    maxLength: 40,
    example: 'johnSmith',
    description: 'ID which is used for PACER login.',
  }),
  object: t.String({
    minLength: 18,
    maxLength: 18,
    description: 'Name of the object',
    default: 'PACERSearchReceipt',
  }),
  reportId: t.Union([
    t.String({
      maxLength: 100,
      example: '32d75b38-76c4-4f85-a1be-df742c578bec',
      description: 'Report ID for the search made.',
    }),
    t.Null(),
  ]),
  search: t.Union([
    t.String({
      maxLength: 255,
      example: 'All Courts; Name Smith, William; Jurisdiction MDL; Page: 1',
      description: 'Details of the search made for this request.',
    }),
    t.Null(),
  ]),
  searchFee: t.String({
    minLength: 3,
    maxLength: 5,
    example: '.10',
    description: 'PACER Search Fee.',
  }),
  transactionDate: t.Date({
    example: '2022-09-04T21:33:21-05:00',
    description: 'Date when the transaction was made at the pacer court site.',
  }),
})

export const PCLCaseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      maxLength: 255,
      example:
        'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
      description: 'Link to next page of the PCL Search Results.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 7,
    maxLength: 7,
    description: 'Name of the object',
    default: 'PCLCase',
  }),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: t.Array(PACERCaseSearchResultsSchema),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 125,
    description: 'Total number of records available for this Search.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description: 'Total number of pages to obtain all the objects the current PCL Search.',
  }),
})

export const PCLPartySchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      maxLength: 255,
      example:
        'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
      description: 'Link to next page of the PCL Search Results.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 8,
    maxLength: 8,
    description: 'Name of the object',
    default: 'PCLParty',
  }),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: t.Array(PACERPartySearchResultsSchema),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 125,
    description: 'Total number of records available for this Search.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description: 'Total number of pages to obtain all the objects the current PCL Search.',
  }),
})

export const PacerCredentialSchema = t.Object({
  defaultPacerClientCode: t.Union([
    t.String({
      minLength: 0,
      maxLength: 32,
      example: 'Test UniCourt API',
      description: 'Pacer Client Code.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 15,
    maxLength: 15,
    example: 'PacerCredential',
    description: 'Name of the object.',
    default: 'PacerCredential',
  }),
  pacerUserId: t.String({
    minLength: 6,
    maxLength: 40,
    example: 'URKYwer3tyh5r56gq2',
    description: 'Pacer User Id.',
  }),
})

export const PacerCredentialListResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 27,
    maxLength: 27,
    example: 'PacerCredentialListResponse',
    description: 'Name of the object.',
    default: 'PacerCredentialListResponse',
  }),
  pacerCredentialArray: t.Array(PacerCredentialSchema, {
    minItems: 0,
    maxItems: 100,
    description: 'Array of pacer credentials.',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Current page number.',
  }),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 1024,
      example: null,
      description: 'Link for the previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pacer credentials available.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages available.',
  }),
})

export const PacerCredentialRequestSchema = t.Object({
  defaultPacerClientCode: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 32,
        example: 'Test UniCourt API',
        description: 'Pacer Client Code.',
      }),
      t.Null(),
    ]),
  ),
  pacerUserId: t.String({
    minLength: 6,
    maxLength: 40,
    example: 'URKYwer3tyh5r56gq2',
    description: 'Pacer User Id.',
  }),
  password: t.String({
    minLength: 8,
    maxLength: 45,
    example: 'your password',
    description: 'Password.',
  }),
})

export const PartyRoleGroupResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2147,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 22,
    maxLength: 22,
    example: 'PartyRoleGroupResponse',
    default: 'PartyRoleGroupResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  partyRoleGroupArray: t.Array(PartyRoleGroupSchema),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2146,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const PartyRoleResponseSchema = t.Object({
  nextPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2142,
      example: null,
      description: 'Link to next page.',
    }),
    t.Null(),
  ]),
  object: t.String({
    minLength: 17,
    maxLength: 17,
    example: 'PartyRoleResponse',
    default: 'PartyRoleResponse',
  }),
  pageNumber: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Page number for which results where obtained.',
  }),
  partyRoleArray: t.Array(PartyRoleSchema),
  previousPageAPI: t.Union([
    t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2141,
      example: null,
      description: 'Link to previous page.',
    }),
    t.Null(),
  ]),
  totalCount: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of matches found.',
  }),
  totalPages: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description: 'Total number of pages to obtain all the objects.',
  }),
})

export const SuccessSchema = t.Object(
  {
    message: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'A message indicating that the request was successful.',
    }),
    object: t.String({ minLength: 7, maxLength: 7, example: 'Success', default: 'Success' }),
  },
  {
    title: 'Success',
    description: 'Success object contains its message related to the API request.',
  },
)
