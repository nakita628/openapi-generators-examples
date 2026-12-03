import { Type, type Static } from 'typebox'

export const AcceptedPaymentV3Schema = Type.Object(
  {
    amount: Type.Integer({
      description: 'The amount of the payment in minor units',
      examples: [10000],
    }),
    currencyType: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    paymentMemo: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 40,
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['INV00112'],
      }),
    ),
    paymentMetadata: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 512,
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      }),
    ),
    payorPaymentId: Type.String({
      minLength: 0,
      maxLength: 40,
      description: 'A reference identifier for the payor for the given payee payment',
      examples: ['123211321ABSD'],
    }),
    railsId: Type.String({
      description: 'Indicates the 3rd party system involved in making this payment',
      examples: ['SVB'],
    }),
    remoteId: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Your identifier for the payee',
      examples: ['remoteId1234'],
    }),
    remoteSystemId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
        examples: ['OB012'],
      }),
    ),
    sourceAccountName: Type.String({
      description: 'The identifier of the source account to debit the payment from',
      examples: ['Chase Bank Account'],
    }),
  },
  {
    ref: 'AcceptedPaymentV3',
    examples: [
      {
        amount: 10000,
        currencyType: 'USD',
        paymentMemo: 'INV00112',
        paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
        payorPaymentId: '123211321ABSD',
        railsId: 'SVB',
        remoteId: 'remoteId1234',
        remoteSystemId: 'OB012',
        sourceAccountName: 'Chase Bank Account',
      },
    ],
  },
)

export type AcceptedPaymentV3 = Static<typeof AcceptedPaymentV3Schema>

export const MFATypeSchema = Type.Union([
  Type.Union([Type.Literal('SMS'), Type.Literal('YUBIKEY'), Type.Literal('TOTP')], {
    ref: 'MFAType',
    description: 'The type of the MFA device',
    examples: ['TOTP'],
  }),
  Type.Null(),
])

export type MFAType = Static<typeof MFATypeSchema>

export const MFADetailsSchema = Type.Object(
  {
    mfa_type: Type.Optional(MFATypeSchema),
    verified: Type.Optional(
      Type.Boolean({
        description: 'true if the user has used the MFA device for login',
        examples: [true],
      }),
    ),
  },
  { ref: 'MFADetails', examples: [{ mfa_type: 'TOTP', verified: true }] },
)

export type MFADetails = Static<typeof MFADetailsSchema>

export const UserType2Schema = Type.Union(
  [Type.Literal('BACKOFFICE'), Type.Literal('PAYOR'), Type.Literal('PAYEE')],
  { ref: 'UserType_2', examples: ['PAYOR'] },
)

export type UserType2 = Static<typeof UserType2Schema>

export const UserInfoSchema = Type.Object(
  {
    mfa_details: Type.Optional(MFADetailsSchema),
    userType: Type.Optional(UserType2Schema),
    user_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'the id of the user',
        examples: ['39976ee5-dc4c-4b21-a966-a04fa71ef9e1'],
      }),
    ),
  },
  {
    ref: 'UserInfo',
    examples: [
      {
        mfa_details: { mfa_type: 'TOTP', verified: true },
        userType: 'PAYOR',
        user_id: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
      },
    ],
  },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AccessTokenResponseSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description: 'Bearer token used in headers to access secure endpoints\n',
        examples: ['9b58410b-e1b7-4f90-bebb-7e09c5427020'],
      }),
    ),
    entityIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If the user is a payee then the payeeId<P>\nIf the user is a payor then the payorId\n',
        examples: [['ed89eaa0-4450-4916-a4ff-62a328d60bd6']],
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'The lifetime in seconds of the access token',
        examples: [1800],
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description: 'can be used to obtain a new access token',
        examples: ['c3d0f771-0997-4814-84e3-09690208545a'],
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description: 'the scope of the access token',
        examples: ['https://api.velopayments.com/scopes/auth/users'],
      }),
    ),
    token_type: Type.Optional(
      Type.String({
        description: 'the type of the token',
        examples: ['bearer'],
        default: 'bearer',
      }),
    ),
    user_info: Type.Optional(UserInfoSchema),
  },
  {
    ref: 'AccessTokenResponse',
    examples: [
      {
        access_token: '9b58410b-e1b7-4f90-bebb-7e09c5427020',
        entityIds: ['ed89eaa0-4450-4916-a4ff-62a328d60bd6'],
        expires_in: 1800,
        refresh_token: 'c3d0f771-0997-4814-84e3-09690208545a',
        scope: 'https://api.velopayments.com/scopes/auth/users',
        token_type: 'bearer',
        user_info: {
          mfa_details: { mfa_type: 'TOTP', verified: true },
          userType: 'PAYOR',
          user_id: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
        },
      },
    ],
  },
)

export type AccessTokenResponse = Static<typeof AccessTokenResponseSchema>

export const AccessTokenValidationRequestSchema = Type.Object(
  {
    otp: Type.String({
      minLength: 6,
      maxLength: 64,
      description: 'an OTP either sent via sms or generated by a registered MFA device',
      examples: ['123456'],
    }),
  },
  { ref: 'AccessTokenValidationRequest', examples: [{ otp: '123456' }] },
)

export type AccessTokenValidationRequest = Static<typeof AccessTokenValidationRequestSchema>

export const AllocationTypeSchema = Type.String({
  ref: 'AllocationType',
  description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
})

export type AllocationType = Static<typeof AllocationTypeSchema>

export const AuthResponseSchema = Type.Object(
  {
    access_token: Type.String({ examples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] }),
    entityIds: Type.Optional(Type.Array(Type.String())),
    expires_in: Type.Optional(Type.Number({ examples: [1799] })),
    refresh_token: Type.Optional(Type.String({ examples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] })),
    scope: Type.Optional(Type.String({ examples: ['example_scope'] })),
    token_type: Type.String({ examples: ['bearer'] }),
  },
  {
    ref: 'AuthResponse',
    examples: [
      {
        access_token: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk',
        entityIds: ['entityIds', 'entityIds'],
        expires_in: 1799,
        refresh_token: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk',
        scope: 'example_scope',
        token_type: 'bearer',
      },
    ],
  },
)

export type AuthResponse = Static<typeof AuthResponseSchema>

export const AutoTopUpConfigV2Schema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
      examples: [true],
    }),
    minBalance: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
    targetBalance: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
          examples: [300000],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AutoTopUpConfigV2',
    examples: [{ enabled: true, minBalance: 10000, targetBalance: 300000 }],
  },
)

export type AutoTopUpConfigV2 = Static<typeof AutoTopUpConfigV2Schema>

export const AutoTopUpConfigV3Schema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
      examples: [true],
    }),
    fundingAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Id of funding account from which to pull funds when auto top-up is triggered.  Note - if this is not set then auto top-up is effectively disabled.',
        examples: ['640ab1bd-8a6a-4603-a83a-1edbc3ed5689'],
      }),
    ),
    minBalance: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
          examples: [10000],
        }),
        Type.Null(),
      ]),
    ),
    targetBalance: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
          examples: [300000],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AutoTopUpConfigV3',
    examples: [
      {
        enabled: true,
        fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
        minBalance: 10000,
        targetBalance: 300000,
      },
    ],
  },
)

export type AutoTopUpConfigV3 = Static<typeof AutoTopUpConfigV3Schema>

export const CategorySchema = Type.Union(
  [Type.Literal('payment'), Type.Literal('payee'), Type.Literal('debit')],
  {
    ref: 'Category',
    description: 'The notification category.  One of "payment", "payee", "debit".',
  },
)

export type Category = Static<typeof CategorySchema>

export const ChallengeV3Schema = Type.Object(
  {
    description: Type.String({ minLength: 1, maxLength: 255, examples: ['challenge description'] }),
    value: Type.String({ minLength: 3, maxLength: 20, examples: ['challenge test'] }),
  },
  {
    ref: 'ChallengeV3',
    examples: [{ description: 'challenge description', value: 'challenge test' }],
  },
)

export type ChallengeV3 = Static<typeof ChallengeV3Schema>

export const ChallengeV4Schema = Type.Object(
  {
    description: Type.String({ minLength: 1, maxLength: 255, examples: ['challenge description'] }),
    value: Type.String({
      minLength: 3,
      maxLength: 20,
      description: 'The value that the user will be asked to verify when they onboard',
      examples: ['11984567'],
    }),
  },
  {
    ref: 'ChallengeV4',
    description:
      '<p>Used to override the default challenge presented to the payee when they onboard</p>\n<p>Not used after the payee has onboarded</p>\n',
    examples: [{ description: 'challenge description', value: '11984567' }],
  },
)

export type ChallengeV4 = Static<typeof ChallengeV4Schema>

export const CompanyV3Schema = Type.Union([
  Type.Object(
    {
      name: Type.String({ minLength: 3, maxLength: 40, examples: ['ABC Group Plc'] }),
      operatingName: Type.Optional(
        Type.Union([
          Type.String({ minLength: 1, maxLength: 100, examples: ['ABC Co'] }),
          Type.Null(),
        ]),
      ),
      taxId: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 6,
            maxLength: 30,
            description: 'Company Tax Id must be between 6 and 30 characters long',
            examples: ['123123123'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'CompanyV3',
      examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }],
    },
  ),
  Type.Null(),
])

export type CompanyV3 = Static<typeof CompanyV3Schema>

export const CompanyV4Schema = Type.Union([
  Type.Object(
    {
      name: Type.String({ minLength: 3, maxLength: 40, examples: ['ABC Group Plc'] }),
      operatingName: Type.Optional(
        Type.Union([
          Type.String({ minLength: 1, maxLength: 100, examples: ['ABC Co'] }),
          Type.Null(),
        ]),
      ),
      taxId: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 6,
            maxLength: 30,
            description: 'Company Tax Id must be between 6 and 30 characters long',
            examples: ['123123123'],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'CompanyV4',
      examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }],
    },
  ),
  Type.Null(),
])

export type CompanyV4 = Static<typeof CompanyV4Schema>

export const CreateFundingAccountRequestV2Schema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 22,
        description: 'Required if type is either FBO or PRIVATE',
      }),
    ),
    accountNumber: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 17,
        description: 'Required if type is either FBO or PRIVATE',
      }),
    ),
    currency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO 4217 currency code, Required if type is either WUBS_DECOUPLED or PRIVATE',
        examples: ['USD'],
      }),
    ),
    name: Type.String({ minLength: 3, maxLength: 30 }),
    payorId: Type.String({ format: 'uuid' }),
    routingNumber: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 9,
        description: 'Required if type is either FBO or PRIVATE',
      }),
    ),
    type: Type.Union([
      Type.Literal('FBO'),
      Type.Literal('WUBS_DECOUPLED'),
      Type.Literal('PRIVATE'),
    ]),
  },
  {
    ref: 'CreateFundingAccountRequestV2',
    examples: [
      {
        accountName: 'accountName',
        accountNumber: 'accountNumber',
        currency: 'USD',
        name: 'name',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        routingNumber: 'routingNumber',
        type: 'FBO',
      },
    ],
  },
)

export type CreateFundingAccountRequestV2 = Static<typeof CreateFundingAccountRequestV2Schema>

export const CreateIndividualV3NameSchema = Type.Object(
  {
    firstName: Type.String({ minLength: 1, maxLength: 40, examples: ['Bob'] }),
    lastName: Type.String({ minLength: 1, maxLength: 40, examples: ['Smith'] }),
    otherNames: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['H'] })),
    title: Type.Optional(Type.String({ minLength: 1, maxLength: 10, examples: ['Mr'] })),
  },
  {
    ref: 'CreateIndividualV3_name',
    examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }],
  },
)

export type CreateIndividualV3Name = Static<typeof CreateIndividualV3NameSchema>

export const CreateIndividualV3Schema = Type.Object(
  {
    dateOfBirth: Type.String({
      format: 'date',
      description: 'Must not be date in future. Example - 1970-05-20',
      examples: ['1970-05-20'],
    }),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: Type.Optional(
      Type.String({ minLength: 6, maxLength: 30, examples: ['SA211123K'] }),
    ),
  },
  {
    ref: 'CreateIndividualV3',
    examples: [
      {
        dateOfBirth: '1970-05-20T00:00:00.000+0000',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
        nationalIdentification: 'SA211123K',
      },
    ],
  },
)

export type CreateIndividualV3 = Static<typeof CreateIndividualV3Schema>

export const CreateIndividualV4Schema = Type.Object(
  {
    dateOfBirth: Type.String({
      format: 'date',
      description: 'Must not be date in future. Example - 1970-05-20',
      examples: ['1970-05-20'],
    }),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: Type.Optional(
      Type.String({ minLength: 6, maxLength: 30, examples: ['SA211123K'] }),
    ),
  },
  {
    ref: 'CreateIndividualV4',
    examples: [
      {
        dateOfBirth: '1970-05-20T00:00:00.000+0000',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
        nationalIdentification: 'SA211123K',
      },
    ],
  },
)

export type CreateIndividualV4 = Static<typeof CreateIndividualV4Schema>

export const CreatePayeeAddressV3Schema = Type.Object(
  {
    city: Type.String({ minLength: 2, maxLength: 50, examples: ['Key West'] }),
    country: Type.String({
      minLength: 2,
      maxLength: 2,
      description: '2 letter ISO 3166-1 country code',
      examples: ['US'],
    }),
    countyOrProvince: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 50, examples: ['FL'] }), Type.Null()]),
    ),
    line1: Type.String({ minLength: 1, maxLength: 100, examples: ['500 Duval St'] }),
    line2: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()])),
    zipOrPostcode: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 60, examples: ['33945'] }), Type.Null()]),
    ),
  },
  {
    ref: 'CreatePayeeAddressV3',
    examples: [
      {
        city: 'Key West',
        country: 'US',
        countyOrProvince: 'FL',
        line1: '500 Duval St',
        line2: 'line2',
        line3: 'line3',
        line4: 'line4',
        zipOrPostcode: '33945',
      },
    ],
  },
)

export type CreatePayeeAddressV3 = Static<typeof CreatePayeeAddressV3Schema>

export const CreatePayeeAddressV4Schema = Type.Object(
  {
    city: Type.String({ minLength: 2, maxLength: 50, examples: ['Key West'] }),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
    countyOrProvince: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 50, examples: ['FL'] }), Type.Null()]),
    ),
    line1: Type.String({ minLength: 1, maxLength: 100, examples: ['500 Duval St'] }),
    line2: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 100 }), Type.Null()])),
    zipOrPostcode: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 60, examples: ['33945'] }), Type.Null()]),
    ),
  },
  {
    ref: 'CreatePayeeAddressV4',
    examples: [
      {
        city: 'Key West',
        country: 'US',
        countyOrProvince: 'FL',
        line1: '500 Duval St',
        line2: 'line2',
        line3: 'line3',
        line4: 'line4',
        zipOrPostcode: '33945',
      },
    ],
  },
)

export type CreatePayeeAddressV4 = Static<typeof CreatePayeeAddressV4Schema>

export const CreatePaymentChannelV3Schema = Type.Object(
  {
    accountName: Type.String({ examples: ['My account'] }),
    accountNumber: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 17,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXXX5678'],
      }),
    ),
    countryCode: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    iban: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 15,
        maxLength: 34,
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
        examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
      }),
    ),
    paymentChannelName: Type.Optional(Type.String({ examples: ['My Payment Channel'] })),
    routingNumber: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXX6789'],
      }),
    ),
  },
  {
    ref: 'CreatePaymentChannelV3',
    examples: [
      {
        accountName: 'My account',
        accountNumber: 'XXXXXX5678',
        countryCode: 'US',
        currency: 'USD',
        iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
        paymentChannelName: 'My Payment Channel',
        routingNumber: 'XXXXX6789',
      },
    ],
  },
)

export type CreatePaymentChannelV3 = Static<typeof CreatePaymentChannelV3Schema>

export const PayableIssueV3Schema = Type.Object(
  {
    code: Type.String({ examples: ['3'] }),
    message: Type.String({ examples: ['payee-disabled'] }),
  },
  {
    ref: 'PayableIssueV3',
    description: 'payable issues for the payee and payor combination',
    examples: [{ code: '3', message: 'payee-disabled' }],
  },
)

export type PayableIssueV3 = Static<typeof PayableIssueV3Schema>

export const PayeePayorRefV3Schema = Type.Object(
  {
    invitationStatus: Type.Optional(Type.String()),
    invitationStatusTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the invitation status is updated',
          examples: ['2019-01-20T09:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    payableIssues: Type.Optional(
      Type.Array(PayableIssueV3Schema, {
        description:
          'Indicates any conditions which prevent the payee from being payable for this payor',
      }),
    ),
    payableStatus: Type.Optional(
      Type.Boolean({ description: 'Indicates if the payee is payable for this payor' }),
    ),
    paymentChannelId: Type.Optional(
      Type.String({ format: 'uuid', examples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'] }),
    ),
    payorId: Type.Optional(
      Type.String({ format: 'uuid', examples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'] }),
    ),
    remoteId: Type.Optional(Type.String({ examples: ['uniqueIdForRemoteEntity'] })),
  },
  {
    ref: 'PayeePayorRefV3',
    examples: [
      {
        invitationStatus: 'invitationStatus',
        invitationStatusTimestamp: '2019-01-20T09:00:00Z',
        payableIssues: [
          { code: '3', message: 'payee-disabled' },
          { code: '3', message: 'payee-disabled' },
        ],
        payableStatus: true,
        paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
        payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
        remoteId: 'uniqueIdForRemoteEntity',
      },
    ],
  },
)

export type PayeePayorRefV3 = Static<typeof PayeePayorRefV3Schema>

export const CreatePayeeV3Schema = Type.Object(
  {
    address: CreatePayeeAddressV3Schema,
    challenge: Type.Optional(ChallengeV3Schema),
    company: Type.Optional(CompanyV3Schema),
    email: Type.String({
      format: 'email',
      minLength: 3,
      maxLength: 255,
      examples: ['bob@example.com'],
    }),
    individual: Type.Optional(CreateIndividualV3Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    paymentChannel: Type.Optional(CreatePaymentChannelV3Schema),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV3Schema, { readOnly: true }), Type.Null()]),
    ),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['Remote ID'] }),
    type: Type.String({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  },
  {
    ref: 'CreatePayeeV3',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        challenge: { description: 'challenge description', value: 'challenge test' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        email: 'bob@example.com',
        individual: {
          dateOfBirth: '1970-05-20T00:00:00.000+0000',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
          nationalIdentification: 'SA211123K',
        },
        language: 'en-US',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        paymentChannel: {
          accountName: 'My account',
          accountNumber: 'XXXXXX5678',
          countryCode: 'US',
          currency: 'USD',
          iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
          paymentChannelName: 'My Payment Channel',
          routingNumber: 'XXXXX6789',
        },
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        remoteId: 'Remote ID',
        type: 'type',
      },
    ],
  },
)

export type CreatePayeeV3 = Static<typeof CreatePayeeV3Schema>

export const CreatePaymentChannelV4Schema = Type.Object(
  {
    accountName: Type.String({ examples: ['My account'] }),
    accountNumber: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 17,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXXX5678'],
      }),
    ),
    countryCode: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    iban: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 15,
        maxLength: 34,
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
        examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
      }),
    ),
    paymentChannelName: Type.Optional(Type.String({ examples: ['My Payment Channel'] })),
    routingNumber: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXX6789'],
      }),
    ),
  },
  {
    ref: 'CreatePaymentChannelV4',
    examples: [
      {
        accountName: 'My account',
        accountNumber: 'XXXXXX5678',
        countryCode: 'US',
        currency: 'USD',
        iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
        paymentChannelName: 'My Payment Channel',
        routingNumber: 'XXXXX6789',
      },
    ],
  },
)

export type CreatePaymentChannelV4 = Static<typeof CreatePaymentChannelV4Schema>

export const PayeeTypeEnumSchema = Type.Union(
  [Type.Literal('Individual'), Type.Literal('Company')],
  { ref: 'PayeeTypeEnum', description: 'The type of the payee' },
)

export type PayeeTypeEnum = Static<typeof PayeeTypeEnumSchema>

export const CreatePayeeV4Schema = Type.Object(
  {
    address: CreatePayeeAddressV4Schema,
    challenge: Type.Optional(ChallengeV4Schema),
    company: Type.Optional(CompanyV4Schema),
    email: Type.String({
      format: 'email',
      minLength: 3,
      maxLength: 255,
      examples: ['bob@example.com'],
    }),
    individual: Type.Optional(CreateIndividualV4Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    paymentChannel: Type.Optional(CreatePaymentChannelV4Schema),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['Remote ID'] }),
    type: PayeeTypeEnumSchema,
  },
  {
    ref: 'CreatePayeeV4',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        challenge: { description: 'challenge description', value: '11984567' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        email: 'bob@example.com',
        individual: {
          dateOfBirth: '1970-05-20T00:00:00.000+0000',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
          nationalIdentification: 'SA211123K',
        },
        language: 'en-US',
        paymentChannel: {
          accountName: 'My account',
          accountNumber: 'XXXXXX5678',
          countryCode: 'US',
          currency: 'USD',
          iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
          paymentChannelName: 'My Payment Channel',
          routingNumber: 'XXXXX6789',
        },
        remoteId: 'Remote ID',
      },
    ],
  },
)

export type CreatePayeeV4 = Static<typeof CreatePayeeV4Schema>

export const CreatePayeesCSVRequestV3Schema = Type.Object(
  {
    addressCity: Type.String({ minLength: 2, maxLength: 50, examples: ['Key West'] }),
    addressCountry: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
    addressCountyOrProvince: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, examples: ['FL'] }),
    ),
    addressLine1: Type.String({ minLength: 2, maxLength: 100, examples: ['500 Duval St'] }),
    addressLine2: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    addressLine3: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    addressLine4: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    addressZipOrPostcode: Type.String({ minLength: 1, maxLength: 60, examples: ['33945'] }),
    challengeDescription: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, examples: ['challenge description'] }),
    ),
    challengeValue: Type.Optional(
      Type.String({ minLength: 3, maxLength: 20, examples: ['challenge value'] }),
    ),
    companyEIN: Type.Optional(
      Type.String({ minLength: 6, maxLength: 30, examples: ['123456789'] }),
    ),
    companyName: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['ABC Ltd'] })),
    companyOperatingName: Type.Optional(
      Type.String({ minLength: 1, maxLength: 100, examples: ['ABC'] }),
    ),
    email: Type.String({
      format: 'email',
      minLength: 3,
      maxLength: 255,
      examples: ['bob@example.com'],
    }),
    individualDateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Must not be date in future. Example - 1970-05-20',
        examples: ['1985-01-01'],
      }),
    ),
    individualFirstName: Type.Optional(Type.String({ minLength: 1, maxLength: 40 })),
    individualLastName: Type.Optional(
      Type.String({ minLength: 1, maxLength: 40, examples: ['Smith'] }),
    ),
    individualNationalIdentification: Type.Optional(
      Type.String({ minLength: 6, maxLength: 30, examples: ['AB123456C'] }),
    ),
    individualOtherNames: Type.Optional(
      Type.String({ minLength: 1, maxLength: 40, examples: ['Bob'] }),
    ),
    individualTitle: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['Mr'] })),
    payeeLanguage: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    paymentChannelAccountName: Type.Optional(Type.String({ examples: ['My Account'] })),
    paymentChannelAccountNumber: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 17,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXXX5678'],
      }),
    ),
    paymentChannelCountryCode: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    paymentChannelCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, examples: ['USD'] }),
    ),
    paymentChannelIban: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 15,
        maxLength: 34,
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
        examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
      }),
    ),
    paymentChannelRoutingNumber: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXX6789'],
      }),
    ),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['remoteId123'] }),
    type: PayeeTypeEnumSchema,
  },
  { ref: 'CreatePayeesCSVRequestV3' },
)

export type CreatePayeesCSVRequestV3 = Static<typeof CreatePayeesCSVRequestV3Schema>

export const CreatePayeesCSVRequestV4Schema = Type.Object(
  {
    addressCity: Type.String({ minLength: 2, maxLength: 50, examples: ['Key West'] }),
    addressCountry: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
    addressCountyOrProvince: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, examples: ['FL'] }),
    ),
    addressLine1: Type.String({ minLength: 2, maxLength: 100, examples: ['500 Duval St'] }),
    addressLine2: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    addressLine3: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    addressLine4: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    addressZipOrPostcode: Type.String({ minLength: 1, maxLength: 60, examples: ['33945'] }),
    challengeDescription: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, examples: ['challenge description'] }),
    ),
    challengeValue: Type.Optional(
      Type.String({ minLength: 3, maxLength: 20, examples: ['challenge value'] }),
    ),
    companyEIN: Type.Optional(
      Type.String({ minLength: 6, maxLength: 30, examples: ['123456789'] }),
    ),
    companyName: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['ABC Ltd'] })),
    companyOperatingName: Type.Optional(
      Type.String({ minLength: 1, maxLength: 100, examples: ['ABC'] }),
    ),
    email: Type.String({
      format: 'email',
      minLength: 3,
      maxLength: 255,
      examples: ['bob@example.com'],
    }),
    individualDateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Must not be date in future. Example - 1970-05-20',
        examples: ['1985-01-01'],
      }),
    ),
    individualFirstName: Type.Optional(Type.String({ minLength: 1, maxLength: 40 })),
    individualLastName: Type.Optional(
      Type.String({ minLength: 1, maxLength: 40, examples: ['Smith'] }),
    ),
    individualNationalIdentification: Type.Optional(
      Type.String({ minLength: 6, maxLength: 30, examples: ['AB123456C'] }),
    ),
    individualOtherNames: Type.Optional(
      Type.String({ minLength: 1, maxLength: 40, examples: ['Bob'] }),
    ),
    individualTitle: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['Mr'] })),
    payeeLanguage: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    paymentChannelAccountName: Type.Optional(Type.String({ examples: ['My Account'] })),
    paymentChannelAccountNumber: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 17,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXXX5678'],
      }),
    ),
    paymentChannelCountryCode: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    paymentChannelCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, examples: ['USD'] }),
    ),
    paymentChannelIban: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 15,
        maxLength: 34,
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
        examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
      }),
    ),
    paymentChannelRoutingNumber: Type.Optional(
      Type.String({
        minLength: 9,
        maxLength: 9,
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXX6789'],
      }),
    ),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['remoteId123'] }),
    type: PayeeTypeEnumSchema,
  },
  { ref: 'CreatePayeesCSVRequestV4' },
)

export type CreatePayeesCSVRequestV4 = Static<typeof CreatePayeesCSVRequestV4Schema>

export const CreatePayeesCSVResponseV3RejectedCsvRowsSchema = Type.Object(
  {
    lineNumber: Type.Optional(Type.Integer({ examples: [3] })),
    message: Type.Optional(Type.String({ examples: ['rejected message 1'] })),
    rejectedContent: Type.Optional(Type.String({ examples: ['unable,to,process,csv,line'] })),
  },
  {
    ref: 'CreatePayeesCSVResponseV3_rejectedCsvRows',
    examples: [
      {
        lineNumber: 3,
        message: 'rejected message 1',
        rejectedContent: 'unable,to,process,csv,line',
      },
    ],
  },
)

export type CreatePayeesCSVResponseV3RejectedCsvRows = Static<
  typeof CreatePayeesCSVResponseV3RejectedCsvRowsSchema
>

export const CreatePayeesCSVResponseV3Schema = Type.Object(
  {
    batchId: Type.Optional(
      Type.String({ format: 'uuid', examples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'] }),
    ),
    rejectedCsvRows: Type.Optional(Type.Array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema)),
  },
  {
    ref: 'CreatePayeesCSVResponseV3',
    examples: [
      {
        batchId: 'cb6ff8c6-85e9-45a6-b7d9-d05305db67f3',
        rejectedCsvRows: [
          {
            lineNumber: 3,
            message: 'rejected message 1',
            rejectedContent: 'unable,to,process,csv,line',
          },
          {
            lineNumber: 3,
            message: 'rejected message 1',
            rejectedContent: 'unable,to,process,csv,line',
          },
        ],
      },
    ],
  },
)

export type CreatePayeesCSVResponseV3 = Static<typeof CreatePayeesCSVResponseV3Schema>

export const CreatePayeesCSVResponseV4Schema = Type.Object(
  {
    batchId: Type.Optional(
      Type.String({ format: 'uuid', examples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'] }),
    ),
    rejectedCsvRows: Type.Optional(Type.Array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema)),
  },
  {
    ref: 'CreatePayeesCSVResponseV4',
    examples: [
      {
        batchId: 'cb6ff8c6-85e9-45a6-b7d9-d05305db67f3',
        rejectedCsvRows: [
          {
            lineNumber: 3,
            message: 'rejected message 1',
            rejectedContent: 'unable,to,process,csv,line',
          },
          {
            lineNumber: 3,
            message: 'rejected message 1',
            rejectedContent: 'unable,to,process,csv,line',
          },
        ],
      },
    ],
  },
)

export type CreatePayeesCSVResponseV4 = Static<typeof CreatePayeesCSVResponseV4Schema>

export const CreatePayeesRequestV3Schema = Type.Object(
  {
    payees: Type.Array(CreatePayeeV3Schema),
    payorId: Type.String({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
  },
  {
    ref: 'CreatePayeesRequestV3',
    examples: [
      {
        payees: [
          {
            address: {
              city: 'Key West',
              country: 'US',
              countyOrProvince: 'FL',
              line1: '500 Duval St',
              line2: 'line2',
              line3: 'line3',
              line4: 'line4',
              zipOrPostcode: '33945',
            },
            challenge: { description: 'challenge description', value: 'challenge test' },
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
            email: 'bob@example.com',
            individual: {
              dateOfBirth: '1970-05-20T00:00:00.000+0000',
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
              nationalIdentification: 'SA211123K',
            },
            language: 'en-US',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
            paymentChannel: {
              accountName: 'My account',
              accountNumber: 'XXXXXX5678',
              countryCode: 'US',
              currency: 'USD',
              iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
              paymentChannelName: 'My Payment Channel',
              routingNumber: 'XXXXX6789',
            },
            payorRefs: [
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
            ],
            remoteId: 'Remote ID',
            type: 'type',
          },
          {
            address: {
              city: 'Key West',
              country: 'US',
              countyOrProvince: 'FL',
              line1: '500 Duval St',
              line2: 'line2',
              line3: 'line3',
              line4: 'line4',
              zipOrPostcode: '33945',
            },
            challenge: { description: 'challenge description', value: 'challenge test' },
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
            email: 'bob@example.com',
            individual: {
              dateOfBirth: '1970-05-20T00:00:00.000+0000',
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
              nationalIdentification: 'SA211123K',
            },
            language: 'en-US',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
            paymentChannel: {
              accountName: 'My account',
              accountNumber: 'XXXXXX5678',
              countryCode: 'US',
              currency: 'USD',
              iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
              paymentChannelName: 'My Payment Channel',
              routingNumber: 'XXXXX6789',
            },
            payorRefs: [
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
            ],
            remoteId: 'Remote ID',
            type: 'type',
          },
        ],
        payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e',
      },
    ],
  },
)

export type CreatePayeesRequestV3 = Static<typeof CreatePayeesRequestV3Schema>

export const CreatePayeesRequestV4Schema = Type.Object(
  {
    payees: Type.Array(CreatePayeeV4Schema),
    payorId: Type.String({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
  },
  {
    ref: 'CreatePayeesRequestV4',
    examples: [
      {
        payees: [
          {
            address: {
              city: 'Key West',
              country: 'US',
              countyOrProvince: 'FL',
              line1: '500 Duval St',
              line2: 'line2',
              line3: 'line3',
              line4: 'line4',
              zipOrPostcode: '33945',
            },
            challenge: { description: 'challenge description', value: '11984567' },
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
            email: 'bob@example.com',
            individual: {
              dateOfBirth: '1970-05-20T00:00:00.000+0000',
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
              nationalIdentification: 'SA211123K',
            },
            language: 'en-US',
            paymentChannel: {
              accountName: 'My account',
              accountNumber: 'XXXXXX5678',
              countryCode: 'US',
              currency: 'USD',
              iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
              paymentChannelName: 'My Payment Channel',
              routingNumber: 'XXXXX6789',
            },
            remoteId: 'Remote ID',
          },
          {
            address: {
              city: 'Key West',
              country: 'US',
              countyOrProvince: 'FL',
              line1: '500 Duval St',
              line2: 'line2',
              line3: 'line3',
              line4: 'line4',
              zipOrPostcode: '33945',
            },
            challenge: { description: 'challenge description', value: '11984567' },
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
            email: 'bob@example.com',
            individual: {
              dateOfBirth: '1970-05-20T00:00:00.000+0000',
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
              nationalIdentification: 'SA211123K',
            },
            language: 'en-US',
            paymentChannel: {
              accountName: 'My account',
              accountNumber: 'XXXXXX5678',
              countryCode: 'US',
              currency: 'USD',
              iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
              paymentChannelName: 'My Payment Channel',
              routingNumber: 'XXXXX6789',
            },
            remoteId: 'Remote ID',
          },
        ],
        payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e',
      },
    ],
  },
)

export type CreatePayeesRequestV4 = Static<typeof CreatePayeesRequestV4Schema>

export const CreatePayorLinkRequestSchema = Type.Object(
  {
    fromPayorId: Type.String({ format: 'uuid' }),
    linkType: Type.Literal('PARENT_OF'),
    toPayorId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'CreatePayorLinkRequest',
    examples: [
      {
        fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkType: 'PARENT_OF',
        toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type CreatePayorLinkRequest = Static<typeof CreatePayorLinkRequestSchema>

export const PaymentInstructionV3Schema = Type.Object(
  {
    amount: Type.Integer({
      minimum: 1,
      description:
        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
      examples: [1299],
    }),
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    paymentMemo: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 40,
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['my memo'],
      }),
    ),
    paymentMetadata: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 512,
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      }),
    ),
    payorPaymentId: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 40,
        description: 'A reference identifier for the payor for the given payee payment',
        examples: ['123211321ABSD'],
      }),
    ),
    remoteId: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Your identifier for the payee',
      examples: ['remoteId1234'],
    }),
    remoteSystemId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description:
          '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
      }),
    ),
    sourceAccountName: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Must match a valid source account name belonging to the payor',
      examples: ['MyAccountName'],
    }),
    transmissionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SAME_DAY_ACH'),
          Type.Literal('WIRE'),
          Type.Literal('ACH'),
          Type.Literal('LOCAL'),
          Type.Literal('SWIFT'),
        ],
        {
          description: 'Optionally choose a specific transmission method for the payment',
          examples: ['ACH'],
        },
      ),
    ),
  },
  {
    ref: 'PaymentInstructionV3',
    description: 'Instruction for creating a payment',
    examples: [
      {
        amount: 1299,
        currency: 'USD',
        paymentMemo: 'my memo',
        paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
        payorPaymentId: '123211321ABSD',
        remoteId: 'remoteId1234',
        remoteSystemId: 'remoteSystemId',
        sourceAccountName: 'MyAccountName',
        transmissionType: 'ACH',
      },
    ],
  },
)

export type PaymentInstructionV3 = Static<typeof PaymentInstructionV3Schema>

export const CreatePayoutRequestV3Schema = Type.Object(
  {
    payments: Type.Array(PaymentInstructionV3Schema, { minItems: 1, maxItems: 2000 }),
    payoutFromPayorId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          '<p>The id of the payor whose source account(s) will be debited</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
        examples: ['c4261044-13df-4a6c-b1d4-fa8be2b46f5a'],
      }),
    ),
    payoutMemo: Type.Optional(
      Type.String({
        maxLength: 40,
        description:
          '<p>Text applied to all payment memos unless specified explicitly on a payment</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['Monthly Payment'],
      }),
    ),
    payoutToPayorId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          '<p>The id of the payor whose payees will be paid</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
        examples: ['9afc6b39-de12-466a-a9ca-07c7a23b312d'],
      }),
    ),
  },
  {
    ref: 'CreatePayoutRequestV3',
    examples: [
      {
        payments: [
          {
            amount: 1299,
            currency: 'USD',
            paymentMemo: 'my memo',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            remoteId: 'remoteId1234',
            remoteSystemId: 'remoteSystemId',
            sourceAccountName: 'MyAccountName',
            transmissionType: 'ACH',
          },
          {
            amount: 1299,
            currency: 'USD',
            paymentMemo: 'my memo',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            remoteId: 'remoteId1234',
            remoteSystemId: 'remoteSystemId',
            sourceAccountName: 'MyAccountName',
            transmissionType: 'ACH',
          },
          {
            amount: 1299,
            currency: 'USD',
            paymentMemo: 'my memo',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            remoteId: 'remoteId1234',
            remoteSystemId: 'remoteSystemId',
            sourceAccountName: 'MyAccountName',
            transmissionType: 'ACH',
          },
          {
            amount: 1299,
            currency: 'USD',
            paymentMemo: 'my memo',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            remoteId: 'remoteId1234',
            remoteSystemId: 'remoteSystemId',
            sourceAccountName: 'MyAccountName',
            transmissionType: 'ACH',
          },
          {
            amount: 1299,
            currency: 'USD',
            paymentMemo: 'my memo',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            remoteId: 'remoteId1234',
            remoteSystemId: 'remoteSystemId',
            sourceAccountName: 'MyAccountName',
            transmissionType: 'ACH',
          },
        ],
        payoutFromPayorId: 'c4261044-13df-4a6c-b1d4-fa8be2b46f5a',
        payoutMemo: 'Monthly Payment',
        payoutToPayorId: '9afc6b39-de12-466a-a9ca-07c7a23b312d',
      },
    ],
  },
)

export type CreatePayoutRequestV3 = Static<typeof CreatePayoutRequestV3Schema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    authorizationHeader: Type.Optional(
      Type.String({
        pattern: '.*',
        minLength: 4,
        maxLength: 1000,
        description: 'the authorization header to include with the notification.',
      }),
    ),
    categories: Type.Optional(
      Type.Array(CategorySchema, { description: 'the categories to enable.' }),
    ),
    enabled: Type.Boolean({ description: 'whether the webhook is enabled.' }),
    payorId: Type.String({ format: 'uuid' }),
    webhookUrl: Type.String({
      minLength: 6,
      maxLength: 2000,
      description: 'the webhook URL to use.',
    }),
  },
  {
    ref: 'CreateWebhookRequest',
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookUrl: 'webhookUrl',
      },
    ],
  },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const SourceEventSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'ISO8601 timestamp indicating when the source event was created',
      examples: ['2020-06-18T15:09:42Z'],
    }),
    eventId: Type.String({
      format: 'uuid',
      description: 'UUID id of the source event in the Velo platform',
      examples: ['270ab907-27ec-4b83-8028-0ff432bbdec4'],
    }),
    sourceType: Type.String({
      description:
        'OA3 Schema type name for the source info which is used as the discriminator value to ensure that data binding works correctly',
      examples: ['payment_status_changed'],
    }),
  },
  { ref: 'SourceEvent', description: 'Base type for each source event payload' },
)

export type SourceEvent = Static<typeof SourceEventSchema>

export const DebitEventAllOfSchema = Type.Object(
  {
    debitTransactionId: Type.String({
      format: 'uuid',
      description: 'ID of this debit transaction within the Velo platform',
      examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
    }),
  },
  { ref: 'DebitEvent_allOf' },
)

export type DebitEventAllOf = Static<typeof DebitEventAllOfSchema>

export const DebitEventSchema = Type.Intersect([SourceEventSchema, DebitEventAllOfSchema], {
  ref: 'DebitEvent',
  description: 'Base type for all Debit Events',
})

export type DebitEvent = Static<typeof DebitEventSchema>

export const DebitStatusChangedAllOfSchema = Type.Object(
  {
    status: Type.String({
      description:
        'The new status of the debit. One of "PENDING" "PROCESSING" "REJECTED" "RELEASED"',
      examples: ['PENDING'],
    }),
  },
  { ref: 'DebitStatusChanged_allOf' },
)

export type DebitStatusChangedAllOf = Static<typeof DebitStatusChangedAllOfSchema>

export const DebitStatusChangedSchema = Type.Intersect(
  [DebitEventSchema, DebitStatusChangedAllOfSchema],
  { ref: 'DebitStatusChanged', description: 'Base type for all debit status changed events' },
)

export type DebitStatusChanged = Static<typeof DebitStatusChangedSchema>

export const ErrorDataSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Object({}, { description: 'Object containing typed error data specific to the API' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the error data content',
        examples: ['The rejected CSV rows'],
      }),
    ),
  },
  { ref: 'ErrorData' },
)

export type ErrorData = Static<typeof ErrorDataSchema>

export const LocalisationDetailsSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'name to value map containing any named parameters that appear in the message template',
        examples: [{ max: '10', min: '0' }],
      }),
    ),
    template: Type.Optional(
      Type.String({
        description: 'the English language message template used to construct the error message',
        examples: ['size must be between {min} and {max}'],
      }),
    ),
  },
  { ref: 'LocalisationDetails' },
)

export type LocalisationDetails = Static<typeof LocalisationDetailsSchema>

export const ErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({
        description:
          'Unique numeric code that can be used for switching client behavior or to drive translated or customised error messages',
        examples: ['20110003'],
      }),
    ),
    errorData: Type.Optional(ErrorDataSchema),
    errorMessage: Type.Optional(
      Type.String({
        description: 'English language message indicating the nature of the error',
        examples: ['size must be between 0 and 10'],
      }),
    ),
    localisationDetails: Type.Optional(LocalisationDetailsSchema),
    location: Type.Optional(
      Type.String({
        description: 'the property or object that caused the error',
        examples: ['firstName'],
      }),
    ),
    locationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('requestBody'),
          Type.Literal('queryParam'),
          Type.Literal('requestParam'),
          Type.Literal('header'),
          Type.Literal('pathParam'),
        ],
        {
          description: 'the location type in the request that was the cause of the error\n',
          examples: ['requestBody'],
          deprecated: true,
        },
      ),
    ),
    reasonCode: Type.Optional(
      Type.String({
        description:
          'a camel-cased string that can be used by clients to localise client error messages (deprecated)',
        examples: ['validationError'],
        deprecated: true,
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorResponseSchema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'a unique identifier to track a request or related sequence of requests',
        examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
      }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [400],
      }),
    ),
  },
  {
    ref: 'ErrorResponse',
    description: 'Error response returned by all error conditions in Velo Services',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const FailedPayeeV3Schema = Type.Object(
  {
    address: Type.Optional(CreatePayeeAddressV3Schema),
    challenge: Type.Optional(ChallengeV3Schema),
    company: Type.Optional(CompanyV3Schema),
    email: Type.Optional(Type.String({ format: 'email', examples: ['bob@example.com'] })),
    individual: Type.Optional(CreateIndividualV3Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    paymentChannel: Type.Optional(CreatePaymentChannelV3Schema),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV3Schema, { readOnly: true }), Type.Null()]),
    ),
    remoteId: Type.Optional(Type.String({ examples: ['Remote ID'] })),
    type: Type.Optional(
      Type.String({
        description: 'Type of Payee. One of the following values: Individual, Company',
      }),
    ),
  },
  {
    ref: 'FailedPayeeV3',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        challenge: { description: 'challenge description', value: 'challenge test' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        email: 'bob@example.com',
        individual: {
          dateOfBirth: '1970-05-20T00:00:00.000+0000',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
          nationalIdentification: 'SA211123K',
        },
        language: 'en-US',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        paymentChannel: {
          accountName: 'My account',
          accountNumber: 'XXXXXX5678',
          countryCode: 'US',
          currency: 'USD',
          iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
          paymentChannelName: 'My Payment Channel',
          routingNumber: 'XXXXX6789',
        },
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        remoteId: 'Remote ID',
        type: 'type',
      },
    ],
  },
)

export type FailedPayeeV3 = Static<typeof FailedPayeeV3Schema>

export const PayableIssueV4Schema = Type.Object(
  {
    code: Type.String({ examples: ['3'] }),
    message: Type.String({ examples: ['payee-disabled'] }),
  },
  {
    ref: 'PayableIssueV4',
    description: 'payable issues for the payee and payor combination',
    examples: [{ code: '3', message: 'payee-disabled' }],
  },
)

export type PayableIssueV4 = Static<typeof PayableIssueV4Schema>

export const PayeePayorRefV4Schema = Type.Object(
  {
    invitationStatus: Type.Optional(Type.String()),
    invitationStatusTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the invitation status is updated',
          examples: ['2019-01-20T09:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    payableIssues: Type.Optional(
      Type.Array(PayableIssueV4Schema, {
        description:
          'Indicates any conditions which prevent the payee from being payable for this payor',
      }),
    ),
    payableStatus: Type.Optional(
      Type.Boolean({ description: 'Indicates if the payee is payable for this payor' }),
    ),
    paymentChannelId: Type.Optional(
      Type.String({ format: 'uuid', examples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'] }),
    ),
    payorId: Type.Optional(
      Type.String({ format: 'uuid', examples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'] }),
    ),
    remoteId: Type.Optional(Type.String({ examples: ['uniqueIdForRemoteEntity'] })),
  },
  {
    ref: 'PayeePayorRefV4',
    examples: [
      {
        invitationStatus: 'invitationStatus',
        invitationStatusTimestamp: '2019-01-20T09:00:00Z',
        payableIssues: [
          { code: '3', message: 'payee-disabled' },
          { code: '3', message: 'payee-disabled' },
        ],
        payableStatus: true,
        paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
        payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
        remoteId: 'uniqueIdForRemoteEntity',
      },
    ],
  },
)

export type PayeePayorRefV4 = Static<typeof PayeePayorRefV4Schema>

export const FailedPayeeV4Schema = Type.Object(
  {
    address: Type.Optional(CreatePayeeAddressV4Schema),
    challenge: Type.Optional(ChallengeV4Schema),
    company: Type.Optional(CompanyV4Schema),
    email: Type.Optional(Type.String({ format: 'email', examples: ['bob@example.com'] })),
    individual: Type.Optional(CreateIndividualV4Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    paymentChannel: Type.Optional(CreatePaymentChannelV4Schema),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV4Schema, { readOnly: true }), Type.Null()]),
    ),
    remoteId: Type.Optional(Type.String({ examples: ['Remote ID'] })),
    type: Type.Optional(
      Type.String({
        description: 'Type of Payee. One of the following values: Individual, Company',
      }),
    ),
  },
  {
    ref: 'FailedPayeeV4',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        challenge: { description: 'challenge description', value: '11984567' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        email: 'bob@example.com',
        individual: {
          dateOfBirth: '1970-05-20T00:00:00.000+0000',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
          nationalIdentification: 'SA211123K',
        },
        language: 'en-US',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        paymentChannel: {
          accountName: 'My account',
          accountNumber: 'XXXXXX5678',
          countryCode: 'US',
          currency: 'USD',
          iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
          paymentChannelName: 'My Payment Channel',
          routingNumber: 'XXXXX6789',
        },
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        remoteId: 'Remote ID',
        type: 'type',
      },
    ],
  },
)

export type FailedPayeeV4 = Static<typeof FailedPayeeV4Schema>

export const FailedSubmissionV3Schema = Type.Object(
  {
    failedSubmission: Type.Optional(FailedPayeeV3Schema),
    failureMessage: Type.Optional(Type.String({ examples: ['failure reason'] })),
  },
  {
    ref: 'FailedSubmissionV3',
    examples: [
      {
        failedSubmission: {
          address: {
            city: 'Key West',
            country: 'US',
            countyOrProvince: 'FL',
            line1: '500 Duval St',
            line2: 'line2',
            line3: 'line3',
            line4: 'line4',
            zipOrPostcode: '33945',
          },
          challenge: { description: 'challenge description', value: 'challenge test' },
          company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
          email: 'bob@example.com',
          individual: {
            dateOfBirth: '1970-05-20T00:00:00.000+0000',
            name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
            nationalIdentification: 'SA211123K',
          },
          language: 'en-US',
          payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
          paymentChannel: {
            accountName: 'My account',
            accountNumber: 'XXXXXX5678',
            countryCode: 'US',
            currency: 'USD',
            iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
            paymentChannelName: 'My Payment Channel',
            routingNumber: 'XXXXX6789',
          },
          payorRefs: [
            {
              invitationStatus: 'invitationStatus',
              invitationStatusTimestamp: '2019-01-20T09:00:00Z',
              payableIssues: [
                { code: '3', message: 'payee-disabled' },
                { code: '3', message: 'payee-disabled' },
              ],
              payableStatus: true,
              paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
              payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
              remoteId: 'uniqueIdForRemoteEntity',
            },
            {
              invitationStatus: 'invitationStatus',
              invitationStatusTimestamp: '2019-01-20T09:00:00Z',
              payableIssues: [
                { code: '3', message: 'payee-disabled' },
                { code: '3', message: 'payee-disabled' },
              ],
              payableStatus: true,
              paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
              payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
              remoteId: 'uniqueIdForRemoteEntity',
            },
          ],
          remoteId: 'Remote ID',
          type: 'type',
        },
        failureMessage: 'failure reason',
      },
    ],
  },
)

export type FailedSubmissionV3 = Static<typeof FailedSubmissionV3Schema>

export const FailedSubmissionV4Schema = Type.Object(
  {
    failedSubmission: Type.Optional(FailedPayeeV4Schema),
    failureMessage: Type.Optional(Type.String({ examples: ['failure reason'] })),
  },
  {
    ref: 'FailedSubmissionV4',
    examples: [
      {
        failedSubmission: {
          address: {
            city: 'Key West',
            country: 'US',
            countyOrProvince: 'FL',
            line1: '500 Duval St',
            line2: 'line2',
            line3: 'line3',
            line4: 'line4',
            zipOrPostcode: '33945',
          },
          challenge: { description: 'challenge description', value: '11984567' },
          company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
          email: 'bob@example.com',
          individual: {
            dateOfBirth: '1970-05-20T00:00:00.000+0000',
            name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
            nationalIdentification: 'SA211123K',
          },
          language: 'en-US',
          payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
          paymentChannel: {
            accountName: 'My account',
            accountNumber: 'XXXXXX5678',
            countryCode: 'US',
            currency: 'USD',
            iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
            paymentChannelName: 'My Payment Channel',
            routingNumber: 'XXXXX6789',
          },
          payorRefs: [
            {
              invitationStatus: 'invitationStatus',
              invitationStatusTimestamp: '2019-01-20T09:00:00Z',
              payableIssues: [
                { code: '3', message: 'payee-disabled' },
                { code: '3', message: 'payee-disabled' },
              ],
              payableStatus: true,
              paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
              payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
              remoteId: 'uniqueIdForRemoteEntity',
            },
            {
              invitationStatus: 'invitationStatus',
              invitationStatusTimestamp: '2019-01-20T09:00:00Z',
              payableIssues: [
                { code: '3', message: 'payee-disabled' },
                { code: '3', message: 'payee-disabled' },
              ],
              payableStatus: true,
              paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
              payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
              remoteId: 'uniqueIdForRemoteEntity',
            },
          ],
          remoteId: 'Remote ID',
          type: 'type',
        },
        failureMessage: 'failure reason',
      },
    ],
  },
)

export type FailedSubmissionV4 = Static<typeof FailedSubmissionV4Schema>

export const FundingAccountResponseV2Schema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({ description: 'name on the bank account', examples: ['Payor Corp'] }),
    ),
    accountNumber: Type.Optional(
      Type.String({ description: 'bank account number', examples: ['7001001234'] }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'A flag for whether the funding account has been archived.  Only present in the response if true.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description: 'ISO 3166-1 2 letter country code (upper case)',
        examples: ['US'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Funding Account Id' })),
    name: Type.Optional(
      Type.String({ description: 'name of funding account', examples: ['My Funding Account'] }),
    ),
    payorId: Type.Optional(Type.String({ format: 'uuid' })),
    routingNumber: Type.Optional(
      Type.String({ description: 'bank account routing number', examples: [12345678] }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
        examples: ['FBO'],
      }),
    ),
  },
  {
    ref: 'FundingAccountResponseV2',
    examples: [
      {
        accountName: 'Payor Corp',
        accountNumber: '7001001234',
        archived: true,
        country: 'US',
        currency: 'USD',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'My Funding Account',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        routingNumber: 12345678,
        type: 'FBO',
      },
    ],
  },
)

export type FundingAccountResponseV2 = Static<typeof FundingAccountResponseV2Schema>

export const FundingAccountTypeSchema = Type.String({
  ref: 'FundingAccountType',
  description: 'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
  examples: ['FBO'],
})

export type FundingAccountType = Static<typeof FundingAccountTypeSchema>

export const FundingAccountTypeV2Schema = Type.String({
  ref: 'FundingAccountTypeV2',
  description: 'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
  examples: ['FBO'],
})

export type FundingAccountTypeV2 = Static<typeof FundingAccountTypeV2Schema>

export const FundingEventSchema = Type.Object(
  {
    eventDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    eventId: Type.Optional(Type.String({ format: 'uuid' })),
    fundingEventType: Type.Optional(
      Type.String({
        description:
          'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
      }),
    ),
    principal: Type.Optional(Type.String()),
  },
  {
    ref: 'FundingEvent',
    examples: [
      {
        eventDateTime: '2000-01-23T04:56:07.000+00:00',
        eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        fundingEventType: 'fundingEventType',
        principal: 'principal',
      },
    ],
  },
)

export type FundingEvent = Static<typeof FundingEventSchema>

export const FundingAuditSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'The amount funded', examples: [120000] })),
    currency: Type.Optional(
      Type.String({ description: 'The currency of the funding', examples: ['USD'] }),
    ),
    dateTime: Type.Optional(Type.String({ format: 'date-time' })),
    events: Type.Optional(Type.Array(FundingEventSchema)),
    fundingAccountName: Type.Optional(Type.String()),
    fundingType: Type.Optional(
      Type.String({
        description:
          'Funding type. One of the following values: ACH, WIRE, EMBEDDED, BANK_TRANSFER',
      }),
    ),
    sourceAccountName: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the funding. One of the following values: PENDING, FAILED, CREDIT, DEBIT',
      }),
    ),
    topupType: Type.Optional(
      Type.String({
        description: 'Type of top up. One of the following values: AUTOMATIC, MANUAL',
      }),
    ),
  },
  {
    ref: 'FundingAudit',
    examples: [
      {
        amount: 120000,
        currency: 'USD',
        dateTime: '2000-01-23T04:56:07.000+00:00',
        events: [
          {
            eventDateTime: '2000-01-23T04:56:07.000+00:00',
            eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            fundingEventType: 'fundingEventType',
            principal: 'principal',
          },
          {
            eventDateTime: '2000-01-23T04:56:07.000+00:00',
            eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            fundingEventType: 'fundingEventType',
            principal: 'principal',
          },
        ],
        fundingAccountName: 'fundingAccountName',
        fundingType: 'fundingType',
        sourceAccountName: 'sourceAccountName',
        status: 'status',
        topupType: 'topupType',
      },
    ],
  },
)

export type FundingAudit = Static<typeof FundingAuditSchema>

export const FundingEventTypeSchema = Type.String({
  ref: 'FundingEventType',
  description:
    'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
})

export type FundingEventType = Static<typeof FundingEventTypeSchema>

export const FundingPayorStatusAuditResponseSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer()),
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    ),
    fundingId: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(Type.String()),
  },
  {
    ref: 'FundingPayorStatusAuditResponse',
    examples: [
      {
        amount: 2,
        currency: 'USD',
        fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        status: 'status',
      },
    ],
  },
)

export type FundingPayorStatusAuditResponse = Static<typeof FundingPayorStatusAuditResponseSchema>

export const FundingRequestV2Schema = Type.Object(
  {
    amount: Type.Integer({
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to fund, decimal implied',
    }),
  },
  { ref: 'FundingRequestV2', examples: [{ amount: 800828191 }] },
)

export type FundingRequestV2 = Static<typeof FundingRequestV2Schema>

export const FundingRequestV3Schema = Type.Object(
  {
    amount: Type.Integer({
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to fund in minor units',
    }),
    fundingAccountId: Type.String({ format: 'uuid', description: 'The funding account id' }),
  },
  {
    ref: 'FundingRequestV3',
    examples: [{ amount: 800828191, fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  },
)

export type FundingRequestV3 = Static<typeof FundingRequestV3Schema>

export const FundingResponseSchema = Type.Object(
  {
    allocationDate: Type.String({ format: 'date-time' }),
    allocationType: Type.Optional(
      Type.String({
        description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
      }),
    ),
    amount: Type.Integer(),
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    detectedFundingRef: Type.Optional(Type.String()),
    fundingAccountType: Type.String({
      description:
        'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
      examples: ['FBO'],
    }),
    fundingId: Type.String({ format: 'uuid' }),
    hiddenDate: Type.Optional(Type.String({ format: 'date-time' })),
    payorId: Type.String({ format: 'uuid' }),
    physicalAccountName: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    sourceAccountId: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.String({
      description:
        'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
      examples: ['ALLOCATED'],
    }),
    text: Type.Optional(Type.String()),
  },
  {
    ref: 'FundingResponse',
    examples: [
      {
        allocationDate: '2000-01-23T04:56:07.000+00:00',
        allocationType: 'allocationType',
        amount: 0,
        currency: 'USD',
        detectedFundingRef: 'detectedFundingRef',
        fundingAccountType: 'FBO',
        fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        hiddenDate: '2000-01-23T04:56:07.000+00:00',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        physicalAccountName: 'physicalAccountName',
        reason: 'reason',
        sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        status: 'ALLOCATED',
        text: 'text',
      },
    ],
  },
)

export type FundingResponse = Static<typeof FundingResponseSchema>

export const FundingStatusSchema = Type.String({
  ref: 'FundingStatus',
  description:
    'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
  examples: ['ALLOCATED'],
})

export type FundingStatus = Static<typeof FundingStatusSchema>

export const FxSummarySchema = Type.Object(
  {
    creationDateTime: Type.String({ format: 'date-time' }),
    fundingStatus: Type.String({
      description:
        'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
    }),
    invertedRate: Type.Number({ examples: [123.23] }),
    paymentCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
    quoteId: Type.String({ format: 'uuid' }),
    rate: Type.Number({ examples: [123.23] }),
    sourceCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
    status: Type.String({
      description:
        'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
    }),
    totalCost: Type.Integer(),
    totalPaymentAmount: Type.Integer({ examples: [34235] }),
  },
  {
    ref: 'FxSummary',
    examples: [
      {
        creationDateTime: '2000-01-23T04:56:07.000+00:00',
        fundingStatus: 'fundingStatus',
        invertedRate: 123.23,
        paymentCurrency: 'EUR',
        quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        rate: 123.23,
        sourceCurrency: 'EUR',
        status: 'status',
        totalCost: 5,
        totalPaymentAmount: 34235,
      },
    ],
  },
)

export type FxSummary = Static<typeof FxSummarySchema>

export const FxSummaryV3Schema = Type.Object(
  {
    creationDateTime: Type.String({ format: 'date-time' }),
    fundingStatus: Type.String({
      description:
        'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
    }),
    invertedRate: Type.Number({ examples: [1.12] }),
    paymentCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    quoteId: Type.String({ format: 'uuid' }),
    rate: Type.Number({ examples: [1.12] }),
    sourceCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    status: Type.String({
      description:
        'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
    }),
    totalCost: Type.Integer({ examples: [1234] }),
    totalPaymentAmount: Type.Integer({ examples: [1234] }),
  },
  {
    ref: 'FxSummaryV3',
    examples: [
      {
        creationDateTime: '2000-01-23T04:56:07.000+00:00',
        fundingStatus: 'fundingStatus',
        invertedRate: 1.12,
        paymentCurrency: 'paymentCurrency',
        quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        rate: 1.12,
        sourceCurrency: 'sourceCurrency',
        status: 'status',
        totalCost: 1234,
        totalPaymentAmount: 1234,
      },
    ],
  },
)

export type FxSummaryV3 = Static<typeof FxSummaryV3Schema>

export const GetFundingsResponseLinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: [
          'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
        ],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'GetFundingsResponse_links',
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
        rel: 'first',
      },
    ],
  },
)

export type GetFundingsResponseLinks = Static<typeof GetFundingsResponseLinksSchema>

export const PagedUserResponsePageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [12] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [25] })),
    totalElements: Type.Optional(Type.Integer({ examples: [33] })),
    totalPages: Type.Optional(Type.Integer({ examples: [2] })),
  },
  {
    ref: 'PagedUserResponse_page',
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 }],
  },
)

export type PagedUserResponsePage = Static<typeof PagedUserResponsePageSchema>

export const GetFundingsResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(FundingAuditSchema)),
    links: Type.Optional(Type.Array(GetFundingsResponseLinksSchema)),
    page: Type.Optional(PagedUserResponsePageSchema),
  },
  {
    ref: 'GetFundingsResponse',
    description: 'List Users Response Object',
    examples: [
      {
        content: [
          {
            amount: 120000,
            currency: 'USD',
            dateTime: '2000-01-23T04:56:07.000+00:00',
            events: [
              {
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                fundingEventType: 'fundingEventType',
                principal: 'principal',
              },
              {
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                fundingEventType: 'fundingEventType',
                principal: 'principal',
              },
            ],
            fundingAccountName: 'fundingAccountName',
            fundingType: 'fundingType',
            sourceAccountName: 'sourceAccountName',
            status: 'status',
            topupType: 'topupType',
          },
          {
            amount: 120000,
            currency: 'USD',
            dateTime: '2000-01-23T04:56:07.000+00:00',
            events: [
              {
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                fundingEventType: 'fundingEventType',
                principal: 'principal',
              },
              {
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                fundingEventType: 'fundingEventType',
                principal: 'principal',
              },
            ],
            fundingAccountName: 'fundingAccountName',
            fundingType: 'fundingType',
            sourceAccountName: 'sourceAccountName',
            status: 'status',
            topupType: 'topupType',
          },
        ],
        links: [
          {
            href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
            rel: 'first',
          },
          {
            href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 },
      },
    ],
  },
)

export type GetFundingsResponse = Static<typeof GetFundingsResponseSchema>

export const GetPayeeListResponseCompanyV3Schema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['ABC Group Plc'] })),
    operatingName: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 100, examples: ['ABC Co'] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GetPayeeListResponseCompanyV3',
    examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }],
  },
)

export type GetPayeeListResponseCompanyV3 = Static<typeof GetPayeeListResponseCompanyV3Schema>

export const GetPayeeListResponseCompanyV4Schema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['ABC Group Plc'] })),
    operatingName: Type.Optional(
      Type.Union([
        Type.String({ minLength: 1, maxLength: 100, examples: ['ABC Co'] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GetPayeeListResponseCompanyV4',
    examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }],
  },
)

export type GetPayeeListResponseCompanyV4 = Static<typeof GetPayeeListResponseCompanyV4Schema>

export const NameV3Schema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['Bob'] })),
    lastName: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['Smith'] })),
    otherNames: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['H'] })),
    title: Type.Optional(Type.String({ minLength: 1, maxLength: 10, examples: ['Mr'] })),
  },
  {
    ref: 'NameV3',
    examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }],
  },
)

export type NameV3 = Static<typeof NameV3Schema>

export const GetPayeeListResponseIndividualV3Schema = Type.Object(
  { name: Type.Optional(NameV3Schema) },
  {
    ref: 'GetPayeeListResponseIndividualV3',
    examples: [{ name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } }],
  },
)

export type GetPayeeListResponseIndividualV3 = Static<typeof GetPayeeListResponseIndividualV3Schema>

export const NameV4Schema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['Bob'] })),
    lastName: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['Smith'] })),
    otherNames: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['H'] })),
    title: Type.Optional(Type.String({ minLength: 1, maxLength: 10, examples: ['Mr'] })),
  },
  {
    ref: 'NameV4',
    examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }],
  },
)

export type NameV4 = Static<typeof NameV4Schema>

export const GetPayeeListResponseIndividualV4Schema = Type.Object(
  { name: Type.Optional(NameV4Schema) },
  {
    ref: 'GetPayeeListResponseIndividualV4',
    examples: [{ name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } }],
  },
)

export type GetPayeeListResponseIndividualV4 = Static<typeof GetPayeeListResponseIndividualV4Schema>

export const GetPayeeListResponseV3Schema = Type.Object(
  {
    company: Type.Optional(GetPayeeListResponseCompanyV3Schema),
    country: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    created: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    disabledComment: Type.Optional(Type.String({ examples: ['reason for disabled'] })),
    disabledUpdatedTimestamp: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    displayName: Type.Optional(Type.String({ examples: ['ABC'] })),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['bob@example.com'] }), Type.Null()]),
    ),
    individual: Type.Optional(GetPayeeListResponseIndividualV3Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    onboardedStatus: Type.Optional(
      Type.String({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    payeeType: Type.Optional(
      Type.String({
        description: 'Type of Payee. One of the following values: Individual, Company',
      }),
    ),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV3Schema, { readOnly: true }), Type.Null()]),
    ),
    watchlistOverrideComment: Type.Optional(
      Type.Union([
        Type.String({ examples: ['Example reason for the watchlist status being overridden'] }),
        Type.Null(),
      ]),
    ),
    watchlistStatus: Type.Optional(
      Type.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: Type.Optional(
      Type.Union([
        Type.String({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GetPayeeListResponseV3',
    examples: [
      {
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co' },
        country: 'US',
        created: '2019-01-20T09:00:00Z',
        disabled: true,
        disabledComment: 'reason for disabled',
        disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
        displayName: 'ABC',
        email: 'bob@example.com',
        individual: { name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
        language: 'en-US',
        onboardedStatus: 'onboardedStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        payeeType: 'payeeType',
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        watchlistOverrideComment: 'Example reason for the watchlist status being overridden',
        watchlistStatus: 'watchlistStatus',
        watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
      },
    ],
  },
)

export type GetPayeeListResponseV3 = Static<typeof GetPayeeListResponseV3Schema>

export const GetPayeeListResponseV4Schema = Type.Object(
  {
    company: Type.Optional(GetPayeeListResponseCompanyV4Schema),
    country: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    created: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    disabledComment: Type.Optional(Type.String({ examples: ['reason for disabled'] })),
    disabledUpdatedTimestamp: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    displayName: Type.Optional(Type.String({ examples: ['ABC'] })),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['bob@example.com'] }), Type.Null()]),
    ),
    individual: Type.Optional(GetPayeeListResponseIndividualV4Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    onboardedStatus: Type.Optional(
      Type.String({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    payeeType: Type.Optional(
      Type.String({
        description: 'Type of Payee. One of the following values: Individual, Company',
      }),
    ),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV4Schema, { readOnly: true }), Type.Null()]),
    ),
    watchlistOverrideComment: Type.Optional(
      Type.Union([
        Type.String({ examples: ['Example reason for the watchlist status being overridden'] }),
        Type.Null(),
      ]),
    ),
    watchlistStatus: Type.Optional(
      Type.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: Type.Optional(
      Type.Union([
        Type.String({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GetPayeeListResponseV4',
    examples: [
      {
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co' },
        country: 'US',
        created: '2019-01-20T09:00:00Z',
        disabled: true,
        disabledComment: 'reason for disabled',
        disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
        displayName: 'ABC',
        email: 'bob@example.com',
        individual: { name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
        language: 'en-US',
        onboardedStatus: 'onboardedStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        payeeType: 'payeeType',
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        watchlistOverrideComment: 'Example reason for the watchlist status being overridden',
        watchlistStatus: 'watchlistStatus',
        watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
      },
    ],
  },
)

export type GetPayeeListResponseV4 = Static<typeof GetPayeeListResponseV4Schema>

export const PaymentEventResponseV3Schema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ examples: ['My account'] })),
    accountNumber: Type.Optional(
      Type.String({
        description: 'The account number attached to the event.',
        examples: ['123123123'],
      }),
    ),
    eventDateTime: Type.String({
      format: 'date-time',
      description: 'The date/time at which the event occurred.',
    }),
    eventId: Type.String({ format: 'uuid', description: 'The id of the event.' }),
    eventType: Type.String({
      description:
        'The type of the event. One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN',
    }),
    iban: Type.Optional(Type.String({ examples: ['DE89 3704 0044 0532 0130 00'] })),
    paymentAmount: Type.Optional(
      Type.Integer({
        description: 'The destination amount exposed by the event.',
        examples: [1299],
      }),
    ),
    paymentCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    principal: Type.Optional(Type.String({ examples: ['Prinicple example'] })),
    routingNumber: Type.Optional(
      Type.String({
        description: 'The routing number attached to the event.',
        examples: ['123123123'],
      }),
    ),
    sourceAmount: Type.Optional(
      Type.Integer({ description: 'The source amount exposed by the event.', examples: [1299] }),
    ),
    sourceCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
  },
  {
    ref: 'PaymentEventResponseV3',
    examples: [
      {
        accountName: 'My account',
        accountNumber: '123123123',
        eventDateTime: '2000-01-23T04:56:07.000+00:00',
        eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        eventType: 'eventType',
        iban: 'DE89 3704 0044 0532 0130 00',
        paymentAmount: 1299,
        paymentCurrency: 'paymentCurrency',
        principal: 'Prinicple example',
        routingNumber: '123123123',
        sourceAmount: 1299,
        sourceCurrency: 'sourceCurrency',
      },
    ],
  },
)

export type PaymentEventResponseV3 = Static<typeof PaymentEventResponseV3Schema>

export const PaymentResponseV3Schema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ examples: ['My Account Name'] })),
    accountNumber: Type.Optional(
      Type.String({
        description: 'The account number for the account which will receive the payment.',
        examples: ['123123232323'],
      }),
    ),
    countryCode: Type.Optional(
      Type.String({ description: 'The country code of the payment channel.', examples: ['US'] }),
    ),
    events: Type.Array(PaymentEventResponseV3Schema),
    filenameReference: Type.Optional(
      Type.String({
        description: 'ACH file payment was submitted in, if applicable',
        examples: ['file ref'],
      }),
    ),
    fundingStatus: Type.String({
      description:
        'The funding status of the payment. One of the following values: [FUNDED, INSTRUCTED, UNFUNDED',
    }),
    iban: Type.Optional(
      Type.String({
        description: 'The iban for the payment.',
        examples: ['DE89 3704 0044 0532 0130 00'],
      }),
    ),
    individualIdentificationNumber: Type.Optional(
      Type.String({
        description:
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
        examples: ['1231231adf'],
      }),
    ),
    invertedRate: Type.Optional(
      Type.Number({
        description:
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    payeeId: Type.String({ format: 'uuid', description: 'The id of the paymeee' }),
    paymentAmount: Type.Integer({ description: 'The amount which the payee will receive' }),
    paymentChannelId: Type.Optional(Type.String({ examples: ['123asdf'] })),
    paymentChannelName: Type.Optional(Type.String({ examples: ['My Payment Channel'] })),
    paymentCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    paymentId: Type.String({ format: 'uuid', description: 'The id of the payment' }),
    paymentMemo: Type.Optional(
      Type.String({ description: 'The payment memo set by the payor', examples: ['Payment memo'] }),
    ),
    paymentScheme: Type.Optional(Type.String()),
    payorId: Type.String({ format: 'uuid', description: 'The id of the payor' }),
    payorName: Type.Optional(Type.String({ description: 'The name of the payor' })),
    payorPaymentId: Type.Optional(Type.String({ examples: ['123123asdf'] })),
    quoteId: Type.String({ format: 'uuid', description: 'The quote Id used for the FX' }),
    railsBatchId: Type.Optional(Type.String()),
    railsId: Type.Optional(
      Type.String({
        description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
        examples: ['asdf123'],
        default: 'RAILS ID UNAVAILABLE',
      }),
    ),
    railsPaymentId: Type.Optional(Type.String()),
    rate: Type.Optional(
      Type.Number({
        description:
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    rejectionReason: Type.Optional(Type.String()),
    remoteId: Type.Optional(
      Type.String({
        description:
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
        examples: ['aasdf123'],
      }),
    ),
    returnCost: Type.Optional(
      Type.Integer({ description: 'The return cost if a returned payment.', examples: [1232] }),
    ),
    returnReason: Type.Optional(Type.String({ examples: ['Some Reason Value'] })),
    routingNumber: Type.Optional(
      Type.String({
        description: 'The routing number for the payment.',
        examples: ['123123123123'],
      }),
    ),
    sourceAccountId: Type.String({
      format: 'uuid',
      description: 'The id of the source account from which the payment was taken',
    }),
    sourceAccountName: Type.Optional(
      Type.String({
        description: 'The name of the source account from which the payment was taken',
        examples: ['My Account'],
      }),
    ),
    sourceAmount: Type.Optional(
      Type.Integer({
        description: 'The source amount for the payment (amount debited to make the payment)',
        examples: [12345],
      }),
    ),
    sourceCurrency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    status: Type.String({
      description:
        'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, FAILED, WITHDRAWN',
    }),
    submittedDateTime: Type.String({ format: 'date-time' }),
    traceNumber: Type.Optional(
      Type.String({
        description: 'Trace Number assigned to the payment in the ACH file, if applicable',
        examples: ['abodu123'],
      }),
    ),
  },
  {
    ref: 'PaymentResponseV3',
    examples: [
      {
        accountName: 'My Account Name',
        accountNumber: '123123232323',
        countryCode: 'US',
        events: [
          {
            accountName: 'My account',
            accountNumber: '123123123',
            eventDateTime: '2000-01-23T04:56:07.000+00:00',
            eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            eventType: 'eventType',
            iban: 'DE89 3704 0044 0532 0130 00',
            paymentAmount: 1299,
            paymentCurrency: 'paymentCurrency',
            principal: 'Prinicple example',
            routingNumber: '123123123',
            sourceAmount: 1299,
            sourceCurrency: 'sourceCurrency',
          },
          {
            accountName: 'My account',
            accountNumber: '123123123',
            eventDateTime: '2000-01-23T04:56:07.000+00:00',
            eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            eventType: 'eventType',
            iban: 'DE89 3704 0044 0532 0130 00',
            paymentAmount: 1299,
            paymentCurrency: 'paymentCurrency',
            principal: 'Prinicple example',
            routingNumber: '123123123',
            sourceAmount: 1299,
            sourceCurrency: 'sourceCurrency',
          },
        ],
        filenameReference: 'file ref',
        fundingStatus: 'fundingStatus',
        iban: 'DE89 3704 0044 0532 0130 00',
        individualIdentificationNumber: '1231231adf',
        invertedRate: 1.4658129,
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        paymentAmount: 0,
        paymentChannelId: '123asdf',
        paymentChannelName: 'My Payment Channel',
        paymentCurrency: 'paymentCurrency',
        paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        paymentMemo: 'Payment memo',
        paymentScheme: 'paymentScheme',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        payorPaymentId: '123123asdf',
        quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        railsBatchId: 'railsBatchId',
        railsId: 'asdf123',
        railsPaymentId: 'railsPaymentId',
        rate: 6.0274563,
        rejectionReason: 'rejectionReason',
        remoteId: 'aasdf123',
        returnCost: 1232,
        returnReason: 'Some Reason Value',
        routingNumber: '123123123123',
        sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        sourceAccountName: 'My Account',
        sourceAmount: 12345,
        sourceCurrency: 'sourceCurrency',
        status: 'status',
        submittedDateTime: '2000-01-23T04:56:07.000+00:00',
        traceNumber: 'abodu123',
      },
    ],
  },
)

export type PaymentResponseV3 = Static<typeof PaymentResponseV3Schema>

export const GetPayoutsResponseV3LinksSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ examples: ['https://example.com'] })),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  { ref: 'GetPayoutsResponseV3_links', examples: [{ href: 'https://example.com', rel: 'first' }] },
)

export type GetPayoutsResponseV3Links = Static<typeof GetPayoutsResponseV3LinksSchema>

export const GetPaymentsForPayoutResponseV3PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [12] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [25] })),
    totalElements: Type.Optional(Type.Integer({ examples: [12] })),
    totalPages: Type.Optional(Type.Integer({ examples: [10] })),
  },
  {
    ref: 'GetPaymentsForPayoutResponseV3_page',
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 10 }],
  },
)

export type GetPaymentsForPayoutResponseV3Page = Static<
  typeof GetPaymentsForPayoutResponseV3PageSchema
>

export const GetPaymentsForPayoutResponseV3SummarySchema = Type.Object(
  {
    confirmedPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have been confirmed.',
        examples: [123],
      }),
    ),
    failedPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have failed or been returned.',
        examples: [0],
      }),
    ),
    incompletePayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which are incomplete.',
        examples: [123],
      }),
    ),
    instructedDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time at which the payout was instructed.',
      }),
    ),
    payoutMemo: Type.Optional(
      Type.String({
        description: 'The memo attached to the payout.',
        examples: ['Payment Memo value'],
      }),
    ),
    payoutStatus: Type.Optional(
      Type.String({
        description:
          'The current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      }),
    ),
    releasedPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have been released.',
        examples: [123],
      }),
    ),
    submittedDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time at which the payout was submitted.',
      }),
    ),
    totalPayments: Type.Optional(
      Type.Integer({ description: 'The count of payments within the payout.', examples: [123] }),
    ),
    withdrawnDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time at which the payout was withdrawn.',
      }),
    ),
  },
  {
    ref: 'GetPaymentsForPayoutResponseV3_summary',
    examples: [
      {
        confirmedPayments: 123,
        failedPayments: 0,
        incompletePayments: 123,
        instructedDateTime: '2000-01-23T04:56:07.000+00:00',
        payoutMemo: 'Payment Memo value',
        payoutStatus: 'payoutStatus',
        releasedPayments: 123,
        submittedDateTime: '2000-01-23T04:56:07.000+00:00',
        totalPayments: 123,
        withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  },
)

export type GetPaymentsForPayoutResponseV3Summary = Static<
  typeof GetPaymentsForPayoutResponseV3SummarySchema
>

export const GetPaymentsForPayoutResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentResponseV3Schema)),
    links: Type.Optional(Type.Array(GetPayoutsResponseV3LinksSchema)),
    page: Type.Optional(GetPaymentsForPayoutResponseV3PageSchema),
    summary: Type.Optional(GetPaymentsForPayoutResponseV3SummarySchema),
  },
  {
    ref: 'GetPaymentsForPayoutResponseV3',
    description: 'List Payments for payout',
    examples: [
      {
        content: [
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            countryCode: 'US',
            events: [
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 1.4658129,
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 0,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentScheme: 'paymentScheme',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 6.0274563,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
          },
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            countryCode: 'US',
            events: [
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 1.4658129,
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 0,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentScheme: 'paymentScheme',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 6.0274563,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
          },
        ],
        links: [
          { href: 'https://example.com', rel: 'first' },
          { href: 'https://example.com', rel: 'first' },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 10 },
        summary: {
          confirmedPayments: 123,
          failedPayments: 0,
          incompletePayments: 123,
          instructedDateTime: '2000-01-23T04:56:07.000+00:00',
          payoutMemo: 'Payment Memo value',
          payoutStatus: 'payoutStatus',
          releasedPayments: 123,
          submittedDateTime: '2000-01-23T04:56:07.000+00:00',
          totalPayments: 123,
          withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
        },
      },
    ],
  },
)

export type GetPaymentsForPayoutResponseV3 = Static<typeof GetPaymentsForPayoutResponseV3Schema>

export const PaymentEventResponseSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    accountNumber: Type.Optional(
      Type.String({ description: 'The account number attached to the event.' }),
    ),
    eventDateTime: Type.String({
      format: 'date-time',
      description: 'The date/time at which the event occurred.',
    }),
    eventId: Type.String({ format: 'uuid', description: 'The id of the event.' }),
    eventType: Type.String({
      description:
        'One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, PAYMENT_TRACKING_DETAILS_UPDATED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN, ORCHESTRATED_PAYMENT_BATCH_REQUESTED, ORCHESTRATED_PAYMENT_BATCH_CONFIRMED, ORCHESTRATED_PAYMENT_REQUESTED',
    }),
    iban: Type.Optional(Type.String()),
    paymentAmount: Type.Optional(
      Type.Integer({
        description: 'The destination amount exposed by the event.',
        examples: [1299],
      }),
    ),
    paymentCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
    principal: Type.Optional(Type.String()),
    routingNumber: Type.Optional(
      Type.String({ description: 'The routing number attached to the event.' }),
    ),
    scheduledAt: Type.Optional(Type.String({ format: 'date-time' })),
    scheduledBy: Type.Optional(
      Type.String({
        description:
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
        examples: ['Aphra Behn'],
      }),
    ),
    scheduledFor: Type.Optional(Type.String({ format: 'date-time' })),
    sourceAmount: Type.Optional(
      Type.Integer({ description: 'The source amount exposed by the event.', examples: [1299] }),
    ),
    sourceCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
  },
  {
    ref: 'PaymentEventResponse',
    examples: [
      {
        accountName: 'accountName',
        accountNumber: 'accountNumber',
        eventDateTime: '2000-01-23T04:56:07.000+00:00',
        eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        eventType: 'eventType',
        iban: 'iban',
        paymentAmount: 1299,
        paymentCurrency: 'EUR',
        principal: 'principal',
        routingNumber: 'routingNumber',
        scheduledAt: '2000-01-23T04:56:07.000+00:00',
        scheduledBy: 'Aphra Behn',
        scheduledFor: '2000-01-23T04:56:07.000+00:00',
        sourceAmount: 1299,
        sourceCurrency: 'EUR',
      },
    ],
  },
)

export type PaymentEventResponse = Static<typeof PaymentEventResponseSchema>

export const PayoutPayorSchema = Type.Object(
  {
    dbaName: Type.String({ description: 'The alternate name of the payor.' }),
    payorId: Type.String({ format: 'uuid', description: 'The id of the payor.' }),
    payorName: Type.String({ description: 'The name of the payor.' }),
    principal: Type.String({
      description: 'Email address if principal is a user or ID if application.',
    }),
    principalId: Type.String({ format: 'uuid', description: 'The id of the principal.' }),
  },
  {
    ref: 'PayoutPayor',
    description: 'Details of payor and principal participating in a payout.',
    examples: [
      {
        dbaName: 'dbaName',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        principal: 'principal',
        principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type PayoutPayor = Static<typeof PayoutPayorSchema>

export const PaymentResponseV4PayoutSchema = Type.Object(
  {
    payoutFrom: Type.Optional(PayoutPayorSchema),
    payoutId: Type.Optional(Type.String({ format: 'uuid' })),
    payoutTo: Type.Optional(PayoutPayorSchema),
  },
  {
    ref: 'PaymentResponseV4_payout',
    examples: [
      {
        payoutFrom: {
          dbaName: 'dbaName',
          payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payorName: 'payorName',
          principal: 'principal',
          principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payoutTo: {
          dbaName: 'dbaName',
          payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payorName: 'payorName',
          principal: 'principal',
          principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
      },
    ],
  },
)

export type PaymentResponseV4Payout = Static<typeof PaymentResponseV4PayoutSchema>

export const PostInstructFxInfoSchema = Type.Object(
  {
    fxMode: Type.String({
      description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
      examples: ['MANUAL'],
    }),
    fxStatus: Type.String({
      description:
        'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
      examples: ['INITIATED'],
    }),
    fxStatusUpdatedAt: Type.String({
      format: 'date-time',
      description: 'The date-time at which the most recent fxStatus was determined.',
    }),
    fxTransactionReference: Type.Optional(
      Type.String({
        description: 'The reference assigned to the FX funding that will fulfil this payment.',
        examples: ['AB123GHI'],
      }),
    ),
  },
  {
    ref: 'PostInstructFxInfo',
    description:
      'FX details relating to a payout that was executed or is still waiting to be executed',
    examples: [
      {
        fxMode: 'MANUAL',
        fxStatus: 'INITIATED',
        fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
        fxTransactionReference: 'AB123GHI',
      },
    ],
  },
)

export type PostInstructFxInfo = Static<typeof PostInstructFxInfoSchema>

export const PayoutScheduleSchema = Type.Object(
  {
    notificationsEnabled: Type.Boolean(),
    scheduleStatus: Type.String({
      description:
        'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
      examples: ['SCHEDULED'],
    }),
    scheduledAt: Type.String({ format: 'date-time' }),
    scheduledBy: Type.Optional(
      Type.String({
        description:
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
        examples: ['Aphra Behn'],
      }),
    ),
    scheduledByPrincipalId: Type.String({
      description: 'ID of the user or application that scheduled the payout',
      examples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'],
    }),
    scheduledFor: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'PayoutSchedule',
    description:
      'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
    examples: [
      {
        notificationsEnabled: true,
        scheduleStatus: 'SCHEDULED',
        scheduledAt: '2000-01-23T04:56:07.000+00:00',
        scheduledBy: 'Aphra Behn',
        scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
        scheduledFor: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  },
)

export type PayoutSchedule = Static<typeof PayoutScheduleSchema>

export const PaymentResponseV4Schema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ examples: ['My Account Name'] })),
    accountNumber: Type.Optional(
      Type.String({
        description: 'The account number for the account which will receive the payment.',
        examples: ['123123232323'],
      }),
    ),
    autoWithdrawnReasonCode: Type.Optional(
      Type.String({
        description:
          'Populated with rejection reason code if the payment was withdrawn automatically at instruct time',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({ description: 'The country code of the payment channel.', examples: ['US'] }),
    ),
    events: Type.Array(PaymentEventResponseSchema),
    filenameReference: Type.Optional(
      Type.String({
        description: 'ACH file payment was submitted in, if applicable',
        examples: ['file ref'],
      }),
    ),
    fundingStatus: Type.String({
      description:
        'Current funding status of the payment. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
    }),
    iban: Type.Optional(
      Type.String({
        description: 'The iban for the payment.',
        examples: ['DE89 3704 0044 0532 0130 00'],
      }),
    ),
    individualIdentificationNumber: Type.Optional(
      Type.String({
        description:
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
        examples: ['1231231adf'],
      }),
    ),
    invertedRate: Type.Optional(
      Type.Number({
        description:
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    isPaymentCcyBaseCcy: Type.Optional(Type.Boolean()),
    payeeAddressCountryCode: Type.Optional(
      Type.String({ description: "The country code of the payee's address.", examples: ['US'] }),
    ),
    payeeId: Type.String({ format: 'uuid', description: 'The id of the paymeee' }),
    paymentAmount: Type.Integer({ description: 'The amount which the payee will receive' }),
    paymentChannelId: Type.Optional(Type.String({ examples: ['123asdf'] })),
    paymentChannelName: Type.Optional(Type.String({ examples: ['My Payment Channel'] })),
    paymentCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
    paymentId: Type.String({ format: 'uuid', description: 'The id of the payment' }),
    paymentMemo: Type.Optional(
      Type.String({ description: 'The payment memo set by the payor', examples: ['Payment memo'] }),
    ),
    paymentMetadata: Type.Optional(
      Type.String({ description: 'Metadata for the payment', examples: ['sample metadata'] }),
    ),
    paymentScheme: Type.Optional(Type.String()),
    paymentTrackingReference: Type.Optional(Type.String()),
    payorId: Type.String({ format: 'uuid', description: 'The id of the payor' }),
    payorName: Type.Optional(Type.String({ description: 'The name of the payor' })),
    payorPaymentId: Type.Optional(Type.String({ examples: ['123123asdf'] })),
    payout: Type.Optional(PaymentResponseV4PayoutSchema),
    postInstructFxInfo: Type.Optional(PostInstructFxInfoSchema),
    quoteId: Type.String({ format: 'uuid', description: 'The quote Id used for the FX' }),
    railsBatchId: Type.Optional(Type.String()),
    railsId: Type.Optional(
      Type.String({
        description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
        examples: ['asdf123'],
        default: 'RAILS ID UNAVAILABLE',
      }),
    ),
    railsPaymentId: Type.Optional(Type.String()),
    rate: Type.Optional(
      Type.Number({
        description:
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    rejectionReason: Type.Optional(Type.String()),
    remoteId: Type.Optional(
      Type.String({
        description:
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
        examples: ['aasdf123'],
      }),
    ),
    remoteSystemId: Type.Optional(
      Type.String({
        description:
          'The velo id of the remote system orchestrating the payment. Not populated for normal Velo payments.',
        examples: ['REMOTE_SYSTEM_ID'],
      }),
    ),
    remoteSystemPaymentId: Type.Optional(
      Type.String({
        description:
          'The id of the payment in the remote system. Not populated for normal Velo payments.',
      }),
    ),
    returnCost: Type.Optional(
      Type.Integer({ description: 'The return cost if a returned payment.', examples: [1232] }),
    ),
    returnReason: Type.Optional(Type.String({ examples: ['Some Reason Value'] })),
    routingNumber: Type.Optional(
      Type.String({
        description: 'The routing number for the payment.',
        examples: ['123123123123'],
      }),
    ),
    schedule: Type.Optional(PayoutScheduleSchema),
    sourceAccountId: Type.String({
      format: 'uuid',
      description: 'The id of the source account from which the payment was taken',
    }),
    sourceAccountName: Type.Optional(
      Type.String({
        description: 'The name of the source account from which the payment was taken',
        examples: ['My Account'],
      }),
    ),
    sourceAmount: Type.Optional(
      Type.Integer({
        description: 'The source amount for the payment (amount debited to make the payment)',
        examples: [12345],
      }),
    ),
    sourceCurrency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
    status: Type.String({
      description:
        'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, RETURNED, WITHDRAWN',
    }),
    submittedDateTime: Type.String({ format: 'date-time' }),
    traceNumber: Type.Optional(
      Type.String({
        description: 'Trace Number assigned to the payment in the ACH file, if applicable',
        examples: ['abodu123'],
      }),
    ),
    transmissionType: Type.Optional(
      Type.String({
        description: 'The transmission type of the payment, e.g. ACH, SAME_DAY_ACH, WIRE, GACHO',
      }),
    ),
    withdrawable: Type.Optional(Type.Boolean()),
    withdrawnReason: Type.Optional(Type.String()),
  },
  {
    ref: 'PaymentResponseV4',
    examples: [
      {
        accountName: 'My Account Name',
        accountNumber: '123123232323',
        autoWithdrawnReasonCode: 'autoWithdrawnReasonCode',
        countryCode: 'US',
        events: [
          {
            accountName: 'accountName',
            accountNumber: 'accountNumber',
            eventDateTime: '2000-01-23T04:56:07.000+00:00',
            eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            eventType: 'eventType',
            iban: 'iban',
            paymentAmount: 1299,
            paymentCurrency: 'EUR',
            principal: 'principal',
            routingNumber: 'routingNumber',
            scheduledAt: '2000-01-23T04:56:07.000+00:00',
            scheduledBy: 'Aphra Behn',
            scheduledFor: '2000-01-23T04:56:07.000+00:00',
            sourceAmount: 1299,
            sourceCurrency: 'EUR',
          },
          {
            accountName: 'accountName',
            accountNumber: 'accountNumber',
            eventDateTime: '2000-01-23T04:56:07.000+00:00',
            eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            eventType: 'eventType',
            iban: 'iban',
            paymentAmount: 1299,
            paymentCurrency: 'EUR',
            principal: 'principal',
            routingNumber: 'routingNumber',
            scheduledAt: '2000-01-23T04:56:07.000+00:00',
            scheduledBy: 'Aphra Behn',
            scheduledFor: '2000-01-23T04:56:07.000+00:00',
            sourceAmount: 1299,
            sourceCurrency: 'EUR',
          },
        ],
        filenameReference: 'file ref',
        fundingStatus: 'fundingStatus',
        iban: 'DE89 3704 0044 0532 0130 00',
        individualIdentificationNumber: '1231231adf',
        invertedRate: 3.616076749251911,
        isPaymentCcyBaseCcy: true,
        payeeAddressCountryCode: 'US',
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        paymentAmount: 7,
        paymentChannelId: '123asdf',
        paymentChannelName: 'My Payment Channel',
        paymentCurrency: 'EUR',
        paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        paymentMemo: 'Payment memo',
        paymentMetadata: 'sample metadata',
        paymentScheme: 'paymentScheme',
        paymentTrackingReference: 'paymentTrackingReference',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        payorPaymentId: '123123asdf',
        payout: {
          payoutFrom: {
            dbaName: 'dbaName',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payoutTo: {
            dbaName: 'dbaName',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        },
        postInstructFxInfo: {
          fxMode: 'MANUAL',
          fxStatus: 'INITIATED',
          fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
          fxTransactionReference: 'AB123GHI',
        },
        quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        railsBatchId: 'railsBatchId',
        railsId: 'asdf123',
        railsPaymentId: 'railsPaymentId',
        rate: 9.301444243932576,
        rejectionReason: 'rejectionReason',
        remoteId: 'aasdf123',
        remoteSystemId: 'REMOTE_SYSTEM_ID',
        remoteSystemPaymentId: 'remoteSystemPaymentId',
        returnCost: 1232,
        returnReason: 'Some Reason Value',
        routingNumber: '123123123123',
        schedule: {
          notificationsEnabled: true,
          scheduleStatus: 'SCHEDULED',
          scheduledAt: '2000-01-23T04:56:07.000+00:00',
          scheduledBy: 'Aphra Behn',
          scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
          scheduledFor: '2000-01-23T04:56:07.000+00:00',
        },
        sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        sourceAccountName: 'My Account',
        sourceAmount: 12345,
        sourceCurrency: 'EUR',
        status: 'status',
        submittedDateTime: '2000-01-23T04:56:07.000+00:00',
        traceNumber: 'abodu123',
        transmissionType: 'transmissionType',
        withdrawable: true,
        withdrawnReason: 'withdrawnReason',
      },
    ],
  },
)

export type PaymentResponseV4 = Static<typeof PaymentResponseV4Schema>

export const PagedPayeeResponseV3LinksSchema = Type.Object(
  { href: Type.Optional(Type.String()), rel: Type.Optional(Type.String()) },
  { ref: 'PagedPayeeResponseV3_links', examples: [{ href: 'href', rel: 'rel' }] },
)

export type PagedPayeeResponseV3Links = Static<typeof PagedPayeeResponseV3LinksSchema>

export const PagedPayeeInvitationStatusResponseV3PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer()),
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    totalElements: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PagedPayeeInvitationStatusResponseV3_page',
    examples: [{ numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 }],
  },
)

export type PagedPayeeInvitationStatusResponseV3Page = Static<
  typeof PagedPayeeInvitationStatusResponseV3PageSchema
>

export const PayoutPrincipalSchema = Type.Object(
  {
    principal: Type.String({
      description: 'Email address if principal is a user or ID if application.',
    }),
    principalId: Type.String({ format: 'uuid', description: 'The id of the principal.' }),
  },
  {
    ref: 'PayoutPrincipal',
    description: 'Details of principal participating in a payout.',
    examples: [{ principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  },
)

export type PayoutPrincipal = Static<typeof PayoutPrincipalSchema>

export const GetPaymentsForPayoutResponseV4SummarySchema = Type.Object(
  {
    confirmedPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have been confirmed.',
      }),
    ),
    incompletePayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which are incomplete.',
      }),
    ),
    instructed: Type.Optional(PayoutPrincipalSchema),
    instructedDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time at which the payout was instructed.',
      }),
    ),
    payoutFrom: Type.Optional(PayoutPayorSchema),
    payoutMemo: Type.Optional(Type.String({ description: 'The memo attached to the payout.' })),
    payoutStatus: Type.Optional(
      Type.String({
        description:
          'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      }),
    ),
    payoutTo: Type.Optional(PayoutPayorSchema),
    payoutType: Type.Optional(
      Type.String({
        description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
      }),
    ),
    quoted: Type.Optional(PayoutPrincipalSchema),
    quotedDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time at which the payout was quoted.',
      }),
    ),
    releasedPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have been released.',
      }),
    ),
    returnedPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have been returned.',
      }),
    ),
    schedule: Type.Optional(PayoutScheduleSchema),
    submittedDateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date/time at which the payout was submitted.',
      }),
    ),
    submitting: Type.Optional(PayoutPayorSchema),
    totalPayments: Type.Optional(
      Type.Integer({ description: 'The count of payments within the payout.' }),
    ),
    withdrawn: Type.Optional(PayoutPrincipalSchema),
    withdrawnDateTime: Type.Optional(Type.String({ format: 'date-time' })),
    withdrawnPayments: Type.Optional(
      Type.Integer({
        description: 'The count of payments within the payout which have been withdrawn.',
      }),
    ),
  },
  {
    ref: 'GetPaymentsForPayoutResponseV4_summary',
    examples: [
      {
        confirmedPayments: 6,
        incompletePayments: 5,
        instructed: { principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
        instructedDateTime: '2000-01-23T04:56:07.000+00:00',
        payoutFrom: {
          dbaName: 'dbaName',
          payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payorName: 'payorName',
          principal: 'principal',
          principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        payoutMemo: 'payoutMemo',
        payoutStatus: 'payoutStatus',
        payoutTo: {
          dbaName: 'dbaName',
          payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payorName: 'payorName',
          principal: 'principal',
          principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        payoutType: 'payoutType',
        quoted: { principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
        quotedDateTime: '2000-01-23T04:56:07.000+00:00',
        releasedPayments: 1,
        returnedPayments: 5,
        schedule: {
          notificationsEnabled: true,
          scheduleStatus: 'SCHEDULED',
          scheduledAt: '2000-01-23T04:56:07.000+00:00',
          scheduledBy: 'Aphra Behn',
          scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
          scheduledFor: '2000-01-23T04:56:07.000+00:00',
        },
        submittedDateTime: '2000-01-23T04:56:07.000+00:00',
        submitting: {
          dbaName: 'dbaName',
          payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          payorName: 'payorName',
          principal: 'principal',
          principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        totalPayments: 0,
        withdrawn: { principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
        withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
        withdrawnPayments: 2,
      },
    ],
  },
)

export type GetPaymentsForPayoutResponseV4Summary = Static<
  typeof GetPaymentsForPayoutResponseV4SummarySchema
>

export const GetPaymentsForPayoutResponseV4Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentResponseV4Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
    summary: Type.Optional(GetPaymentsForPayoutResponseV4SummarySchema),
  },
  {
    ref: 'GetPaymentsForPayoutResponseV4',
    description: 'List Payments for payout',
    examples: [
      {
        content: [
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            autoWithdrawnReasonCode: 'autoWithdrawnReasonCode',
            countryCode: 'US',
            events: [
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 3.616076749251911,
            isPaymentCcyBaseCcy: true,
            payeeAddressCountryCode: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 7,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'EUR',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentMetadata: 'sample metadata',
            paymentScheme: 'paymentScheme',
            paymentTrackingReference: 'paymentTrackingReference',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            payout: {
              payoutFrom: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payoutTo: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            },
            postInstructFxInfo: {
              fxMode: 'MANUAL',
              fxStatus: 'INITIATED',
              fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
              fxTransactionReference: 'AB123GHI',
            },
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 9.301444243932576,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            remoteSystemId: 'REMOTE_SYSTEM_ID',
            remoteSystemPaymentId: 'remoteSystemPaymentId',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            schedule: {
              notificationsEnabled: true,
              scheduleStatus: 'SCHEDULED',
              scheduledAt: '2000-01-23T04:56:07.000+00:00',
              scheduledBy: 'Aphra Behn',
              scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
              scheduledFor: '2000-01-23T04:56:07.000+00:00',
            },
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'EUR',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
            transmissionType: 'transmissionType',
            withdrawable: true,
            withdrawnReason: 'withdrawnReason',
          },
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            autoWithdrawnReasonCode: 'autoWithdrawnReasonCode',
            countryCode: 'US',
            events: [
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 3.616076749251911,
            isPaymentCcyBaseCcy: true,
            payeeAddressCountryCode: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 7,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'EUR',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentMetadata: 'sample metadata',
            paymentScheme: 'paymentScheme',
            paymentTrackingReference: 'paymentTrackingReference',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            payout: {
              payoutFrom: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payoutTo: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            },
            postInstructFxInfo: {
              fxMode: 'MANUAL',
              fxStatus: 'INITIATED',
              fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
              fxTransactionReference: 'AB123GHI',
            },
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 9.301444243932576,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            remoteSystemId: 'REMOTE_SYSTEM_ID',
            remoteSystemPaymentId: 'remoteSystemPaymentId',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            schedule: {
              notificationsEnabled: true,
              scheduleStatus: 'SCHEDULED',
              scheduledAt: '2000-01-23T04:56:07.000+00:00',
              scheduledBy: 'Aphra Behn',
              scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
              scheduledFor: '2000-01-23T04:56:07.000+00:00',
            },
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'EUR',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
            transmissionType: 'transmissionType',
            withdrawable: true,
            withdrawnReason: 'withdrawnReason',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
        summary: {
          confirmedPayments: 6,
          incompletePayments: 5,
          instructed: {
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          instructedDateTime: '2000-01-23T04:56:07.000+00:00',
          payoutFrom: {
            dbaName: 'dbaName',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          payoutMemo: 'payoutMemo',
          payoutStatus: 'payoutStatus',
          payoutTo: {
            dbaName: 'dbaName',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          payoutType: 'payoutType',
          quoted: { principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
          quotedDateTime: '2000-01-23T04:56:07.000+00:00',
          releasedPayments: 1,
          returnedPayments: 5,
          schedule: {
            notificationsEnabled: true,
            scheduleStatus: 'SCHEDULED',
            scheduledAt: '2000-01-23T04:56:07.000+00:00',
            scheduledBy: 'Aphra Behn',
            scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
            scheduledFor: '2000-01-23T04:56:07.000+00:00',
          },
          submittedDateTime: '2000-01-23T04:56:07.000+00:00',
          submitting: {
            dbaName: 'dbaName',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          totalPayments: 0,
          withdrawn: {
            principal: 'principal',
            principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
          withdrawnPayments: 2,
        },
      },
    ],
  },
)

export type GetPaymentsForPayoutResponseV4 = Static<typeof GetPaymentsForPayoutResponseV4Schema>

export const GetPayoutStatisticsSchema = Type.Object(
  { thisMonthFailedPaymentsCount: Type.Integer(), thisMonthPayoutsCount: Type.Integer() },
  {
    ref: 'GetPayoutStatistics',
    examples: [{ thisMonthFailedPaymentsCount: 6, thisMonthPayoutsCount: 0 }],
  },
)

export type GetPayoutStatistics = Static<typeof GetPayoutStatisticsSchema>

export const SourceAccountSummarySchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'ISO-4217 3 character currency code',
        examples: ['EUR'],
      }),
    ),
    sourceAccountId: Type.String({ format: 'uuid' }),
    totalCost: Type.Integer({ examples: [3344] }),
  },
  {
    ref: 'SourceAccountSummary',
    examples: [
      { currency: 'EUR', sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', totalCost: 3344 },
    ],
  },
)

export type SourceAccountSummary = Static<typeof SourceAccountSummarySchema>

export const PayoutSummaryAuditSchema = Type.Object(
  {
    dateTime: Type.Optional(Type.String({ format: 'date-time' })),
    fxSummaries: Type.Optional(Type.Array(FxSummarySchema)),
    instructedDateTime: Type.Optional(Type.String()),
    payorId: Type.Optional(Type.String({ format: 'uuid' })),
    payorName: Type.String(),
    payoutId: Type.Optional(Type.String({ format: 'uuid' })),
    payoutMemo: Type.Optional(Type.String()),
    payoutType: Type.String({
      description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
    }),
    schedule: Type.Optional(PayoutScheduleSchema),
    sourceAccountSummary: Type.Optional(Type.Array(SourceAccountSummarySchema)),
    status: Type.String({
      description:
        'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
    }),
    submittedDateTime: Type.String(),
    totalIncompletePayments: Type.Optional(Type.Integer()),
    totalPayments: Type.Optional(Type.Integer()),
    totalReturnedPayments: Type.Optional(Type.Integer()),
    totalWithdrawnPayments: Type.Optional(Type.Integer()),
    withdrawnDateTime: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'PayoutSummaryAudit',
    examples: [
      {
        dateTime: '2000-01-23T04:56:07.000+00:00',
        fxSummaries: [
          {
            creationDateTime: '2000-01-23T04:56:07.000+00:00',
            fundingStatus: 'fundingStatus',
            invertedRate: 123.23,
            paymentCurrency: 'EUR',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            rate: 123.23,
            sourceCurrency: 'EUR',
            status: 'status',
            totalCost: 5,
            totalPaymentAmount: 34235,
          },
          {
            creationDateTime: '2000-01-23T04:56:07.000+00:00',
            fundingStatus: 'fundingStatus',
            invertedRate: 123.23,
            paymentCurrency: 'EUR',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            rate: 123.23,
            sourceCurrency: 'EUR',
            status: 'status',
            totalCost: 5,
            totalPaymentAmount: 34235,
          },
        ],
        instructedDateTime: 'instructedDateTime',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payoutMemo: 'payoutMemo',
        payoutType: 'payoutType',
        schedule: {
          notificationsEnabled: true,
          scheduleStatus: 'SCHEDULED',
          scheduledAt: '2000-01-23T04:56:07.000+00:00',
          scheduledBy: 'Aphra Behn',
          scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
          scheduledFor: '2000-01-23T04:56:07.000+00:00',
        },
        sourceAccountSummary: [
          {
            currency: 'EUR',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            totalCost: 3344,
          },
          {
            currency: 'EUR',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            totalCost: 3344,
          },
        ],
        status: 'status',
        submittedDateTime: 'submittedDateTime',
        totalIncompletePayments: 6,
        totalPayments: 0,
        totalReturnedPayments: 1,
        totalWithdrawnPayments: 5,
        withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  },
)

export type PayoutSummaryAudit = Static<typeof PayoutSummaryAuditSchema>

export const GetPayoutsResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(PayoutSummaryAuditSchema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'GetPayoutsResponse',
    description: 'List Payouts Response',
    examples: [
      {
        content: [
          {
            dateTime: '2000-01-23T04:56:07.000+00:00',
            fxSummaries: [
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 123.23,
                paymentCurrency: 'EUR',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 123.23,
                sourceCurrency: 'EUR',
                status: 'status',
                totalCost: 5,
                totalPaymentAmount: 34235,
              },
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 123.23,
                paymentCurrency: 'EUR',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 123.23,
                sourceCurrency: 'EUR',
                status: 'status',
                totalCost: 5,
                totalPaymentAmount: 34235,
              },
            ],
            instructedDateTime: 'instructedDateTime',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payoutMemo: 'payoutMemo',
            payoutType: 'payoutType',
            schedule: {
              notificationsEnabled: true,
              scheduleStatus: 'SCHEDULED',
              scheduledAt: '2000-01-23T04:56:07.000+00:00',
              scheduledBy: 'Aphra Behn',
              scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
              scheduledFor: '2000-01-23T04:56:07.000+00:00',
            },
            sourceAccountSummary: [
              {
                currency: 'EUR',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3344,
              },
              {
                currency: 'EUR',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3344,
              },
            ],
            status: 'status',
            submittedDateTime: 'submittedDateTime',
            totalIncompletePayments: 6,
            totalPayments: 0,
            totalReturnedPayments: 1,
            totalWithdrawnPayments: 5,
            withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
          },
          {
            dateTime: '2000-01-23T04:56:07.000+00:00',
            fxSummaries: [
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 123.23,
                paymentCurrency: 'EUR',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 123.23,
                sourceCurrency: 'EUR',
                status: 'status',
                totalCost: 5,
                totalPaymentAmount: 34235,
              },
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 123.23,
                paymentCurrency: 'EUR',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 123.23,
                sourceCurrency: 'EUR',
                status: 'status',
                totalCost: 5,
                totalPaymentAmount: 34235,
              },
            ],
            instructedDateTime: 'instructedDateTime',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payoutMemo: 'payoutMemo',
            payoutType: 'payoutType',
            schedule: {
              notificationsEnabled: true,
              scheduleStatus: 'SCHEDULED',
              scheduledAt: '2000-01-23T04:56:07.000+00:00',
              scheduledBy: 'Aphra Behn',
              scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
              scheduledFor: '2000-01-23T04:56:07.000+00:00',
            },
            sourceAccountSummary: [
              {
                currency: 'EUR',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3344,
              },
              {
                currency: 'EUR',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3344,
              },
            ],
            status: 'status',
            submittedDateTime: 'submittedDateTime',
            totalIncompletePayments: 6,
            totalPayments: 0,
            totalReturnedPayments: 1,
            totalWithdrawnPayments: 5,
            withdrawnDateTime: '2000-01-23T04:56:07.000+00:00',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type GetPayoutsResponse = Static<typeof GetPayoutsResponseSchema>

export const SourceAccountSummaryV3Schema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    sourceAccountId: Type.String({ format: 'uuid' }),
    totalCost: Type.Integer({ examples: [3434] }),
  },
  {
    ref: 'SourceAccountSummaryV3',
    examples: [
      {
        currency: 'currency',
        sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        totalCost: 3434,
      },
    ],
  },
)

export type SourceAccountSummaryV3 = Static<typeof SourceAccountSummaryV3Schema>

export const PayoutSummaryAuditV3Schema = Type.Object(
  {
    fxSummaries: Type.Optional(Type.Array(FxSummaryV3Schema)),
    instructedDateTime: Type.Optional(Type.String()),
    payorId: Type.Optional(Type.String({ format: 'uuid' })),
    payoutId: Type.String({ format: 'uuid' }),
    payoutMemo: Type.Optional(Type.String()),
    sourceAccountSummary: Type.Optional(Type.Array(SourceAccountSummaryV3Schema)),
    status: Type.String({
      description:
        'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
    }),
    submittedDateTime: Type.String(),
    totalFailedPayments: Type.Optional(Type.Integer({ examples: [123] })),
    totalIncompletePayments: Type.Optional(Type.Integer({ examples: [123] })),
    totalPayments: Type.Optional(Type.Integer({ examples: [123] })),
    withdrawnDateTime: Type.Optional(Type.String()),
  },
  {
    ref: 'PayoutSummaryAuditV3',
    examples: [
      {
        fxSummaries: [
          {
            creationDateTime: '2000-01-23T04:56:07.000+00:00',
            fundingStatus: 'fundingStatus',
            invertedRate: 1.12,
            paymentCurrency: 'paymentCurrency',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            rate: 1.12,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
            totalCost: 1234,
            totalPaymentAmount: 1234,
          },
          {
            creationDateTime: '2000-01-23T04:56:07.000+00:00',
            fundingStatus: 'fundingStatus',
            invertedRate: 1.12,
            paymentCurrency: 'paymentCurrency',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            rate: 1.12,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
            totalCost: 1234,
            totalPaymentAmount: 1234,
          },
        ],
        instructedDateTime: 'instructedDateTime',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payoutMemo: 'payoutMemo',
        sourceAccountSummary: [
          {
            currency: 'currency',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            totalCost: 3434,
          },
          {
            currency: 'currency',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            totalCost: 3434,
          },
        ],
        status: 'status',
        submittedDateTime: 'submittedDateTime',
        totalFailedPayments: 123,
        totalIncompletePayments: 123,
        totalPayments: 123,
        withdrawnDateTime: 'withdrawnDateTime',
      },
    ],
  },
)

export type PayoutSummaryAuditV3 = Static<typeof PayoutSummaryAuditV3Schema>

export const GetPayoutsResponseV3PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [12] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [25] })),
    totalElements: Type.Optional(Type.Integer({ examples: [123] })),
    totalPages: Type.Optional(Type.Integer({ examples: [123] })),
  },
  {
    ref: 'GetPayoutsResponseV3_page',
    examples: [
      { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 123, totalPages: 123 },
    ],
  },
)

export type GetPayoutsResponseV3Page = Static<typeof GetPayoutsResponseV3PageSchema>

export const GetPayoutsResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PayoutSummaryAuditV3Schema)),
    links: Type.Optional(Type.Array(GetPayoutsResponseV3LinksSchema)),
    page: Type.Optional(GetPayoutsResponseV3PageSchema),
  },
  {
    ref: 'GetPayoutsResponseV3',
    description: 'List Payouts Response',
    examples: [
      {
        content: [
          {
            fxSummaries: [
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 1.12,
                paymentCurrency: 'paymentCurrency',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 1.12,
                sourceCurrency: 'sourceCurrency',
                status: 'status',
                totalCost: 1234,
                totalPaymentAmount: 1234,
              },
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 1.12,
                paymentCurrency: 'paymentCurrency',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 1.12,
                sourceCurrency: 'sourceCurrency',
                status: 'status',
                totalCost: 1234,
                totalPaymentAmount: 1234,
              },
            ],
            instructedDateTime: 'instructedDateTime',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payoutMemo: 'payoutMemo',
            sourceAccountSummary: [
              {
                currency: 'currency',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3434,
              },
              {
                currency: 'currency',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3434,
              },
            ],
            status: 'status',
            submittedDateTime: 'submittedDateTime',
            totalFailedPayments: 123,
            totalIncompletePayments: 123,
            totalPayments: 123,
            withdrawnDateTime: 'withdrawnDateTime',
          },
          {
            fxSummaries: [
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 1.12,
                paymentCurrency: 'paymentCurrency',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 1.12,
                sourceCurrency: 'sourceCurrency',
                status: 'status',
                totalCost: 1234,
                totalPaymentAmount: 1234,
              },
              {
                creationDateTime: '2000-01-23T04:56:07.000+00:00',
                fundingStatus: 'fundingStatus',
                invertedRate: 1.12,
                paymentCurrency: 'paymentCurrency',
                quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                rate: 1.12,
                sourceCurrency: 'sourceCurrency',
                status: 'status',
                totalCost: 1234,
                totalPaymentAmount: 1234,
              },
            ],
            instructedDateTime: 'instructedDateTime',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payoutMemo: 'payoutMemo',
            sourceAccountSummary: [
              {
                currency: 'currency',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3434,
              },
              {
                currency: 'currency',
                sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                totalCost: 3434,
              },
            ],
            status: 'status',
            submittedDateTime: 'submittedDateTime',
            totalFailedPayments: 123,
            totalIncompletePayments: 123,
            totalPayments: 123,
            withdrawnDateTime: 'withdrawnDateTime',
          },
        ],
        links: [
          { href: 'https://example.com', rel: 'first' },
          { href: 'https://example.com', rel: 'first' },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 123, totalPages: 123 },
      },
    ],
  },
)

export type GetPayoutsResponseV3 = Static<typeof GetPayoutsResponseV3Schema>

export const IbanSchema = Type.String({
  ref: 'Iban',
  pattern: '^[A-Za-z0-9]+$',
  minLength: 15,
  maxLength: 34,
  description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
  examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
})

export type Iban = Static<typeof IbanSchema>

export const IndividualV3NameSchema = Type.Object(
  {
    firstName: Type.String({ minLength: 1, maxLength: 40, examples: ['Bob'] }),
    lastName: Type.String({ minLength: 1, maxLength: 40, examples: ['Smith'] }),
    otherNames: Type.Optional(Type.String({ minLength: 1, maxLength: 40, examples: ['A'] })),
    title: Type.Optional(Type.String({ minLength: 1, maxLength: 10, examples: ['Mr'] })),
  },
  {
    ref: 'IndividualV3_name',
    examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' }],
  },
)

export type IndividualV3Name = Static<typeof IndividualV3NameSchema>

export const IndividualV3Schema = Type.Object(
  {
    dateOfBirth: Type.String({
      description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
      examples: ['1985-01-01'],
      readOnly: true,
    }),
    name: IndividualV3NameSchema,
    nationalIdentification: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 30,
        description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
        examples: ['AB123456C'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IndividualV3',
    examples: [
      {
        dateOfBirth: '1985-01-01',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
        nationalIdentification: 'AB123456C',
      },
    ],
  },
)

export type IndividualV3 = Static<typeof IndividualV3Schema>

export const IndividualV4Schema = Type.Object(
  {
    dateOfBirth: Type.String({
      description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
      examples: ['1985-01-01'],
      readOnly: true,
    }),
    name: IndividualV3NameSchema,
    nationalIdentification: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 30,
        description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
        examples: ['AB123456C'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'IndividualV4',
    examples: [
      {
        dateOfBirth: '1985-01-01',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
        nationalIdentification: 'AB123456C',
      },
    ],
  },
)

export type IndividualV4 = Static<typeof IndividualV4Schema>

export const InstructPayoutRequestV3Schema = Type.Object(
  {
    fxRateDegredationThresholdPercentage: Type.Optional(
      Type.Number({
        description: 'Halt instruction if the FX rates have become worse since the last quote',
      }),
    ),
  },
  {
    ref: 'InstructPayoutRequestV3',
    examples: [{ fxRateDegredationThresholdPercentage: 0.8008282 }],
  },
)

export type InstructPayoutRequestV3 = Static<typeof InstructPayoutRequestV3Schema>

export const InvitationStatusV3Schema = Type.String({ ref: 'InvitationStatusV3' })

export type InvitationStatusV3 = Static<typeof InvitationStatusV3Schema>

export const InvitationStatusV4Schema = Type.String({ ref: 'InvitationStatusV4' })

export type InvitationStatusV4 = Static<typeof InvitationStatusV4Schema>

export const InvitePayeeRequestV3Schema = Type.Object(
  { payorId: Type.String({ format: 'uuid', examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }) },
  { ref: 'InvitePayeeRequestV3', examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] },
)

export type InvitePayeeRequestV3 = Static<typeof InvitePayeeRequestV3Schema>

export const InvitePayeeRequestV4Schema = Type.Object(
  { payorId: Type.String({ format: 'uuid', examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }) },
  { ref: 'InvitePayeeRequestV4', examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] },
)

export type InvitePayeeRequestV4 = Static<typeof InvitePayeeRequestV4Schema>

export const InviteUserRequestSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'the email address of the invited user',
      examples: ['foo@example.com'],
    }),
    entityId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The payorId or payeeId or null if the user is a backoffice admin\n',
          examples: ['7fffa261-ac68-49e6-b605-d24a444d9206'],
        }),
        Type.Null(),
      ]),
    ),
    firstName: Type.Optional(Type.String({ minLength: 1, maxLength: 128, examples: ['John'] })),
    lastName: Type.Optional(Type.String({ minLength: 1, maxLength: 128, examples: ['Doe'] })),
    mfaType: Type.Union([Type.Literal('SMS'), Type.Literal('YUBIKEY'), Type.Literal('TOTP')], {
      description:
        '<p>The MFA type that the user will use</p>\n<p>The type may be conditional on the role(s) the user has</p>\n',
      examples: ['TOTP'],
    }),
    primaryContactNumber: Type.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      description: 'The main contact number for the user\n',
      examples: ['11235555555'],
    }),
    roles: Type.Array(Type.String(), {
      description:
        'The role(s) for the user\nThe role must exist\nThe role can be a custom role or a system role but the invoker must have the permissions to assign the role\nSystem roles are: velo.backoffice.admin, velo.payor.master_admin, velo.payor.admin, velo.payor.support, velo.payee.admin, velo.payee.support\n',
      examples: [['velo.payor.admin']],
    }),
    secondaryContactNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The secondary contact number for the user\n',
          examples: ['11235555550'],
        }),
        Type.Null(),
      ]),
    ),
    smsNumber: Type.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      description: 'The phone number of a device that the user can receive sms messages on\n',
      examples: ['11235555555'],
    }),
    userType: Type.Optional(
      Type.Union([Type.Literal('BACKOFFICE'), Type.Literal('PAYOR'), Type.Literal('PAYEE')], {
        description: 'Will default to PAYOR if not provided but entityId is provided',
        examples: ['PAYEE'],
      }),
    ),
    verificationCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            "Optional property that MUST be suppied when manually verifying a user\nThe user's smsNumber is registered via a separate endpoint and an OTP sent to them\n",
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'InviteUserRequest',
    examples: [
      {
        email: 'foo@example.com',
        entityId: '7fffa261-ac68-49e6-b605-d24a444d9206',
        firstName: 'John',
        lastName: 'Doe',
        mfaType: 'TOTP',
        primaryContactNumber: '11235555555',
        roles: ['velo.payor.admin'],
        secondaryContactNumber: '11235555550',
        smsNumber: '11235555555',
        userType: 'PAYEE',
        verificationCode: '123456',
      },
    ],
  },
)

export type InviteUserRequest = Static<typeof InviteUserRequestSchema>

export const IsoCountryCodeSchema = Type.String({
  ref: 'IsoCountryCode',
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
  description:
    'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
  examples: ['US'],
})

export type IsoCountryCode = Static<typeof IsoCountryCodeSchema>

export const IsoCurrencySchema = Type.String({
  ref: 'IsoCurrency',
  pattern: '^[A-Z]{3}$',
  minLength: 3,
  maxLength: 3,
  description:
    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
  examples: ['USD'],
})

export type IsoCurrency = Static<typeof IsoCurrencySchema>

export const KycStateSchema = Type.String({
  ref: 'KycState',
  description:
    'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
  examples: ['PASSED_KYC'],
  readOnly: true,
})

export type KycState = Static<typeof KycStateSchema>

export const LanguageV3Schema = Type.String({
  ref: 'LanguageV3',
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  examples: ['en-US'],
})

export type LanguageV3 = Static<typeof LanguageV3Schema>

export const LanguageV4Schema = Type.String({
  ref: 'LanguageV4',
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  examples: ['en-US'],
})

export type LanguageV4 = Static<typeof LanguageV4Schema>

export const LinkForResponseSchema = Type.Object(
  { href: Type.Optional(Type.String()), rel: Type.Optional(Type.String()) },
  { ref: 'LinkForResponse', examples: [{ href: 'href', rel: 'rel' }] },
)

export type LinkForResponse = Static<typeof LinkForResponseSchema>

export const ListFundingAccountsResponseV2LinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: [
          'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        ],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'ListFundingAccountsResponseV2_links',
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  },
)

export type ListFundingAccountsResponseV2Links = Static<
  typeof ListFundingAccountsResponseV2LinksSchema
>

export const ListFundingAccountsResponseV2PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [1] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [25] })),
    totalElements: Type.Optional(Type.Integer({ examples: [1] })),
    totalPages: Type.Optional(Type.Integer({ examples: [2] })),
  },
  {
    ref: 'ListFundingAccountsResponseV2_page',
    examples: [{ numberOfElements: 1, page: 1, pageSize: 25, totalElements: 1, totalPages: 2 }],
  },
)

export type ListFundingAccountsResponseV2Page = Static<
  typeof ListFundingAccountsResponseV2PageSchema
>

export const ListFundingAccountsResponseV2Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(FundingAccountResponseV2Schema)),
    links: Type.Optional(Type.Array(ListFundingAccountsResponseV2LinksSchema)),
    page: Type.Optional(ListFundingAccountsResponseV2PageSchema),
  },
  {
    ref: 'ListFundingAccountsResponseV2',
    description: 'List Funding Accounts Response Object',
    examples: [
      {
        content: [
          {
            accountName: 'Payor Corp',
            accountNumber: '7001001234',
            archived: true,
            country: 'US',
            currency: 'USD',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            name: 'My Funding Account',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            routingNumber: 12345678,
            type: 'FBO',
          },
          {
            accountName: 'Payor Corp',
            accountNumber: '7001001234',
            archived: true,
            country: 'US',
            currency: 'USD',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            name: 'My Funding Account',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            routingNumber: 12345678,
            type: 'FBO',
          },
        ],
        links: [
          {
            href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
            rel: 'first',
          },
          {
            href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 1, page: 1, pageSize: 25, totalElements: 1, totalPages: 2 },
      },
    ],
  },
)

export type ListFundingAccountsResponseV2 = Static<typeof ListFundingAccountsResponseV2Schema>

export const ListPaymentsResponseV3PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [12] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [25] })),
    totalElements: Type.Optional(Type.Integer({ examples: [12] })),
    totalPages: Type.Optional(Type.Integer({ examples: [12] })),
  },
  {
    ref: 'ListPaymentsResponseV3_page',
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 }],
  },
)

export type ListPaymentsResponseV3Page = Static<typeof ListPaymentsResponseV3PageSchema>

export const ListPaymentsResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentResponseV3Schema)),
    links: Type.Optional(Type.Array(GetPayoutsResponseV3LinksSchema)),
    page: Type.Optional(ListPaymentsResponseV3PageSchema),
  },
  {
    ref: 'ListPaymentsResponseV3',
    description: 'List Payments Response Object',
    examples: [
      {
        content: [
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            countryCode: 'US',
            events: [
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 1.4658129,
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 0,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentScheme: 'paymentScheme',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 6.0274563,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
          },
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            countryCode: 'US',
            events: [
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
              {
                accountName: 'My account',
                accountNumber: '123123123',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'DE89 3704 0044 0532 0130 00',
                paymentAmount: 1299,
                paymentCurrency: 'paymentCurrency',
                principal: 'Prinicple example',
                routingNumber: '123123123',
                sourceAmount: 1299,
                sourceCurrency: 'sourceCurrency',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 1.4658129,
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 0,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentScheme: 'paymentScheme',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 6.0274563,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
          },
        ],
        links: [
          { href: 'https://example.com', rel: 'first' },
          { href: 'https://example.com', rel: 'first' },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 },
      },
    ],
  },
)

export type ListPaymentsResponseV3 = Static<typeof ListPaymentsResponseV3Schema>

export const ListPaymentsResponseV4Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentResponseV4Schema)),
    links: Type.Optional(Type.Array(GetPayoutsResponseV3LinksSchema)),
    page: Type.Optional(ListPaymentsResponseV3PageSchema),
  },
  {
    ref: 'ListPaymentsResponseV4',
    description: 'List Payments Response Object',
    examples: [
      {
        content: [
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            autoWithdrawnReasonCode: 'autoWithdrawnReasonCode',
            countryCode: 'US',
            events: [
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 3.616076749251911,
            isPaymentCcyBaseCcy: true,
            payeeAddressCountryCode: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 7,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'EUR',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentMetadata: 'sample metadata',
            paymentScheme: 'paymentScheme',
            paymentTrackingReference: 'paymentTrackingReference',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            payout: {
              payoutFrom: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payoutTo: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            },
            postInstructFxInfo: {
              fxMode: 'MANUAL',
              fxStatus: 'INITIATED',
              fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
              fxTransactionReference: 'AB123GHI',
            },
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 9.301444243932576,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            remoteSystemId: 'REMOTE_SYSTEM_ID',
            remoteSystemPaymentId: 'remoteSystemPaymentId',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            schedule: {
              notificationsEnabled: true,
              scheduleStatus: 'SCHEDULED',
              scheduledAt: '2000-01-23T04:56:07.000+00:00',
              scheduledBy: 'Aphra Behn',
              scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
              scheduledFor: '2000-01-23T04:56:07.000+00:00',
            },
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'EUR',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
            transmissionType: 'transmissionType',
            withdrawable: true,
            withdrawnReason: 'withdrawnReason',
          },
          {
            accountName: 'My Account Name',
            accountNumber: '123123232323',
            autoWithdrawnReasonCode: 'autoWithdrawnReasonCode',
            countryCode: 'US',
            events: [
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
              {
                accountName: 'accountName',
                accountNumber: 'accountNumber',
                eventDateTime: '2000-01-23T04:56:07.000+00:00',
                eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                eventType: 'eventType',
                iban: 'iban',
                paymentAmount: 1299,
                paymentCurrency: 'EUR',
                principal: 'principal',
                routingNumber: 'routingNumber',
                scheduledAt: '2000-01-23T04:56:07.000+00:00',
                scheduledBy: 'Aphra Behn',
                scheduledFor: '2000-01-23T04:56:07.000+00:00',
                sourceAmount: 1299,
                sourceCurrency: 'EUR',
              },
            ],
            filenameReference: 'file ref',
            fundingStatus: 'fundingStatus',
            iban: 'DE89 3704 0044 0532 0130 00',
            individualIdentificationNumber: '1231231adf',
            invertedRate: 3.616076749251911,
            isPaymentCcyBaseCcy: true,
            payeeAddressCountryCode: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentAmount: 7,
            paymentChannelId: '123asdf',
            paymentChannelName: 'My Payment Channel',
            paymentCurrency: 'EUR',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            paymentMemo: 'Payment memo',
            paymentMetadata: 'sample metadata',
            paymentScheme: 'paymentScheme',
            paymentTrackingReference: 'paymentTrackingReference',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            payorPaymentId: '123123asdf',
            payout: {
              payoutFrom: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
              payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              payoutTo: {
                dbaName: 'dbaName',
                payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
                payorName: 'payorName',
                principal: 'principal',
                principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              },
            },
            postInstructFxInfo: {
              fxMode: 'MANUAL',
              fxStatus: 'INITIATED',
              fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
              fxTransactionReference: 'AB123GHI',
            },
            quoteId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            railsBatchId: 'railsBatchId',
            railsId: 'asdf123',
            railsPaymentId: 'railsPaymentId',
            rate: 9.301444243932576,
            rejectionReason: 'rejectionReason',
            remoteId: 'aasdf123',
            remoteSystemId: 'REMOTE_SYSTEM_ID',
            remoteSystemPaymentId: 'remoteSystemPaymentId',
            returnCost: 1232,
            returnReason: 'Some Reason Value',
            routingNumber: '123123123123',
            schedule: {
              notificationsEnabled: true,
              scheduleStatus: 'SCHEDULED',
              scheduledAt: '2000-01-23T04:56:07.000+00:00',
              scheduledBy: 'Aphra Behn',
              scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
              scheduledFor: '2000-01-23T04:56:07.000+00:00',
            },
            sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAccountName: 'My Account',
            sourceAmount: 12345,
            sourceCurrency: 'EUR',
            status: 'status',
            submittedDateTime: '2000-01-23T04:56:07.000+00:00',
            traceNumber: 'abodu123',
            transmissionType: 'transmissionType',
            withdrawable: true,
            withdrawnReason: 'withdrawnReason',
          },
        ],
        links: [
          { href: 'https://example.com', rel: 'first' },
          { href: 'https://example.com', rel: 'first' },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 },
      },
    ],
  },
)

export type ListPaymentsResponseV4 = Static<typeof ListPaymentsResponseV4Schema>

export const NotificationsV2Schema = Type.Object(
  { minimumBalance: Type.Optional(Type.Integer({ examples: [120000] })) },
  { ref: 'NotificationsV2', examples: [{ minimumBalance: 120000 }] },
)

export type NotificationsV2 = Static<typeof NotificationsV2Schema>

export const SourceAccountResponseV2Schema = Type.Object(
  {
    accountType: Type.String({ examples: ['FBO'] }),
    autoTopUpConfig: Type.Optional(AutoTopUpConfigV2Schema),
    balance: Type.Optional(Type.Integer({ description: 'Decimal implied', examples: [1203489] })),
    balanceVisible: Type.Boolean(),
    currency: Type.Optional(Type.String({ minLength: 3, maxLength: 3, examples: ['USD'] })),
    customerId: Type.Optional(
      Type.Union([Type.String({ examples: ['Joe Customer'] }), Type.Null()]),
    ),
    fundingAccountId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    fundingRef: Type.String({ examples: ['a1b2c3d4'] }),
    id: Type.String({ format: 'uuid', description: 'Source Account Id' }),
    name: Type.Optional(Type.String({ examples: ['MyAccountName'] })),
    notifications: Type.Optional(NotificationsV2Schema),
    payorId: Type.Optional(Type.String({ format: 'uuid' })),
    physicalAccountId: Type.Optional(Type.String({ format: 'uuid' })),
    physicalAccountName: Type.String({ examples: ['VELO_FBO_MYBANKA_USD'] }),
    pooled: Type.Boolean(),
    railsId: Type.String({ examples: ['BOA_RAIL'] }),
  },
  {
    ref: 'SourceAccountResponseV2',
    examples: [
      {
        accountType: 'FBO',
        autoTopUpConfig: { enabled: true, minBalance: 10000, targetBalance: 300000 },
        balance: 1203489,
        balanceVisible: true,
        currency: 'USD',
        customerId: 'Joe Customer',
        fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        fundingRef: 'a1b2c3d4',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'MyAccountName',
        notifications: { minimumBalance: 120000 },
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        physicalAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        physicalAccountName: 'VELO_FBO_MYBANKA_USD',
        pooled: true,
        railsId: 'BOA_RAIL',
      },
    ],
  },
)

export type SourceAccountResponseV2 = Static<typeof SourceAccountResponseV2Schema>

export const ListSourceAccountResponseV2LinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: [
          'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        ],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'ListSourceAccountResponseV2_links',
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  },
)

export type ListSourceAccountResponseV2Links = Static<typeof ListSourceAccountResponseV2LinksSchema>

export const ListSourceAccountResponseV2Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(SourceAccountResponseV2Schema)),
    links: Type.Optional(Type.Array(ListSourceAccountResponseV2LinksSchema)),
    page: Type.Optional(PagedUserResponsePageSchema),
  },
  {
    ref: 'ListSourceAccountResponseV2',
    description: 'List Source Accounts Response Object',
    examples: [
      {
        content: [
          {
            accountType: 'FBO',
            autoTopUpConfig: { enabled: true, minBalance: 10000, targetBalance: 300000 },
            balance: 1203489,
            balanceVisible: true,
            currency: 'USD',
            customerId: 'Joe Customer',
            fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            fundingRef: 'a1b2c3d4',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            name: 'MyAccountName',
            notifications: { minimumBalance: 120000 },
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountName: 'VELO_FBO_MYBANKA_USD',
            pooled: true,
            railsId: 'BOA_RAIL',
          },
          {
            accountType: 'FBO',
            autoTopUpConfig: { enabled: true, minBalance: 10000, targetBalance: 300000 },
            balance: 1203489,
            balanceVisible: true,
            currency: 'USD',
            customerId: 'Joe Customer',
            fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            fundingRef: 'a1b2c3d4',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            name: 'MyAccountName',
            notifications: { minimumBalance: 120000 },
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountName: 'VELO_FBO_MYBANKA_USD',
            pooled: true,
            railsId: 'BOA_RAIL',
          },
        ],
        links: [
          {
            href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
            rel: 'first',
          },
          {
            href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 },
      },
    ],
  },
)

export type ListSourceAccountResponseV2 = Static<typeof ListSourceAccountResponseV2Schema>

export const NotificationsV3Schema = Type.Object(
  { minimumBalance: Type.Optional(Type.Integer({ examples: [120000] })) },
  { ref: 'NotificationsV3', examples: [{ minimumBalance: 120000 }] },
)

export type NotificationsV3 = Static<typeof NotificationsV3Schema>

export const SourceAccountResponseV3Schema = Type.Object(
  {
    autoTopUpConfig: Type.Optional(AutoTopUpConfigV3Schema),
    balance: Type.Optional(Type.Integer({ description: 'Decimal implied', examples: [1203489] })),
    country: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    ),
    customerId: Type.Optional(
      Type.Union([Type.String({ examples: ['Joe Customer'] }), Type.Null()]),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'An optional flag for whether the source account has been deleted. Only present in the response if true.',
      }),
    ),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'An optional timestamp when the source account has been deleted. Only present in the response if deleted.',
        examples: ['2021-01-27T10:08:25.701Z'],
      }),
    ),
    fundingRef: Type.Optional(
      Type.String({
        description: 'The funding reference (will not be set for DECOUPLED accounts).',
        examples: ['a1b2c3d4'],
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'Source Account Id' }),
    name: Type.Optional(Type.String({ examples: ['MyAccountName'] })),
    notifications: Type.Optional(NotificationsV3Schema),
    payorId: Type.Optional(Type.String({ format: 'uuid' })),
    physicalAccountId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The physical account id (will not be set for DECOUPLED accounts).',
      }),
    ),
    physicalAccountName: Type.Optional(
      Type.String({
        description: 'The physical account name (will not be set for DECOUPLED accounts).',
        examples: ['VELO_FBO_MYBANKA_USD'],
      }),
    ),
    pooled: Type.Optional(
      Type.Boolean({
        description: 'The pooled account flag (will not be set for DECOUPLED accounts).',
      }),
    ),
    railsId: Type.String({ examples: ['BOA_RAIL'] }),
    type: Type.String({ examples: ['FBO'] }),
    userDeleted: Type.Optional(
      Type.Boolean({
        description:
          'An optional flag for whether the source account has been deleted by a user. Only present in the response if true.',
      }),
    ),
  },
  {
    ref: 'SourceAccountResponseV3',
    examples: [
      {
        autoTopUpConfig: {
          enabled: true,
          fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
          minBalance: 10000,
          targetBalance: 300000,
        },
        balance: 1203489,
        country: 'US',
        currency: 'USD',
        customerId: 'Joe Customer',
        deleted: true,
        deletedAt: '2021-01-27T10:08:25.701Z',
        fundingRef: 'a1b2c3d4',
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        name: 'MyAccountName',
        notifications: { minimumBalance: 120000 },
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        physicalAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        physicalAccountName: 'VELO_FBO_MYBANKA_USD',
        pooled: true,
        railsId: 'BOA_RAIL',
        type: 'FBO',
        userDeleted: true,
      },
    ],
  },
)

export type SourceAccountResponseV3 = Static<typeof SourceAccountResponseV3Schema>

export const ListSourceAccountResponseV3LinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: [
          'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        ],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'ListSourceAccountResponseV3_links',
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  },
)

export type ListSourceAccountResponseV3Links = Static<typeof ListSourceAccountResponseV3LinksSchema>

export const ListSourceAccountResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(SourceAccountResponseV3Schema)),
    links: Type.Optional(Type.Array(ListSourceAccountResponseV3LinksSchema)),
    page: Type.Optional(PagedUserResponsePageSchema),
  },
  {
    ref: 'ListSourceAccountResponseV3',
    description: 'List Source Accounts Response Object',
    examples: [
      {
        content: [
          {
            autoTopUpConfig: {
              enabled: true,
              fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
              minBalance: 10000,
              targetBalance: 300000,
            },
            balance: 1203489,
            country: 'US',
            currency: 'USD',
            customerId: 'Joe Customer',
            deleted: true,
            deletedAt: '2021-01-27T10:08:25.701Z',
            fundingRef: 'a1b2c3d4',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            name: 'MyAccountName',
            notifications: { minimumBalance: 120000 },
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountName: 'VELO_FBO_MYBANKA_USD',
            pooled: true,
            railsId: 'BOA_RAIL',
            type: 'FBO',
            userDeleted: true,
          },
          {
            autoTopUpConfig: {
              enabled: true,
              fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
              minBalance: 10000,
              targetBalance: 300000,
            },
            balance: 1203489,
            country: 'US',
            currency: 'USD',
            customerId: 'Joe Customer',
            deleted: true,
            deletedAt: '2021-01-27T10:08:25.701Z',
            fundingRef: 'a1b2c3d4',
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            name: 'MyAccountName',
            notifications: { minimumBalance: 120000 },
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            physicalAccountName: 'VELO_FBO_MYBANKA_USD',
            pooled: true,
            railsId: 'BOA_RAIL',
            type: 'FBO',
            userDeleted: true,
          },
        ],
        links: [
          {
            href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
            rel: 'first',
          },
          {
            href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 },
      },
    ],
  },
)

export type ListSourceAccountResponseV3 = Static<typeof ListSourceAccountResponseV3Schema>

export const PingSchema = SourceEventSchema

export type Ping = Static<typeof PingSchema>

export const PayoutPayorIdsSchema = Type.Object(
  {
    payoutFromPayorId: Type.String({
      format: 'uuid',
      description: 'The ID of the Payor providing the source account for the payout',
      examples: ['35198f08-1c7b-4a91-8921-cd760ed92bca'],
    }),
    payoutToPayorId: Type.String({
      format: 'uuid',
      description: 'The ID of the Payor that owns the Payee (on behalf of)',
      examples: ['3eb99144-6ebf-4b02-9483-ad86b2ff1bca'],
    }),
    submittingPayorId: Type.String({
      format: 'uuid',
      description: 'The ID of the Payor that is submitting the payout',
      examples: ['ac207f97-663c-4429-9d57-ba5b35d6672d'],
    }),
  },
  { ref: 'PayoutPayorIds', description: 'Holder for all payor ids associated with a Payout' },
)

export type PayoutPayorIds = Static<typeof PayoutPayorIdsSchema>

export const PaymentEventAllOfSchema = Type.Object(
  {
    paymentId: Type.String({
      format: 'uuid',
      description: 'ID of this payment within the Velo platform',
      examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
    }),
    payorPaymentId: Type.Optional(
      Type.String({
        description: 'ID of this payment in the payors system',
        examples: ['ourpayment-id12345'],
      }),
    ),
    payoutPayorIds: Type.Optional(PayoutPayorIdsSchema),
  },
  { ref: 'PaymentEvent_allOf' },
)

export type PaymentEventAllOf = Static<typeof PaymentEventAllOfSchema>

export const PaymentEventSchema = Type.Intersect([SourceEventSchema, PaymentEventAllOfSchema], {
  ref: 'PaymentEvent',
  description: 'Base type for all Payment Events',
})

export type PaymentEvent = Static<typeof PaymentEventSchema>

export const PaymentStatusChangedAllOfSchema = Type.Object(
  {
    status: Type.String({
      description:
        'The new status of the payment. One of "SUBMITTED" "ACCEPTED" "REJECTED" "ACCEPTED_BY_RAILS" "CONFIRMED" "RETURNED" "WITHDRAWN"',
      examples: ['ACCEPTED'],
    }),
  },
  { ref: 'PaymentStatusChanged_allOf' },
)

export type PaymentStatusChangedAllOf = Static<typeof PaymentStatusChangedAllOfSchema>

export const PaymentStatusChangedSchema = Type.Intersect(
  [PaymentEventSchema, PaymentStatusChangedAllOfSchema],
  { ref: 'PaymentStatusChanged', description: 'Base type for all payment status changed events' },
)

export type PaymentStatusChanged = Static<typeof PaymentStatusChangedSchema>

export const PaymentRejectedOrReturnedAllOfSchema = Type.Object(
  {
    reasonCode: Type.String({
      description: 'The Velo code that indicates why the payment was rejected or returned',
      examples: ['VE0001'],
    }),
    reasonMessage: Type.String({
      description: 'The description of why the payment was rejected or returned',
      examples: ['VE0001'],
    }),
  },
  { ref: 'PaymentRejectedOrReturned_allOf' },
)

export type PaymentRejectedOrReturnedAllOf = Static<typeof PaymentRejectedOrReturnedAllOfSchema>

export const PaymentRejectedOrReturnedSchema = Type.Intersect(
  [PaymentStatusChangedSchema, PaymentRejectedOrReturnedAllOfSchema],
  {
    ref: 'PaymentRejectedOrReturned',
    description: 'Base type for all rejection or return payment events',
  },
)

export type PaymentRejectedOrReturned = Static<typeof PaymentRejectedOrReturnedSchema>

export const PayeeEventAllOfReasonsSchema = Type.Object(
  {
    code: Type.String({ examples: ['00001'] }),
    message: Type.String({ examples: ['payment channel disabled'] }),
  },
  { ref: 'PayeeEvent_allOf_reasons' },
)

export type PayeeEventAllOfReasons = Static<typeof PayeeEventAllOfReasonsSchema>

export const PayeeEventAllOfSchema = Type.Object(
  {
    payeeId: Type.String({
      format: 'uuid',
      description: 'ID of this payee within the Velo platform',
      examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
    }),
    reasons: Type.Optional(
      Type.Array(PayeeEventAllOfReasonsSchema, {
        description: 'The reasons for the event notification.',
      }),
    ),
  },
  { ref: 'PayeeEvent_allOf' },
)

export type PayeeEventAllOf = Static<typeof PayeeEventAllOfSchema>

export const PayeeEventSchema = Type.Intersect([SourceEventSchema, PayeeEventAllOfSchema], {
  ref: 'PayeeEvent',
  description: 'Base type for all Payee Events',
})

export type PayeeEvent = Static<typeof PayeeEventSchema>

export const OnboardingStatusChangedSchema = Type.Intersect([PayeeEventSchema, Type.Object({})], {
  ref: 'OnboardingStatusChanged',
  description: 'Base type for all onboarding status changed events',
})

export type OnboardingStatusChanged = Static<typeof OnboardingStatusChangedSchema>

export const PayableStatusChangedSchema = Type.Intersect([PayeeEventSchema, Type.Object({})], {
  ref: 'PayableStatusChanged',
  description: 'Base type for all payable status changed events',
})

export type PayableStatusChanged = Static<typeof PayableStatusChangedSchema>

export const PayeeDetailsChangedSchema = Type.Intersect([PayeeEventSchema, Type.Object({})], {
  ref: 'PayeeDetailsChanged',
  description: 'Base type for all payee details changed events',
})

export type PayeeDetailsChanged = Static<typeof PayeeDetailsChangedSchema>

export const NotificationSchema = Type.Object(
  {
    apiVersion: Type.String({
      description: 'The API version of the notification schema',
      examples: ['1'],
    }),
    category: Type.String({
      description:
        'The category that the notification relates to. One of "payment", "payee", "debit" or "system"',
      examples: ['payment'],
    }),
    eventName: Type.String({
      description: 'The name of event that led to this notification',
      examples: ['payment.accepted'],
    }),
    sequenceNumber: Type.Integer({
      description:
        'This is a payor specific sequence number starting at 1 for the first notification sent',
      examples: [1234],
    }),
    source: Type.Optional(
      Type.Union(
        [
          Type.Intersect([PingSchema, Type.Object({ sourceType: Type.Literal('ping') })]),
          Type.Intersect([
            PaymentStatusChangedSchema,
            Type.Object({ sourceType: Type.Literal('payment_status_changed') }),
          ]),
          Type.Intersect([
            PaymentRejectedOrReturnedSchema,
            Type.Object({ sourceType: Type.Literal('payment_rejected_or_returned') }),
          ]),
          Type.Intersect([
            OnboardingStatusChangedSchema,
            Type.Object({ sourceType: Type.Literal('onboarding_status_changed') }),
          ]),
          Type.Intersect([
            PayableStatusChangedSchema,
            Type.Object({ sourceType: Type.Literal('payable_status_changed') }),
          ]),
          Type.Intersect([
            PayeeDetailsChangedSchema,
            Type.Object({ sourceType: Type.Literal('payee_details_changed') }),
          ]),
          Type.Intersect([
            DebitStatusChangedSchema,
            Type.Object({ sourceType: Type.Literal('debit_status_changed') }),
          ]),
        ],
        {
          description: 'One of the available set of source event payloads',
          examples: [
            {
              createdAt: '2020-06-18T15:09:42Z',
              eventId: '270ab907-27ec-4b83-8028-0ff432bbdec4',
              paymentId: 'cbd9280f-8fde-4190-b014-979d88f3ec54',
              payorPaymentId: 'ourpayment-id12345',
              payoutPayorIds: {
                payoutFromPayorId: 'ac207f97-663c-4429-9d57-ba5b35d6672d',
                payoutToPayorId: 'ac207f97-663c-4429-9d57-ba5b35d6672d',
                submittingPayorId: 'ac207f97-663c-4429-9d57-ba5b35d6672d',
              },
              status: 'ACCEPTED',
              type: 'payment_status_changed',
            },
          ],
        },
      ),
    ),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const OfacStatusV4Schema = Type.String({
  ref: 'OfacStatusV4',
  description: 'OFAC status. One of the following values: PENDING, PASSED, FAILED',
})

export type OfacStatusV4 = Static<typeof OfacStatusV4Schema>

export const OnboardedStatusV3Schema = Type.String({
  ref: 'OnboardedStatusV3',
  description:
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV3 = Static<typeof OnboardedStatusV3Schema>

export const OnboardedStatusV32Schema = Type.String({
  ref: 'OnboardedStatusV3_2',
  description:
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV32 = Static<typeof OnboardedStatusV32Schema>

export const OnboardedStatusV4Schema = Type.String({
  ref: 'OnboardedStatusV4',
  description:
    'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV4 = Static<typeof OnboardedStatusV4Schema>

export const OnboardedStatusV42Schema = Type.String({
  ref: 'OnboardedStatusV4_2',
  description:
    'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV42 = Static<typeof OnboardedStatusV42Schema>

export const PageForResponseSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer()),
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    totalElements: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
  },
  {
    ref: 'PageForResponse',
    examples: [{ numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 }],
  },
)

export type PageForResponse = Static<typeof PageForResponseSchema>

export const PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema =
  Type.Object(
    {
      content: Type.Optional(Type.Array(FundingPayorStatusAuditResponseSchema)),
      links: Type.Optional(Type.Array(LinkForResponseSchema)),
      page: Type.Optional(PageForResponseSchema),
    },
    {
      ref: 'PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse',
      examples: [
        {
          content: [
            {
              amount: 2,
              currency: 'USD',
              fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              status: 'status',
            },
            {
              amount: 2,
              currency: 'USD',
              fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
              status: 'status',
            },
          ],
          links: [
            { href: 'href', rel: 'rel' },
            { href: 'href', rel: 'rel' },
          ],
          page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
        },
      ],
    },
  )

export type PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse = Static<
  typeof PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema
>

export const PayeeInvitationStatusResponseV3Schema = Type.Object(
  {
    gracePeriodEndDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-20'] })),
    invitationStatus: Type.String({
      description:
        'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
    }),
    payeeId: Type.String({ format: 'uuid', examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  },
  {
    ref: 'PayeeInvitationStatusResponseV3',
    examples: [
      {
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        invitationStatus: 'invitationStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
      },
    ],
  },
)

export type PayeeInvitationStatusResponseV3 = Static<typeof PayeeInvitationStatusResponseV3Schema>

export const PagedPayeeInvitationStatusResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PayeeInvitationStatusResponseV3Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'PagedPayeeInvitationStatusResponseV3',
    description: 'List Payees Invitation Status Object',
    examples: [
      {
        content: [
          {
            gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
            invitationStatus: 'invitationStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
          },
          {
            gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
            invitationStatus: 'invitationStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type PagedPayeeInvitationStatusResponseV3 = Static<
  typeof PagedPayeeInvitationStatusResponseV3Schema
>

export const PayeeInvitationStatusResponseV4Schema = Type.Object(
  {
    gracePeriodEndDate: Type.Optional(Type.String({ format: 'date', examples: ['2019-01-20'] })),
    invitationStatus: Type.String({
      description:
        'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
    }),
    payeeId: Type.String({ format: 'uuid', examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  },
  {
    ref: 'PayeeInvitationStatusResponseV4',
    examples: [
      {
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        invitationStatus: 'invitationStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
      },
    ],
  },
)

export type PayeeInvitationStatusResponseV4 = Static<typeof PayeeInvitationStatusResponseV4Schema>

export const PagedPayeeInvitationStatusResponseV4Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PayeeInvitationStatusResponseV4Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'PagedPayeeInvitationStatusResponseV4',
    description: 'List Payees Invitation Status Object',
    examples: [
      {
        content: [
          {
            gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
            invitationStatus: 'invitationStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
          },
          {
            gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
            invitationStatus: 'invitationStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type PagedPayeeInvitationStatusResponseV4 = Static<
  typeof PagedPayeeInvitationStatusResponseV4Schema
>

export const PagedPayeeResponseV3PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [10] })),
    page: Type.Optional(Type.Integer({ examples: [10] })),
    pageSize: Type.Optional(Type.Integer({ examples: [10] })),
    totalElements: Type.Optional(Type.Integer({ examples: [10] })),
    totalPages: Type.Optional(Type.Integer({ examples: [10] })),
  },
  {
    ref: 'PagedPayeeResponseV3_page',
    examples: [{ numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 }],
  },
)

export type PagedPayeeResponseV3Page = Static<typeof PagedPayeeResponseV3PageSchema>

export const PagedPayeeResponseV3SummarySchema = Type.Object(
  {
    totalInvitedCount: Type.Optional(Type.Integer({ examples: [10] })),
    totalOnboardedCount: Type.Optional(Type.Integer({ examples: [10] })),
    totalPayeesCount: Type.Optional(Type.Integer({ examples: [10] })),
    totalRegisteredCount: Type.Optional(Type.Integer({ examples: [10] })),
    totalWatchlistFailedCount: Type.Optional(Type.Integer({ examples: [0] })),
  },
  {
    ref: 'PagedPayeeResponseV3_summary',
    examples: [
      {
        totalInvitedCount: 10,
        totalOnboardedCount: 10,
        totalPayeesCount: 10,
        totalRegisteredCount: 10,
        totalWatchlistFailedCount: 0,
      },
    ],
  },
)

export type PagedPayeeResponseV3Summary = Static<typeof PagedPayeeResponseV3SummarySchema>

export const PagedPayeeResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(GetPayeeListResponseV3Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeResponseV3PageSchema),
    summary: Type.Optional(PagedPayeeResponseV3SummarySchema),
  },
  {
    ref: 'PagedPayeeResponseV3',
    description: 'List Payees Response Object',
    examples: [
      {
        content: [
          {
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co' },
            country: 'US',
            created: '2019-01-20T09:00:00Z',
            disabled: true,
            disabledComment: 'reason for disabled',
            disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
            displayName: 'ABC',
            email: 'bob@example.com',
            individual: {
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
            },
            language: 'en-US',
            onboardedStatus: 'onboardedStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
            payeeType: 'payeeType',
            payorRefs: [
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
            ],
            watchlistOverrideComment: 'Example reason for the watchlist status being overridden',
            watchlistStatus: 'watchlistStatus',
            watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
          },
          {
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co' },
            country: 'US',
            created: '2019-01-20T09:00:00Z',
            disabled: true,
            disabledComment: 'reason for disabled',
            disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
            displayName: 'ABC',
            email: 'bob@example.com',
            individual: {
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
            },
            language: 'en-US',
            onboardedStatus: 'onboardedStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
            payeeType: 'payeeType',
            payorRefs: [
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
            ],
            watchlistOverrideComment: 'Example reason for the watchlist status being overridden',
            watchlistStatus: 'watchlistStatus',
            watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 },
        summary: {
          totalInvitedCount: 10,
          totalOnboardedCount: 10,
          totalPayeesCount: 10,
          totalRegisteredCount: 10,
          totalWatchlistFailedCount: 0,
        },
      },
    ],
  },
)

export type PagedPayeeResponseV3 = Static<typeof PagedPayeeResponseV3Schema>

export const PagedPayeeResponseV4Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(GetPayeeListResponseV4Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeResponseV3PageSchema),
    summary: Type.Optional(PagedPayeeResponseV3SummarySchema),
  },
  {
    ref: 'PagedPayeeResponseV4',
    description: 'List Payees Response Object',
    examples: [
      {
        content: [
          {
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co' },
            country: 'US',
            created: '2019-01-20T09:00:00Z',
            disabled: true,
            disabledComment: 'reason for disabled',
            disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
            displayName: 'ABC',
            email: 'bob@example.com',
            individual: {
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
            },
            language: 'en-US',
            onboardedStatus: 'onboardedStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
            payeeType: 'payeeType',
            payorRefs: [
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
            ],
            watchlistOverrideComment: 'Example reason for the watchlist status being overridden',
            watchlistStatus: 'watchlistStatus',
            watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
          },
          {
            company: { name: 'ABC Group Plc', operatingName: 'ABC Co' },
            country: 'US',
            created: '2019-01-20T09:00:00Z',
            disabled: true,
            disabledComment: 'reason for disabled',
            disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
            displayName: 'ABC',
            email: 'bob@example.com',
            individual: {
              name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
            },
            language: 'en-US',
            onboardedStatus: 'onboardedStatus',
            payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
            payeeType: 'payeeType',
            payorRefs: [
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
              {
                invitationStatus: 'invitationStatus',
                invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                payableIssues: [
                  { code: '3', message: 'payee-disabled' },
                  { code: '3', message: 'payee-disabled' },
                ],
                payableStatus: true,
                paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                remoteId: 'uniqueIdForRemoteEntity',
              },
            ],
            watchlistOverrideComment: 'Example reason for the watchlist status being overridden',
            watchlistStatus: 'watchlistStatus',
            watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 },
        summary: {
          totalInvitedCount: 10,
          totalOnboardedCount: 10,
          totalPayeesCount: 10,
          totalRegisteredCount: 10,
          totalWatchlistFailedCount: 0,
        },
      },
    ],
  },
)

export type PagedPayeeResponseV4 = Static<typeof PagedPayeeResponseV4Schema>

export const PayoutCompanyV3Schema = Type.Object(
  { companyName: Type.String({ examples: ['ACME Anvils PLC'] }) },
  { ref: 'PayoutCompanyV3', examples: [{ companyName: 'ACME Anvils PLC' }] },
)

export type PayoutCompanyV3 = Static<typeof PayoutCompanyV3Schema>

export const PayoutNameV3Schema = Type.Object(
  {
    firstName: Type.String({ examples: ['Fred'] }),
    lastName: Type.String({ examples: ['Flintstone'] }),
  },
  { ref: 'PayoutNameV3', examples: [{ firstName: 'Fred', lastName: 'Flintstone' }] },
)

export type PayoutNameV3 = Static<typeof PayoutNameV3Schema>

export const PayoutIndividualV3Schema = Type.Object(
  { name: PayoutNameV3Schema },
  {
    ref: 'PayoutIndividualV3',
    examples: [{ name: { firstName: 'Fred', lastName: 'Flintstone' } }],
  },
)

export type PayoutIndividualV3 = Static<typeof PayoutIndividualV3Schema>

export const PayoutPayeeV3Schema = Type.Object(
  {
    company: Type.Optional(PayoutCompanyV3Schema),
    individual: Type.Optional(PayoutIndividualV3Schema),
    payeeId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'PayoutPayeeV3',
    description:
      'Payee data associated with a payment. Either individual or company must be populated',
    examples: [
      {
        company: { companyName: 'ACME Anvils PLC' },
        individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type PayoutPayeeV3 = Static<typeof PayoutPayeeV3Schema>

export const PaymentV3Schema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({ description: 'The amount of the payment in minor units', examples: [10000] }),
    ),
    autoWithdrawnReasonCode: Type.Optional(
      Type.String({
        description:
          'Populated only if the payment was automatically withdrawn during instruction for being invalid',
        examples: ['VE0003'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 3,
        description: 'The currency that the payment was made in',
        examples: ['USD'],
      }),
    ),
    payee: Type.Optional(PayoutPayeeV3Schema),
    paymentId: Type.String({
      format: 'uuid',
      description: 'The id of the payment',
      examples: ['859af785-223b-4d5b-a708-5fa57f006dbb'],
    }),
    paymentMemo: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 40,
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['INV00112'],
      }),
    ),
    paymentMetadata: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 512,
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      }),
    ),
    payorPaymentId: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 40,
        description: 'A reference identifier for the payor for the given payee payment',
        examples: ['123211321ABSD'],
      }),
    ),
    railsId: Type.Optional(
      Type.String({
        description: 'Indicates the 3rd party system involved in making this payment',
        examples: ['SVB'],
      }),
    ),
    remoteId: Type.Optional(
      Type.String({
        description: 'The remoteId supplied by the payor that identifies the payee',
        examples: ['remoteIdVal123'],
      }),
    ),
    remoteSystemId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
        examples: ['OB012'],
      }),
    ),
    sourceAccountName: Type.Optional(
      Type.String({
        description: 'The identifier of the source account to debit the payment from',
        examples: ['Chase Bank Account'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Current status of payment. One of the following values: SUBMITTED, ACCEPTED, REJECTED, WITHDRAWN, RETURNED, AWAITING_FUNDS, FUNDED, UNFUNDED, CANCELLED, BANK_PAYMENT_REQUESTED',
        examples: ['AWAITING_FUNDS'],
      }),
    ),
    transmissionType: Type.Optional(
      Type.String({
        description:
          'The transmission method of the payment. One of the following values: ACH, SAME_DAY_ACH, WIRE, LOCAL, SWIFT',
        examples: ['LOCAL'],
      }),
    ),
    withdrawable: Type.Optional(
      Type.Boolean({ description: 'Can this paynent be withdrawn', examples: [false] }),
    ),
  },
  {
    ref: 'PaymentV3',
    examples: [
      {
        amount: 10000,
        autoWithdrawnReasonCode: 'VE0003',
        currency: 'USD',
        payee: {
          company: { companyName: 'ACME Anvils PLC' },
          individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
          payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        },
        paymentId: '859af785-223b-4d5b-a708-5fa57f006dbb',
        paymentMemo: 'INV00112',
        paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
        payorPaymentId: '123211321ABSD',
        railsId: 'SVB',
        remoteId: 'remoteIdVal123',
        remoteSystemId: 'OB012',
        sourceAccountName: 'Chase Bank Account',
        status: 'AWAITING_FUNDS',
        transmissionType: 'LOCAL',
        withdrawable: false,
      },
    ],
  },
)

export type PaymentV3 = Static<typeof PaymentV3Schema>

export const PagedPaymentsResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentV3Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'PagedPaymentsResponseV3',
    description: 'List Payees Response Object',
    examples: [
      {
        content: [
          {
            amount: 10000,
            autoWithdrawnReasonCode: 'VE0003',
            currency: 'USD',
            payee: {
              company: { companyName: 'ACME Anvils PLC' },
              individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
              payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            paymentId: '859af785-223b-4d5b-a708-5fa57f006dbb',
            paymentMemo: 'INV00112',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            railsId: 'SVB',
            remoteId: 'remoteIdVal123',
            remoteSystemId: 'OB012',
            sourceAccountName: 'Chase Bank Account',
            status: 'AWAITING_FUNDS',
            transmissionType: 'LOCAL',
            withdrawable: false,
          },
          {
            amount: 10000,
            autoWithdrawnReasonCode: 'VE0003',
            currency: 'USD',
            payee: {
              company: { companyName: 'ACME Anvils PLC' },
              individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
              payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            },
            paymentId: '859af785-223b-4d5b-a708-5fa57f006dbb',
            paymentMemo: 'INV00112',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            railsId: 'SVB',
            remoteId: 'remoteIdVal123',
            remoteSystemId: 'OB012',
            sourceAccountName: 'Chase Bank Account',
            status: 'AWAITING_FUNDS',
            transmissionType: 'LOCAL',
            withdrawable: false,
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type PagedPaymentsResponseV3 = Static<typeof PagedPaymentsResponseV3Schema>

export const RoleSchema = Type.Object(
  { name: Type.String({ description: 'the name of the role', examples: ['payor.admin'] }) },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const UserResponseSchema = Type.Object(
  {
    companyName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The payor or payee company name or null if the user is not a payor or payee user\n',
        examples: ['Acme Corp'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'the email address of the user',
        examples: ['foo@example.com'],
      }),
    ),
    entityId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The payorId or payeeId or null if the user is not a payor or payee user\n',
        examples: ['7fffa261-ac68-49e6-b605-d24a444d9206'],
      }),
    ),
    firstName: Type.Optional(Type.String({ minLength: 1, maxLength: 128, examples: ['John'] })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the user',
        examples: ['8bbf301c-948f-4445-b411-357eec53e441'],
      }),
    ),
    lastName: Type.Optional(Type.String({ minLength: 1, maxLength: 128, examples: ['Doe'] })),
    lockedOut: Type.Optional(
      Type.Boolean({
        description: 'If true the user is currently locked out and unable to log in',
        examples: [true],
      }),
    ),
    lockedOutTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'A timestamp showing when the user was locked out\nIf null then the user is not currently locked out\n',
        }),
        Type.Null(),
      ]),
    ),
    mfaStatus: Type.Optional(
      Type.Union([Type.Literal('REGISTERED'), Type.Literal('UNREGISTERED')], {
        description: 'The status of the MFA device',
        examples: ['REGISTERED'],
      }),
    ),
    mfaType: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('YUBIKEY'), Type.Literal('TOTP')], {
        description: 'The type of the MFA device',
        examples: ['TOTP'],
      }),
    ),
    primaryContactNumber: Type.Optional(
      Type.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        description: 'The main contact number for the user\n',
        examples: ['11235555555'],
      }),
    ),
    roles: Type.Optional(
      Type.Array(RoleSchema, {
        minItems: 1,
        description: 'The role(s) for the user\n',
        examples: [['payor.admin']],
      }),
    ),
    secondaryContactNumber: Type.Optional(
      Type.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        description: 'The secondary contact number for the user\n',
        examples: ['11235555550'],
      }),
    ),
    smsNumber: Type.Optional(
      Type.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        description: 'The phone number of a device that the user can receive sms messages on\n',
        examples: ['11235555555'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('PENDING')], {
        description:
          'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
        examples: ['ENABLED'],
      }),
    ),
    userType: Type.Optional(
      Type.Union([Type.Literal('BACKOFFICE'), Type.Literal('PAYOR'), Type.Literal('PAYEE')], {
        description: 'Indicates the type of user. Could be BACKOFFICE, PAYOR or PAYEE.',
        examples: ['PAYOR'],
      }),
    ),
  },
  {
    ref: 'UserResponse',
    examples: [
      {
        companyName: 'Acme Corp',
        email: 'foo@example.com',
        entityId: '7fffa261-ac68-49e6-b605-d24a444d9206',
        firstName: 'John',
        id: '8bbf301c-948f-4445-b411-357eec53e441',
        lastName: 'Doe',
        lockedOut: true,
        lockedOutTimestamp: '2000-01-23T04:56:07.000+00:00',
        mfaStatus: 'REGISTERED',
        mfaType: 'TOTP',
        primaryContactNumber: '11235555555',
        roles: ['payor.admin'],
        secondaryContactNumber: '11235555550',
        smsNumber: '11235555555',
        status: 'ENABLED',
        userType: 'PAYOR',
      },
    ],
  },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const PagedUserResponseLinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: ['https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10'],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'PagedUserResponse_links',
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
        rel: 'first',
      },
    ],
  },
)

export type PagedUserResponseLinks = Static<typeof PagedUserResponseLinksSchema>

export const PagedUserResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(UserResponseSchema)),
    links: Type.Optional(Type.Array(PagedUserResponseLinksSchema)),
    page: Type.Optional(PagedUserResponsePageSchema),
  },
  {
    ref: 'PagedUserResponse',
    description: 'List Users Response Object',
    examples: [
      {
        content: [
          {
            companyName: 'Acme Corp',
            email: 'foo@example.com',
            entityId: '7fffa261-ac68-49e6-b605-d24a444d9206',
            firstName: 'John',
            id: '8bbf301c-948f-4445-b411-357eec53e441',
            lastName: 'Doe',
            lockedOut: true,
            lockedOutTimestamp: '2000-01-23T04:56:07.000+00:00',
            mfaStatus: 'REGISTERED',
            mfaType: 'TOTP',
            primaryContactNumber: '11235555555',
            roles: ['payor.admin'],
            secondaryContactNumber: '11235555550',
            smsNumber: '11235555555',
            status: 'ENABLED',
            userType: 'PAYOR',
          },
          {
            companyName: 'Acme Corp',
            email: 'foo@example.com',
            entityId: '7fffa261-ac68-49e6-b605-d24a444d9206',
            firstName: 'John',
            id: '8bbf301c-948f-4445-b411-357eec53e441',
            lastName: 'Doe',
            lockedOut: true,
            lockedOutTimestamp: '2000-01-23T04:56:07.000+00:00',
            mfaStatus: 'REGISTERED',
            mfaType: 'TOTP',
            primaryContactNumber: '11235555555',
            roles: ['payor.admin'],
            secondaryContactNumber: '11235555550',
            smsNumber: '11235555555',
            status: 'ENABLED',
            userType: 'PAYOR',
          },
        ],
        links: [
          {
            href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
            rel: 'first',
          },
          {
            href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 },
      },
    ],
  },
)

export type PagedUserResponse = Static<typeof PagedUserResponseSchema>

export const PasswordRequestSchema = Type.Object(
  {
    password: Type.String({
      minLength: 8,
      maxLength: 128,
      description: 'a password that passes validation',
      examples: ['My_strong_password'],
    }),
  },
  { ref: 'PasswordRequest', examples: [{ password: 'My_strong_password' }] },
)

export type PasswordRequest = Static<typeof PasswordRequestSchema>

export const PayeeAddressV3Schema = Type.Object(
  {
    city: Type.String({ minLength: 2, maxLength: 100, examples: ['Key West'] }),
    country: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
    countyOrProvince: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 100, examples: ['FL'] }), Type.Null()]),
    ),
    line1: Type.String({ minLength: 2, maxLength: 255, examples: ['500 Duval St'] }),
    line2: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    zipOrPostcode: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 30, examples: ['33945'] }), Type.Null()]),
    ),
  },
  {
    ref: 'PayeeAddressV3',
    examples: [
      {
        city: 'Key West',
        country: 'US',
        countyOrProvince: 'FL',
        line1: '500 Duval St',
        line2: 'line2',
        line3: 'line3',
        line4: 'line4',
        zipOrPostcode: '33945',
      },
    ],
  },
)

export type PayeeAddressV3 = Static<typeof PayeeAddressV3Schema>

export const PayeeAddressV4Schema = Type.Object(
  {
    city: Type.String({ minLength: 2, maxLength: 100, examples: ['Key West'] }),
    country: Type.String({ minLength: 2, maxLength: 50, examples: ['US'] }),
    countyOrProvince: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 100, examples: ['FL'] }), Type.Null()]),
    ),
    line1: Type.String({ minLength: 2, maxLength: 255, examples: ['500 Duval St'] }),
    line2: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    zipOrPostcode: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 30, examples: ['33945'] }), Type.Null()]),
    ),
  },
  {
    ref: 'PayeeAddressV4',
    examples: [
      {
        city: 'Key West',
        country: 'US',
        countyOrProvince: 'FL',
        line1: '500 Duval St',
        line2: 'line2',
        line3: 'line3',
        line4: 'line4',
        zipOrPostcode: '33945',
      },
    ],
  },
)

export type PayeeAddressV4 = Static<typeof PayeeAddressV4Schema>

export const PayeeDeltaV3Schema = Type.Object(
  {
    dbaName: Type.Optional(Type.String({ examples: ['Payee DBA Name'] })),
    displayName: Type.Optional(Type.String({ examples: ['Payee1'] })),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['payee1@example.com'] }), Type.Null()]),
    ),
    onboardedStatus: Type.Optional(
      Type.String({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeCountry: Type.Optional(Type.String({ examples: ['US'] })),
    payeeId: Type.String({ format: 'uuid', readOnly: true }),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['payee_1'] }),
  },
  {
    ref: 'PayeeDeltaV3',
    examples: [
      {
        dbaName: 'Payee DBA Name',
        displayName: 'Payee1',
        email: 'payee1@example.com',
        onboardedStatus: 'onboardedStatus',
        payeeCountry: 'US',
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        remoteId: 'payee_1',
      },
    ],
  },
)

export type PayeeDeltaV3 = Static<typeof PayeeDeltaV3Schema>

export const PayeeDeltaResponseV3LinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: [
          'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        ],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'PayeeDeltaResponseV3_links',
    examples: [
      {
        href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        rel: 'first',
      },
    ],
  },
)

export type PayeeDeltaResponseV3Links = Static<typeof PayeeDeltaResponseV3LinksSchema>

export const PayeeDeltaResponseV3PageSchema = Type.Object(
  {
    numberOfElements: Type.Optional(Type.Integer({ examples: [2] })),
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [25] })),
    totalElements: Type.Optional(Type.Integer({ examples: [2] })),
    totalPages: Type.Optional(Type.Integer({ examples: [1] })),
  },
  {
    ref: 'PayeeDeltaResponseV3_page',
    examples: [{ numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 }],
  },
)

export type PayeeDeltaResponseV3Page = Static<typeof PayeeDeltaResponseV3PageSchema>

export const PayeeDeltaResponseV3Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PayeeDeltaV3Schema)),
    links: Type.Optional(Type.Array(PayeeDeltaResponseV3LinksSchema)),
    page: Type.Optional(PayeeDeltaResponseV3PageSchema),
  },
  {
    ref: 'PayeeDeltaResponseV3',
    description: 'List Payee Changes Response Object',
    examples: [
      {
        content: [
          {
            dbaName: 'Payee DBA Name',
            displayName: 'Payee1',
            email: 'payee1@example.com',
            onboardedStatus: 'onboardedStatus',
            payeeCountry: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            remoteId: 'payee_1',
          },
          {
            dbaName: 'Payee DBA Name',
            displayName: 'Payee1',
            email: 'payee1@example.com',
            onboardedStatus: 'onboardedStatus',
            payeeCountry: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            remoteId: 'payee_1',
          },
        ],
        links: [
          {
            href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
            rel: 'first',
          },
          {
            href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 },
      },
    ],
  },
)

export type PayeeDeltaResponseV3 = Static<typeof PayeeDeltaResponseV3Schema>

export const PayeeDeltaV4Schema = Type.Object(
  {
    dbaName: Type.Optional(Type.String({ examples: ['Payee DBA Name'] })),
    displayName: Type.Optional(Type.String({ examples: ['Payee1'] })),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['payee1@example.com'] }), Type.Null()]),
    ),
    onboardedStatus: Type.Optional(
      Type.String({
        description:
          'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeCountry: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    payeeId: Type.String({ format: 'uuid', readOnly: true }),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['payee_1'] }),
  },
  {
    ref: 'PayeeDeltaV4',
    examples: [
      {
        dbaName: 'Payee DBA Name',
        displayName: 'Payee1',
        email: 'payee1@example.com',
        onboardedStatus: 'onboardedStatus',
        payeeCountry: 'US',
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        remoteId: 'payee_1',
      },
    ],
  },
)

export type PayeeDeltaV4 = Static<typeof PayeeDeltaV4Schema>

export const PayeeDeltaResponseV4LinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        examples: [
          'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        ],
      }),
    ),
    rel: Type.Optional(Type.String({ examples: ['first'] })),
  },
  {
    ref: 'PayeeDeltaResponseV4_links',
    examples: [
      {
        href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        rel: 'first',
      },
    ],
  },
)

export type PayeeDeltaResponseV4Links = Static<typeof PayeeDeltaResponseV4LinksSchema>

export const PayeeDeltaResponseV4Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PayeeDeltaV4Schema)),
    links: Type.Optional(Type.Array(PayeeDeltaResponseV4LinksSchema)),
    page: Type.Optional(PayeeDeltaResponseV3PageSchema),
  },
  {
    ref: 'PayeeDeltaResponseV4',
    description: 'List Payee Changes Response Object',
    examples: [
      {
        content: [
          {
            dbaName: 'Payee DBA Name',
            displayName: 'Payee1',
            email: 'payee1@example.com',
            onboardedStatus: 'onboardedStatus',
            payeeCountry: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            remoteId: 'payee_1',
          },
          {
            dbaName: 'Payee DBA Name',
            displayName: 'Payee1',
            email: 'payee1@example.com',
            onboardedStatus: 'onboardedStatus',
            payeeCountry: 'US',
            payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            remoteId: 'payee_1',
          },
        ],
        links: [
          {
            href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
            rel: 'first',
          },
          {
            href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
            rel: 'first',
          },
        ],
        page: { numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 },
      },
    ],
  },
)

export type PayeeDeltaResponseV4 = Static<typeof PayeeDeltaResponseV4Schema>

export const PayeeDetailResponseV3Schema = Type.Object(
  {
    acceptTermsAndConditionsTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the payee last accepted T&Cs',
          examples: ['2019-01-20T09:00:00Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    address: Type.Optional(PayeeAddressV3Schema),
    cellphoneNumber: Type.Optional(Type.String({ examples: ['1234567890'] })),
    challenge: Type.Optional(ChallengeV3Schema),
    company: Type.Optional(CompanyV3Schema),
    country: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    created: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    disabledComment: Type.Optional(Type.String({ examples: ['reason for disabled'] })),
    disabledUpdatedTimestamp: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    displayName: Type.Optional(Type.String({ examples: ['Bob'] })),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['bob@example.com'] }), Type.Null()]),
    ),
    enhancedKycCompleted: Type.Optional(Type.Boolean()),
    gracePeriodEndDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', examples: ['2019-01-20'], readOnly: true }),
        Type.Null(),
      ]),
    ),
    individual: Type.Optional(IndividualV3Schema),
    kycCompletedTimestamp: Type.Optional(
      Type.Union([Type.String({ examples: ['2019-01-20T09:00:00+00:00'] }), Type.Null()]),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    marketingOptInDecision: Type.Optional(Type.Boolean()),
    marketingOptInTimestamp: Type.Optional(
      Type.Union([Type.String({ examples: ['2019-01-20T09:00:00+00:00'] }), Type.Null()]),
    ),
    onboardedStatus: Type.Optional(
      Type.String({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    pausePayment: Type.Optional(Type.Boolean()),
    pausePaymentTimestamp: Type.Optional(
      Type.Union([Type.String({ examples: ['2019-01-20T09:00:00+00:00'] }), Type.Null()]),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    payeeType: Type.Optional(
      Type.String({
        description: 'Type of Payee. One of the following values: Individual, Company',
      }),
    ),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV3Schema, { readOnly: true }), Type.Null()]),
    ),
    watchlistOverrideComment: Type.Optional(
      Type.String({ examples: ['watchlist override comment'] }),
    ),
    watchlistOverrideExpiresAtTimestamp: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
        Type.Null(),
      ]),
    ),
    watchlistStatus: Type.Optional(
      Type.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: Type.Optional(
      Type.Union([
        Type.String({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PayeeDetailResponseV3',
    examples: [
      {
        acceptTermsAndConditionsTimestamp: '2019-01-20T09:00:00Z',
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        cellphoneNumber: '1234567890',
        challenge: { description: 'challenge description', value: 'challenge test' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        country: 'US',
        created: '2019-01-20T09:00:00Z',
        disabled: true,
        disabledComment: 'reason for disabled',
        disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
        displayName: 'Bob',
        email: 'bob@example.com',
        enhancedKycCompleted: true,
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        individual: {
          dateOfBirth: '1985-01-01',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
          nationalIdentification: 'AB123456C',
        },
        kycCompletedTimestamp: '2019-01-20T09:00:00+00:00',
        language: 'en-US',
        marketingOptInDecision: true,
        marketingOptInTimestamp: '2019-01-20T09:00:00+00:00',
        onboardedStatus: 'onboardedStatus',
        pausePayment: true,
        pausePaymentTimestamp: '2019-01-20T09:00:00+00:00',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        payeeType: 'payeeType',
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        watchlistOverrideComment: 'watchlist override comment',
        watchlistOverrideExpiresAtTimestamp: '2019-01-20T09:00:00Z',
        watchlistStatus: 'watchlistStatus',
        watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
      },
    ],
  },
)

export type PayeeDetailResponseV3 = Static<typeof PayeeDetailResponseV3Schema>

export const PayeeDetailResponseV4Schema = Type.Object(
  {
    acceptTermsAndConditionsTimestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the payee last accepted T&Cs',
          examples: ['2019-01-20T09:00:00Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    address: Type.Optional(PayeeAddressV4Schema),
    cellphoneNumber: Type.Optional(Type.String({ examples: ['1234567890'] })),
    challenge: Type.Optional(ChallengeV4Schema),
    company: Type.Optional(CompanyV4Schema),
    country: Type.Optional(Type.String({ examples: ['US'] })),
    created: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    disabledComment: Type.Optional(Type.String({ examples: ['reason for disabled'] })),
    disabledUpdatedTimestamp: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
    ),
    displayName: Type.Optional(Type.String({ examples: ['Bob'] })),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['bob@example.com'] }), Type.Null()]),
    ),
    enhancedKycCompleted: Type.Optional(Type.Boolean()),
    gracePeriodEndDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', examples: ['2019-01-20'], readOnly: true }),
        Type.Null(),
      ]),
    ),
    individual: Type.Optional(IndividualV4Schema),
    kycCompletedTimestamp: Type.Optional(
      Type.Union([Type.String({ examples: ['2019-01-20T09:00:00+00:00'] }), Type.Null()]),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    marketingOptInDecision: Type.Optional(Type.Boolean()),
    marketingOptInTimestamp: Type.Optional(
      Type.Union([Type.String({ examples: ['2019-01-20T09:00:00+00:00'] }), Type.Null()]),
    ),
    onboardedStatus: Type.Optional(
      Type.String({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    pausePayment: Type.Optional(Type.Boolean()),
    pausePaymentTimestamp: Type.Optional(
      Type.Union([Type.String({ examples: ['2019-01-20T09:00:00+00:00'] }), Type.Null()]),
    ),
    payeeId: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        readOnly: true,
      }),
    ),
    payeeType: Type.Optional(
      Type.String({
        description: 'Type of Payee. One of the following values: Individual, Company',
      }),
    ),
    payorRefs: Type.Optional(
      Type.Union([Type.Array(PayeePayorRefV4Schema, { readOnly: true }), Type.Null()]),
    ),
    watchlistOverrideComment: Type.Optional(
      Type.String({ examples: ['watchlist override comment'] }),
    ),
    watchlistOverrideExpiresAtTimestamp: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', examples: ['2019-01-20T09:00:00Z'] }),
        Type.Null(),
      ]),
    ),
    watchlistStatus: Type.Optional(
      Type.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: Type.Optional(
      Type.Union([
        Type.String({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PayeeDetailResponseV4',
    examples: [
      {
        acceptTermsAndConditionsTimestamp: '2019-01-20T09:00:00Z',
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        cellphoneNumber: '1234567890',
        challenge: { description: 'challenge description', value: '11984567' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        country: 'US',
        created: '2019-01-20T09:00:00Z',
        disabled: true,
        disabledComment: 'reason for disabled',
        disabledUpdatedTimestamp: '2019-01-20T09:00:00Z',
        displayName: 'Bob',
        email: 'bob@example.com',
        enhancedKycCompleted: true,
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        individual: {
          dateOfBirth: '1985-01-01',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
          nationalIdentification: 'AB123456C',
        },
        kycCompletedTimestamp: '2019-01-20T09:00:00+00:00',
        language: 'en-US',
        marketingOptInDecision: true,
        marketingOptInTimestamp: '2019-01-20T09:00:00+00:00',
        onboardedStatus: 'onboardedStatus',
        pausePayment: true,
        pausePaymentTimestamp: '2019-01-20T09:00:00+00:00',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
        payeeType: 'payeeType',
        payorRefs: [
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
          {
            invitationStatus: 'invitationStatus',
            invitationStatusTimestamp: '2019-01-20T09:00:00Z',
            payableIssues: [
              { code: '3', message: 'payee-disabled' },
              { code: '3', message: 'payee-disabled' },
            ],
            payableStatus: true,
            paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
            payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
            remoteId: 'uniqueIdForRemoteEntity',
          },
        ],
        watchlistOverrideComment: 'watchlist override comment',
        watchlistOverrideExpiresAtTimestamp: '2019-01-20T09:00:00Z',
        watchlistStatus: 'watchlistStatus',
        watchlistStatusUpdatedTimestamp: '2019-01-20T09:00:00+00:00',
      },
    ],
  },
)

export type PayeeDetailResponseV4 = Static<typeof PayeeDetailResponseV4Schema>

export const PayeeTypeSchema = Type.Union([Type.Literal('COMPANY'), Type.Literal('INDIVIDUAL')], {
  ref: 'PayeeType',
  examples: ['COMPANY'],
})

export type PayeeType = Static<typeof PayeeTypeSchema>

export const PayeeType2Schema = Type.String({
  ref: 'PayeeType_2',
  description: 'Type of Payee. One of the following values: Individual, Company',
})

export type PayeeType2 = Static<typeof PayeeType2Schema>

export const PayeeUserSelfUpdateRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description: 'the email address of the user',
          examples: ['foo@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    firstName: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 128, examples: ['John'] }), Type.Null()]),
    ),
    lastName: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 128, examples: ['Doe'] }), Type.Null()]),
    ),
    primaryContactNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The main contact number for the user\n',
          examples: ['11235555555'],
        }),
        Type.Null(),
      ]),
    ),
    secondaryContactNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The secondary contact number for the user\n',
          examples: ['11235555550'],
        }),
        Type.Null(),
      ]),
    ),
    smsNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The phone number of a device that the user can receive sms messages on\n',
          examples: ['11235555555'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PayeeUserSelfUpdateRequest',
    description:
      '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
    examples: [
      {
        email: 'foo@example.com',
        firstName: 'John',
        lastName: 'Doe',
        primaryContactNumber: '11235555555',
        secondaryContactNumber: '11235555550',
        smsNumber: '11235555555',
      },
    ],
  },
)

export type PayeeUserSelfUpdateRequest = Static<typeof PayeeUserSelfUpdateRequestSchema>

export const PaymentAuditCurrencySchema = Type.String({
  ref: 'PaymentAuditCurrency',
  minLength: 3,
  maxLength: 3,
  description: 'ISO-4217 3 character currency code',
  examples: ['EUR'],
})

export type PaymentAuditCurrency = Static<typeof PaymentAuditCurrencySchema>

export const PaymentAuditCurrencyV3Schema = Type.String({
  ref: 'PaymentAuditCurrencyV3',
  minLength: 3,
  maxLength: 3,
  description: 'ISO 3 character currency code',
})

export type PaymentAuditCurrencyV3 = Static<typeof PaymentAuditCurrencyV3Schema>

export const PaymentChannelRuleSchema = Type.Object(
  {
    displayName: Type.String({ description: 'User friendly name', examples: ['Account Name'] }),
    displayOrder: Type.Optional(Type.Integer()),
    element: Type.String({
      description:
        '<p>the rule element</p>\n<p>will match a given element name for a payment channel configuration\n',
      examples: ['accountName'],
    }),
    maxLength: Type.Optional(
      Type.Integer({ description: 'maximum length of the element data', examples: [50] }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'mininum length of the element data', examples: [5] }),
    ),
    required: Type.Boolean({ description: 'is this element required' }),
    validation: Type.String({
      description: 'a regex to validate the element data',
      examples: ['^[0-9]{6,11}$'],
    }),
  },
  {
    ref: 'PaymentChannelRule',
    description:
      'Rules that will get applied when creating or updating a payment channel for the given country',
    examples: [
      {
        displayName: 'Account Name',
        displayOrder: 0,
        element: 'accountName',
        maxLength: 50,
        minLength: 5,
        required: true,
        validation: '^[0-9]{6,11}$',
      },
    ],
  },
)

export type PaymentChannelRule = Static<typeof PaymentChannelRuleSchema>

export const PaymentChannelCountrySchema = Type.Object(
  {
    isoCountryCode: Type.String({ description: 'The ISO code for the country', examples: ['US'] }),
    rules: Type.Array(PaymentChannelRuleSchema, { description: 'The rules for the given country' }),
  },
  {
    ref: 'PaymentChannelCountry',
    examples: [
      {
        isoCountryCode: 'US',
        rules: [
          {
            displayName: 'Account Name',
            displayOrder: 0,
            element: 'accountName',
            maxLength: 50,
            minLength: 5,
            required: true,
            validation: '^[0-9]{6,11}$',
          },
          {
            displayName: 'Account Name',
            displayOrder: 0,
            element: 'accountName',
            maxLength: 50,
            minLength: 5,
            required: true,
            validation: '^[0-9]{6,11}$',
          },
        ],
      },
    ],
  },
)

export type PaymentChannelCountry = Static<typeof PaymentChannelCountrySchema>

export const PaymentChannelRulesResponseSchema = Type.Object(
  { bank: Type.Optional(Type.Array(PaymentChannelCountrySchema)) },
  {
    ref: 'PaymentChannelRulesResponse',
    examples: [
      {
        bank: [
          {
            isoCountryCode: 'US',
            rules: [
              {
                displayName: 'Account Name',
                displayOrder: 0,
                element: 'accountName',
                maxLength: 50,
                minLength: 5,
                required: true,
                validation: '^[0-9]{6,11}$',
              },
              {
                displayName: 'Account Name',
                displayOrder: 0,
                element: 'accountName',
                maxLength: 50,
                minLength: 5,
                required: true,
                validation: '^[0-9]{6,11}$',
              },
            ],
          },
          {
            isoCountryCode: 'US',
            rules: [
              {
                displayName: 'Account Name',
                displayOrder: 0,
                element: 'accountName',
                maxLength: 50,
                minLength: 5,
                required: true,
                validation: '^[0-9]{6,11}$',
              },
              {
                displayName: 'Account Name',
                displayOrder: 0,
                element: 'accountName',
                maxLength: 50,
                minLength: 5,
                required: true,
                validation: '^[0-9]{6,11}$',
              },
            ],
          },
        ],
      },
    ],
  },
)

export type PaymentChannelRulesResponse = Static<typeof PaymentChannelRulesResponseSchema>

export const PaymentDeltaSchema = Type.Object(
  {
    paymentAmount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    paymentCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentId: Type.String({ format: 'uuid', readOnly: true }),
    payorPaymentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payoutId: Type.String({ format: 'uuid', readOnly: true }),
    sourceAmount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sourceCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'PaymentDelta',
    examples: [
      {
        paymentAmount: 0,
        paymentCurrency: 'paymentCurrency',
        paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorPaymentId: 'payorPaymentId',
        payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        sourceAmount: 6,
        sourceCurrency: 'sourceCurrency',
        status: 'status',
      },
    ],
  },
)

export type PaymentDelta = Static<typeof PaymentDeltaSchema>

export const PaymentDeltaResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentDeltaSchema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'PaymentDeltaResponse',
    description: 'List Payment Changes Response Object',
    examples: [
      {
        content: [
          {
            paymentAmount: 0,
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorPaymentId: 'payorPaymentId',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAmount: 6,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
          },
          {
            paymentAmount: 0,
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorPaymentId: 'payorPaymentId',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAmount: 6,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type PaymentDeltaResponse = Static<typeof PaymentDeltaResponseSchema>

export const PaymentDeltaV1Schema = Type.Object(
  {
    paymentAmount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    paymentCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    paymentId: Type.String({ format: 'uuid', readOnly: true }),
    payorPaymentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payoutId: Type.String({ format: 'uuid', readOnly: true }),
    sourceAmount: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    sourceCurrency: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'PaymentDeltaV1',
    examples: [
      {
        paymentAmount: 0,
        paymentCurrency: 'paymentCurrency',
        paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorPaymentId: 'payorPaymentId',
        payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        sourceAmount: 6,
        sourceCurrency: 'sourceCurrency',
        status: 'status',
      },
    ],
  },
)

export type PaymentDeltaV1 = Static<typeof PaymentDeltaV1Schema>

export const PaymentDeltaResponseV1Schema = Type.Object(
  {
    content: Type.Optional(Type.Array(PaymentDeltaV1Schema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'PaymentDeltaResponseV1',
    description: 'List Payment Changes Response Object',
    examples: [
      {
        content: [
          {
            paymentAmount: 0,
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorPaymentId: 'payorPaymentId',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAmount: 6,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
          },
          {
            paymentAmount: 0,
            paymentCurrency: 'paymentCurrency',
            paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorPaymentId: 'payorPaymentId',
            payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            sourceAmount: 6,
            sourceCurrency: 'sourceCurrency',
            status: 'status',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type PaymentDeltaResponseV1 = Static<typeof PaymentDeltaResponseV1Schema>

export const PaymentRailsSchema = Type.String({
  ref: 'PaymentRails',
  description: 'The id of the payment rails',
})

export type PaymentRails = Static<typeof PaymentRailsSchema>

export const PayorAddressSchema = Type.Object(
  {
    city: Type.String({ minLength: 2, maxLength: 100, examples: ['Key West'] }),
    country: Type.String({ minLength: 2, maxLength: 50, examples: ['US'] }),
    countyOrProvince: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 100, examples: ['FL'] }), Type.Null()]),
    ),
    line1: Type.String({ minLength: 2, maxLength: 255, examples: ['500 Duval St'] }),
    line2: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    zipOrPostcode: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 30, examples: ['33945'] }), Type.Null()]),
    ),
  },
  {
    ref: 'PayorAddress',
    examples: [
      {
        city: 'Key West',
        country: 'US',
        countyOrProvince: 'FL',
        line1: '500 Duval St',
        line2: 'line2',
        line3: 'line3',
        line4: 'line4',
        zipOrPostcode: '33945',
      },
    ],
  },
)

export type PayorAddress = Static<typeof PayorAddressSchema>

export const PayorAddressV2Schema = Type.Object(
  {
    city: Type.String({ minLength: 2, maxLength: 100, examples: ['Key West'] }),
    country: Type.String({ minLength: 2, maxLength: 50, examples: ['US'] }),
    countyOrProvince: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 100, examples: ['FL'] }), Type.Null()]),
    ),
    line1: Type.String({ minLength: 2, maxLength: 255, examples: ['500 Duval St'] }),
    line2: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line3: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    line4: Type.Optional(Type.Union([Type.String({ minLength: 0, maxLength: 255 }), Type.Null()])),
    zipOrPostcode: Type.Optional(
      Type.Union([Type.String({ minLength: 2, maxLength: 30, examples: ['33945'] }), Type.Null()]),
    ),
  },
  {
    ref: 'PayorAddressV2',
    examples: [
      {
        city: 'Key West',
        country: 'US',
        countyOrProvince: 'FL',
        line1: '500 Duval St',
        line2: 'line2',
        line3: 'line3',
        line4: 'line4',
        zipOrPostcode: '33945',
      },
    ],
  },
)

export type PayorAddressV2 = Static<typeof PayorAddressV2Schema>

export const PayorAmlTransactionSchema = Type.Object(
  {
    credit: Type.Optional(Type.Integer()),
    creditCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    dateFundingRequested: Type.Optional(Type.String()),
    debit: Type.Optional(Type.Integer()),
    debitCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    fundingType: Type.Optional(Type.String()),
    fxApplied: Type.Optional(Type.Number()),
    payeeEmail: Type.Optional(Type.String({ format: 'email' })),
    payeeName: Type.Optional(Type.String()),
    payeeType: Type.Optional(Type.String()),
    paymentAmount: Type.Optional(Type.Integer()),
    paymentCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    paymentMemo: Type.Optional(Type.String()),
    paymentRails: Type.Optional(Type.String()),
    paymentStatus: Type.Optional(Type.String()),
    payorPaymentId: Type.Optional(Type.String()),
    rejectReason: Type.Optional(Type.String()),
    remoteId: Type.Optional(Type.String({ description: 'Remote ID of the Payee, set by Payor' })),
    reportTransactionType: Type.Optional(Type.String()),
    returnCode: Type.Optional(Type.String()),
    returnDescription: Type.Optional(Type.String()),
    returnFee: Type.Optional(Type.String()),
    returnFeeCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    returnFeeDescription: Type.Optional(Type.String()),
    sourceAccount: Type.Optional(Type.String()),
    transactionDate: Type.Optional(Type.String({ format: 'date' })),
    transactionTime: Type.Optional(Type.String()),
  },
  { ref: 'PayorAmlTransaction' },
)

export type PayorAmlTransaction = Static<typeof PayorAmlTransactionSchema>

export const PayorAmlTransactionV3Schema = Type.Object(
  {
    credit: Type.Optional(Type.Integer()),
    creditCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    dateFundingRequested: Type.Optional(Type.String()),
    debit: Type.Optional(Type.Integer()),
    debitCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    fundingType: Type.Optional(Type.String()),
    fxApplied: Type.Optional(Type.Number()),
    payeeType: Type.Optional(Type.String()),
    paymentAmount: Type.Optional(Type.Integer()),
    paymentCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    paymentMemo: Type.Optional(Type.String()),
    paymentRails: Type.Optional(Type.String()),
    paymentStatus: Type.Optional(Type.String()),
    payorPaymentId: Type.Optional(Type.String()),
    rejectReason: Type.Optional(Type.String()),
    remoteId: Type.Optional(Type.String({ description: 'Remote ID of the Payee, set by Payor' })),
    reportTransactionType: Type.Optional(Type.String()),
    returnCode: Type.Optional(Type.String()),
    returnDescription: Type.Optional(Type.String()),
    returnFee: Type.Optional(Type.String()),
    returnFeeCurrency: Type.Optional(
      Type.String({ description: 'ISO 4217 3 character currency code' }),
    ),
    returnFeeDescription: Type.Optional(Type.String()),
    sourceAccount: Type.Optional(Type.String()),
    transactionDate: Type.Optional(Type.String({ format: 'date' })),
    transactionTime: Type.Optional(Type.String()),
  },
  {
    ref: 'PayorAmlTransactionV3',
    examples: [
      {
        credit: 6,
        creditCurrency: 'creditCurrency',
        dateFundingRequested: 'dateFundingRequested',
        debit: 0,
        debitCurrency: 'debitCurrency',
        fundingType: 'fundingType',
        fxApplied: 5.962133916683182,
        payeeType: 'payeeType',
        paymentAmount: 1,
        paymentCurrency: 'paymentCurrency',
        paymentMemo: 'paymentMemo',
        paymentRails: 'paymentRails',
        paymentStatus: 'paymentStatus',
        payorPaymentId: 'payorPaymentId',
        rejectReason: 'rejectReason',
        remoteId: 'remoteId',
        reportTransactionType: 'reportTransactionType',
        returnCode: 'returnCode',
        returnDescription: 'returnDescription',
        returnFee: 'returnFee',
        returnFeeCurrency: 'returnFeeCurrency',
        returnFeeDescription: 'returnFeeDescription',
        sourceAccount: 'sourceAccount',
        transactionDate: '2000-01-23',
        transactionTime: 'transactionTime',
      },
    ],
  },
)

export type PayorAmlTransactionV3 = Static<typeof PayorAmlTransactionV3Schema>

export const PayorBrandingResponseSchema = Type.Object(
  {
    collectiveAlias: Type.Optional(
      Type.Union([
        Type.String({
          description: 'How the payor has chosen to refer to payees',
          examples: ['Contractors'],
        }),
        Type.Null(),
      ]),
    ),
    dbaName: Type.Optional(
      Type.Union([
        Type.String({
          description: "The payor’s 'Doing Business As' name",
          examples: ['Key West Imports'],
        }),
        Type.Null(),
      ]),
    ),
    logoUrl: Type.String({
      format: 'uri',
      description:
        '<p>The URL to use for this payor’s logo</p>\n<p>This will be an immutable system-generated URL</p>\n',
      examples: ['https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png'],
    }),
    payorName: Type.String({
      description: 'The name of the payor',
      examples: ['Key West Imports, Inc'],
    }),
    supportContact: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The payor’s support contact address',
          examples: ['support@example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PayorBrandingResponse',
    examples: [
      {
        collectiveAlias: 'Contractors',
        dbaName: 'Key West Imports',
        logoUrl: 'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
        payorName: 'Key West Imports, Inc',
        supportContact: 'support@example.com',
      },
    ],
  },
)

export type PayorBrandingResponse = Static<typeof PayorBrandingResponseSchema>

export const PayorCreateApiKeyRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 1024,
          description: 'Description of the key.',
          examples: ['Key for iOS mobile application'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      minLength: 2,
      maxLength: 100,
      description: 'A name for the key.',
      examples: ['iOS Key'],
    }),
    roles: Type.Array(
      Type.Union([Type.Literal('velo.payor.admin'), Type.Literal('velo.payor.support')], {
        description: 'Name of role',
      }),
      {
        minItems: 1,
        maxItems: 1,
        description:
          '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
        examples: [['velo.payor.admin']],
      },
    ),
  },
  {
    ref: 'PayorCreateApiKeyRequest',
    examples: [
      {
        description: 'Key for iOS mobile application',
        name: 'iOS Key',
        roles: ['velo.payor.admin'],
      },
    ],
  },
)

export type PayorCreateApiKeyRequest = Static<typeof PayorCreateApiKeyRequestSchema>

export const PayorCreateApiKeyResponseSchema = Type.Object(
  {
    apiKey: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'API Key',
        examples: ['385d4506-e7dd-446e-a092-5f30b98e7b26'],
      }),
    ),
    apiSecret: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'API Secret',
        examples: ['f25767d9-342a-48ac-a788-0a7a38ae6fb3'],
      }),
    ),
  },
  {
    ref: 'PayorCreateApiKeyResponse',
    examples: [
      {
        apiKey: '385d4506-e7dd-446e-a092-5f30b98e7b26',
        apiSecret: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
      },
    ],
  },
)

export type PayorCreateApiKeyResponse = Static<typeof PayorCreateApiKeyResponseSchema>

export const PayorCreateApplicationRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 1024,
          description: 'Description of the application.',
          examples: ['SAP Application integration'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      minLength: 2,
      maxLength: 100,
      description: 'The name of the application.',
      examples: ['SAP'],
    }),
  },
  {
    ref: 'PayorCreateApplicationRequest',
    examples: [{ description: 'SAP Application integration', name: 'SAP' }],
  },
)

export type PayorCreateApplicationRequest = Static<typeof PayorCreateApplicationRequestSchema>

export const PayorEmailOptOutRequestSchema = Type.Object(
  { reminderEmailsOptOut: Type.Boolean() },
  { ref: 'PayorEmailOptOutRequest', examples: [{ reminderEmailsOptOut: true }] },
)

export type PayorEmailOptOutRequest = Static<typeof PayorEmailOptOutRequestSchema>

export const PayorLinksResponseLinksSchema = Type.Object(
  {
    fromPayorId: Type.String({ format: 'uuid' }),
    linkId: Type.String({ format: 'uuid' }),
    linkType: Type.String({
      description: 'The type of the link. One of the following values: PARENT_OF',
    }),
    toPayorId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'PayorLinksResponse_links',
    examples: [
      {
        fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkType: 'linkType',
        toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type PayorLinksResponseLinks = Static<typeof PayorLinksResponseLinksSchema>

export const PayorLinksResponsePayorsSchema = Type.Object(
  {
    kycState: Type.Optional(
      Type.String({
        description:
          'Current KYC state. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
      }),
    ),
    payorId: Type.String({ format: 'uuid' }),
    payorName: Type.String(),
    primaryContactEmail: Type.Optional(Type.String()),
  },
  {
    ref: 'PayorLinksResponse_payors',
    examples: [
      {
        kycState: 'kycState',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        primaryContactEmail: 'primaryContactEmail',
      },
    ],
  },
)

export type PayorLinksResponsePayors = Static<typeof PayorLinksResponsePayorsSchema>

export const PayorLinksResponseSchema = Type.Object(
  {
    links: Type.Optional(Type.Array(PayorLinksResponseLinksSchema)),
    payors: Type.Optional(Type.Array(PayorLinksResponsePayorsSchema)),
  },
  {
    ref: 'PayorLinksResponse',
    description: 'List Payor Links Response Object',
    examples: [
      {
        links: [
          {
            fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            linkType: 'linkType',
            toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
          {
            fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            linkType: 'linkType',
            toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
          },
        ],
        payors: [
          {
            kycState: 'kycState',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            primaryContactEmail: 'primaryContactEmail',
          },
          {
            kycState: 'kycState',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorName: 'payorName',
            primaryContactEmail: 'primaryContactEmail',
          },
        ],
      },
    ],
  },
)

export type PayorLinksResponse = Static<typeof PayorLinksResponseSchema>

export const PayorLogoRequestSchema = Type.Object(
  { logo: Type.Optional(Type.String()) },
  { ref: 'PayorLogoRequest' },
)

export type PayorLogoRequest = Static<typeof PayorLogoRequestSchema>

export const TransmissionTypesSchema = Type.Object(
  {
    ACH: Type.Boolean({
      description: 'Whether the Payor is allowed to pay via ACH',
      examples: [true],
    }),
    SAME_DAY_ACH: Type.Boolean({
      description: 'Whether the Payor is allowed to pay via same day ACH',
      examples: [true],
    }),
    WIRE: Type.Boolean({
      description: 'Whether the Payor is allowed to pay via wire',
      examples: [true],
    }),
  },
  { ref: 'TransmissionTypes', examples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] },
)

export type TransmissionTypes = Static<typeof TransmissionTypesSchema>

export const PayorV1Schema = Type.Object(
  {
    address: Type.Optional(PayorAddressSchema),
    allowsLanguageChoice: Type.Optional(
      Type.Boolean({ description: 'Whether or not the payor allows language choice in the UI.' }),
    ),
    collectiveAlias: Type.Optional(
      Type.String({
        description: 'How the payor has chosen to refer to payees.',
        examples: ['Payee'],
      }),
    ),
    dbaName: Type.Optional(
      Type.String({ description: "The payor’s 'Doing Business As' name.", examples: ['Some Biz'] }),
    ),
    fundingAccountAccountName: Type.Optional(
      Type.String({
        description: 'The funding account name to be used for the payor.',
        examples: ['Example Corp BOA'],
      }),
    ),
    fundingAccountAccountNumber: Type.Optional(
      Type.String({
        description: 'The funding account number to be used for the payor.',
        examples: ['1234567890123'],
      }),
    ),
    fundingAccountRoutingNumber: Type.Optional(
      Type.String({
        description: 'The funding account routing number to be used for the payor.',
        examples: ['123456789'],
      }),
    ),
    includesReports: Type.Optional(Type.Boolean()),
    kycState: Type.Optional(
      Type.String({
        description:
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        examples: ['PASSED_KYC'],
        readOnly: true,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description: 'The payor’s language preference. Must be one of [EN, FR].',
        examples: ['EN'],
      }),
    ),
    manualLockout: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the payor has been manually locked by the backoffice.',
      }),
    ),
    maxMasterPayorAdmins: Type.Optional(Type.Integer()),
    payeeGracePeriodDays: Type.Optional(
      Type.Integer({ description: 'The grace period for paying payees in days.', readOnly: true }),
    ),
    payeeGracePeriodProcessingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether grace period processing is enabled.', readOnly: true }),
    ),
    payorId: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    payorName: Type.String({ description: 'The name of the payor.', examples: ['Example, Corp'] }),
    primaryContactEmail: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Primary contact email for the payor.',
        examples: ['joe.buck@example.com'],
      }),
    ),
    primaryContactName: Type.Optional(
      Type.String({
        description: 'Name of primary contact for the payor.',
        examples: ['Joe Buck'],
      }),
    ),
    primaryContactPhone: Type.Optional(
      Type.String({
        description: 'Primary contact phone number for the payor.',
        examples: ['123-123-1234'],
      }),
    ),
    reminderEmailsOptOut: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the payor has opted-out of reminder emails being sent.',
        readOnly: true,
      }),
    ),
    supportContact: Type.Optional(
      Type.String({
        description: 'The payor’s support contact email address.',
        examples: ['support@example.com'],
      }),
    ),
    transmissionTypes: Type.Optional(TransmissionTypesSchema),
  },
  {
    ref: 'PayorV1',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        allowsLanguageChoice: true,
        collectiveAlias: 'Payee',
        dbaName: 'Some Biz',
        fundingAccountAccountName: 'Example Corp BOA',
        fundingAccountAccountNumber: '1234567890123',
        fundingAccountRoutingNumber: '123456789',
        includesReports: true,
        kycState: 'PASSED_KYC',
        language: 'EN',
        manualLockout: true,
        maxMasterPayorAdmins: 6,
        payeeGracePeriodDays: 0,
        payeeGracePeriodProcessingEnabled: true,
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'Example, Corp',
        primaryContactEmail: 'joe.buck@example.com',
        primaryContactName: 'Joe Buck',
        primaryContactPhone: '123-123-1234',
        reminderEmailsOptOut: true,
        supportContact: 'support@example.com',
        transmissionTypes: { ACH: true, SAME_DAY_ACH: true, WIRE: true },
      },
    ],
  },
)

export type PayorV1 = Static<typeof PayorV1Schema>

export const TransmissionTypes2Schema = Type.Object(
  {
    ACH: Type.Boolean({
      description: 'Whether the Payor is allowed to pay via ACH',
      examples: [true],
    }),
    SAME_DAY_ACH: Type.Boolean({
      description: 'Whether the Payor is allowed to pay via same day ACH',
      examples: [true],
    }),
    WIRE: Type.Boolean({
      description: 'Whether the Payor is allowed to pay via wire',
      examples: [true],
    }),
  },
  { ref: 'TransmissionTypes_2', examples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] },
)

export type TransmissionTypes2 = Static<typeof TransmissionTypes2Schema>

export const PayorV2Schema = Type.Object(
  {
    address: Type.Optional(PayorAddressV2Schema),
    allowsLanguageChoice: Type.Optional(
      Type.Boolean({ description: 'Whether or not the payor allows language choice in the UI.' }),
    ),
    collectiveAlias: Type.Optional(
      Type.String({
        description: 'How the payor has chosen to refer to payees.',
        examples: ['Payee'],
      }),
    ),
    dbaName: Type.Optional(
      Type.String({ description: "The payor’s 'Doing Business As' name.", examples: ['Some Biz'] }),
    ),
    includesReports: Type.Optional(Type.Boolean()),
    kycState: Type.Optional(
      Type.String({
        description:
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        examples: ['PASSED_KYC'],
        readOnly: true,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description: 'The payor’s language preference. Must be one of [EN, FR]',
        examples: ['EN'],
      }),
    ),
    managingPayees: Type.Optional(Type.Boolean()),
    manualLockout: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the payor has been manually locked by the backoffice.',
      }),
    ),
    maxMasterPayorAdmins: Type.Optional(Type.Integer()),
    openBankingEnabled: Type.Optional(
      Type.Boolean({ description: 'Is Open Banking supported for this payor' }),
    ),
    payeeGracePeriodDays: Type.Optional(
      Type.Integer({ description: 'The grace period for paying payees in days.', readOnly: true }),
    ),
    payeeGracePeriodProcessingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether grace period processing is enabled.', readOnly: true }),
    ),
    paymentRails: Type.Optional(Type.String({ description: 'The id of the payment rails' })),
    payorId: Type.String({ format: 'uuid', readOnly: true }),
    payorName: Type.String({ description: 'The name of the payor.', examples: ['Example, Corp'] }),
    payorXid: Type.Optional(
      Type.String({
        description:
          'A unique identifier that an external system uses to reference the payor in their system',
        examples: ['ABC_201234'],
      }),
    ),
    primaryContactEmail: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Primary contact email for the payor.',
        examples: ['joe.buck@example.com'],
      }),
    ),
    primaryContactName: Type.Optional(
      Type.String({
        description: 'Name of primary contact for the payor.',
        examples: ['Joe Buck'],
      }),
    ),
    primaryContactPhone: Type.Optional(
      Type.String({
        description: 'Primary contact phone number for the payor.',
        examples: ['123-123-1234'],
      }),
    ),
    provider: Type.Optional(
      Type.String({ description: 'The source of the payorXid, default is null which means Velo' }),
    ),
    reminderEmailsOptOut: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the payor has opted-out of reminder emails being sent.',
        readOnly: true,
      }),
    ),
    remoteSystemIds: Type.Optional(
      Type.Array(Type.String({ examples: ['REMOTE_SYSTEM_ID'] }), {
        description: 'The payor’s supported remote systems by id',
      }),
    ),
    supportContact: Type.Optional(
      Type.String({
        description: 'The payor’s support contact email address.',
        examples: ['support@example.com'],
      }),
    ),
    transmissionTypes: Type.Optional(TransmissionTypes2Schema),
    usdTxnValueReportingThreshold: Type.Optional(
      Type.Integer({ description: 'USD in minor units', examples: [1000000] }),
    ),
    wuCustomerId: Type.Optional(Type.String()),
  },
  {
    ref: 'PayorV2',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        allowsLanguageChoice: true,
        collectiveAlias: 'Payee',
        dbaName: 'Some Biz',
        includesReports: true,
        kycState: 'PASSED_KYC',
        language: 'EN',
        managingPayees: true,
        manualLockout: true,
        maxMasterPayorAdmins: 6,
        openBankingEnabled: true,
        payeeGracePeriodDays: 0,
        payeeGracePeriodProcessingEnabled: true,
        paymentRails: 'paymentRails',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'Example, Corp',
        payorXid: 'ABC_201234',
        primaryContactEmail: 'joe.buck@example.com',
        primaryContactName: 'Joe Buck',
        primaryContactPhone: '123-123-1234',
        provider: 'provider',
        reminderEmailsOptOut: true,
        remoteSystemIds: ['REMOTE_SYSTEM_ID', 'REMOTE_SYSTEM_ID'],
        supportContact: 'support@example.com',
        transmissionTypes: { ACH: true, SAME_DAY_ACH: true, WIRE: true },
        usdTxnValueReportingThreshold: 1000000,
        wuCustomerId: 'wuCustomerId',
      },
    ],
  },
)

export type PayorV2 = Static<typeof PayorV2Schema>

export const PayoutScheduleV3Schema = Type.Object(
  {
    notificationsEnabled: Type.Boolean(),
    scheduleStatus: Type.String({
      description:
        'The current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
      examples: ['SCHEDULED'],
    }),
    scheduledAt: Type.String({ format: 'date-time' }),
    scheduledByPrincipalId: Type.String({
      description: 'ID of the user or application that scheduled the payout',
      examples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'],
    }),
    scheduledFor: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'PayoutScheduleV3',
    description:
      'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
    examples: [
      {
        notificationsEnabled: true,
        scheduleStatus: 'SCHEDULED',
        scheduledAt: '2000-01-23T04:56:07.000+00:00',
        scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
        scheduledFor: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  },
)

export type PayoutScheduleV3 = Static<typeof PayoutScheduleV3Schema>

export const PayoutStatusSchema = Type.String({
  ref: 'PayoutStatus',
  description:
    'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
})

export type PayoutStatus = Static<typeof PayoutStatusSchema>

export const PayoutStatusV3Schema = Type.String({
  ref: 'PayoutStatusV3',
  description:
    'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
})

export type PayoutStatusV3 = Static<typeof PayoutStatusV3Schema>

export const SourceAccountV3Schema = Type.Object(
  {
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    sourceAccountId: Type.String({
      format: 'uuid',
      description: 'The id of the payout',
      examples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'],
    }),
    sourceAccountName: Type.String({
      description: 'The name of the source account as referencec in the payout',
      examples: ['AccountName'],
    }),
    totalPayoutCost: Type.Integer({
      description:
        'The total amount (in mnor units) that will be debited from the source account for the payout',
      examples: [1000000],
    }),
  },
  {
    ref: 'SourceAccountV3',
    examples: [
      {
        currency: 'USD',
        sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
        sourceAccountName: 'AccountName',
        totalPayoutCost: 1000000,
      },
    ],
  },
)

export type SourceAccountV3 = Static<typeof SourceAccountV3Schema>

export const QuoteFxSummaryV3Schema = Type.Object(
  {
    creationTime: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the quote was created',
      examples: ['2022-10-30T09:45:09Z'],
    }),
    expiryTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp for when the quote will expire',
        examples: ['2022-10-30T09:50:09Z'],
      }),
    ),
    fundingStatus: Type.String({
      description:
        'Current status of the funding associated with this quote. One of the following values: UNFUNDED, INSTRUCTED, FUNDED',
      examples: ['FUNDED'],
    }),
    invertedRate: Type.Optional(
      Type.Number({
        description: 'The inverse conversion rate (from paymnent currency to source currency)',
        examples: [1.12],
      }),
    ),
    paymentCurrency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    quoteId: Type.String({
      format: 'uuid',
      description: 'The id of the created quote',
      examples: ['af80d455-29dd-4e72-a000-495a9829a7d0'],
    }),
    rate: Type.Number({
      description: 'The conversion rate (from the source currency to the payment currency)',
      examples: [0.89],
    }),
    sourceCurrency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    status: Type.String({
      description:
        'Current status of the fx quote. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED, REJECTED',
      examples: ['QUOTED'],
    }),
    totalPaymentAmount: Type.Integer({
      description: 'The amount (in minor units) that the payee will receive',
      examples: [890000],
    }),
    totalSourceAmount: Type.Integer({
      description: 'The amount (in minor units) that will be paid from the source account',
      examples: [1000000],
    }),
  },
  {
    ref: 'QuoteFxSummaryV3',
    examples: [
      {
        creationTime: '2022-10-30T09:45:09Z',
        expiryTime: '2022-10-30T09:50:09Z',
        fundingStatus: 'FUNDED',
        invertedRate: 1.12,
        paymentCurrency: 'USD',
        quoteId: 'af80d455-29dd-4e72-a000-495a9829a7d0',
        rate: 0.89,
        sourceCurrency: 'USD',
        status: 'QUOTED',
        totalPaymentAmount: 890000,
        totalSourceAmount: 1000000,
      },
    ],
  },
)

export type QuoteFxSummaryV3 = Static<typeof QuoteFxSummaryV3Schema>

export const RejectedPaymentV3Schema = Type.Object(
  {
    amount: Type.Integer({
      description: 'The amount of the payment in minor units',
      examples: [10000],
    }),
    currencyType: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    lineNumber: Type.Optional(
      Type.Integer({
        description:
          'If the payment was submitted in a csv payout then this will be the line number of the payment in the file',
        examples: [34],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A more general rejection message than the reason property',
        examples: ["Payment cannot be processed because of the Payee's OFAC or Compliance Status"],
      }),
    ),
    paymentMetadata: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 512,
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      }),
    ),
    payorPaymentId: Type.String({
      minLength: 0,
      maxLength: 40,
      description: 'A reference identifier for the payor for the given payee payment',
      examples: ['123211321ABSD'],
    }),
    reason: Type.String({
      description: 'The reason for the payment being rejected',
      examples: ['The payee has not been onboarded'],
    }),
    reasonCode: Type.Optional(
      Type.String({ description: 'The reason code as determined by Velo', examples: ['VE1012'] }),
    ),
    remoteId: Type.String({
      description: 'The remoteId supplied by the payor that identifies the payee',
      examples: ['remoteIdVal123'],
    }),
    remoteSystemId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
        examples: ['OB012'],
      }),
    ),
    sourceAccountName: Type.String({
      description: 'The identifier of the source account to debit the payment from',
      examples: ['Chase Bank Account'],
    }),
  },
  {
    ref: 'RejectedPaymentV3',
    examples: [
      {
        amount: 10000,
        currencyType: 'USD',
        lineNumber: 34,
        message: "Payment cannot be processed because of the Payee's OFAC or Compliance Status",
        paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
        payorPaymentId: '123211321ABSD',
        reason: 'The payee has not been onboarded',
        reasonCode: 'VE1012',
        remoteId: 'remoteIdVal123',
        remoteSystemId: 'OB012',
        sourceAccountName: 'Chase Bank Account',
      },
    ],
  },
)

export type RejectedPaymentV3 = Static<typeof RejectedPaymentV3Schema>

export const PayoutSummaryResponseV3Schema = Type.Object(
  {
    acceptedPayments: Type.Array(AcceptedPaymentV3Schema),
    accounts: Type.Array(SourceAccountV3Schema),
    fxSummaries: Type.Array(QuoteFxSummaryV3Schema),
    paymentsAccepted: Type.Optional(
      Type.Integer({
        description: 'The number of payments that were accepted in the payout',
        examples: [9],
      }),
    ),
    paymentsRejected: Type.Optional(
      Type.Integer({
        description: 'The number of payments that were rejected in the payout',
        examples: [1],
      }),
    ),
    paymentsSubmitted: Type.Optional(
      Type.Integer({
        description: 'The number of payments that were submitted in the payout',
        examples: [10],
      }),
    ),
    paymentsWithdrawn: Type.Integer({
      description: 'The number of payments that were withdrawn in the payout',
      examples: [0],
    }),
    payoutId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the payout',
        examples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'],
      }),
    ),
    rejectedPayments: Type.Array(RejectedPaymentV3Schema),
    schedule: Type.Optional(PayoutScheduleV3Schema),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the payout (one of SUBMITTED, ACCEPTED, REJECTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, WITHDRAWN)',
        examples: ['COMPLETED'],
      }),
    ),
  },
  {
    ref: 'PayoutSummaryResponseV3',
    examples: [
      {
        acceptedPayments: [
          {
            amount: 10000,
            currencyType: 'USD',
            paymentMemo: 'INV00112',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            railsId: 'SVB',
            remoteId: 'remoteId1234',
            remoteSystemId: 'OB012',
            sourceAccountName: 'Chase Bank Account',
          },
          {
            amount: 10000,
            currencyType: 'USD',
            paymentMemo: 'INV00112',
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            railsId: 'SVB',
            remoteId: 'remoteId1234',
            remoteSystemId: 'OB012',
            sourceAccountName: 'Chase Bank Account',
          },
        ],
        accounts: [
          {
            currency: 'USD',
            sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
            sourceAccountName: 'AccountName',
            totalPayoutCost: 1000000,
          },
          {
            currency: 'USD',
            sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
            sourceAccountName: 'AccountName',
            totalPayoutCost: 1000000,
          },
        ],
        fxSummaries: [
          {
            creationTime: '2022-10-30T09:45:09Z',
            expiryTime: '2022-10-30T09:50:09Z',
            fundingStatus: 'FUNDED',
            invertedRate: 1.12,
            paymentCurrency: 'USD',
            quoteId: 'af80d455-29dd-4e72-a000-495a9829a7d0',
            rate: 0.89,
            sourceCurrency: 'USD',
            status: 'QUOTED',
            totalPaymentAmount: 890000,
            totalSourceAmount: 1000000,
          },
          {
            creationTime: '2022-10-30T09:45:09Z',
            expiryTime: '2022-10-30T09:50:09Z',
            fundingStatus: 'FUNDED',
            invertedRate: 1.12,
            paymentCurrency: 'USD',
            quoteId: 'af80d455-29dd-4e72-a000-495a9829a7d0',
            rate: 0.89,
            sourceCurrency: 'USD',
            status: 'QUOTED',
            totalPaymentAmount: 890000,
            totalSourceAmount: 1000000,
          },
        ],
        paymentsAccepted: 9,
        paymentsRejected: 1,
        paymentsSubmitted: 10,
        paymentsWithdrawn: 0,
        payoutId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
        rejectedPayments: [
          {
            amount: 10000,
            currencyType: 'USD',
            lineNumber: 34,
            message: "Payment cannot be processed because of the Payee's OFAC or Compliance Status",
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            reason: 'The payee has not been onboarded',
            reasonCode: 'VE1012',
            remoteId: 'remoteIdVal123',
            remoteSystemId: 'OB012',
            sourceAccountName: 'Chase Bank Account',
          },
          {
            amount: 10000,
            currencyType: 'USD',
            lineNumber: 34,
            message: "Payment cannot be processed because of the Payee's OFAC or Compliance Status",
            paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
            payorPaymentId: '123211321ABSD',
            reason: 'The payee has not been onboarded',
            reasonCode: 'VE1012',
            remoteId: 'remoteIdVal123',
            remoteSystemId: 'OB012',
            sourceAccountName: 'Chase Bank Account',
          },
        ],
        schedule: {
          notificationsEnabled: true,
          scheduleStatus: 'SCHEDULED',
          scheduledAt: '2000-01-23T04:56:07.000+00:00',
          scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
          scheduledFor: '2000-01-23T04:56:07.000+00:00',
        },
        status: 'COMPLETED',
      },
    ],
  },
)

export type PayoutSummaryResponseV3 = Static<typeof PayoutSummaryResponseV3Schema>

export const PayoutTypeSchema = Type.String({
  ref: 'PayoutType',
  description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
})

export type PayoutType = Static<typeof PayoutTypeSchema>

export const PingResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    webhookId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'PingResponse',
    examples: [
      {
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type PingResponse = Static<typeof PingResponseSchema>

export const PostInstructFxModeSchema = Type.String({
  ref: 'PostInstructFxMode',
  description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
  examples: ['MANUAL'],
})

export type PostInstructFxMode = Static<typeof PostInstructFxModeSchema>

export const PostInstructFxStatusSchema = Type.String({
  ref: 'PostInstructFxStatus',
  description:
    'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
  examples: ['INITIATED'],
})

export type PostInstructFxStatus = Static<typeof PostInstructFxStatusSchema>

export const QueryBatchResponseV3Schema = Type.Object(
  {
    failureCount: Type.Optional(Type.Integer({ examples: [2] })),
    failures: Type.Optional(Type.Array(FailedSubmissionV3Schema)),
    pendingCount: Type.Optional(Type.Integer({ examples: [2] })),
    status: Type.Optional(
      Type.String({
        description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED',
      }),
    ),
  },
  {
    ref: 'QueryBatchResponseV3',
    examples: [
      {
        failureCount: 2,
        failures: [
          {
            failedSubmission: {
              address: {
                city: 'Key West',
                country: 'US',
                countyOrProvince: 'FL',
                line1: '500 Duval St',
                line2: 'line2',
                line3: 'line3',
                line4: 'line4',
                zipOrPostcode: '33945',
              },
              challenge: { description: 'challenge description', value: 'challenge test' },
              company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
              email: 'bob@example.com',
              individual: {
                dateOfBirth: '1970-05-20T00:00:00.000+0000',
                name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
                nationalIdentification: 'SA211123K',
              },
              language: 'en-US',
              payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
              paymentChannel: {
                accountName: 'My account',
                accountNumber: 'XXXXXX5678',
                countryCode: 'US',
                currency: 'USD',
                iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
                paymentChannelName: 'My Payment Channel',
                routingNumber: 'XXXXX6789',
              },
              payorRefs: [
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
              ],
              remoteId: 'Remote ID',
              type: 'type',
            },
            failureMessage: 'failure reason',
          },
          {
            failedSubmission: {
              address: {
                city: 'Key West',
                country: 'US',
                countyOrProvince: 'FL',
                line1: '500 Duval St',
                line2: 'line2',
                line3: 'line3',
                line4: 'line4',
                zipOrPostcode: '33945',
              },
              challenge: { description: 'challenge description', value: 'challenge test' },
              company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
              email: 'bob@example.com',
              individual: {
                dateOfBirth: '1970-05-20T00:00:00.000+0000',
                name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
                nationalIdentification: 'SA211123K',
              },
              language: 'en-US',
              payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
              paymentChannel: {
                accountName: 'My account',
                accountNumber: 'XXXXXX5678',
                countryCode: 'US',
                currency: 'USD',
                iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
                paymentChannelName: 'My Payment Channel',
                routingNumber: 'XXXXX6789',
              },
              payorRefs: [
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
              ],
              remoteId: 'Remote ID',
              type: 'type',
            },
            failureMessage: 'failure reason',
          },
        ],
        pendingCount: 2,
        status: 'status',
      },
    ],
  },
)

export type QueryBatchResponseV3 = Static<typeof QueryBatchResponseV3Schema>

export const QueryBatchResponseV4Schema = Type.Object(
  {
    failureCount: Type.Optional(Type.Integer({ examples: [2] })),
    failures: Type.Optional(Type.Array(FailedSubmissionV4Schema)),
    pendingCount: Type.Optional(Type.Integer({ examples: [2] })),
    status: Type.Optional(
      Type.String({
        description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED',
      }),
    ),
  },
  {
    ref: 'QueryBatchResponseV4',
    examples: [
      {
        failureCount: 2,
        failures: [
          {
            failedSubmission: {
              address: {
                city: 'Key West',
                country: 'US',
                countyOrProvince: 'FL',
                line1: '500 Duval St',
                line2: 'line2',
                line3: 'line3',
                line4: 'line4',
                zipOrPostcode: '33945',
              },
              challenge: { description: 'challenge description', value: '11984567' },
              company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
              email: 'bob@example.com',
              individual: {
                dateOfBirth: '1970-05-20T00:00:00.000+0000',
                name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
                nationalIdentification: 'SA211123K',
              },
              language: 'en-US',
              payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
              paymentChannel: {
                accountName: 'My account',
                accountNumber: 'XXXXXX5678',
                countryCode: 'US',
                currency: 'USD',
                iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
                paymentChannelName: 'My Payment Channel',
                routingNumber: 'XXXXX6789',
              },
              payorRefs: [
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
              ],
              remoteId: 'Remote ID',
              type: 'type',
            },
            failureMessage: 'failure reason',
          },
          {
            failedSubmission: {
              address: {
                city: 'Key West',
                country: 'US',
                countyOrProvince: 'FL',
                line1: '500 Duval St',
                line2: 'line2',
                line3: 'line3',
                line4: 'line4',
                zipOrPostcode: '33945',
              },
              challenge: { description: 'challenge description', value: '11984567' },
              company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
              email: 'bob@example.com',
              individual: {
                dateOfBirth: '1970-05-20T00:00:00.000+0000',
                name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
                nationalIdentification: 'SA211123K',
              },
              language: 'en-US',
              payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
              paymentChannel: {
                accountName: 'My account',
                accountNumber: 'XXXXXX5678',
                countryCode: 'US',
                currency: 'USD',
                iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
                paymentChannelName: 'My Payment Channel',
                routingNumber: 'XXXXX6789',
              },
              payorRefs: [
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
                {
                  invitationStatus: 'invitationStatus',
                  invitationStatusTimestamp: '2019-01-20T09:00:00Z',
                  payableIssues: [
                    { code: '3', message: 'payee-disabled' },
                    { code: '3', message: 'payee-disabled' },
                  ],
                  payableStatus: true,
                  paymentChannelId: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3',
                  payorId: 'ba08877f-9d96-41e4-9c26-44a872d856ae',
                  remoteId: 'uniqueIdForRemoteEntity',
                },
              ],
              remoteId: 'Remote ID',
              type: 'type',
            },
            failureMessage: 'failure reason',
          },
        ],
        pendingCount: 2,
        status: 'status',
      },
    ],
  },
)

export type QueryBatchResponseV4 = Static<typeof QueryBatchResponseV4Schema>

export const QuoteResponseV3Schema = Type.Object(
  { fxSummaries: Type.Optional(Type.Array(QuoteFxSummaryV3Schema)) },
  {
    ref: 'QuoteResponseV3',
    examples: [
      {
        fxSummaries: [
          {
            creationTime: '2022-10-30T09:45:09Z',
            expiryTime: '2022-10-30T09:50:09Z',
            fundingStatus: 'FUNDED',
            invertedRate: 1.12,
            paymentCurrency: 'USD',
            quoteId: 'af80d455-29dd-4e72-a000-495a9829a7d0',
            rate: 0.89,
            sourceCurrency: 'USD',
            status: 'QUOTED',
            totalPaymentAmount: 890000,
            totalSourceAmount: 1000000,
          },
          {
            creationTime: '2022-10-30T09:45:09Z',
            expiryTime: '2022-10-30T09:50:09Z',
            fundingStatus: 'FUNDED',
            invertedRate: 1.12,
            paymentCurrency: 'USD',
            quoteId: 'af80d455-29dd-4e72-a000-495a9829a7d0',
            rate: 0.89,
            sourceCurrency: 'USD',
            status: 'QUOTED',
            totalPaymentAmount: 890000,
            totalSourceAmount: 1000000,
          },
        ],
      },
    ],
  },
)

export type QuoteResponseV3 = Static<typeof QuoteResponseV3Schema>

export const RegionV2Schema = Type.Object(
  {
    abbreviation: Type.Optional(Type.String({ examples: ['CA'] })),
    name: Type.Optional(Type.String({ examples: ['California'] })),
  },
  { ref: 'RegionV2', examples: [{ abbreviation: 'CA', name: 'California' }] },
)

export type RegionV2 = Static<typeof RegionV2Schema>

export const RegisterSmsRequestSchema = Type.Object(
  {
    smsNumber: Type.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      description: 'The phone number of a device that the user can receive sms messages on\n',
      examples: ['11235555555'],
    }),
  },
  { ref: 'RegisterSmsRequest', examples: [{ smsNumber: '11235555555' }] },
)

export type RegisterSmsRequest = Static<typeof RegisterSmsRequestSchema>

export const ResendTokenRequestSchema = Type.Object(
  {
    tokenType: Type.Union([Type.Literal('INVITE_MFA_USER'), Type.Literal('MFA_REGISTRATION')], {
      description: 'The type of the token to resend',
      examples: ['INVITE_MFA_USER'],
    }),
    verificationCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ResendTokenRequest',
    examples: [{ tokenType: 'INVITE_MFA_USER', verificationCode: '123456' }],
  },
)

export type ResendTokenRequest = Static<typeof ResendTokenRequestSchema>

export const ResetPasswordRequestSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'the email address of the user requesting the reset password',
      examples: ['foo@example.com'],
    }),
  },
  { ref: 'ResetPasswordRequest', examples: [{ email: 'foo@example.com' }] },
)

export type ResetPasswordRequest = Static<typeof ResetPasswordRequestSchema>

export const RoleUpdateRequestSchema = Type.Object(
  {
    roles: Type.Array(Type.String(), {
      description:
        '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
      examples: [['payor.admin']],
    }),
    verificationCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RoleUpdateRequest', examples: [{ roles: ['payor.admin'], verificationCode: '123456' }] },
)

export type RoleUpdateRequest = Static<typeof RoleUpdateRequestSchema>

export const SchedulePayoutRequestV3Schema = Type.Object(
  {
    notificationsEnabled: Type.Boolean({
      description:
        'Flag to indicate whether to receive notifications when scheduled payout is processed',
    }),
    scheduledFor: Type.String({
      format: 'date-time',
      description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
      examples: ['2025-01-01T10:00:00Z'],
    }),
  },
  {
    ref: 'SchedulePayoutRequestV3',
    examples: [{ notificationsEnabled: true, scheduledFor: '2025-01-01T10:00:00Z' }],
  },
)

export type SchedulePayoutRequestV3 = Static<typeof SchedulePayoutRequestV3Schema>

export const ScheduleStatusSchema = Type.String({
  ref: 'ScheduleStatus',
  description:
    'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
  examples: ['SCHEDULED'],
})

export type ScheduleStatus = Static<typeof ScheduleStatusSchema>

export const SelfMFATypeUnregisterRequestSchema = Type.Object(
  {
    mfaType: Type.Union([Type.Literal('SMS'), Type.Literal('YUBIKEY'), Type.Literal('TOTP')], {
      description: 'The type of the MFA device',
      examples: ['TOTP'],
    }),
  },
  { ref: 'SelfMFATypeUnregisterRequest', examples: [{ mfaType: 'TOTP' }] },
)

export type SelfMFATypeUnregisterRequest = Static<typeof SelfMFATypeUnregisterRequestSchema>

export const SelfUpdatePasswordRequestSchema = Type.Object(
  {
    newPassword: Type.String({
      minLength: 8,
      maxLength: 128,
      description: 'The new password',
      examples: ['My_new_password'],
    }),
    oldPassword: Type.String({
      minLength: 8,
      maxLength: 128,
      description: "The user's current password",
      examples: ['My_current_password'],
    }),
  },
  {
    ref: 'SelfUpdatePasswordRequest',
    examples: [{ newPassword: 'My_new_password', oldPassword: 'My_current_password' }],
  },
)

export type SelfUpdatePasswordRequest = Static<typeof SelfUpdatePasswordRequestSchema>

export const SetNotificationsRequestSchema = Type.Object(
  {
    minimumBalance: Type.Integer({
      minimum: 0,
      maximum: 9999999999,
      description: 'Amount to set as minimum balance in minor units',
    }),
  },
  { ref: 'SetNotificationsRequest', examples: [{ minimumBalance: 800828190 }] },
)

export type SetNotificationsRequest = Static<typeof SetNotificationsRequestSchema>

export const SetNotificationsRequest2Schema = Type.Object(
  {
    minimumBalance: Type.Integer({
      minimum: 0,
      maximum: 9999999999,
      description: 'Amount to set as minimum balance for notifications in minor units',
      examples: [10000000],
    }),
  },
  { ref: 'SetNotificationsRequest_2' },
)

export type SetNotificationsRequest2 = Static<typeof SetNotificationsRequest2Schema>

export const SourceAccountTypeV3Schema = Type.String({
  ref: 'SourceAccountTypeV3',
  description: 'Type of source account. One of the following values: FBO,PRIVATE,WUBS_DECOUPLED',
})

export type SourceAccountTypeV3 = Static<typeof SourceAccountTypeV3Schema>

export const SupportedCountrySchema = Type.Object(
  {
    currencies: Type.Optional(Type.Array(IsoCurrencySchema)),
    isoCountryCode: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
  },
  { ref: 'SupportedCountry', examples: [{ currencies: ['USD', 'USD'], isoCountryCode: 'US' }] },
)

export type SupportedCountry = Static<typeof SupportedCountrySchema>

export const SupportedCountriesResponseSchema = Type.Object(
  { countries: Type.Optional(Type.Array(SupportedCountrySchema)) },
  {
    ref: 'SupportedCountriesResponse',
    examples: [
      {
        countries: [
          { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
          { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
        ],
      },
    ],
  },
)

export type SupportedCountriesResponse = Static<typeof SupportedCountriesResponseSchema>

export const SupportedCountryV2Schema = Type.Object(
  {
    currencies: Type.Optional(Type.Array(IsoCurrencySchema)),
    isoCountryCode: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    ),
    regions: Type.Optional(Type.Array(RegionV2Schema)),
  },
  {
    ref: 'SupportedCountryV2',
    examples: [
      {
        currencies: ['USD', 'USD'],
        isoCountryCode: 'US',
        regions: [
          { abbreviation: 'CA', name: 'California' },
          { abbreviation: 'CA', name: 'California' },
        ],
      },
    ],
  },
)

export type SupportedCountryV2 = Static<typeof SupportedCountryV2Schema>

export const SupportedCountriesResponseV2Schema = Type.Object(
  { countries: Type.Optional(Type.Array(SupportedCountryV2Schema)) },
  {
    ref: 'SupportedCountriesResponseV2',
    examples: [
      {
        countries: [
          {
            currencies: ['USD', 'USD'],
            isoCountryCode: 'US',
            regions: [
              { abbreviation: 'CA', name: 'California' },
              { abbreviation: 'CA', name: 'California' },
            ],
          },
          {
            currencies: ['USD', 'USD'],
            isoCountryCode: 'US',
            regions: [
              { abbreviation: 'CA', name: 'California' },
              { abbreviation: 'CA', name: 'California' },
            ],
          },
        ],
      },
    ],
  },
)

export type SupportedCountriesResponseV2 = Static<typeof SupportedCountriesResponseV2Schema>

export const SupportedCurrencyV2Schema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    ),
    maxPaymentAmount: Type.Optional(
      Type.Integer({ description: 'The max amount allowed in this currency', examples: [100000] }),
    ),
  },
  { ref: 'SupportedCurrencyV2', examples: [{ currency: 'USD', maxPaymentAmount: 100000 }] },
)

export type SupportedCurrencyV2 = Static<typeof SupportedCurrencyV2Schema>

export const SupportedCurrencyResponseV2Schema = Type.Object(
  { currencies: Type.Optional(Type.Array(SupportedCurrencyV2Schema)) },
  {
    ref: 'SupportedCurrencyResponseV2',
    examples: [
      {
        currencies: [
          { currency: 'USD', maxPaymentAmount: 100000 },
          { currency: 'USD', maxPaymentAmount: 100000 },
        ],
      },
    ],
  },
)

export type SupportedCurrencyResponseV2 = Static<typeof SupportedCurrencyResponseV2Schema>

export const SupportedLanguageSchema = Type.String({
  ref: 'SupportedLanguage',
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  examples: ['en-US'],
})

export type SupportedLanguage = Static<typeof SupportedLanguageSchema>

export const TransferRequestV2Schema = Type.Object(
  {
    amount: Type.Integer({
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to transfer, in minor units',
    }),
    currency: Type.String({ minLength: 3, maxLength: 3, examples: ['USD'] }),
    toSourceAccountId: Type.String({
      format: 'uuid',
      description: "The 'to' source account id, which will be credited",
    }),
  },
  {
    ref: 'TransferRequestV2',
    examples: [
      {
        amount: 800828191,
        currency: 'USD',
        toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type TransferRequestV2 = Static<typeof TransferRequestV2Schema>

export const TransferRequestV3Schema = Type.Object(
  {
    amount: Type.Integer({
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to transfer, in minor units',
    }),
    currency: Type.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['USD'],
    }),
    toSourceAccountId: Type.String({
      format: 'uuid',
      description: "The 'to' source account id, which will be credited",
    }),
  },
  {
    ref: 'TransferRequestV3',
    examples: [
      {
        amount: 800828191,
        currency: 'USD',
        toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  },
)

export type TransferRequestV3 = Static<typeof TransferRequestV3Schema>

export const UnregisterMFARequestSchema = Type.Object(
  {
    mfaType: Type.Union([Type.Literal('YUBIKEY'), Type.Literal('TOTP')], {
      description: 'The type of the MFA device',
      examples: ['TOTP'],
    }),
    verificationCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UnregisterMFARequest', examples: [{ mfaType: 'TOTP', verificationCode: '123456' }] },
)

export type UnregisterMFARequest = Static<typeof UnregisterMFARequestSchema>

export const UpdatePayeeDetailsRequestV3Schema = Type.Object(
  {
    address: Type.Optional(PayeeAddressV3Schema),
    challenge: Type.Optional(ChallengeV3Schema),
    company: Type.Optional(CompanyV3Schema),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['bob@example.com'] }), Type.Null()]),
    ),
    individual: Type.Optional(IndividualV3Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    payeeType: Type.Optional(PayeeTypeEnumSchema),
  },
  {
    ref: 'UpdatePayeeDetailsRequestV3',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        challenge: { description: 'challenge description', value: 'challenge test' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        email: 'bob@example.com',
        individual: {
          dateOfBirth: '1985-01-01',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
          nationalIdentification: 'AB123456C',
        },
        language: 'en-US',
      },
    ],
  },
)

export type UpdatePayeeDetailsRequestV3 = Static<typeof UpdatePayeeDetailsRequestV3Schema>

export const UpdatePayeeDetailsRequestV4Schema = Type.Object(
  {
    address: Type.Optional(PayeeAddressV4Schema),
    challenge: Type.Optional(ChallengeV4Schema),
    company: Type.Optional(CompanyV4Schema),
    contactSmsNumber: Type.Optional(
      Type.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        description:
          'The phone number of a device that the payee wishes to receive sms messages on\n',
        examples: ['11235555555'],
      }),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: ['bob@example.com'] }), Type.Null()]),
    ),
    individual: Type.Optional(IndividualV4Schema),
    language: Type.Optional(
      Type.String({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      }),
    ),
    payeeType: Type.Optional(PayeeTypeEnumSchema),
  },
  {
    ref: 'UpdatePayeeDetailsRequestV4',
    examples: [
      {
        address: {
          city: 'Key West',
          country: 'US',
          countyOrProvince: 'FL',
          line1: '500 Duval St',
          line2: 'line2',
          line3: 'line3',
          line4: 'line4',
          zipOrPostcode: '33945',
        },
        challenge: { description: 'challenge description', value: '11984567' },
        company: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' },
        contactSmsNumber: '11235555555',
        email: 'bob@example.com',
        individual: {
          dateOfBirth: '1985-01-01',
          name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
          nationalIdentification: 'AB123456C',
        },
        language: 'en-US',
      },
    ],
  },
)

export type UpdatePayeeDetailsRequestV4 = Static<typeof UpdatePayeeDetailsRequestV4Schema>

export const UpdateRemoteIdRequestV3Schema = Type.Object(
  {
    payorId: Type.String({ format: 'uuid', examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['remoteId123'] }),
  },
  {
    ref: 'UpdateRemoteIdRequestV3',
    examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' }],
  },
)

export type UpdateRemoteIdRequestV3 = Static<typeof UpdateRemoteIdRequestV3Schema>

export const UpdateRemoteIdRequestV4Schema = Type.Object(
  {
    payorId: Type.String({ format: 'uuid', examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    remoteId: Type.String({ minLength: 1, maxLength: 100, examples: ['remoteId123'] }),
  },
  {
    ref: 'UpdateRemoteIdRequestV4',
    examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' }],
  },
)

export type UpdateRemoteIdRequestV4 = Static<typeof UpdateRemoteIdRequestV4Schema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    authorizationHeader: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '.*',
          minLength: 4,
          maxLength: 1000,
          description: 'the authorization header to include with the notification.',
        }),
        Type.Null(),
      ]),
    ),
    categories: Type.Optional(
      Type.Union([
        Type.Array(CategorySchema, { description: 'The notification categories to enable.' }),
        Type.Null(),
      ]),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'whether the webhook is enabled.' })),
    webhookUrl: Type.Optional(
      Type.String({ minLength: 6, maxLength: 2000, description: 'the webhook URL to use.' }),
    ),
  },
  {
    ref: 'UpdateWebhookRequest',
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        webhookUrl: 'webhookUrl',
      },
    ],
  },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

export const UserDetailsUpdateRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description: 'the email address of the user',
          examples: ['foo@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    firstName: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 128, examples: ['John'] }), Type.Null()]),
    ),
    lastName: Type.Optional(
      Type.Union([Type.String({ minLength: 1, maxLength: 128, examples: ['Doe'] }), Type.Null()]),
    ),
    mfaType: Type.Optional(MFATypeSchema),
    primaryContactNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The main contact number for the user\n',
          examples: ['11235555555'],
        }),
        Type.Null(),
      ]),
    ),
    secondaryContactNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The secondary contact number for the user\n',
          examples: ['11235555550'],
        }),
        Type.Null(),
      ]),
    ),
    smsNumber: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          description: 'The phone number of a device that the user can receive sms messages on\n',
          examples: ['11235555555'],
        }),
        Type.Null(),
      ]),
    ),
    verificationCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 6,
          maxLength: 6,
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UserDetailsUpdateRequest',
    description:
      '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
    examples: [
      {
        email: 'foo@example.com',
        firstName: 'John',
        lastName: 'Doe',
        mfaType: 'TOTP',
        primaryContactNumber: '11235555555',
        secondaryContactNumber: '11235555550',
        smsNumber: '11235555555',
        verificationCode: '123456',
      },
    ],
  },
)

export type UserDetailsUpdateRequest = Static<typeof UserDetailsUpdateRequestSchema>

export const UserStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('PENDING')],
  {
    ref: 'UserStatus',
    description:
      'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
    examples: ['ENABLED'],
  },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const UserTypeSchema = Type.Union(
  [Type.Literal('BACKOFFICE'), Type.Literal('PAYOR'), Type.Literal('PAYEE')],
  { ref: 'UserType', examples: ['PAYOR'] },
)

export type UserType = Static<typeof UserTypeSchema>

export const ValidatePasswordResponseSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4,
        description:
          'More secure passwords are given a higher score. <P>\nFor a password to be acceptable for use in Velo, it must score at least 3\n',
        examples: [2],
      }),
    ),
    suggestions: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'Any suggested changes to password text which would make the password more secure\n',
          examples: ['[password has been used before]'],
        }),
      ),
    ),
    valid: Type.Optional(
      Type.Boolean({ description: 'if true then the password can be accepted' }),
    ),
    warning: Type.Optional(
      Type.String({
        description: 'Any warning message as a reason for the given score.',
        examples: ['Historic Password'],
      }),
    ),
  },
  {
    ref: 'ValidatePasswordResponse',
    examples: [
      {
        score: 2,
        suggestions: ['[password has been used before]', '[password has been used before]'],
        valid: true,
        warning: 'Historic Password',
      },
    ],
  },
)

export type ValidatePasswordResponse = Static<typeof ValidatePasswordResponseSchema>

export const VerificationCodeSchema = Type.Union([
  Type.String({
    ref: 'VerificationCode',
    minLength: 6,
    maxLength: 6,
    description:
      "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
    examples: ['123456'],
  }),
  Type.Null(),
])

export type VerificationCode = Static<typeof VerificationCodeSchema>

export const WatchlistStatusV3Schema = Type.String({
  ref: 'WatchlistStatusV3',
  description:
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
})

export type WatchlistStatusV3 = Static<typeof WatchlistStatusV3Schema>

export const WatchlistStatusV4Schema = Type.String({
  ref: 'WatchlistStatusV4',
  description:
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
})

export type WatchlistStatusV4 = Static<typeof WatchlistStatusV4Schema>

export const WebhookResponseSchema = Type.Object(
  {
    authorizationHeader: Type.Optional(Type.String()),
    categories: Type.Optional(Type.Array(CategorySchema)),
    enabled: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    payorId: Type.Optional(Type.String({ format: 'uuid' })),
    webhookUrl: Type.Optional(Type.String()),
  },
  {
    ref: 'WebhookResponse',
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookUrl: 'webhookUrl',
      },
    ],
  },
)

export type WebhookResponse = Static<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(WebhookResponseSchema)),
    links: Type.Optional(Type.Array(PagedPayeeResponseV3LinksSchema)),
    page: Type.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    ref: 'WebhooksResponse',
    description: 'List Webhooks Object',
    examples: [
      {
        content: [
          {
            authorizationHeader: 'authorizationHeader',
            categories: [null, null],
            enabled: true,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            webhookUrl: 'webhookUrl',
          },
          {
            authorizationHeader: 'authorizationHeader',
            categories: [null, null],
            enabled: true,
            id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
            webhookUrl: 'webhookUrl',
          },
        ],
        links: [
          { href: 'href', rel: 'rel' },
          { href: 'href', rel: 'rel' },
        ],
        page: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
      },
    ],
  },
)

export type WebhooksResponse = Static<typeof WebhooksResponseSchema>

export const WithdrawPaymentRequestSchema = Type.Object(
  {
    reason: Type.String({
      minLength: 2,
      maxLength: 256,
      description: 'Reason for withdrawal',
      examples: ['Payment submitted in error'],
    }),
  },
  { ref: 'WithdrawPaymentRequest', examples: [{ reason: 'Payment submitted in error' }] },
)

export type WithdrawPaymentRequest = Static<typeof WithdrawPaymentRequestSchema>

export const InlineResponse400Schema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'a unique identifier to track a request or related sequence of requests',
          examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
        Type.Null(),
      ]),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [400],
      }),
    ),
  },
  { ref: 'inline_response_400' },
)

export type InlineResponse400 = Static<typeof InlineResponse400Schema>

export const InlineResponse401Schema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'a unique identifier to track a request or related sequence of requests',
          examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
        Type.Null(),
      ]),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [401],
      }),
    ),
  },
  { ref: 'inline_response_401' },
)

export type InlineResponse401 = Static<typeof InlineResponse401Schema>

export const InlineResponse403Schema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'a unique identifier to track a request or related sequence of requests',
          examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
        Type.Null(),
      ]),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [403],
      }),
    ),
  },
  { ref: 'inline_response_403' },
)

export type InlineResponse403 = Static<typeof InlineResponse403Schema>

export const InlineResponse404Schema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'a unique identifier to track a request or related sequence of requests',
          examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
        Type.Null(),
      ]),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [404],
      }),
    ),
  },
  { ref: 'inline_response_404' },
)

export type InlineResponse404 = Static<typeof InlineResponse404Schema>

export const InlineResponse409Schema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'a unique identifier to track a request or related sequence of requests',
          examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
        Type.Null(),
      ]),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [409],
      }),
    ),
  },
  { ref: 'inline_response_409' },
)

export type InlineResponse409 = Static<typeof InlineResponse409Schema>

export const InlineResponse412Schema = Type.Object(
  {
    correlationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'a unique identifier to track a request or related sequence of requests',
          examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
        }),
        Type.Null(),
      ]),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }),
        Type.Null(),
      ]),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [412],
      }),
    ),
  },
  { ref: 'inline_response_412' },
)

export type InlineResponse412 = Static<typeof InlineResponse412Schema>

export const OAuth2SecurityScheme = {
  description:
    'This API uses OAuth 2 with the Client Credentials grant flow. [More info](https://www.oauth.com/oauth2-servers/access-tokens/client-credentials)',
  flows: {
    clientCredentials: {
      scopes: { ' ': 'Scopes not required' },
      tokenUrl: 'https://api.sandbox.velopayments.com/v1/login',
    },
  },
  type: 'oauth2',
}
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const OAuthVeloBackOfficeSecurityScheme = {
  description:
    'This API uses OAuth 2 with the implicit grant flow. Authenticated user must have backoffice role [More info](https://api.example.com/docs/auth)',
  flows: {
    clientCredentials: {
      scopes: { ' ': 'Scopes not required' },
      tokenUrl: 'https://api.sandbox.velopayments.com/oauth/token',
    },
  },
  type: 'oauth2',
}
