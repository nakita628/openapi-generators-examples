import { t } from 'elysia'

export const AcceptedPaymentV3Schema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      example: 10000,
      description: 'The amount of the payment in minor units',
    }),
    currencyType: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    paymentMemo: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 40,
        example: 'INV00112',
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      }),
    ),
    paymentMetadata: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 512,
        example: 'invoiceeId_123|abc001:12345|xyz002:4567',
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      }),
    ),
    payorPaymentId: t.String({
      minLength: 0,
      maxLength: 40,
      example: '123211321ABSD',
      description: 'A reference identifier for the payor for the given payee payment',
    }),
    railsId: t.String({
      example: 'SVB',
      description: 'Indicates the 3rd party system involved in making this payment',
    }),
    remoteId: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'remoteId1234',
      description: 'Your identifier for the payee',
    }),
    remoteSystemId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        example: 'OB012',
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
      }),
    ),
    sourceAccountName: t.String({
      example: 'Chase Bank Account',
      description: 'The identifier of the source account to debit the payment from',
    }),
  },
  {
    example: {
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
  },
)

export const MFATypeSchema = t.Union([
  t.UnionEnum(['SMS', 'YUBIKEY', 'TOTP'], {
    example: 'TOTP',
    description: 'The type of the MFA device',
    default: undefined,
  }),
  t.Null(),
])

export const MFADetailsSchema = t.Object(
  {
    mfa_type: t.Optional(MFATypeSchema),
    verified: t.Optional(
      t.Boolean({
        example: true,
        description: 'true if the user has used the MFA device for login',
      }),
    ),
  },
  { example: { mfa_type: 'TOTP', verified: true } },
)

export const UserType2Schema = t.UnionEnum(['BACKOFFICE', 'PAYOR', 'PAYEE'], {
  example: 'PAYOR',
  default: undefined,
})

export const UserInfoSchema = t.Object(
  {
    mfa_details: t.Optional(MFADetailsSchema),
    userType: t.Optional(UserType2Schema),
    user_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
        description: 'the id of the user',
      }),
    ),
  },
  {
    example: {
      mfa_details: { mfa_type: 'TOTP', verified: true },
      userType: 'PAYOR',
      user_id: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
    },
  },
)

export const AccessTokenResponseSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({
        example: '9b58410b-e1b7-4f90-bebb-7e09c5427020',
        description: 'Bearer token used in headers to access secure endpoints\n',
      }),
    ),
    entityIds: t.Optional(
      t.Array(t.String(), {
        example: ['ed89eaa0-4450-4916-a4ff-62a328d60bd6'],
        description:
          'If the user is a payee then the payeeId<P>\nIf the user is a payor then the payorId\n',
      }),
    ),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1800,
        description: 'The lifetime in seconds of the access token',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example: 'c3d0f771-0997-4814-84e3-09690208545a',
        description: 'can be used to obtain a new access token',
      }),
    ),
    scope: t.Optional(
      t.String({
        example: 'https://api.velopayments.com/scopes/auth/users',
        description: 'the scope of the access token',
      }),
    ),
    token_type: t.Optional(
      t.String({ example: 'bearer', description: 'the type of the token', default: 'bearer' }),
    ),
    user_info: t.Optional(UserInfoSchema),
  },
  {
    example: {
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
  },
)

export const AccessTokenValidationRequestSchema = t.Object(
  {
    otp: t.String({
      minLength: 6,
      maxLength: 64,
      example: '123456',
      description: 'an OTP either sent via sms or generated by a registered MFA device',
    }),
  },
  { example: { otp: '123456' } },
)

export const AllocationTypeSchema = t.String({
  description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
})

export const AuthResponseSchema = t.Object(
  {
    access_token: t.String({ example: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk' }),
    entityIds: t.Optional(t.Array(t.String())),
    expires_in: t.Optional(t.Number({ example: 1799 })),
    refresh_token: t.Optional(t.String({ example: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk' })),
    scope: t.Optional(t.String({ example: 'example_scope' })),
    token_type: t.String({ example: 'bearer' }),
  },
  {
    example: {
      access_token: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk',
      entityIds: ['entityIds', 'entityIds'],
      expires_in: 1799,
      refresh_token: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk',
      scope: 'example_scope',
      token_type: 'bearer',
    },
  },
)

export const AutoTopUpConfigV2Schema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description:
        'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
    }),
    minBalance: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description:
            'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
        }),
        t.Null(),
      ]),
    ),
    targetBalance: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 300000,
          description:
            'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
        }),
        t.Null(),
      ]),
    ),
  },
  { example: { enabled: true, minBalance: 10000, targetBalance: 300000 } },
)

export const AutoTopUpConfigV3Schema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description:
        'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
    }),
    fundingAccountId: t.Optional(
      t.String({
        format: 'uuid',
        example: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
        description:
          'Id of funding account from which to pull funds when auto top-up is triggered.  Note - if this is not set then auto top-up is effectively disabled.',
      }),
    ),
    minBalance: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description:
            'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
        }),
        t.Null(),
      ]),
    ),
    targetBalance: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 300000,
          description:
            'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      enabled: true,
      fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
      minBalance: 10000,
      targetBalance: 300000,
    },
  },
)

export const CategorySchema = t.UnionEnum(['payment', 'payee', 'debit'], {
  description: 'The notification category.  One of "payment", "payee", "debit".',
  default: undefined,
})

export const ChallengeV3Schema = t.Object(
  {
    description: t.String({ minLength: 1, maxLength: 255, example: 'challenge description' }),
    value: t.String({ minLength: 3, maxLength: 20, example: 'challenge test' }),
  },
  { example: { description: 'challenge description', value: 'challenge test' } },
)

export const ChallengeV4Schema = t.Object(
  {
    description: t.String({ minLength: 1, maxLength: 255, example: 'challenge description' }),
    value: t.String({
      minLength: 3,
      maxLength: 20,
      example: '11984567',
      description: 'The value that the user will be asked to verify when they onboard',
    }),
  },
  {
    example: { description: 'challenge description', value: '11984567' },
    description:
      '<p>Used to override the default challenge presented to the payee when they onboard</p>\n<p>Not used after the payee has onboarded</p>\n',
  },
)

export const CompanyV3Schema = t.Union([
  t.Object(
    {
      name: t.String({ minLength: 3, maxLength: 40, example: 'ABC Group Plc' }),
      operatingName: t.Optional(
        t.Union([t.String({ minLength: 1, maxLength: 100, example: 'ABC Co' }), t.Null()]),
      ),
      taxId: t.Optional(
        t.Union([
          t.String({
            minLength: 6,
            maxLength: 30,
            example: '123123123',
            description: 'Company Tax Id must be between 6 and 30 characters long',
          }),
          t.Null(),
        ]),
      ),
    },
    { example: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' } },
  ),
  t.Null(),
])

export const CompanyV4Schema = t.Union([
  t.Object(
    {
      name: t.String({ minLength: 3, maxLength: 40, example: 'ABC Group Plc' }),
      operatingName: t.Optional(
        t.Union([t.String({ minLength: 1, maxLength: 100, example: 'ABC Co' }), t.Null()]),
      ),
      taxId: t.Optional(
        t.Union([
          t.String({
            minLength: 6,
            maxLength: 30,
            example: '123123123',
            description: 'Company Tax Id must be between 6 and 30 characters long',
          }),
          t.Null(),
        ]),
      ),
    },
    { example: { name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' } },
  ),
  t.Null(),
])

export const CreateFundingAccountRequestV2Schema = t.Object(
  {
    accountName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 22,
        description: 'Required if type is either FBO or PRIVATE',
      }),
    ),
    accountNumber: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 17,
        description: 'Required if type is either FBO or PRIVATE',
      }),
    ),
    currency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        description: 'ISO 4217 currency code, Required if type is either WUBS_DECOUPLED or PRIVATE',
      }),
    ),
    name: t.String({ minLength: 3, maxLength: 30 }),
    payorId: t.String({ format: 'uuid' }),
    routingNumber: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 9,
        description: 'Required if type is either FBO or PRIVATE',
      }),
    ),
    type: t.UnionEnum(['FBO', 'WUBS_DECOUPLED', 'PRIVATE'], { default: undefined }),
  },
  {
    example: {
      accountName: 'accountName',
      accountNumber: 'accountNumber',
      currency: 'USD',
      name: 'name',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      routingNumber: 'routingNumber',
      type: 'FBO',
    },
  },
)

export const CreateIndividualV3NameSchema = t.Object(
  {
    firstName: t.String({ minLength: 1, maxLength: 40, example: 'Bob' }),
    lastName: t.String({ minLength: 1, maxLength: 40, example: 'Smith' }),
    otherNames: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'H' })),
    title: t.Optional(t.String({ minLength: 1, maxLength: 10, example: 'Mr' })),
  },
  { example: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
)

export const CreateIndividualV3Schema = t.Object(
  {
    dateOfBirth: t.Date({
      example: '1970-05-20',
      description: 'Must not be date in future. Example - 1970-05-20',
    }),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: t.Optional(
      t.String({ minLength: 6, maxLength: 30, example: 'SA211123K' }),
    ),
  },
  {
    example: {
      dateOfBirth: '1970-05-20T00:00:00.000+0000',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
      nationalIdentification: 'SA211123K',
    },
  },
)

export const CreateIndividualV4Schema = t.Object(
  {
    dateOfBirth: t.Date({
      example: '1970-05-20',
      description: 'Must not be date in future. Example - 1970-05-20',
    }),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: t.Optional(
      t.String({ minLength: 6, maxLength: 30, example: 'SA211123K' }),
    ),
  },
  {
    example: {
      dateOfBirth: '1970-05-20T00:00:00.000+0000',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
      nationalIdentification: 'SA211123K',
    },
  },
)

export const CreatePayeeAddressV3Schema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 50, example: 'Key West' }),
    country: t.String({
      minLength: 2,
      maxLength: 2,
      example: 'US',
      description: '2 letter ISO 3166-1 country code',
    }),
    countyOrProvince: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 50, example: 'FL' }), t.Null()]),
    ),
    line1: t.String({ minLength: 1, maxLength: 100, example: '500 Duval St' }),
    line2: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    line3: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    line4: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    zipOrPostcode: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 60, example: '33945' }), t.Null()]),
    ),
  },
  {
    example: {
      city: 'Key West',
      country: 'US',
      countyOrProvince: 'FL',
      line1: '500 Duval St',
      line2: 'line2',
      line3: 'line3',
      line4: 'line4',
      zipOrPostcode: '33945',
    },
  },
)

export const CreatePayeeAddressV4Schema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 50, example: 'Key West' }),
    country: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      example: 'US',
      title: 'ISO 3166 2 Character Country Code',
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    countyOrProvince: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 50, example: 'FL' }), t.Null()]),
    ),
    line1: t.String({ minLength: 1, maxLength: 100, example: '500 Duval St' }),
    line2: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    line3: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    line4: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 100 }), t.Null()])),
    zipOrPostcode: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 60, example: '33945' }), t.Null()]),
    ),
  },
  {
    example: {
      city: 'Key West',
      country: 'US',
      countyOrProvince: 'FL',
      line1: '500 Duval St',
      line2: 'line2',
      line3: 'line3',
      line4: 'line4',
      zipOrPostcode: '33945',
    },
  },
)

export const CreatePaymentChannelV3Schema = t.Object(
  {
    accountName: t.String({ example: 'My account' }),
    accountNumber: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 17,
        example: 'XXXXXX5678',
        description: 'Either routing number and account number or only iban must be set',
      }),
    ),
    countryCode: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      example: 'US',
      title: 'ISO 3166 2 Character Country Code',
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    iban: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 15,
        maxLength: 34,
        example: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
        title: 'IBAN - International Bank Account Number',
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      }),
    ),
    paymentChannelName: t.Optional(t.String({ example: 'My Payment Channel' })),
    routingNumber: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 9,
        example: 'XXXXX6789',
        description: 'Either routing number and account number or only iban must be set',
      }),
    ),
  },
  {
    example: {
      accountName: 'My account',
      accountNumber: 'XXXXXX5678',
      countryCode: 'US',
      currency: 'USD',
      iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
      paymentChannelName: 'My Payment Channel',
      routingNumber: 'XXXXX6789',
    },
  },
)

export const PayableIssueV3Schema = t.Object(
  { code: t.String({ example: '3' }), message: t.String({ example: 'payee-disabled' }) },
  {
    example: { code: '3', message: 'payee-disabled' },
    description: 'payable issues for the payee and payor combination',
  },
)

export const PayeePayorRefV3Schema = t.Object(
  {
    invitationStatus: t.Optional(t.String()),
    invitationStatusTimestamp: t.Optional(
      t.Union([
        t.Date({
          example: '2019-01-20T09:00:00Z',
          description: 'The timestamp when the invitation status is updated',
        }),
        t.Null(),
      ]),
    ),
    payableIssues: t.Optional(
      t.Array(PayableIssueV3Schema, {
        description:
          'Indicates any conditions which prevent the payee from being payable for this payor',
      }),
    ),
    payableStatus: t.Optional(
      t.Boolean({ description: 'Indicates if the payee is payable for this payor' }),
    ),
    paymentChannelId: t.Optional(
      t.String({ format: 'uuid', example: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3' }),
    ),
    payorId: t.Optional(
      t.String({ format: 'uuid', example: 'ba08877f-9d96-41e4-9c26-44a872d856ae' }),
    ),
    remoteId: t.Optional(t.String({ example: 'uniqueIdForRemoteEntity' })),
  },
  {
    example: {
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
  },
)

export const CreatePayeeV3Schema = t.Object(
  {
    address: CreatePayeeAddressV3Schema,
    challenge: t.Optional(ChallengeV3Schema),
    company: t.Optional(CompanyV3Schema),
    email: t.String({ format: 'email', minLength: 3, maxLength: 255, example: 'bob@example.com' }),
    individual: t.Optional(CreateIndividualV3Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    paymentChannel: t.Optional(CreatePaymentChannelV3Schema),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV3Schema, { readOnly: true }), t.Null()]),
    ),
    remoteId: t.String({ minLength: 1, maxLength: 100, example: 'Remote ID' }),
    type: t.String({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  },
  {
    example: {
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
  },
)

export const CreatePaymentChannelV4Schema = t.Object(
  {
    accountName: t.String({ example: 'My account' }),
    accountNumber: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 17,
        example: 'XXXXXX5678',
        description: 'Either routing number and account number or only iban must be set',
      }),
    ),
    countryCode: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      example: 'US',
      title: 'ISO 3166 2 Character Country Code',
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    iban: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9]+$',
        minLength: 15,
        maxLength: 34,
        example: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
        title: 'IBAN - International Bank Account Number',
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      }),
    ),
    paymentChannelName: t.Optional(t.String({ example: 'My Payment Channel' })),
    routingNumber: t.Optional(
      t.String({
        minLength: 9,
        maxLength: 9,
        example: 'XXXXX6789',
        description: 'Either routing number and account number or only iban must be set',
      }),
    ),
  },
  {
    example: {
      accountName: 'My account',
      accountNumber: 'XXXXXX5678',
      countryCode: 'US',
      currency: 'USD',
      iban: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
      paymentChannelName: 'My Payment Channel',
      routingNumber: 'XXXXX6789',
    },
  },
)

export const PayeeTypeEnumSchema = t.UnionEnum(['Individual', 'Company'], {
  description: 'The type of the payee',
  default: undefined,
})

export const CreatePayeeV4Schema = t.Object(
  {
    address: CreatePayeeAddressV4Schema,
    challenge: t.Optional(ChallengeV4Schema),
    company: t.Optional(CompanyV4Schema),
    email: t.String({ format: 'email', minLength: 3, maxLength: 255, example: 'bob@example.com' }),
    individual: t.Optional(CreateIndividualV4Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    paymentChannel: t.Optional(CreatePaymentChannelV4Schema),
    remoteId: t.String({ minLength: 1, maxLength: 100, example: 'Remote ID' }),
    type: PayeeTypeEnumSchema,
  },
  {
    example: {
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
  },
)

export const CreatePayeesCSVRequestV3Schema = t.Object({
  addressCity: t.String({ minLength: 2, maxLength: 50, example: 'Key West' }),
  addressCountry: t.String({
    pattern: '^[A-Z]{2}$',
    minLength: 2,
    maxLength: 2,
    example: 'US',
    title: 'ISO 3166 2 Character Country Code',
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
  }),
  addressCountyOrProvince: t.Optional(t.String({ minLength: 1, maxLength: 50, example: 'FL' })),
  addressLine1: t.String({ minLength: 2, maxLength: 100, example: '500 Duval St' }),
  addressLine2: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  addressLine3: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  addressLine4: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  addressZipOrPostcode: t.String({ minLength: 1, maxLength: 60, example: '33945' }),
  challengeDescription: t.Optional(
    t.String({ minLength: 1, maxLength: 255, example: 'challenge description' }),
  ),
  challengeValue: t.Optional(t.String({ minLength: 3, maxLength: 20, example: 'challenge value' })),
  companyEIN: t.Optional(t.String({ minLength: 6, maxLength: 30, example: '123456789' })),
  companyName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'ABC Ltd' })),
  companyOperatingName: t.Optional(t.String({ minLength: 1, maxLength: 100, example: 'ABC' })),
  email: t.String({ format: 'email', minLength: 3, maxLength: 255, example: 'bob@example.com' }),
  individualDateOfBirth: t.Optional(
    t.Date({
      example: '1985-01-01',
      description: 'Must not be date in future. Example - 1970-05-20',
    }),
  ),
  individualFirstName: t.Optional(t.String({ minLength: 1, maxLength: 40 })),
  individualLastName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Smith' })),
  individualNationalIdentification: t.Optional(
    t.String({ minLength: 6, maxLength: 30, example: 'AB123456C' }),
  ),
  individualOtherNames: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Bob' })),
  individualTitle: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Mr' })),
  payeeLanguage: t.Optional(
    t.String({
      example: 'en-US',
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
    }),
  ),
  paymentChannelAccountName: t.Optional(t.String({ example: 'My Account' })),
  paymentChannelAccountNumber: t.Optional(
    t.String({
      minLength: 6,
      maxLength: 17,
      example: 'XXXXXX5678',
      description: 'Either routing number and account number or only iban must be set',
    }),
  ),
  paymentChannelCountryCode: t.Optional(
    t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      example: 'US',
      title: 'ISO 3166 2 Character Country Code',
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
  ),
  paymentChannelCurrency: t.Optional(t.String({ minLength: 3, maxLength: 3, example: 'USD' })),
  paymentChannelIban: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9]+$',
      minLength: 15,
      maxLength: 34,
      example: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
      title: 'IBAN - International Bank Account Number',
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
    }),
  ),
  paymentChannelRoutingNumber: t.Optional(
    t.String({
      minLength: 9,
      maxLength: 9,
      example: 'XXXXX6789',
      description: 'Either routing number and account number or only iban must be set',
    }),
  ),
  remoteId: t.String({ minLength: 1, maxLength: 100, example: 'remoteId123' }),
  type: PayeeTypeEnumSchema,
})

export const CreatePayeesCSVRequestV4Schema = t.Object({
  addressCity: t.String({ minLength: 2, maxLength: 50, example: 'Key West' }),
  addressCountry: t.String({
    pattern: '^[A-Z]{2}$',
    minLength: 2,
    maxLength: 2,
    example: 'US',
    title: 'ISO 3166 2 Character Country Code',
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
  }),
  addressCountyOrProvince: t.Optional(t.String({ minLength: 1, maxLength: 50, example: 'FL' })),
  addressLine1: t.String({ minLength: 2, maxLength: 100, example: '500 Duval St' }),
  addressLine2: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  addressLine3: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  addressLine4: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  addressZipOrPostcode: t.String({ minLength: 1, maxLength: 60, example: '33945' }),
  challengeDescription: t.Optional(
    t.String({ minLength: 1, maxLength: 255, example: 'challenge description' }),
  ),
  challengeValue: t.Optional(t.String({ minLength: 3, maxLength: 20, example: 'challenge value' })),
  companyEIN: t.Optional(t.String({ minLength: 6, maxLength: 30, example: '123456789' })),
  companyName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'ABC Ltd' })),
  companyOperatingName: t.Optional(t.String({ minLength: 1, maxLength: 100, example: 'ABC' })),
  email: t.String({ format: 'email', minLength: 3, maxLength: 255, example: 'bob@example.com' }),
  individualDateOfBirth: t.Optional(
    t.Date({
      example: '1985-01-01',
      description: 'Must not be date in future. Example - 1970-05-20',
    }),
  ),
  individualFirstName: t.Optional(t.String({ minLength: 1, maxLength: 40 })),
  individualLastName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Smith' })),
  individualNationalIdentification: t.Optional(
    t.String({ minLength: 6, maxLength: 30, example: 'AB123456C' }),
  ),
  individualOtherNames: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Bob' })),
  individualTitle: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Mr' })),
  payeeLanguage: t.Optional(
    t.String({
      example: 'en-US',
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
    }),
  ),
  paymentChannelAccountName: t.Optional(t.String({ example: 'My Account' })),
  paymentChannelAccountNumber: t.Optional(
    t.String({
      minLength: 6,
      maxLength: 17,
      example: 'XXXXXX5678',
      description: 'Either routing number and account number or only iban must be set',
    }),
  ),
  paymentChannelCountryCode: t.Optional(
    t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      example: 'US',
      title: 'ISO 3166 2 Character Country Code',
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
  ),
  paymentChannelCurrency: t.Optional(t.String({ minLength: 3, maxLength: 3, example: 'USD' })),
  paymentChannelIban: t.Optional(
    t.String({
      pattern: '^[A-Za-z0-9]+$',
      minLength: 15,
      maxLength: 34,
      example: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
      title: 'IBAN - International Bank Account Number',
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
    }),
  ),
  paymentChannelRoutingNumber: t.Optional(
    t.String({
      minLength: 9,
      maxLength: 9,
      example: 'XXXXX6789',
      description: 'Either routing number and account number or only iban must be set',
    }),
  ),
  remoteId: t.String({ minLength: 1, maxLength: 100, example: 'remoteId123' }),
  type: PayeeTypeEnumSchema,
})

export const CreatePayeesCSVResponseV3RejectedCsvRowsSchema = t.Object(
  {
    lineNumber: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
    message: t.Optional(t.String({ example: 'rejected message 1' })),
    rejectedContent: t.Optional(t.String({ example: 'unable,to,process,csv,line' })),
  },
  {
    example: {
      lineNumber: 3,
      message: 'rejected message 1',
      rejectedContent: 'unable,to,process,csv,line',
    },
  },
)

export const CreatePayeesCSVResponseV3Schema = t.Object(
  {
    batchId: t.Optional(
      t.String({ format: 'uuid', example: 'cb6ff8c6-85e9-45a6-b7d9-d05305db67f3' }),
    ),
    rejectedCsvRows: t.Optional(t.Array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema)),
  },
  {
    example: {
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
  },
)

export const CreatePayeesCSVResponseV4Schema = t.Object(
  {
    batchId: t.Optional(
      t.String({ format: 'uuid', example: 'cb6ff8c6-85e9-45a6-b7d9-d05305db67f3' }),
    ),
    rejectedCsvRows: t.Optional(t.Array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema)),
  },
  {
    example: {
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
  },
)

export const CreatePayeesRequestV3Schema = t.Object(
  {
    payees: t.Array(CreatePayeeV3Schema),
    payorId: t.String({ example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }),
  },
  {
    example: {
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
  },
)

export const CreatePayeesRequestV4Schema = t.Object(
  {
    payees: t.Array(CreatePayeeV4Schema),
    payorId: t.String({ example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }),
  },
  {
    example: {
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
  },
)

export const CreatePayorLinkRequestSchema = t.Object(
  {
    fromPayorId: t.String({ format: 'uuid' }),
    linkType: t.Literal('PARENT_OF'),
    toPayorId: t.String({ format: 'uuid' }),
  },
  {
    example: {
      fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      linkType: 'PARENT_OF',
      toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const PaymentInstructionV3Schema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      example: 1299,
      description:
        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    paymentMemo: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 40,
        example: 'my memo',
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      }),
    ),
    paymentMetadata: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 512,
        example: 'invoiceeId_123|abc001:12345|xyz002:4567',
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      }),
    ),
    payorPaymentId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 40,
        example: '123211321ABSD',
        description: 'A reference identifier for the payor for the given payee payment',
      }),
    ),
    remoteId: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'remoteId1234',
      description: 'Your identifier for the payee',
    }),
    remoteSystemId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description:
          '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
      }),
    ),
    sourceAccountName: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'MyAccountName',
      description: 'Must match a valid source account name belonging to the payor',
    }),
    transmissionType: t.Optional(
      t.UnionEnum(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT'], {
        example: 'ACH',
        description: 'Optionally choose a specific transmission method for the payment',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
    description: 'Instruction for creating a payment',
  },
)

export const CreatePayoutRequestV3Schema = t.Object(
  {
    payments: t.Array(PaymentInstructionV3Schema, { minItems: 1, maxItems: 2000 }),
    payoutFromPayorId: t.Optional(
      t.String({
        format: 'uuid',
        example: 'c4261044-13df-4a6c-b1d4-fa8be2b46f5a',
        description:
          '<p>The id of the payor whose source account(s) will be debited</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
      }),
    ),
    payoutMemo: t.Optional(
      t.String({
        maxLength: 40,
        example: 'Monthly Payment',
        description:
          '<p>Text applied to all payment memos unless specified explicitly on a payment</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      }),
    ),
    payoutToPayorId: t.Optional(
      t.String({
        format: 'uuid',
        example: '9afc6b39-de12-466a-a9ca-07c7a23b312d',
        description:
          '<p>The id of the payor whose payees will be paid</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const CreateWebhookRequestSchema = t.Object(
  {
    authorizationHeader: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 4,
        maxLength: 1000,
        description: 'the authorization header to include with the notification.',
      }),
    ),
    categories: t.Optional(t.Array(CategorySchema, { description: 'the categories to enable.' })),
    enabled: t.Boolean({ description: 'whether the webhook is enabled.' }),
    payorId: t.String({ format: 'uuid' }),
    webhookUrl: t.String({ minLength: 6, maxLength: 2000, description: 'the webhook URL to use.' }),
  },
  {
    example: {
      authorizationHeader: 'authorizationHeader',
      categories: [null, null],
      enabled: true,
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      webhookUrl: 'webhookUrl',
    },
  },
)

export const SourceEventSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2020-06-18T15:09:42Z',
      description: 'ISO8601 timestamp indicating when the source event was created',
    }),
    eventId: t.String({
      format: 'uuid',
      example: '270ab907-27ec-4b83-8028-0ff432bbdec4',
      description: 'UUID id of the source event in the Velo platform',
    }),
    sourceType: t.String({
      example: 'payment_status_changed',
      description:
        'OA3 Schema type name for the source info which is used as the discriminator value to ensure that data binding works correctly',
    }),
  },
  { description: 'Base type for each source event payload' },
)

export const DebitEventAllOfSchema = t.Object({
  debitTransactionId: t.String({
    format: 'uuid',
    example: 'cbd9280f-8fde-4190-b014-979d88f3ec54',
    description: 'ID of this debit transaction within the Velo platform',
  }),
})

export const DebitEventSchema = t.Intersect([SourceEventSchema, DebitEventAllOfSchema], {
  description: 'Base type for all Debit Events',
})

export const DebitStatusChangedAllOfSchema = t.Object({
  status: t.String({
    example: 'PENDING',
    description: 'The new status of the debit. One of "PENDING" "PROCESSING" "REJECTED" "RELEASED"',
  }),
})

export const DebitStatusChangedSchema = t.Intersect(
  [DebitEventSchema, DebitStatusChangedAllOfSchema],
  { description: 'Base type for all debit status changed events' },
)

export const ErrorDataSchema = t.Object({
  content: t.Optional(
    t.Object({}, { description: 'Object containing typed error data specific to the API' }),
  ),
  description: t.Optional(
    t.String({
      example: 'The rejected CSV rows',
      description: 'The description of the error data content',
    }),
  ),
})

export const LocalisationDetailsSchema = t.Object({
  parameters: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { max: '10', min: '0' },
      description:
        'name to value map containing any named parameters that appear in the message template',
    }),
  ),
  template: t.Optional(
    t.String({
      example: 'size must be between {min} and {max}',
      description: 'the English language message template used to construct the error message',
    }),
  ),
})

export const ErrorSchema = t.Object({
  errorCode: t.Optional(
    t.String({
      example: '20110003',
      description:
        'Unique numeric code that can be used for switching client behavior or to drive translated or customised error messages',
    }),
  ),
  errorData: t.Optional(ErrorDataSchema),
  errorMessage: t.Optional(
    t.String({
      example: 'size must be between 0 and 10',
      description: 'English language message indicating the nature of the error',
    }),
  ),
  localisationDetails: t.Optional(LocalisationDetailsSchema),
  location: t.Optional(
    t.String({ example: 'firstName', description: 'the property or object that caused the error' }),
  ),
  locationType: t.Optional(
    t.UnionEnum(['requestBody', 'queryParam', 'requestParam', 'header', 'pathParam'], {
      example: 'requestBody',
      description: 'the location type in the request that was the cause of the error\n',
      deprecated: true,
      default: undefined,
    }),
  ),
  reasonCode: t.Optional(
    t.String({
      example: 'validationError',
      description:
        'a camel-cased string that can be used by clients to localise client error messages (deprecated)',
      deprecated: true,
    }),
  ),
})

export const ErrorResponseSchema = t.Object(
  {
    correlationId: t.Optional(
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
    ),
    errors: t.Optional(t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' })),
    httpStatusCode: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      }),
    ),
  },
  { description: 'Error response returned by all error conditions in Velo Services' },
)

export const FailedPayeeV3Schema = t.Object(
  {
    address: t.Optional(CreatePayeeAddressV3Schema),
    challenge: t.Optional(ChallengeV3Schema),
    company: t.Optional(CompanyV3Schema),
    email: t.Optional(t.String({ format: 'email', example: 'bob@example.com' })),
    individual: t.Optional(CreateIndividualV3Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    paymentChannel: t.Optional(CreatePaymentChannelV3Schema),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV3Schema, { readOnly: true }), t.Null()]),
    ),
    remoteId: t.Optional(t.String({ example: 'Remote ID' })),
    type: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
  },
  {
    example: {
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
  },
)

export const PayableIssueV4Schema = t.Object(
  { code: t.String({ example: '3' }), message: t.String({ example: 'payee-disabled' }) },
  {
    example: { code: '3', message: 'payee-disabled' },
    description: 'payable issues for the payee and payor combination',
  },
)

export const PayeePayorRefV4Schema = t.Object(
  {
    invitationStatus: t.Optional(t.String()),
    invitationStatusTimestamp: t.Optional(
      t.Union([
        t.Date({
          example: '2019-01-20T09:00:00Z',
          description: 'The timestamp when the invitation status is updated',
        }),
        t.Null(),
      ]),
    ),
    payableIssues: t.Optional(
      t.Array(PayableIssueV4Schema, {
        description:
          'Indicates any conditions which prevent the payee from being payable for this payor',
      }),
    ),
    payableStatus: t.Optional(
      t.Boolean({ description: 'Indicates if the payee is payable for this payor' }),
    ),
    paymentChannelId: t.Optional(
      t.String({ format: 'uuid', example: '70faaff7-2c32-4b44-b27f-f0b6c484e6f3' }),
    ),
    payorId: t.Optional(
      t.String({ format: 'uuid', example: 'ba08877f-9d96-41e4-9c26-44a872d856ae' }),
    ),
    remoteId: t.Optional(t.String({ example: 'uniqueIdForRemoteEntity' })),
  },
  {
    example: {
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
  },
)

export const FailedPayeeV4Schema = t.Object(
  {
    address: t.Optional(CreatePayeeAddressV4Schema),
    challenge: t.Optional(ChallengeV4Schema),
    company: t.Optional(CompanyV4Schema),
    email: t.Optional(t.String({ format: 'email', example: 'bob@example.com' })),
    individual: t.Optional(CreateIndividualV4Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    paymentChannel: t.Optional(CreatePaymentChannelV4Schema),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV4Schema, { readOnly: true }), t.Null()]),
    ),
    remoteId: t.Optional(t.String({ example: 'Remote ID' })),
    type: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
  },
  {
    example: {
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
  },
)

export const FailedSubmissionV3Schema = t.Object(
  {
    failedSubmission: t.Optional(FailedPayeeV3Schema),
    failureMessage: t.Optional(t.String({ example: 'failure reason' })),
  },
  {
    example: {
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
  },
)

export const FailedSubmissionV4Schema = t.Object(
  {
    failedSubmission: t.Optional(FailedPayeeV4Schema),
    failureMessage: t.Optional(t.String({ example: 'failure reason' })),
  },
  {
    example: {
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
  },
)

export const FundingAccountResponseV2Schema = t.Object(
  {
    accountName: t.Optional(
      t.String({ example: 'Payor Corp', description: 'name on the bank account' }),
    ),
    accountNumber: t.Optional(
      t.String({ example: '7001001234', description: 'bank account number' }),
    ),
    archived: t.Optional(
      t.Boolean({
        description:
          'A flag for whether the funding account has been archived.  Only present in the response if true.',
      }),
    ),
    country: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'US',
        description: 'ISO 3166-1 2 letter country code (upper case)',
      }),
    ),
    currency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        title: 'ISO Currency Code',
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'Funding Account Id' })),
    name: t.Optional(
      t.String({ example: 'My Funding Account', description: 'name of funding account' }),
    ),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    routingNumber: t.Optional(
      t.String({ example: 12345678, description: 'bank account routing number' }),
    ),
    type: t.Optional(
      t.String({
        example: 'FBO',
        description:
          'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const FundingAccountTypeSchema = t.String({
  example: 'FBO',
  description: 'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
})

export const FundingAccountTypeV2Schema = t.String({
  example: 'FBO',
  description: 'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
})

export const FundingEventSchema = t.Object(
  {
    eventDateTime: t.Optional(t.Date()),
    eventId: t.Optional(t.String({ format: 'uuid' })),
    fundingEventType: t.Optional(
      t.String({
        description:
          'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
      }),
    ),
    principal: t.Optional(t.String()),
  },
  {
    example: {
      eventDateTime: '2000-01-23T04:56:07.000+00:00',
      eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      fundingEventType: 'fundingEventType',
      principal: 'principal',
    },
  },
)

export const FundingAuditSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({ format: 'double', example: 120000, description: 'The amount funded' }),
    ),
    currency: t.Optional(t.String({ example: 'USD', description: 'The currency of the funding' })),
    dateTime: t.Optional(t.Date()),
    events: t.Optional(t.Array(FundingEventSchema)),
    fundingAccountName: t.Optional(t.String()),
    fundingType: t.Optional(
      t.String({
        description:
          'Funding type. One of the following values: ACH, WIRE, EMBEDDED, BANK_TRANSFER',
      }),
    ),
    sourceAccountName: t.Optional(t.String()),
    status: t.Optional(
      t.String({
        description:
          'Status of the funding. One of the following values: PENDING, FAILED, CREDIT, DEBIT',
      }),
    ),
    topupType: t.Optional(
      t.String({ description: 'Type of top up. One of the following values: AUTOMATIC, MANUAL' }),
    ),
  },
  {
    example: {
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
  },
)

export const FundingEventTypeSchema = t.String({
  description:
    'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
})

export const FundingPayorStatusAuditResponseSchema = t.Object(
  {
    amount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    currency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        title: 'ISO Currency Code',
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    fundingId: t.Optional(t.String({ format: 'uuid' })),
    status: t.Optional(t.String()),
  },
  {
    example: {
      amount: 2,
      currency: 'USD',
      fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      status: 'status',
    },
  },
)

export const FundingRequestV2Schema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to fund, decimal implied',
    }),
  },
  { example: { amount: 800828191 } },
)

export const FundingRequestV3Schema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to fund in minor units',
    }),
    fundingAccountId: t.String({ format: 'uuid', description: 'The funding account id' }),
  },
  { example: { amount: 800828191, fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' } },
)

export const FundingResponseSchema = t.Object(
  {
    allocationDate: t.Date(),
    allocationType: t.Optional(
      t.String({
        description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
      }),
    ),
    amount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    detectedFundingRef: t.Optional(t.String()),
    fundingAccountType: t.String({
      example: 'FBO',
      description:
        'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
    }),
    fundingId: t.String({ format: 'uuid' }),
    hiddenDate: t.Optional(t.Date()),
    payorId: t.String({ format: 'uuid' }),
    physicalAccountName: t.Optional(t.String()),
    reason: t.Optional(t.String()),
    sourceAccountId: t.Optional(t.String({ format: 'uuid' })),
    status: t.String({
      example: 'ALLOCATED',
      description:
        'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
    }),
    text: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const FundingStatusSchema = t.String({
  example: 'ALLOCATED',
  description:
    'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
})

export const FxSummarySchema = t.Object(
  {
    creationDateTime: t.Date(),
    fundingStatus: t.String({
      description:
        'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
    }),
    invertedRate: t.Number({ format: 'double', example: 123.23 }),
    paymentCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
    quoteId: t.String({ format: 'uuid' }),
    rate: t.Number({ format: 'double', example: 123.23 }),
    sourceCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
    status: t.String({
      description:
        'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
    }),
    totalCost: t.Integer({ maximum: 9007199254740991 }),
    totalPaymentAmount: t.Integer({ maximum: 9007199254740991, example: 34235 }),
  },
  {
    example: {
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
  },
)

export const FxSummaryV3Schema = t.Object(
  {
    creationDateTime: t.Date(),
    fundingStatus: t.String({
      description:
        'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
    }),
    invertedRate: t.Number({ format: 'float', example: 1.12 }),
    paymentCurrency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    quoteId: t.String({ format: 'uuid' }),
    rate: t.Number({ format: 'float', example: 1.12 }),
    sourceCurrency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    status: t.String({
      description:
        'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
    }),
    totalCost: t.Integer({ maximum: 9007199254740991, example: 1234 }),
    totalPaymentAmount: t.Integer({ maximum: 9007199254740991, example: 1234 }),
  },
  {
    example: {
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
  },
)

export const GetFundingsResponseLinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example:
          'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
      rel: 'first',
    },
  },
)

export const PagedUserResponsePageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 33 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  },
  { example: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 } },
)

export const GetFundingsResponseSchema = t.Object(
  {
    content: t.Optional(t.Array(FundingAuditSchema)),
    links: t.Optional(t.Array(GetFundingsResponseLinksSchema)),
    page: t.Optional(PagedUserResponsePageSchema),
  },
  {
    example: {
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
    description: 'List Users Response Object',
  },
)

export const GetPayeeListResponseCompanyV3Schema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'ABC Group Plc' })),
    operatingName: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 100, example: 'ABC Co' }), t.Null()]),
    ),
  },
  { example: { name: 'ABC Group Plc', operatingName: 'ABC Co' } },
)

export const GetPayeeListResponseCompanyV4Schema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'ABC Group Plc' })),
    operatingName: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 100, example: 'ABC Co' }), t.Null()]),
    ),
  },
  { example: { name: 'ABC Group Plc', operatingName: 'ABC Co' } },
)

export const NameV3Schema = t.Object(
  {
    firstName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Bob' })),
    lastName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Smith' })),
    otherNames: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'H' })),
    title: t.Optional(t.String({ minLength: 1, maxLength: 10, example: 'Mr' })),
  },
  { example: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
)

export const GetPayeeListResponseIndividualV3Schema = t.Object(
  { name: t.Optional(NameV3Schema) },
  { example: { name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } } },
)

export const NameV4Schema = t.Object(
  {
    firstName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Bob' })),
    lastName: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'Smith' })),
    otherNames: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'H' })),
    title: t.Optional(t.String({ minLength: 1, maxLength: 10, example: 'Mr' })),
  },
  { example: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
)

export const GetPayeeListResponseIndividualV4Schema = t.Object(
  { name: t.Optional(NameV4Schema) },
  { example: { name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } } },
)

export const GetPayeeListResponseV3Schema = t.Object(
  {
    company: t.Optional(GetPayeeListResponseCompanyV3Schema),
    country: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    created: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    disabled: t.Optional(t.Boolean()),
    disabledComment: t.Optional(t.String({ example: 'reason for disabled' })),
    disabledUpdatedTimestamp: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    displayName: t.Optional(t.String({ example: 'ABC' })),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'bob@example.com' }), t.Null()]),
    ),
    individual: t.Optional(GetPayeeListResponseIndividualV3Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    payeeType: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV3Schema, { readOnly: true }), t.Null()]),
    ),
    watchlistOverrideComment: t.Optional(
      t.Union([
        t.String({ example: 'Example reason for the watchlist status being overridden' }),
        t.Null(),
      ]),
    ),
    watchlistStatus: t.Optional(
      t.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: t.ReadonlyOptional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00', readOnly: true }), t.Null()]),
    ),
  },
  {
    example: {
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
  },
)

export const GetPayeeListResponseV4Schema = t.Object(
  {
    company: t.Optional(GetPayeeListResponseCompanyV4Schema),
    country: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    created: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    disabled: t.Optional(t.Boolean()),
    disabledComment: t.Optional(t.String({ example: 'reason for disabled' })),
    disabledUpdatedTimestamp: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    displayName: t.Optional(t.String({ example: 'ABC' })),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'bob@example.com' }), t.Null()]),
    ),
    individual: t.Optional(GetPayeeListResponseIndividualV4Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    payeeType: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV4Schema, { readOnly: true }), t.Null()]),
    ),
    watchlistOverrideComment: t.Optional(
      t.Union([
        t.String({ example: 'Example reason for the watchlist status being overridden' }),
        t.Null(),
      ]),
    ),
    watchlistStatus: t.Optional(
      t.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: t.ReadonlyOptional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00', readOnly: true }), t.Null()]),
    ),
  },
  {
    example: {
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
  },
)

export const PaymentEventResponseV3Schema = t.Object(
  {
    accountName: t.Optional(t.String({ example: 'My account' })),
    accountNumber: t.Optional(
      t.String({ example: '123123123', description: 'The account number attached to the event.' }),
    ),
    eventDateTime: t.Date({ description: 'The date/time at which the event occurred.' }),
    eventId: t.String({ format: 'uuid', description: 'The id of the event.' }),
    eventType: t.String({
      description:
        'The type of the event. One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN',
    }),
    iban: t.Optional(t.String({ example: 'DE89 3704 0044 0532 0130 00' })),
    paymentAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1299,
        description: 'The destination amount exposed by the event.',
      }),
    ),
    paymentCurrency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    principal: t.Optional(t.String({ example: 'Prinicple example' })),
    routingNumber: t.Optional(
      t.String({ example: '123123123', description: 'The routing number attached to the event.' }),
    ),
    sourceAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1299,
        description: 'The source amount exposed by the event.',
      }),
    ),
    sourceCurrency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
  },
  {
    example: {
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
  },
)

export const PaymentResponseV3Schema = t.Object(
  {
    accountName: t.Optional(t.String({ example: 'My Account Name' })),
    accountNumber: t.Optional(
      t.String({
        example: '123123232323',
        description: 'The account number for the account which will receive the payment.',
      }),
    ),
    countryCode: t.Optional(
      t.String({ example: 'US', description: 'The country code of the payment channel.' }),
    ),
    events: t.Array(PaymentEventResponseV3Schema),
    filenameReference: t.Optional(
      t.String({
        example: 'file ref',
        description: 'ACH file payment was submitted in, if applicable',
      }),
    ),
    fundingStatus: t.String({
      description:
        'The funding status of the payment. One of the following values: [FUNDED, INSTRUCTED, UNFUNDED',
    }),
    iban: t.Optional(
      t.String({
        example: 'DE89 3704 0044 0532 0130 00',
        description: 'The iban for the payment.',
      }),
    ),
    individualIdentificationNumber: t.Optional(
      t.String({
        example: '1231231adf',
        description:
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
      }),
    ),
    invertedRate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    payeeId: t.String({ format: 'uuid', description: 'The id of the paymeee' }),
    paymentAmount: t.Integer({
      maximum: 9007199254740991,
      description: 'The amount which the payee will receive',
    }),
    paymentChannelId: t.Optional(t.String({ example: '123asdf' })),
    paymentChannelName: t.Optional(t.String({ example: 'My Payment Channel' })),
    paymentCurrency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    paymentId: t.String({ format: 'uuid', description: 'The id of the payment' }),
    paymentMemo: t.Optional(
      t.String({ example: 'Payment memo', description: 'The payment memo set by the payor' }),
    ),
    paymentScheme: t.Optional(t.String()),
    payorId: t.String({ format: 'uuid', description: 'The id of the payor' }),
    payorName: t.Optional(t.String({ description: 'The name of the payor' })),
    payorPaymentId: t.Optional(t.String({ example: '123123asdf' })),
    quoteId: t.String({ format: 'uuid', description: 'The quote Id used for the FX' }),
    railsBatchId: t.Optional(t.String()),
    railsId: t.String({
      example: 'asdf123',
      description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
      default: 'RAILS ID UNAVAILABLE',
    }),
    railsPaymentId: t.Optional(t.String()),
    rate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    rejectionReason: t.Optional(t.String()),
    remoteId: t.Optional(
      t.String({
        example: 'aasdf123',
        description:
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
      }),
    ),
    returnCost: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1232,
        description: 'The return cost if a returned payment.',
      }),
    ),
    returnReason: t.Optional(t.String({ example: 'Some Reason Value' })),
    routingNumber: t.Optional(
      t.String({ example: '123123123123', description: 'The routing number for the payment.' }),
    ),
    sourceAccountId: t.String({
      format: 'uuid',
      description: 'The id of the source account from which the payment was taken',
    }),
    sourceAccountName: t.Optional(
      t.String({
        example: 'My Account',
        description: 'The name of the source account from which the payment was taken',
      }),
    ),
    sourceAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'The source amount for the payment (amount debited to make the payment)',
      }),
    ),
    sourceCurrency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    status: t.String({
      description:
        'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, FAILED, WITHDRAWN',
    }),
    submittedDateTime: t.Date(),
    traceNumber: t.Optional(
      t.String({
        example: 'abodu123',
        description: 'Trace Number assigned to the payment in the ACH file, if applicable',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const GetPayoutsResponseV3LinksSchema = t.Object(
  {
    href: t.Optional(t.String({ example: 'https://example.com' })),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  { example: { href: 'https://example.com', rel: 'first' } },
)

export const GetPaymentsForPayoutResponseV3PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  },
  { example: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 10 } },
)

export const GetPaymentsForPayoutResponseV3SummarySchema = t.Object(
  {
    confirmedPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'The count of payments within the payout which have been confirmed.',
      }),
    ),
    failedPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The count of payments within the payout which have failed or been returned.',
      }),
    ),
    incompletePayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'The count of payments within the payout which are incomplete.',
      }),
    ),
    instructedDateTime: t.Optional(
      t.Date({ description: 'The date/time at which the payout was instructed.' }),
    ),
    payoutMemo: t.Optional(
      t.String({ example: 'Payment Memo value', description: 'The memo attached to the payout.' }),
    ),
    payoutStatus: t.Optional(
      t.String({
        description:
          'The current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      }),
    ),
    releasedPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'The count of payments within the payout which have been released.',
      }),
    ),
    submittedDateTime: t.Optional(
      t.Date({ description: 'The date/time at which the payout was submitted.' }),
    ),
    totalPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'The count of payments within the payout.',
      }),
    ),
    withdrawnDateTime: t.Optional(
      t.Date({ description: 'The date/time at which the payout was withdrawn.' }),
    ),
  },
  {
    example: {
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
)

export const GetPaymentsForPayoutResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(PaymentResponseV3Schema)),
    links: t.Optional(t.Array(GetPayoutsResponseV3LinksSchema)),
    page: t.Optional(GetPaymentsForPayoutResponseV3PageSchema),
    summary: t.Optional(GetPaymentsForPayoutResponseV3SummarySchema),
  },
  {
    example: {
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
    description: 'List Payments for payout',
  },
)

export const PaymentEventResponseSchema = t.Object(
  {
    accountName: t.Optional(t.String()),
    accountNumber: t.Optional(
      t.String({ description: 'The account number attached to the event.' }),
    ),
    eventDateTime: t.Date({ description: 'The date/time at which the event occurred.' }),
    eventId: t.String({ format: 'uuid', description: 'The id of the event.' }),
    eventType: t.String({
      description:
        'One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, PAYMENT_TRACKING_DETAILS_UPDATED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN, ORCHESTRATED_PAYMENT_BATCH_REQUESTED, ORCHESTRATED_PAYMENT_BATCH_CONFIRMED, ORCHESTRATED_PAYMENT_REQUESTED',
    }),
    iban: t.Optional(t.String()),
    paymentAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1299,
        description: 'The destination amount exposed by the event.',
      }),
    ),
    paymentCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
    principal: t.Optional(t.String()),
    routingNumber: t.Optional(
      t.String({ description: 'The routing number attached to the event.' }),
    ),
    scheduledAt: t.Optional(t.Date()),
    scheduledBy: t.Optional(
      t.String({
        example: 'Aphra Behn',
        description:
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
      }),
    ),
    scheduledFor: t.Optional(t.Date()),
    sourceAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1299,
        description: 'The source amount exposed by the event.',
      }),
    ),
    sourceCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PayoutPayorSchema = t.Object(
  {
    dbaName: t.String({ description: 'The alternate name of the payor.' }),
    payorId: t.String({ format: 'uuid', description: 'The id of the payor.' }),
    payorName: t.String({ description: 'The name of the payor.' }),
    principal: t.String({
      description: 'Email address if principal is a user or ID if application.',
    }),
    principalId: t.String({ format: 'uuid', description: 'The id of the principal.' }),
  },
  {
    example: {
      dbaName: 'dbaName',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorName: 'payorName',
      principal: 'principal',
      principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
    description: 'Details of payor and principal participating in a payout.',
  },
)

export const PaymentResponseV4PayoutSchema = t.Object(
  {
    payoutFrom: t.Optional(PayoutPayorSchema),
    payoutId: t.Optional(t.String({ format: 'uuid' })),
    payoutTo: t.Optional(PayoutPayorSchema),
  },
  {
    example: {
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
  },
)

export const PostInstructFxInfoSchema = t.Object(
  {
    fxMode: t.String({
      example: 'MANUAL',
      description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
    }),
    fxStatus: t.String({
      example: 'INITIATED',
      description:
        'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
    }),
    fxStatusUpdatedAt: t.Date({
      description: 'The date-time at which the most recent fxStatus was determined.',
    }),
    fxTransactionReference: t.Optional(
      t.String({
        example: 'AB123GHI',
        description: 'The reference assigned to the FX funding that will fulfil this payment.',
      }),
    ),
  },
  {
    example: {
      fxMode: 'MANUAL',
      fxStatus: 'INITIATED',
      fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
      fxTransactionReference: 'AB123GHI',
    },
    description:
      'FX details relating to a payout that was executed or is still waiting to be executed',
  },
)

export const PayoutScheduleSchema = t.Object(
  {
    notificationsEnabled: t.Boolean(),
    scheduleStatus: t.String({
      example: 'SCHEDULED',
      description:
        'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
    }),
    scheduledAt: t.Date(),
    scheduledBy: t.Optional(
      t.String({
        example: 'Aphra Behn',
        description:
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
      }),
    ),
    scheduledByPrincipalId: t.String({
      example: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
      description: 'ID of the user or application that scheduled the payout',
    }),
    scheduledFor: t.Date(),
  },
  {
    example: {
      notificationsEnabled: true,
      scheduleStatus: 'SCHEDULED',
      scheduledAt: '2000-01-23T04:56:07.000+00:00',
      scheduledBy: 'Aphra Behn',
      scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
      scheduledFor: '2000-01-23T04:56:07.000+00:00',
    },
    description:
      'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
  },
)

export const PaymentResponseV4Schema = t.Object(
  {
    accountName: t.Optional(t.String({ example: 'My Account Name' })),
    accountNumber: t.Optional(
      t.String({
        example: '123123232323',
        description: 'The account number for the account which will receive the payment.',
      }),
    ),
    autoWithdrawnReasonCode: t.Optional(
      t.String({
        description:
          'Populated with rejection reason code if the payment was withdrawn automatically at instruct time',
      }),
    ),
    countryCode: t.Optional(
      t.String({ example: 'US', description: 'The country code of the payment channel.' }),
    ),
    events: t.Array(PaymentEventResponseSchema),
    filenameReference: t.Optional(
      t.String({
        example: 'file ref',
        description: 'ACH file payment was submitted in, if applicable',
      }),
    ),
    fundingStatus: t.String({
      description:
        'Current funding status of the payment. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
    }),
    iban: t.Optional(
      t.String({
        example: 'DE89 3704 0044 0532 0130 00',
        description: 'The iban for the payment.',
      }),
    ),
    individualIdentificationNumber: t.Optional(
      t.String({
        example: '1231231adf',
        description:
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
      }),
    ),
    invertedRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    isPaymentCcyBaseCcy: t.Optional(t.Boolean()),
    payeeAddressCountryCode: t.Optional(
      t.String({ example: 'US', description: "The country code of the payee's address." }),
    ),
    payeeId: t.String({ format: 'uuid', description: 'The id of the paymeee' }),
    paymentAmount: t.Integer({
      maximum: 9007199254740991,
      description: 'The amount which the payee will receive',
    }),
    paymentChannelId: t.Optional(t.String({ example: '123asdf' })),
    paymentChannelName: t.Optional(t.String({ example: 'My Payment Channel' })),
    paymentCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
    paymentId: t.String({ format: 'uuid', description: 'The id of the payment' }),
    paymentMemo: t.Optional(
      t.String({ example: 'Payment memo', description: 'The payment memo set by the payor' }),
    ),
    paymentMetadata: t.Optional(
      t.String({ example: 'sample metadata', description: 'Metadata for the payment' }),
    ),
    paymentScheme: t.Optional(t.String()),
    paymentTrackingReference: t.Optional(t.String()),
    payorId: t.String({ format: 'uuid', description: 'The id of the payor' }),
    payorName: t.Optional(t.String({ description: 'The name of the payor' })),
    payorPaymentId: t.Optional(t.String({ example: '123123asdf' })),
    payout: t.Optional(PaymentResponseV4PayoutSchema),
    postInstructFxInfo: t.Optional(PostInstructFxInfoSchema),
    quoteId: t.String({ format: 'uuid', description: 'The quote Id used for the FX' }),
    railsBatchId: t.Optional(t.String()),
    railsId: t.String({
      example: 'asdf123',
      description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
      default: 'RAILS ID UNAVAILABLE',
    }),
    railsPaymentId: t.Optional(t.String()),
    rate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      }),
    ),
    rejectionReason: t.Optional(t.String()),
    remoteId: t.Optional(
      t.String({
        example: 'aasdf123',
        description:
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
      }),
    ),
    remoteSystemId: t.Optional(
      t.String({
        example: 'REMOTE_SYSTEM_ID',
        description:
          'The velo id of the remote system orchestrating the payment. Not populated for normal Velo payments.',
      }),
    ),
    remoteSystemPaymentId: t.Optional(
      t.String({
        description:
          'The id of the payment in the remote system. Not populated for normal Velo payments.',
      }),
    ),
    returnCost: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1232,
        description: 'The return cost if a returned payment.',
      }),
    ),
    returnReason: t.Optional(t.String({ example: 'Some Reason Value' })),
    routingNumber: t.Optional(
      t.String({ example: '123123123123', description: 'The routing number for the payment.' }),
    ),
    schedule: t.Optional(PayoutScheduleSchema),
    sourceAccountId: t.String({
      format: 'uuid',
      description: 'The id of the source account from which the payment was taken',
    }),
    sourceAccountName: t.Optional(
      t.String({
        example: 'My Account',
        description: 'The name of the source account from which the payment was taken',
      }),
    ),
    sourceAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description: 'The source amount for the payment (amount debited to make the payment)',
      }),
    ),
    sourceCurrency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
    status: t.String({
      description:
        'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, RETURNED, WITHDRAWN',
    }),
    submittedDateTime: t.Date(),
    traceNumber: t.Optional(
      t.String({
        example: 'abodu123',
        description: 'Trace Number assigned to the payment in the ACH file, if applicable',
      }),
    ),
    transmissionType: t.Optional(
      t.String({
        description: 'The transmission type of the payment, e.g. ACH, SAME_DAY_ACH, WIRE, GACHO',
      }),
    ),
    withdrawable: t.Optional(t.Boolean()),
    withdrawnReason: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const PagedPayeeResponseV3LinksSchema = t.Object(
  { href: t.Optional(t.String()), rel: t.Optional(t.String()) },
  { example: { href: 'href', rel: 'rel' } },
)

export const PagedPayeeInvitationStatusResponseV3PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { example: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 } },
)

export const PayoutPrincipalSchema = t.Object(
  {
    principal: t.String({
      description: 'Email address if principal is a user or ID if application.',
    }),
    principalId: t.String({ format: 'uuid', description: 'The id of the principal.' }),
  },
  {
    example: { principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
    description: 'Details of principal participating in a payout.',
  },
)

export const GetPaymentsForPayoutResponseV4SummarySchema = t.Object(
  {
    confirmedPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of payments within the payout which have been confirmed.',
      }),
    ),
    incompletePayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of payments within the payout which are incomplete.',
      }),
    ),
    instructed: t.Optional(PayoutPrincipalSchema),
    instructedDateTime: t.Optional(
      t.Date({ description: 'The date/time at which the payout was instructed.' }),
    ),
    payoutFrom: t.Optional(PayoutPayorSchema),
    payoutMemo: t.Optional(t.String({ description: 'The memo attached to the payout.' })),
    payoutStatus: t.Optional(
      t.String({
        description:
          'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      }),
    ),
    payoutTo: t.Optional(PayoutPayorSchema),
    payoutType: t.Optional(
      t.String({
        description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
      }),
    ),
    quoted: t.Optional(PayoutPrincipalSchema),
    quotedDateTime: t.Optional(
      t.Date({ description: 'The date/time at which the payout was quoted.' }),
    ),
    releasedPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of payments within the payout which have been released.',
      }),
    ),
    returnedPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of payments within the payout which have been returned.',
      }),
    ),
    schedule: t.Optional(PayoutScheduleSchema),
    submittedDateTime: t.Optional(
      t.Date({ description: 'The date/time at which the payout was submitted.' }),
    ),
    submitting: t.Optional(PayoutPayorSchema),
    totalPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of payments within the payout.',
      }),
    ),
    withdrawn: t.Optional(PayoutPrincipalSchema),
    withdrawnDateTime: t.Optional(t.Date()),
    withdrawnPayments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of payments within the payout which have been withdrawn.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const GetPaymentsForPayoutResponseV4Schema = t.Object(
  {
    content: t.Optional(t.Array(PaymentResponseV4Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
    summary: t.Optional(GetPaymentsForPayoutResponseV4SummarySchema),
  },
  {
    example: {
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
    },
    description: 'List Payments for payout',
  },
)

export const GetPayoutStatisticsSchema = t.Object(
  {
    thisMonthFailedPaymentsCount: t.Integer({ maximum: 9007199254740991 }),
    thisMonthPayoutsCount: t.Integer({ maximum: 9007199254740991 }),
  },
  { example: { thisMonthFailedPaymentsCount: 6, thisMonthPayoutsCount: 0 } },
)

export const SourceAccountSummarySchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'EUR',
        description: 'ISO-4217 3 character currency code',
      }),
    ),
    sourceAccountId: t.String({ format: 'uuid' }),
    totalCost: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3344 }),
  },
  {
    example: {
      currency: 'EUR',
      sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      totalCost: 3344,
    },
  },
)

export const PayoutSummaryAuditSchema = t.Object(
  {
    dateTime: t.Optional(t.Date()),
    fxSummaries: t.Optional(t.Array(FxSummarySchema)),
    instructedDateTime: t.Optional(t.String()),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    payorName: t.String(),
    payoutId: t.Optional(t.String({ format: 'uuid' })),
    payoutMemo: t.Optional(t.String()),
    payoutType: t.String({
      description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
    }),
    schedule: t.Optional(PayoutScheduleSchema),
    sourceAccountSummary: t.Optional(t.Array(SourceAccountSummarySchema)),
    status: t.String({
      description:
        'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
    }),
    submittedDateTime: t.String(),
    totalIncompletePayments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalPayments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalReturnedPayments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalWithdrawnPayments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    withdrawnDateTime: t.Optional(t.Date()),
  },
  {
    example: {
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
  },
)

export const GetPayoutsResponseSchema = t.Object(
  {
    content: t.Optional(t.Array(PayoutSummaryAuditSchema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payouts Response',
  },
)

export const SourceAccountSummaryV3Schema = t.Object(
  {
    currency: t.Optional(
      t.String({ minLength: 3, maxLength: 3, description: 'ISO 3 character currency code' }),
    ),
    sourceAccountId: t.String({ format: 'uuid' }),
    totalCost: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3434 }),
  },
  {
    example: {
      currency: 'currency',
      sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      totalCost: 3434,
    },
  },
)

export const PayoutSummaryAuditV3Schema = t.Object(
  {
    fxSummaries: t.Optional(t.Array(FxSummaryV3Schema)),
    instructedDateTime: t.Optional(t.String()),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    payoutId: t.String({ format: 'uuid' }),
    payoutMemo: t.Optional(t.String()),
    sourceAccountSummary: t.Optional(t.Array(SourceAccountSummaryV3Schema)),
    status: t.String({
      description:
        'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
    }),
    submittedDateTime: t.String(),
    totalFailedPayments: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
    totalIncompletePayments: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
    totalPayments: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
    withdrawnDateTime: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const GetPayoutsResponseV3PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 123 })),
  },
  { example: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 123, totalPages: 123 } },
)

export const GetPayoutsResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(PayoutSummaryAuditV3Schema)),
    links: t.Optional(t.Array(GetPayoutsResponseV3LinksSchema)),
    page: t.Optional(GetPayoutsResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payouts Response',
  },
)

export const IbanSchema = t.String({
  pattern: '^[A-Za-z0-9]+$',
  minLength: 15,
  maxLength: 34,
  example: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234',
  title: 'IBAN - International Bank Account Number',
  description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
})

export const IndividualV3NameSchema = t.Object(
  {
    firstName: t.String({ minLength: 1, maxLength: 40, example: 'Bob' }),
    lastName: t.String({ minLength: 1, maxLength: 40, example: 'Smith' }),
    otherNames: t.Optional(t.String({ minLength: 1, maxLength: 40, example: 'A' })),
    title: t.Optional(t.String({ minLength: 1, maxLength: 10, example: 'Mr' })),
  },
  { example: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' } },
)

export const IndividualV3Schema = t.Object(
  {
    dateOfBirth: t.Readonly(
      t.String({
        example: '1985-01-01',
        description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
        readOnly: true,
      }),
    ),
    name: IndividualV3NameSchema,
    nationalIdentification: t.ReadonlyOptional(
      t.String({
        minLength: 6,
        maxLength: 30,
        example: 'AB123456C',
        description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      dateOfBirth: '1985-01-01',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
      nationalIdentification: 'AB123456C',
    },
  },
)

export const IndividualV4Schema = t.Object(
  {
    dateOfBirth: t.Readonly(
      t.String({
        example: '1985-01-01',
        description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
        readOnly: true,
      }),
    ),
    name: IndividualV3NameSchema,
    nationalIdentification: t.ReadonlyOptional(
      t.String({
        minLength: 6,
        maxLength: 30,
        example: 'AB123456C',
        description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
      dateOfBirth: '1985-01-01',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
      nationalIdentification: 'AB123456C',
    },
  },
)

export const InstructPayoutRequestV3Schema = t.Object(
  {
    fxRateDegredationThresholdPercentage: t.Optional(
      t.Number({
        format: 'float',
        description: 'Halt instruction if the FX rates have become worse since the last quote',
      }),
    ),
  },
  { example: { fxRateDegredationThresholdPercentage: 0.8008282 } },
)

export const InvitationStatusV3Schema = t.String()

export const InvitationStatusV4Schema = t.String()

export const InvitePayeeRequestV3Schema = t.Object(
  { payorId: t.String({ format: 'uuid', example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }) },
  { example: { payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' } },
)

export const InvitePayeeRequestV4Schema = t.Object(
  { payorId: t.String({ format: 'uuid', example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }) },
  { example: { payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' } },
)

export const InviteUserRequestSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'foo@example.com',
      description: 'the email address of the invited user',
    }),
    entityId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '7fffa261-ac68-49e6-b605-d24a444d9206',
          description: 'The payorId or payeeId or null if the user is a backoffice admin\n',
        }),
        t.Null(),
      ]),
    ),
    firstName: t.Optional(t.String({ minLength: 1, maxLength: 128, example: 'John' })),
    lastName: t.Optional(t.String({ minLength: 1, maxLength: 128, example: 'Doe' })),
    mfaType: t.UnionEnum(['SMS', 'YUBIKEY', 'TOTP'], {
      example: 'TOTP',
      description:
        '<p>The MFA type that the user will use</p>\n<p>The type may be conditional on the role(s) the user has</p>\n',
      default: undefined,
    }),
    primaryContactNumber: t.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      example: '11235555555',
      description: 'The main contact number for the user\n',
    }),
    roles: t.Array(t.String(), {
      example: ['velo.payor.admin'],
      description:
        'The role(s) for the user\nThe role must exist\nThe role can be a custom role or a system role but the invoker must have the permissions to assign the role\nSystem roles are: velo.backoffice.admin, velo.payor.master_admin, velo.payor.admin, velo.payor.support, velo.payee.admin, velo.payee.support\n',
    }),
    secondaryContactNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555550',
          description: 'The secondary contact number for the user\n',
        }),
        t.Null(),
      ]),
    ),
    smsNumber: t.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      example: '11235555555',
      description: 'The phone number of a device that the user can receive sms messages on\n',
    }),
    userType: t.Optional(
      t.UnionEnum(['BACKOFFICE', 'PAYOR', 'PAYEE'], {
        example: 'PAYEE',
        description: 'Will default to PAYOR if not provided but entityId is provided',
        default: undefined,
      }),
    ),
    verificationCode: t.Optional(
      t.Union([
        t.String({
          minLength: 6,
          maxLength: 6,
          example: '123456',
          description:
            "Optional property that MUST be suppied when manually verifying a user\nThe user's smsNumber is registered via a separate endpoint and an OTP sent to them\n",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
  },
)

export const IsoCountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  minLength: 2,
  maxLength: 2,
  example: 'US',
  title: 'ISO 3166 2 Character Country Code',
  description:
    'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
})

export const IsoCurrencySchema = t.String({
  pattern: '^[A-Z]{3}$',
  minLength: 3,
  maxLength: 3,
  example: 'USD',
  title: 'ISO Currency Code',
  description:
    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
})

export const KycStateSchema = t.String({
  example: 'PASSED_KYC',
  description:
    'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
  readOnly: true,
})

export const LanguageV3Schema = t.String({
  example: 'en-US',
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
})

export const LanguageV4Schema = t.String({
  example: 'en-US',
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
})

export const LinkForResponseSchema = t.Object(
  { href: t.Optional(t.String()), rel: t.Optional(t.String()) },
  { example: { href: 'href', rel: 'rel' } },
)

export const ListFundingAccountsResponseV2LinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example:
          'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      rel: 'first',
    },
  },
)

export const ListFundingAccountsResponseV2PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  },
  { example: { numberOfElements: 1, page: 1, pageSize: 25, totalElements: 1, totalPages: 2 } },
)

export const ListFundingAccountsResponseV2Schema = t.Object(
  {
    content: t.Optional(t.Array(FundingAccountResponseV2Schema)),
    links: t.Optional(t.Array(ListFundingAccountsResponseV2LinksSchema)),
    page: t.Optional(ListFundingAccountsResponseV2PageSchema),
  },
  {
    example: {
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
    description: 'List Funding Accounts Response Object',
  },
)

export const ListPaymentsResponseV3PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
  },
  { example: { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 } },
)

export const ListPaymentsResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(PaymentResponseV3Schema)),
    links: t.Optional(t.Array(GetPayoutsResponseV3LinksSchema)),
    page: t.Optional(ListPaymentsResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payments Response Object',
  },
)

export const ListPaymentsResponseV4Schema = t.Object(
  {
    content: t.Optional(t.Array(PaymentResponseV4Schema)),
    links: t.Optional(t.Array(GetPayoutsResponseV3LinksSchema)),
    page: t.Optional(ListPaymentsResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payments Response Object',
  },
)

export const NotificationsV2Schema = t.Object(
  { minimumBalance: t.Optional(t.Integer({ maximum: 9007199254740991, example: 120000 })) },
  { example: { minimumBalance: 120000 } },
)

export const SourceAccountResponseV2Schema = t.Object(
  {
    accountType: t.String({ example: 'FBO' }),
    autoTopUpConfig: t.Optional(AutoTopUpConfigV2Schema),
    balance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1203489,
        description: 'Decimal implied',
      }),
    ),
    balanceVisible: t.Boolean(),
    currency: t.Optional(t.String({ minLength: 3, maxLength: 3, example: 'USD' })),
    customerId: t.Optional(t.Union([t.String({ example: 'Joe Customer' }), t.Null()])),
    fundingAccountId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    fundingRef: t.String({ example: 'a1b2c3d4' }),
    id: t.String({ format: 'uuid', description: 'Source Account Id' }),
    name: t.Optional(t.String({ example: 'MyAccountName' })),
    notifications: t.Optional(NotificationsV2Schema),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    physicalAccountId: t.Optional(t.String({ format: 'uuid' })),
    physicalAccountName: t.String({ example: 'VELO_FBO_MYBANKA_USD' }),
    pooled: t.Boolean(),
    railsId: t.String({ example: 'BOA_RAIL' }),
  },
  {
    example: {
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
  },
)

export const ListSourceAccountResponseV2LinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example:
          'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      rel: 'first',
    },
  },
)

export const ListSourceAccountResponseV2Schema = t.Object(
  {
    content: t.Optional(t.Array(SourceAccountResponseV2Schema)),
    links: t.Optional(t.Array(ListSourceAccountResponseV2LinksSchema)),
    page: t.Optional(PagedUserResponsePageSchema),
  },
  {
    example: {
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
    description: 'List Source Accounts Response Object',
  },
)

export const NotificationsV3Schema = t.Object(
  { minimumBalance: t.Optional(t.Integer({ maximum: 9007199254740991, example: 120000 })) },
  { example: { minimumBalance: 120000 } },
)

export const SourceAccountResponseV3Schema = t.Object(
  {
    autoTopUpConfig: t.Optional(AutoTopUpConfigV3Schema),
    balance: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1203489,
        description: 'Decimal implied',
      }),
    ),
    country: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    currency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        title: 'ISO Currency Code',
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    customerId: t.Optional(t.Union([t.String({ example: 'Joe Customer' }), t.Null()])),
    deleted: t.Optional(
      t.Boolean({
        description:
          'An optional flag for whether the source account has been deleted. Only present in the response if true.',
      }),
    ),
    deletedAt: t.Optional(
      t.Date({
        example: '2021-01-27T10:08:25.701Z',
        description:
          'An optional timestamp when the source account has been deleted. Only present in the response if deleted.',
      }),
    ),
    fundingRef: t.Optional(
      t.String({
        example: 'a1b2c3d4',
        description: 'The funding reference (will not be set for DECOUPLED accounts).',
      }),
    ),
    id: t.String({ format: 'uuid', description: 'Source Account Id' }),
    name: t.Optional(t.String({ example: 'MyAccountName' })),
    notifications: t.Optional(NotificationsV3Schema),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    physicalAccountId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The physical account id (will not be set for DECOUPLED accounts).',
      }),
    ),
    physicalAccountName: t.Optional(
      t.String({
        example: 'VELO_FBO_MYBANKA_USD',
        description: 'The physical account name (will not be set for DECOUPLED accounts).',
      }),
    ),
    pooled: t.Optional(
      t.Boolean({
        description: 'The pooled account flag (will not be set for DECOUPLED accounts).',
      }),
    ),
    railsId: t.String({ example: 'BOA_RAIL' }),
    type: t.String({ example: 'FBO' }),
    userDeleted: t.Optional(
      t.Boolean({
        description:
          'An optional flag for whether the source account has been deleted by a user. Only present in the response if true.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const ListSourceAccountResponseV3LinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example:
          'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      rel: 'first',
    },
  },
)

export const ListSourceAccountResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(SourceAccountResponseV3Schema)),
    links: t.Optional(t.Array(ListSourceAccountResponseV3LinksSchema)),
    page: t.Optional(PagedUserResponsePageSchema),
  },
  {
    example: {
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
    description: 'List Source Accounts Response Object',
  },
)

export const PingSchema = SourceEventSchema

export const PayoutPayorIdsSchema = t.Object(
  {
    payoutFromPayorId: t.String({
      format: 'uuid',
      example: '35198f08-1c7b-4a91-8921-cd760ed92bca',
      description: 'The ID of the Payor providing the source account for the payout',
    }),
    payoutToPayorId: t.String({
      format: 'uuid',
      example: '3eb99144-6ebf-4b02-9483-ad86b2ff1bca',
      description: 'The ID of the Payor that owns the Payee (on behalf of)',
    }),
    submittingPayorId: t.String({
      format: 'uuid',
      example: 'ac207f97-663c-4429-9d57-ba5b35d6672d',
      description: 'The ID of the Payor that is submitting the payout',
    }),
  },
  { description: 'Holder for all payor ids associated with a Payout' },
)

export const PaymentEventAllOfSchema = t.Object({
  paymentId: t.String({
    format: 'uuid',
    example: 'cbd9280f-8fde-4190-b014-979d88f3ec54',
    description: 'ID of this payment within the Velo platform',
  }),
  payorPaymentId: t.Optional(
    t.String({
      example: 'ourpayment-id12345',
      description: 'ID of this payment in the payors system',
    }),
  ),
  payoutPayorIds: t.Optional(PayoutPayorIdsSchema),
})

export const PaymentEventSchema = t.Intersect([SourceEventSchema, PaymentEventAllOfSchema], {
  description: 'Base type for all Payment Events',
})

export const PaymentStatusChangedAllOfSchema = t.Object({
  status: t.String({
    example: 'ACCEPTED',
    description:
      'The new status of the payment. One of "SUBMITTED" "ACCEPTED" "REJECTED" "ACCEPTED_BY_RAILS" "CONFIRMED" "RETURNED" "WITHDRAWN"',
  }),
})

export const PaymentStatusChangedSchema = t.Intersect(
  [PaymentEventSchema, PaymentStatusChangedAllOfSchema],
  { description: 'Base type for all payment status changed events' },
)

export const PaymentRejectedOrReturnedAllOfSchema = t.Object({
  reasonCode: t.String({
    example: 'VE0001',
    description: 'The Velo code that indicates why the payment was rejected or returned',
  }),
  reasonMessage: t.String({
    example: 'VE0001',
    description: 'The description of why the payment was rejected or returned',
  }),
})

export const PaymentRejectedOrReturnedSchema = t.Intersect(
  [PaymentStatusChangedSchema, PaymentRejectedOrReturnedAllOfSchema],
  { description: 'Base type for all rejection or return payment events' },
)

export const PayeeEventAllOfReasonsSchema = t.Object({
  code: t.String({ example: '00001' }),
  message: t.String({ example: 'payment channel disabled' }),
})

export const PayeeEventAllOfSchema = t.Object({
  payeeId: t.String({
    format: 'uuid',
    example: 'cbd9280f-8fde-4190-b014-979d88f3ec54',
    description: 'ID of this payee within the Velo platform',
  }),
  reasons: t.Optional(
    t.Array(PayeeEventAllOfReasonsSchema, {
      description: 'The reasons for the event notification.',
    }),
  ),
})

export const PayeeEventSchema = t.Intersect([SourceEventSchema, PayeeEventAllOfSchema], {
  description: 'Base type for all Payee Events',
})

export const OnboardingStatusChangedSchema = t.Intersect([PayeeEventSchema, t.Object({})], {
  description: 'Base type for all onboarding status changed events',
})

export const PayableStatusChangedSchema = t.Intersect([PayeeEventSchema, t.Object({})], {
  description: 'Base type for all payable status changed events',
})

export const PayeeDetailsChangedSchema = t.Intersect([PayeeEventSchema, t.Object({})], {
  description: 'Base type for all payee details changed events',
})

export const NotificationSchema = t.Object({
  apiVersion: t.String({ example: '1', description: 'The API version of the notification schema' }),
  category: t.String({
    example: 'payment',
    description:
      'The category that the notification relates to. One of "payment", "payee", "debit" or "system"',
  }),
  eventName: t.String({
    example: 'payment.accepted',
    description: 'The name of event that led to this notification',
  }),
  sequenceNumber: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1234,
    description:
      'This is a payor specific sequence number starting at 1 for the first notification sent',
  }),
  source: t.Optional(
    t.Union(
      [
        PingSchema,
        PaymentStatusChangedSchema,
        PaymentRejectedOrReturnedSchema,
        OnboardingStatusChangedSchema,
        PayableStatusChangedSchema,
        PayeeDetailsChangedSchema,
        DebitStatusChangedSchema,
      ],
      {
        example: {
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
        description: 'One of the available set of source event payloads',
      },
    ),
  ),
})

export const OfacStatusV4Schema = t.String({
  description: 'OFAC status. One of the following values: PENDING, PASSED, FAILED',
})

export const OnboardedStatusV3Schema = t.String({
  description:
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export const OnboardedStatusV32Schema = t.String({
  description:
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export const OnboardedStatusV4Schema = t.String({
  description:
    'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export const OnboardedStatusV42Schema = t.String({
  description:
    'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export const PageForResponseSchema = t.Object(
  {
    numberOfElements: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalPages: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { example: { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 } },
)

export const PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema =
  t.Object(
    {
      content: t.Optional(t.Array(FundingPayorStatusAuditResponseSchema)),
      links: t.Optional(t.Array(LinkForResponseSchema)),
      page: t.Optional(PageForResponseSchema),
    },
    {
      example: {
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
    },
  )

export const PayeeInvitationStatusResponseV3Schema = t.Object(
  {
    gracePeriodEndDate: t.Optional(t.Date({ example: '2019-01-20' })),
    invitationStatus: t.String({
      description:
        'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
    }),
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  },
  {
    example: {
      gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
      invitationStatus: 'invitationStatus',
      payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
    },
  },
)

export const PagedPayeeInvitationStatusResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(PayeeInvitationStatusResponseV3Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payees Invitation Status Object',
  },
)

export const PayeeInvitationStatusResponseV4Schema = t.Object(
  {
    gracePeriodEndDate: t.Optional(t.Date({ example: '2019-01-20' })),
    invitationStatus: t.String({
      description:
        'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
    }),
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  },
  {
    example: {
      gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
      invitationStatus: 'invitationStatus',
      payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
    },
  },
)

export const PagedPayeeInvitationStatusResponseV4Schema = t.Object(
  {
    content: t.Optional(t.Array(PayeeInvitationStatusResponseV4Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payees Invitation Status Object',
  },
)

export const PagedPayeeResponseV3PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  },
  { example: { numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 } },
)

export const PagedPayeeResponseV3SummarySchema = t.Object(
  {
    totalInvitedCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    totalOnboardedCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    totalPayeesCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    totalRegisteredCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    totalWatchlistFailedCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  },
  {
    example: {
      totalInvitedCount: 10,
      totalOnboardedCount: 10,
      totalPayeesCount: 10,
      totalRegisteredCount: 10,
      totalWatchlistFailedCount: 0,
    },
  },
)

export const PagedPayeeResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(GetPayeeListResponseV3Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeResponseV3PageSchema),
    summary: t.Optional(PagedPayeeResponseV3SummarySchema),
  },
  {
    example: {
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
    description: 'List Payees Response Object',
  },
)

export const PagedPayeeResponseV4Schema = t.Object(
  {
    content: t.Optional(t.Array(GetPayeeListResponseV4Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeResponseV3PageSchema),
    summary: t.Optional(PagedPayeeResponseV3SummarySchema),
  },
  {
    example: {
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
    description: 'List Payees Response Object',
  },
)

export const PayoutCompanyV3Schema = t.Object(
  { companyName: t.String({ example: 'ACME Anvils PLC' }) },
  { example: { companyName: 'ACME Anvils PLC' } },
)

export const PayoutNameV3Schema = t.Object(
  { firstName: t.String({ example: 'Fred' }), lastName: t.String({ example: 'Flintstone' }) },
  { example: { firstName: 'Fred', lastName: 'Flintstone' } },
)

export const PayoutIndividualV3Schema = t.Object(
  { name: PayoutNameV3Schema },
  { example: { name: { firstName: 'Fred', lastName: 'Flintstone' } } },
)

export const PayoutPayeeV3Schema = t.Object(
  {
    company: t.Optional(PayoutCompanyV3Schema),
    individual: t.Optional(PayoutIndividualV3Schema),
    payeeId: t.String({ format: 'uuid' }),
  },
  {
    example: {
      company: { companyName: 'ACME Anvils PLC' },
      individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
      payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
    description:
      'Payee data associated with a payment. Either individual or company must be populated',
  },
)

export const PaymentV3Schema = t.Object(
  {
    amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10000,
        description: 'The amount of the payment in minor units',
      }),
    ),
    autoWithdrawnReasonCode: t.Optional(
      t.String({
        example: 'VE0003',
        description:
          'Populated only if the payment was automatically withdrawn during instruction for being invalid',
      }),
    ),
    currency: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        description: 'The currency that the payment was made in',
      }),
    ),
    payee: t.Optional(PayoutPayeeV3Schema),
    paymentId: t.String({
      format: 'uuid',
      example: '859af785-223b-4d5b-a708-5fa57f006dbb',
      description: 'The id of the payment',
    }),
    paymentMemo: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 40,
        example: 'INV00112',
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      }),
    ),
    paymentMetadata: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 512,
        example: 'invoiceeId_123|abc001:12345|xyz002:4567',
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      }),
    ),
    payorPaymentId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 40,
        example: '123211321ABSD',
        description: 'A reference identifier for the payor for the given payee payment',
      }),
    ),
    railsId: t.Optional(
      t.String({
        example: 'SVB',
        description: 'Indicates the 3rd party system involved in making this payment',
      }),
    ),
    remoteId: t.Optional(
      t.String({
        example: 'remoteIdVal123',
        description: 'The remoteId supplied by the payor that identifies the payee',
      }),
    ),
    remoteSystemId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        example: 'OB012',
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
      }),
    ),
    sourceAccountName: t.Optional(
      t.String({
        example: 'Chase Bank Account',
        description: 'The identifier of the source account to debit the payment from',
      }),
    ),
    status: t.Optional(
      t.String({
        example: 'AWAITING_FUNDS',
        description:
          'Current status of payment. One of the following values: SUBMITTED, ACCEPTED, REJECTED, WITHDRAWN, RETURNED, AWAITING_FUNDS, FUNDED, UNFUNDED, CANCELLED, BANK_PAYMENT_REQUESTED',
      }),
    ),
    transmissionType: t.Optional(
      t.String({
        example: 'LOCAL',
        description:
          'The transmission method of the payment. One of the following values: ACH, SAME_DAY_ACH, WIRE, LOCAL, SWIFT',
      }),
    ),
    withdrawable: t.Optional(
      t.Boolean({ example: false, description: 'Can this paynent be withdrawn' }),
    ),
  },
  {
    example: {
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
  },
)

export const PagedPaymentsResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(PaymentV3Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payees Response Object',
  },
)

export const RoleSchema = t.Object({
  name: t.String({ example: 'payor.admin', description: 'the name of the role' }),
})

export const UserResponseSchema = t.Object(
  {
    companyName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        example: 'Acme Corp',
        description:
          'The payor or payee company name or null if the user is not a payor or payee user\n',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'foo@example.com',
        description: 'the email address of the user',
      }),
    ),
    entityId: t.Optional(
      t.String({
        format: 'uuid',
        example: '7fffa261-ac68-49e6-b605-d24a444d9206',
        description: 'The payorId or payeeId or null if the user is not a payor or payee user\n',
      }),
    ),
    firstName: t.Optional(t.String({ minLength: 1, maxLength: 128, example: 'John' })),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '8bbf301c-948f-4445-b411-357eec53e441',
        description: 'The id of the user',
      }),
    ),
    lastName: t.Optional(t.String({ minLength: 1, maxLength: 128, example: 'Doe' })),
    lockedOut: t.Optional(
      t.Boolean({
        example: true,
        description: 'If true the user is currently locked out and unable to log in',
      }),
    ),
    lockedOutTimestamp: t.Optional(
      t.Union([
        t.Date({
          description:
            'A timestamp showing when the user was locked out\nIf null then the user is not currently locked out\n',
        }),
        t.Null(),
      ]),
    ),
    mfaStatus: t.Optional(
      t.UnionEnum(['REGISTERED', 'UNREGISTERED'], {
        example: 'REGISTERED',
        description: 'The status of the MFA device',
        default: undefined,
      }),
    ),
    mfaType: t.Optional(
      t.UnionEnum(['SMS', 'YUBIKEY', 'TOTP'], {
        example: 'TOTP',
        description: 'The type of the MFA device',
        default: undefined,
      }),
    ),
    primaryContactNumber: t.Optional(
      t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '11235555555',
        description: 'The main contact number for the user\n',
      }),
    ),
    roles: t.Optional(
      t.Array(RoleSchema, {
        minItems: 1,
        example: ['payor.admin'],
        description: 'The role(s) for the user\n',
      }),
    ),
    secondaryContactNumber: t.Optional(
      t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '11235555550',
        description: 'The secondary contact number for the user\n',
      }),
    ),
    smsNumber: t.Optional(
      t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '11235555555',
        description: 'The phone number of a device that the user can receive sms messages on\n',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED', 'PENDING'], {
        example: 'ENABLED',
        description:
          'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
        default: undefined,
      }),
    ),
    userType: t.Optional(
      t.UnionEnum(['BACKOFFICE', 'PAYOR', 'PAYEE'], {
        example: 'PAYOR',
        description: 'Indicates the type of user. Could be BACKOFFICE, PAYOR or PAYEE.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PagedUserResponseLinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
      rel: 'first',
    },
  },
)

export const PagedUserResponseSchema = t.Object(
  {
    content: t.Optional(t.Array(UserResponseSchema)),
    links: t.Optional(t.Array(PagedUserResponseLinksSchema)),
    page: t.Optional(PagedUserResponsePageSchema),
  },
  {
    example: {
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
    description: 'List Users Response Object',
  },
)

export const PasswordRequestSchema = t.Object(
  {
    password: t.String({
      minLength: 8,
      maxLength: 128,
      example: 'My_strong_password',
      description: 'a password that passes validation',
    }),
  },
  { example: { password: 'My_strong_password' } },
)

export const PayeeAddressV3Schema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 100, example: 'Key West' }),
    country: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      example: 'US',
      title: 'ISO 3166 2 Character Country Code',
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    countyOrProvince: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 100, example: 'FL' }), t.Null()]),
    ),
    line1: t.String({ minLength: 2, maxLength: 255, example: '500 Duval St' }),
    line2: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line3: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line4: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    zipOrPostcode: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 30, example: '33945' }), t.Null()]),
    ),
  },
  {
    example: {
      city: 'Key West',
      country: 'US',
      countyOrProvince: 'FL',
      line1: '500 Duval St',
      line2: 'line2',
      line3: 'line3',
      line4: 'line4',
      zipOrPostcode: '33945',
    },
  },
)

export const PayeeAddressV4Schema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 100, example: 'Key West' }),
    country: t.String({ minLength: 2, maxLength: 50, example: 'US' }),
    countyOrProvince: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 100, example: 'FL' }), t.Null()]),
    ),
    line1: t.String({ minLength: 2, maxLength: 255, example: '500 Duval St' }),
    line2: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line3: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line4: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    zipOrPostcode: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 30, example: '33945' }), t.Null()]),
    ),
  },
  {
    example: {
      city: 'Key West',
      country: 'US',
      countyOrProvince: 'FL',
      line1: '500 Duval St',
      line2: 'line2',
      line3: 'line3',
      line4: 'line4',
      zipOrPostcode: '33945',
    },
  },
)

export const PayeeDeltaV3Schema = t.Object(
  {
    dbaName: t.Optional(t.String({ example: 'Payee DBA Name' })),
    displayName: t.Optional(t.String({ example: 'Payee1' })),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'payee1@example.com' }), t.Null()]),
    ),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeCountry: t.Optional(t.String({ example: 'US' })),
    payeeId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    remoteId: t.String({ minLength: 1, maxLength: 100, example: 'payee_1' }),
  },
  {
    example: {
      dbaName: 'Payee DBA Name',
      displayName: 'Payee1',
      email: 'payee1@example.com',
      onboardedStatus: 'onboardedStatus',
      payeeCountry: 'US',
      payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      remoteId: 'payee_1',
    },
  },
)

export const PayeeDeltaResponseV3LinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example:
          'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      rel: 'first',
    },
  },
)

export const PayeeDeltaResponseV3PageSchema = t.Object(
  {
    numberOfElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    totalElements: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    totalPages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  },
  { example: { numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 } },
)

export const PayeeDeltaResponseV3Schema = t.Object(
  {
    content: t.Optional(t.Array(PayeeDeltaV3Schema)),
    links: t.Optional(t.Array(PayeeDeltaResponseV3LinksSchema)),
    page: t.Optional(PayeeDeltaResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payee Changes Response Object',
  },
)

export const PayeeDeltaV4Schema = t.Object(
  {
    dbaName: t.Optional(t.String({ example: 'Payee DBA Name' })),
    displayName: t.Optional(t.String({ example: 'Payee1' })),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'payee1@example.com' }), t.Null()]),
    ),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    payeeCountry: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    payeeId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    remoteId: t.String({ minLength: 1, maxLength: 100, example: 'payee_1' }),
  },
  {
    example: {
      dbaName: 'Payee DBA Name',
      displayName: 'Payee1',
      email: 'payee1@example.com',
      onboardedStatus: 'onboardedStatus',
      payeeCountry: 'US',
      payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      remoteId: 'payee_1',
    },
  },
)

export const PayeeDeltaResponseV4LinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        example:
          'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      }),
    ),
    rel: t.Optional(t.String({ example: 'first' })),
  },
  {
    example: {
      href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      rel: 'first',
    },
  },
)

export const PayeeDeltaResponseV4Schema = t.Object(
  {
    content: t.Optional(t.Array(PayeeDeltaV4Schema)),
    links: t.Optional(t.Array(PayeeDeltaResponseV4LinksSchema)),
    page: t.Optional(PayeeDeltaResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payee Changes Response Object',
  },
)

export const PayeeDetailResponseV3Schema = t.Object(
  {
    acceptTermsAndConditionsTimestamp: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2019-01-20T09:00:00Z',
          description: 'The timestamp when the payee last accepted T&Cs',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    address: t.Optional(PayeeAddressV3Schema),
    cellphoneNumber: t.Optional(t.String({ example: '1234567890' })),
    challenge: t.Optional(ChallengeV3Schema),
    company: t.Optional(CompanyV3Schema),
    country: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    created: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    disabled: t.Optional(t.Boolean()),
    disabledComment: t.Optional(t.String({ example: 'reason for disabled' })),
    disabledUpdatedTimestamp: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    displayName: t.Optional(t.String({ example: 'Bob' })),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'bob@example.com' }), t.Null()]),
    ),
    enhancedKycCompleted: t.Optional(t.Boolean()),
    gracePeriodEndDate: t.ReadonlyOptional(
      t.Union([t.Date({ example: '2019-01-20', readOnly: true }), t.Null()]),
    ),
    individual: t.Optional(IndividualV3Schema),
    kycCompletedTimestamp: t.Optional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00' }), t.Null()]),
    ),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    marketingOptInDecision: t.Optional(t.Boolean()),
    marketingOptInTimestamp: t.Optional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00' }), t.Null()]),
    ),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    pausePayment: t.Optional(t.Boolean()),
    pausePaymentTimestamp: t.Optional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00' }), t.Null()]),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    payeeType: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV3Schema, { readOnly: true }), t.Null()]),
    ),
    watchlistOverrideComment: t.Optional(t.String({ example: 'watchlist override comment' })),
    watchlistOverrideExpiresAtTimestamp: t.Optional(
      t.Union([t.Date({ example: '2019-01-20T09:00:00Z' }), t.Null()]),
    ),
    watchlistStatus: t.Optional(
      t.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: t.ReadonlyOptional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00', readOnly: true }), t.Null()]),
    ),
  },
  {
    example: {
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
  },
)

export const PayeeDetailResponseV4Schema = t.Object(
  {
    acceptTermsAndConditionsTimestamp: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2019-01-20T09:00:00Z',
          description: 'The timestamp when the payee last accepted T&Cs',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    address: t.Optional(PayeeAddressV4Schema),
    cellphoneNumber: t.Optional(t.String({ example: '1234567890' })),
    challenge: t.Optional(ChallengeV4Schema),
    company: t.Optional(CompanyV4Schema),
    country: t.Optional(t.String({ example: 'US' })),
    created: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    disabled: t.Optional(t.Boolean()),
    disabledComment: t.Optional(t.String({ example: 'reason for disabled' })),
    disabledUpdatedTimestamp: t.Optional(t.Date({ example: '2019-01-20T09:00:00Z' })),
    displayName: t.Optional(t.String({ example: 'Bob' })),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'bob@example.com' }), t.Null()]),
    ),
    enhancedKycCompleted: t.Optional(t.Boolean()),
    gracePeriodEndDate: t.ReadonlyOptional(
      t.Union([t.Date({ example: '2019-01-20', readOnly: true }), t.Null()]),
    ),
    individual: t.Optional(IndividualV4Schema),
    kycCompletedTimestamp: t.Optional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00' }), t.Null()]),
    ),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    marketingOptInDecision: t.Optional(t.Boolean()),
    marketingOptInTimestamp: t.Optional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00' }), t.Null()]),
    ),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    pausePayment: t.Optional(t.Boolean()),
    pausePaymentTimestamp: t.Optional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00' }), t.Null()]),
    ),
    payeeId: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9', readOnly: true }),
    ),
    payeeType: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
    payorRefs: t.ReadonlyOptional(
      t.Union([t.Array(PayeePayorRefV4Schema, { readOnly: true }), t.Null()]),
    ),
    watchlistOverrideComment: t.Optional(t.String({ example: 'watchlist override comment' })),
    watchlistOverrideExpiresAtTimestamp: t.Optional(
      t.Union([t.Date({ example: '2019-01-20T09:00:00Z' }), t.Null()]),
    ),
    watchlistStatus: t.Optional(
      t.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    watchlistStatusUpdatedTimestamp: t.ReadonlyOptional(
      t.Union([t.String({ example: '2019-01-20T09:00:00+00:00', readOnly: true }), t.Null()]),
    ),
  },
  {
    example: {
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
  },
)

export const PayeeTypeSchema = t.UnionEnum(['COMPANY', 'INDIVIDUAL'], {
  example: 'COMPANY',
  default: undefined,
})

export const PayeeType2Schema = t.String({
  description: 'Type of Payee. One of the following values: Individual, Company',
})

export const PayeeUserSelfUpdateRequestSchema = t.Object(
  {
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'foo@example.com',
          description: 'the email address of the user',
        }),
        t.Null(),
      ]),
    ),
    firstName: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128, example: 'John' }), t.Null()]),
    ),
    lastName: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128, example: 'Doe' }), t.Null()]),
    ),
    primaryContactNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555555',
          description: 'The main contact number for the user\n',
        }),
        t.Null(),
      ]),
    ),
    secondaryContactNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555550',
          description: 'The secondary contact number for the user\n',
        }),
        t.Null(),
      ]),
    ),
    smsNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555555',
          description: 'The phone number of a device that the user can receive sms messages on\n',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      email: 'foo@example.com',
      firstName: 'John',
      lastName: 'Doe',
      primaryContactNumber: '11235555555',
      secondaryContactNumber: '11235555550',
      smsNumber: '11235555555',
    },
    description:
      '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
  },
)

export const PaymentAuditCurrencySchema = t.String({
  minLength: 3,
  maxLength: 3,
  example: 'EUR',
  description: 'ISO-4217 3 character currency code',
})

export const PaymentAuditCurrencyV3Schema = t.String({
  minLength: 3,
  maxLength: 3,
  description: 'ISO 3 character currency code',
})

export const PaymentChannelRuleSchema = t.Object(
  {
    displayName: t.String({ example: 'Account Name', description: 'User friendly name' }),
    displayOrder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    element: t.String({
      example: 'accountName',
      description:
        '<p>the rule element</p>\n<p>will match a given element name for a payment channel configuration\n',
    }),
    maxLength: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'maximum length of the element data',
      }),
    ),
    minLength: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'mininum length of the element data',
      }),
    ),
    required: t.Boolean({ description: 'is this element required' }),
    validation: t.String({
      example: '^[0-9]{6,11}$',
      description: 'a regex to validate the element data',
    }),
  },
  {
    example: {
      displayName: 'Account Name',
      displayOrder: 0,
      element: 'accountName',
      maxLength: 50,
      minLength: 5,
      required: true,
      validation: '^[0-9]{6,11}$',
    },
    description:
      'Rules that will get applied when creating or updating a payment channel for the given country',
  },
)

export const PaymentChannelCountrySchema = t.Object(
  {
    isoCountryCode: t.String({ example: 'US', description: 'The ISO code for the country' }),
    rules: t.Array(PaymentChannelRuleSchema, { description: 'The rules for the given country' }),
  },
  {
    example: {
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
  },
)

export const PaymentChannelRulesResponseSchema = t.Object(
  { bank: t.Optional(t.Array(PaymentChannelCountrySchema)) },
  {
    example: {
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
  },
)

export const PaymentDeltaSchema = t.Object(
  {
    paymentAmount: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    paymentCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    paymentId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    payorPaymentId: t.Optional(t.Union([t.String(), t.Null()])),
    payoutId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    sourceAmount: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    sourceCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    example: {
      paymentAmount: 0,
      paymentCurrency: 'paymentCurrency',
      paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorPaymentId: 'payorPaymentId',
      payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      sourceAmount: 6,
      sourceCurrency: 'sourceCurrency',
      status: 'status',
    },
  },
)

export const PaymentDeltaResponseSchema = t.Object(
  {
    content: t.Optional(t.Array(PaymentDeltaSchema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payment Changes Response Object',
  },
)

export const PaymentDeltaV1Schema = t.Object(
  {
    paymentAmount: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    paymentCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    paymentId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    payorPaymentId: t.Optional(t.Union([t.String(), t.Null()])),
    payoutId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    sourceAmount: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    sourceCurrency: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    example: {
      paymentAmount: 0,
      paymentCurrency: 'paymentCurrency',
      paymentId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorPaymentId: 'payorPaymentId',
      payoutId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      sourceAmount: 6,
      sourceCurrency: 'sourceCurrency',
      status: 'status',
    },
  },
)

export const PaymentDeltaResponseV1Schema = t.Object(
  {
    content: t.Optional(t.Array(PaymentDeltaV1Schema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Payment Changes Response Object',
  },
)

export const PaymentRailsSchema = t.String({ description: 'The id of the payment rails' })

export const PayorAddressSchema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 100, example: 'Key West' }),
    country: t.String({ minLength: 2, maxLength: 50, example: 'US' }),
    countyOrProvince: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 100, example: 'FL' }), t.Null()]),
    ),
    line1: t.String({ minLength: 2, maxLength: 255, example: '500 Duval St' }),
    line2: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line3: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line4: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    zipOrPostcode: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 30, example: '33945' }), t.Null()]),
    ),
  },
  {
    example: {
      city: 'Key West',
      country: 'US',
      countyOrProvince: 'FL',
      line1: '500 Duval St',
      line2: 'line2',
      line3: 'line3',
      line4: 'line4',
      zipOrPostcode: '33945',
    },
  },
)

export const PayorAddressV2Schema = t.Object(
  {
    city: t.String({ minLength: 2, maxLength: 100, example: 'Key West' }),
    country: t.String({ minLength: 2, maxLength: 50, example: 'US' }),
    countyOrProvince: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 100, example: 'FL' }), t.Null()]),
    ),
    line1: t.String({ minLength: 2, maxLength: 255, example: '500 Duval St' }),
    line2: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line3: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    line4: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 255 }), t.Null()])),
    zipOrPostcode: t.Optional(
      t.Union([t.String({ minLength: 2, maxLength: 30, example: '33945' }), t.Null()]),
    ),
  },
  {
    example: {
      city: 'Key West',
      country: 'US',
      countyOrProvince: 'FL',
      line1: '500 Duval St',
      line2: 'line2',
      line3: 'line3',
      line4: 'line4',
      zipOrPostcode: '33945',
    },
  },
)

export const PayorAmlTransactionSchema = t.Object({
  credit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  creditCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
  dateFundingRequested: t.Optional(t.String()),
  debit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  debitCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
  fundingType: t.Optional(t.String()),
  fxApplied: t.Optional(t.Number({ format: 'double' })),
  payeeEmail: t.Optional(t.String({ format: 'email' })),
  payeeName: t.Optional(t.String()),
  payeeType: t.Optional(t.String()),
  paymentAmount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  paymentCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
  paymentMemo: t.Optional(t.String()),
  paymentRails: t.Optional(t.String()),
  paymentStatus: t.Optional(t.String()),
  payorPaymentId: t.Optional(t.String()),
  rejectReason: t.Optional(t.String()),
  remoteId: t.Optional(t.String({ description: 'Remote ID of the Payee, set by Payor' })),
  reportTransactionType: t.Optional(t.String()),
  returnCode: t.Optional(t.String()),
  returnDescription: t.Optional(t.String()),
  returnFee: t.Optional(t.String()),
  returnFeeCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
  returnFeeDescription: t.Optional(t.String()),
  sourceAccount: t.Optional(t.String()),
  transactionDate: t.Optional(t.Date()),
  transactionTime: t.Optional(t.String()),
})

export const PayorAmlTransactionV3Schema = t.Object(
  {
    credit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    creditCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
    dateFundingRequested: t.Optional(t.String()),
    debit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    debitCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
    fundingType: t.Optional(t.String()),
    fxApplied: t.Optional(t.Number({ format: 'double' })),
    payeeType: t.Optional(t.String()),
    paymentAmount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    paymentCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
    paymentMemo: t.Optional(t.String()),
    paymentRails: t.Optional(t.String()),
    paymentStatus: t.Optional(t.String()),
    payorPaymentId: t.Optional(t.String()),
    rejectReason: t.Optional(t.String()),
    remoteId: t.Optional(t.String({ description: 'Remote ID of the Payee, set by Payor' })),
    reportTransactionType: t.Optional(t.String()),
    returnCode: t.Optional(t.String()),
    returnDescription: t.Optional(t.String()),
    returnFee: t.Optional(t.String()),
    returnFeeCurrency: t.Optional(t.String({ description: 'ISO 4217 3 character currency code' })),
    returnFeeDescription: t.Optional(t.String()),
    sourceAccount: t.Optional(t.String()),
    transactionDate: t.Optional(t.Date()),
    transactionTime: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const PayorBrandingResponseSchema = t.Object(
  {
    collectiveAlias: t.Optional(
      t.Union([
        t.String({
          example: 'Contractors',
          description: 'How the payor has chosen to refer to payees',
        }),
        t.Null(),
      ]),
    ),
    dbaName: t.Optional(
      t.Union([
        t.String({
          example: 'Key West Imports',
          description: "The payor’s 'Doing Business As' name",
        }),
        t.Null(),
      ]),
    ),
    logoUrl: t.String({
      format: 'uri',
      example: 'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
      description:
        '<p>The URL to use for this payor’s logo</p>\n<p>This will be an immutable system-generated URL</p>\n',
    }),
    payorName: t.String({ example: 'Key West Imports, Inc', description: 'The name of the payor' }),
    supportContact: t.Optional(
      t.Union([
        t.String({
          example: 'support@example.com',
          description: 'The payor’s support contact address',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      collectiveAlias: 'Contractors',
      dbaName: 'Key West Imports',
      logoUrl: 'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
      payorName: 'Key West Imports, Inc',
      supportContact: 'support@example.com',
    },
  },
)

export const PayorCreateApiKeyRequestSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({
          minLength: 2,
          maxLength: 1024,
          example: 'Key for iOS mobile application',
          description: 'Description of the key.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      minLength: 2,
      maxLength: 100,
      example: 'iOS Key',
      description: 'A name for the key.',
    }),
    roles: t.Array(
      t.UnionEnum(['velo.payor.admin', 'velo.payor.support'], {
        description: 'Name of role',
        default: undefined,
      }),
      {
        minItems: 1,
        maxItems: 1,
        example: ['velo.payor.admin'],
        description:
          '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
      },
    ),
  },
  {
    example: {
      description: 'Key for iOS mobile application',
      name: 'iOS Key',
      roles: ['velo.payor.admin'],
    },
  },
)

export const PayorCreateApiKeyResponseSchema = t.Object(
  {
    apiKey: t.Optional(
      t.String({
        format: 'uuid',
        example: '385d4506-e7dd-446e-a092-5f30b98e7b26',
        description: 'API Key',
      }),
    ),
    apiSecret: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
        description: 'API Secret',
      }),
    ),
  },
  {
    example: {
      apiKey: '385d4506-e7dd-446e-a092-5f30b98e7b26',
      apiSecret: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
    },
  },
)

export const PayorCreateApplicationRequestSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.String({
          minLength: 2,
          maxLength: 1024,
          example: 'SAP Application integration',
          description: 'Description of the application.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      minLength: 2,
      maxLength: 100,
      example: 'SAP',
      description: 'The name of the application.',
    }),
  },
  { example: { description: 'SAP Application integration', name: 'SAP' } },
)

export const PayorEmailOptOutRequestSchema = t.Object(
  { reminderEmailsOptOut: t.Boolean() },
  { example: { reminderEmailsOptOut: true } },
)

export const PayorLinksResponseLinksSchema = t.Object(
  {
    fromPayorId: t.String({ format: 'uuid' }),
    linkId: t.String({ format: 'uuid' }),
    linkType: t.String({
      description: 'The type of the link. One of the following values: PARENT_OF',
    }),
    toPayorId: t.String({ format: 'uuid' }),
  },
  {
    example: {
      fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      linkType: 'linkType',
      toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const PayorLinksResponsePayorsSchema = t.Object(
  {
    kycState: t.Optional(
      t.String({
        description:
          'Current KYC state. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
      }),
    ),
    payorId: t.String({ format: 'uuid' }),
    payorName: t.String(),
    primaryContactEmail: t.Optional(t.String()),
  },
  {
    example: {
      kycState: 'kycState',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorName: 'payorName',
      primaryContactEmail: 'primaryContactEmail',
    },
  },
)

export const PayorLinksResponseSchema = t.Object(
  {
    links: t.Optional(t.Array(PayorLinksResponseLinksSchema)),
    payors: t.Optional(t.Array(PayorLinksResponsePayorsSchema)),
  },
  {
    example: {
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
    description: 'List Payor Links Response Object',
  },
)

export const PayorLogoRequestSchema = t.Object({ logo: t.Optional(t.File()) })

export const TransmissionTypesSchema = t.Object(
  {
    ACH: t.Boolean({ example: true, description: 'Whether the Payor is allowed to pay via ACH' }),
    SAME_DAY_ACH: t.Boolean({
      example: true,
      description: 'Whether the Payor is allowed to pay via same day ACH',
    }),
    WIRE: t.Boolean({ example: true, description: 'Whether the Payor is allowed to pay via wire' }),
  },
  { example: { ACH: true, SAME_DAY_ACH: true, WIRE: true } },
)

export const PayorV1Schema = t.Object(
  {
    address: t.Optional(PayorAddressSchema),
    allowsLanguageChoice: t.Optional(
      t.Boolean({ description: 'Whether or not the payor allows language choice in the UI.' }),
    ),
    collectiveAlias: t.Optional(
      t.String({ example: 'Payee', description: 'How the payor has chosen to refer to payees.' }),
    ),
    dbaName: t.Optional(
      t.String({ example: 'Some Biz', description: "The payor’s 'Doing Business As' name." }),
    ),
    fundingAccountAccountName: t.Optional(
      t.String({
        example: 'Example Corp BOA',
        description: 'The funding account name to be used for the payor.',
      }),
    ),
    fundingAccountAccountNumber: t.Optional(
      t.String({
        example: '1234567890123',
        description: 'The funding account number to be used for the payor.',
      }),
    ),
    fundingAccountRoutingNumber: t.Optional(
      t.String({
        example: '123456789',
        description: 'The funding account routing number to be used for the payor.',
      }),
    ),
    includesReports: t.Optional(t.Boolean()),
    kycState: t.ReadonlyOptional(
      t.String({
        example: 'PASSED_KYC',
        description:
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        readOnly: true,
      }),
    ),
    language: t.Optional(
      t.String({
        example: 'EN',
        description: 'The payor’s language preference. Must be one of [EN, FR].',
      }),
    ),
    manualLockout: t.Optional(
      t.Boolean({
        description: 'Whether or not the payor has been manually locked by the backoffice.',
      }),
    ),
    maxMasterPayorAdmins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    payeeGracePeriodDays: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The grace period for paying payees in days.',
        readOnly: true,
      }),
    ),
    payeeGracePeriodProcessingEnabled: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether grace period processing is enabled.', readOnly: true }),
    ),
    payorId: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
    payorName: t.String({ example: 'Example, Corp', description: 'The name of the payor.' }),
    primaryContactEmail: t.Optional(
      t.String({
        format: 'email',
        example: 'joe.buck@example.com',
        description: 'Primary contact email for the payor.',
      }),
    ),
    primaryContactName: t.Optional(
      t.String({ example: 'Joe Buck', description: 'Name of primary contact for the payor.' }),
    ),
    primaryContactPhone: t.Optional(
      t.String({
        example: '123-123-1234',
        description: 'Primary contact phone number for the payor.',
      }),
    ),
    reminderEmailsOptOut: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether or not the payor has opted-out of reminder emails being sent.',
        readOnly: true,
      }),
    ),
    supportContact: t.Optional(
      t.String({
        example: 'support@example.com',
        description: 'The payor’s support contact email address.',
      }),
    ),
    transmissionTypes: t.Optional(TransmissionTypesSchema),
  },
  {
    example: {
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
  },
)

export const TransmissionTypes2Schema = t.Object(
  {
    ACH: t.Boolean({ example: true, description: 'Whether the Payor is allowed to pay via ACH' }),
    SAME_DAY_ACH: t.Boolean({
      example: true,
      description: 'Whether the Payor is allowed to pay via same day ACH',
    }),
    WIRE: t.Boolean({ example: true, description: 'Whether the Payor is allowed to pay via wire' }),
  },
  { example: { ACH: true, SAME_DAY_ACH: true, WIRE: true } },
)

export const PayorV2Schema = t.Object(
  {
    address: t.Optional(PayorAddressV2Schema),
    allowsLanguageChoice: t.Optional(
      t.Boolean({ description: 'Whether or not the payor allows language choice in the UI.' }),
    ),
    collectiveAlias: t.Optional(
      t.String({ example: 'Payee', description: 'How the payor has chosen to refer to payees.' }),
    ),
    dbaName: t.Optional(
      t.String({ example: 'Some Biz', description: "The payor’s 'Doing Business As' name." }),
    ),
    includesReports: t.Optional(t.Boolean()),
    kycState: t.ReadonlyOptional(
      t.String({
        example: 'PASSED_KYC',
        description:
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        readOnly: true,
      }),
    ),
    language: t.Optional(
      t.String({
        example: 'EN',
        description: 'The payor’s language preference. Must be one of [EN, FR]',
      }),
    ),
    managingPayees: t.Optional(t.Boolean()),
    manualLockout: t.Optional(
      t.Boolean({
        description: 'Whether or not the payor has been manually locked by the backoffice.',
      }),
    ),
    maxMasterPayorAdmins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    openBankingEnabled: t.Optional(
      t.Boolean({ description: 'Is Open Banking supported for this payor' }),
    ),
    payeeGracePeriodDays: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The grace period for paying payees in days.',
        readOnly: true,
      }),
    ),
    payeeGracePeriodProcessingEnabled: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether grace period processing is enabled.', readOnly: true }),
    ),
    paymentRails: t.Optional(t.String({ description: 'The id of the payment rails' })),
    payorId: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    payorName: t.String({ example: 'Example, Corp', description: 'The name of the payor.' }),
    payorXid: t.Optional(
      t.String({
        example: 'ABC_201234',
        description:
          'A unique identifier that an external system uses to reference the payor in their system',
      }),
    ),
    primaryContactEmail: t.Optional(
      t.String({
        format: 'email',
        example: 'joe.buck@example.com',
        description: 'Primary contact email for the payor.',
      }),
    ),
    primaryContactName: t.Optional(
      t.String({ example: 'Joe Buck', description: 'Name of primary contact for the payor.' }),
    ),
    primaryContactPhone: t.Optional(
      t.String({
        example: '123-123-1234',
        description: 'Primary contact phone number for the payor.',
      }),
    ),
    provider: t.Optional(
      t.String({ description: 'The source of the payorXid, default is null which means Velo' }),
    ),
    reminderEmailsOptOut: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether or not the payor has opted-out of reminder emails being sent.',
        readOnly: true,
      }),
    ),
    remoteSystemIds: t.Optional(
      t.Array(t.String({ example: 'REMOTE_SYSTEM_ID' }), {
        description: 'The payor’s supported remote systems by id',
      }),
    ),
    supportContact: t.Optional(
      t.String({
        example: 'support@example.com',
        description: 'The payor’s support contact email address.',
      }),
    ),
    transmissionTypes: t.Optional(TransmissionTypes2Schema),
    usdTxnValueReportingThreshold: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1000000, description: 'USD in minor units' }),
    ),
    wuCustomerId: t.Optional(t.String()),
  },
  {
    example: {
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
  },
)

export const PayoutScheduleV3Schema = t.Object(
  {
    notificationsEnabled: t.Boolean(),
    scheduleStatus: t.String({
      example: 'SCHEDULED',
      description:
        'The current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
    }),
    scheduledAt: t.Date(),
    scheduledByPrincipalId: t.String({
      example: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
      description: 'ID of the user or application that scheduled the payout',
    }),
    scheduledFor: t.Date(),
  },
  {
    example: {
      notificationsEnabled: true,
      scheduleStatus: 'SCHEDULED',
      scheduledAt: '2000-01-23T04:56:07.000+00:00',
      scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
      scheduledFor: '2000-01-23T04:56:07.000+00:00',
    },
    description:
      'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
  },
)

export const PayoutStatusSchema = t.String({
  description:
    'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
})

export const PayoutStatusV3Schema = t.String({
  description:
    'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
})

export const SourceAccountV3Schema = t.Object(
  {
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    sourceAccountId: t.String({
      format: 'uuid',
      example: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
      description: 'The id of the payout',
    }),
    sourceAccountName: t.String({
      example: 'AccountName',
      description: 'The name of the source account as referencec in the payout',
    }),
    totalPayoutCost: t.Integer({
      maximum: 9007199254740991,
      example: 1000000,
      description:
        'The total amount (in mnor units) that will be debited from the source account for the payout',
    }),
  },
  {
    example: {
      currency: 'USD',
      sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
      sourceAccountName: 'AccountName',
      totalPayoutCost: 1000000,
    },
  },
)

export const QuoteFxSummaryV3Schema = t.Object(
  {
    creationTime: t.Date({
      example: '2022-10-30T09:45:09Z',
      description: 'Timestamp of when the quote was created',
    }),
    expiryTime: t.Optional(
      t.Date({
        example: '2022-10-30T09:50:09Z',
        description: 'The timestamp for when the quote will expire',
      }),
    ),
    fundingStatus: t.String({
      example: 'FUNDED',
      description:
        'Current status of the funding associated with this quote. One of the following values: UNFUNDED, INSTRUCTED, FUNDED',
    }),
    invertedRate: t.Optional(
      t.Number({
        format: 'float',
        example: 1.12,
        description: 'The inverse conversion rate (from paymnent currency to source currency)',
      }),
    ),
    paymentCurrency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    quoteId: t.String({
      format: 'uuid',
      example: 'af80d455-29dd-4e72-a000-495a9829a7d0',
      description: 'The id of the created quote',
    }),
    rate: t.Number({
      format: 'float',
      example: 0.89,
      description: 'The conversion rate (from the source currency to the payment currency)',
    }),
    sourceCurrency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    status: t.String({
      example: 'QUOTED',
      description:
        'Current status of the fx quote. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED, REJECTED',
    }),
    totalPaymentAmount: t.Integer({
      maximum: 9007199254740991,
      example: 890000,
      description: 'The amount (in minor units) that the payee will receive',
    }),
    totalSourceAmount: t.Integer({
      maximum: 9007199254740991,
      example: 1000000,
      description: 'The amount (in minor units) that will be paid from the source account',
    }),
  },
  {
    example: {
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
  },
)

export const RejectedPaymentV3Schema = t.Object(
  {
    amount: t.Integer({
      maximum: 9007199254740991,
      example: 10000,
      description: 'The amount of the payment in minor units',
    }),
    currencyType: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    lineNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 34,
        description:
          'If the payment was submitted in a csv payout then this will be the line number of the payment in the file',
      }),
    ),
    message: t.Optional(
      t.String({
        example: "Payment cannot be processed because of the Payee's OFAC or Compliance Status",
        description: 'A more general rejection message than the reason property',
      }),
    ),
    paymentMetadata: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 512,
        example: 'invoiceeId_123|abc001:12345|xyz002:4567',
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      }),
    ),
    payorPaymentId: t.String({
      minLength: 0,
      maxLength: 40,
      example: '123211321ABSD',
      description: 'A reference identifier for the payor for the given payee payment',
    }),
    reason: t.String({
      example: 'The payee has not been onboarded',
      description: 'The reason for the payment being rejected',
    }),
    reasonCode: t.Optional(
      t.String({ example: 'VE1012', description: 'The reason code as determined by Velo' }),
    ),
    remoteId: t.String({
      example: 'remoteIdVal123',
      description: 'The remoteId supplied by the payor that identifies the payee',
    }),
    remoteSystemId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        example: 'OB012',
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
      }),
    ),
    sourceAccountName: t.String({
      example: 'Chase Bank Account',
      description: 'The identifier of the source account to debit the payment from',
    }),
  },
  {
    example: {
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
  },
)

export const PayoutSummaryResponseV3Schema = t.Object(
  {
    acceptedPayments: t.Array(AcceptedPaymentV3Schema),
    accounts: t.Array(SourceAccountV3Schema),
    fxSummaries: t.Array(QuoteFxSummaryV3Schema),
    paymentsAccepted: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 9,
        description: 'The number of payments that were accepted in the payout',
      }),
    ),
    paymentsRejected: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of payments that were rejected in the payout',
      }),
    ),
    paymentsSubmitted: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of payments that were submitted in the payout',
      }),
    ),
    paymentsWithdrawn: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of payments that were withdrawn in the payout',
    }),
    payoutId: t.Optional(
      t.String({
        format: 'uuid',
        example: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
        description: 'The id of the payout',
      }),
    ),
    rejectedPayments: t.Array(RejectedPaymentV3Schema),
    schedule: t.Optional(PayoutScheduleV3Schema),
    status: t.Optional(
      t.String({
        example: 'COMPLETED',
        description:
          'The status of the payout (one of SUBMITTED, ACCEPTED, REJECTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, WITHDRAWN)',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PayoutTypeSchema = t.String({
  description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
})

export const PingResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    webhookId: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    example: {
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      webhookId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const PostInstructFxModeSchema = t.String({
  example: 'MANUAL',
  description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
})

export const PostInstructFxStatusSchema = t.String({
  example: 'INITIATED',
  description:
    'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
})

export const QueryBatchResponseV3Schema = t.Object(
  {
    failureCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 })),
    failures: t.Optional(t.Array(FailedSubmissionV3Schema)),
    pendingCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 })),
    status: t.Optional(
      t.String({ description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED' }),
    ),
  },
  {
    example: {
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
  },
)

export const QueryBatchResponseV4Schema = t.Object(
  {
    failureCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 })),
    failures: t.Optional(t.Array(FailedSubmissionV4Schema)),
    pendingCount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 })),
    status: t.Optional(
      t.String({ description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED' }),
    ),
  },
  {
    example: {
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
  },
)

export const QuoteResponseV3Schema = t.Object(
  { fxSummaries: t.Optional(t.Array(QuoteFxSummaryV3Schema)) },
  {
    example: {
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
  },
)

export const RegionV2Schema = t.Object(
  {
    abbreviation: t.Optional(t.String({ example: 'CA' })),
    name: t.Optional(t.String({ example: 'California' })),
  },
  { example: { abbreviation: 'CA', name: 'California' } },
)

export const RegisterSmsRequestSchema = t.Object(
  {
    smsNumber: t.String({
      pattern: '^\\+[1-9]\\d{1,14}$',
      example: '11235555555',
      description: 'The phone number of a device that the user can receive sms messages on\n',
    }),
  },
  { example: { smsNumber: '11235555555' } },
)

export const ResendTokenRequestSchema = t.Object(
  {
    tokenType: t.UnionEnum(['INVITE_MFA_USER', 'MFA_REGISTRATION'], {
      example: 'INVITE_MFA_USER',
      description: 'The type of the token to resend',
      default: undefined,
    }),
    verificationCode: t.Optional(
      t.Union([
        t.String({
          minLength: 6,
          maxLength: 6,
          example: '123456',
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        }),
        t.Null(),
      ]),
    ),
  },
  { example: { tokenType: 'INVITE_MFA_USER', verificationCode: '123456' } },
)

export const ResetPasswordRequestSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      example: 'foo@example.com',
      description: 'the email address of the user requesting the reset password',
    }),
  },
  { example: { email: 'foo@example.com' } },
)

export const RoleUpdateRequestSchema = t.Object(
  {
    roles: t.Array(t.String(), {
      example: ['payor.admin'],
      description:
        '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
    }),
    verificationCode: t.Optional(
      t.Union([
        t.String({
          minLength: 6,
          maxLength: 6,
          example: '123456',
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        }),
        t.Null(),
      ]),
    ),
  },
  { example: { roles: ['payor.admin'], verificationCode: '123456' } },
)

export const SchedulePayoutRequestV3Schema = t.Object(
  {
    notificationsEnabled: t.Boolean({
      description:
        'Flag to indicate whether to receive notifications when scheduled payout is processed',
    }),
    scheduledFor: t.Date({
      example: '2025-01-01T10:00:00Z',
      description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
    }),
  },
  { example: { notificationsEnabled: true, scheduledFor: '2025-01-01T10:00:00Z' } },
)

export const ScheduleStatusSchema = t.String({
  example: 'SCHEDULED',
  description:
    'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
})

export const SelfMFATypeUnregisterRequestSchema = t.Object(
  {
    mfaType: t.UnionEnum(['SMS', 'YUBIKEY', 'TOTP'], {
      example: 'TOTP',
      description: 'The type of the MFA device',
      default: undefined,
    }),
  },
  { example: { mfaType: 'TOTP' } },
)

export const SelfUpdatePasswordRequestSchema = t.Object(
  {
    newPassword: t.String({
      minLength: 8,
      maxLength: 128,
      example: 'My_new_password',
      description: 'The new password',
    }),
    oldPassword: t.String({
      minLength: 8,
      maxLength: 128,
      example: 'My_current_password',
      description: "The user's current password",
    }),
  },
  { example: { newPassword: 'My_new_password', oldPassword: 'My_current_password' } },
)

export const SetNotificationsRequestSchema = t.Object(
  {
    minimumBalance: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9999999999,
      description: 'Amount to set as minimum balance in minor units',
    }),
  },
  { example: { minimumBalance: 800828190 } },
)

export const SetNotificationsRequest2Schema = t.Object({
  minimumBalance: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9999999999,
    example: 10000000,
    description: 'Amount to set as minimum balance for notifications in minor units',
  }),
})

export const SourceAccountTypeV3Schema = t.String({
  description: 'Type of source account. One of the following values: FBO,PRIVATE,WUBS_DECOUPLED',
})

export const SupportedCountrySchema = t.Object(
  {
    currencies: t.Optional(t.Array(IsoCurrencySchema)),
    isoCountryCode: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
  },
  { example: { currencies: ['USD', 'USD'], isoCountryCode: 'US' } },
)

export const SupportedCountriesResponseSchema = t.Object(
  { countries: t.Optional(t.Array(SupportedCountrySchema)) },
  {
    example: {
      countries: [
        { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
        { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
      ],
    },
  },
)

export const SupportedCountryV2Schema = t.Object(
  {
    currencies: t.Optional(t.Array(IsoCurrencySchema)),
    isoCountryCode: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        minLength: 2,
        maxLength: 2,
        example: 'US',
        title: 'ISO 3166 2 Character Country Code',
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    regions: t.Optional(t.Array(RegionV2Schema)),
  },
  {
    example: {
      currencies: ['USD', 'USD'],
      isoCountryCode: 'US',
      regions: [
        { abbreviation: 'CA', name: 'California' },
        { abbreviation: 'CA', name: 'California' },
      ],
    },
  },
)

export const SupportedCountriesResponseV2Schema = t.Object(
  { countries: t.Optional(t.Array(SupportedCountryV2Schema)) },
  {
    example: {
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
  },
)

export const SupportedCurrencyV2Schema = t.Object(
  {
    currency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3}$',
        minLength: 3,
        maxLength: 3,
        example: 'USD',
        title: 'ISO Currency Code',
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      }),
    ),
    maxPaymentAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100000,
        description: 'The max amount allowed in this currency',
      }),
    ),
  },
  { example: { currency: 'USD', maxPaymentAmount: 100000 } },
)

export const SupportedCurrencyResponseV2Schema = t.Object(
  { currencies: t.Optional(t.Array(SupportedCurrencyV2Schema)) },
  {
    example: {
      currencies: [
        { currency: 'USD', maxPaymentAmount: 100000 },
        { currency: 'USD', maxPaymentAmount: 100000 },
      ],
    },
  },
)

export const SupportedLanguageSchema = t.String({
  example: 'en-US',
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
})

export const TransferRequestV2Schema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to transfer, in minor units',
    }),
    currency: t.String({ minLength: 3, maxLength: 3, example: 'USD' }),
    toSourceAccountId: t.String({
      format: 'uuid',
      description: "The 'to' source account id, which will be credited",
    }),
  },
  {
    example: {
      amount: 800828191,
      currency: 'USD',
      toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const TransferRequestV3Schema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9999999999,
      description: 'Amount to transfer, in minor units',
    }),
    currency: t.String({
      pattern: '^[A-Z]{3}$',
      minLength: 3,
      maxLength: 3,
      example: 'USD',
      title: 'ISO Currency Code',
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    }),
    toSourceAccountId: t.String({
      format: 'uuid',
      description: "The 'to' source account id, which will be credited",
    }),
  },
  {
    example: {
      amount: 800828191,
      currency: 'USD',
      toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  },
)

export const UnregisterMFARequestSchema = t.Object(
  {
    mfaType: t.UnionEnum(['YUBIKEY', 'TOTP'], {
      example: 'TOTP',
      description: 'The type of the MFA device',
      default: undefined,
    }),
    verificationCode: t.Optional(
      t.Union([
        t.String({
          minLength: 6,
          maxLength: 6,
          example: '123456',
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        }),
        t.Null(),
      ]),
    ),
  },
  { example: { mfaType: 'TOTP', verificationCode: '123456' } },
)

export const UpdatePayeeDetailsRequestV3Schema = t.Object(
  {
    address: t.Optional(PayeeAddressV3Schema),
    challenge: t.Optional(ChallengeV3Schema),
    company: t.Optional(CompanyV3Schema),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'bob@example.com' }), t.Null()]),
    ),
    individual: t.Optional(IndividualV3Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    payeeType: t.Optional(PayeeTypeEnumSchema),
  },
  {
    example: {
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
  },
)

export const UpdatePayeeDetailsRequestV4Schema = t.Object(
  {
    address: t.Optional(PayeeAddressV4Schema),
    challenge: t.Optional(ChallengeV4Schema),
    company: t.Optional(CompanyV4Schema),
    contactSmsNumber: t.Optional(
      t.String({
        pattern: '^\\+[1-9]\\d{1,14}$',
        example: '11235555555',
        description:
          'The phone number of a device that the payee wishes to receive sms messages on\n',
      }),
    ),
    email: t.Optional(
      t.Union([t.String({ format: 'email', example: 'bob@example.com' }), t.Null()]),
    ),
    individual: t.Optional(IndividualV4Schema),
    language: t.Optional(
      t.String({
        example: 'en-US',
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      }),
    ),
    payeeType: t.Optional(PayeeTypeEnumSchema),
  },
  {
    example: {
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
  },
)

export const UpdateRemoteIdRequestV3Schema = t.Object(
  {
    payorId: t.String({ format: 'uuid', example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }),
    remoteId: t.String({ minLength: 1, maxLength: 100, example: 'remoteId123' }),
  },
  { example: { payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' } },
)

export const UpdateRemoteIdRequestV4Schema = t.Object(
  {
    payorId: t.String({ format: 'uuid', example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }),
    remoteId: t.String({ minLength: 1, maxLength: 100, example: 'remoteId123' }),
  },
  { example: { payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' } },
)

export const UpdateWebhookRequestSchema = t.Object(
  {
    authorizationHeader: t.Optional(
      t.Union([
        t.String({
          pattern: '.*',
          minLength: 4,
          maxLength: 1000,
          description: 'the authorization header to include with the notification.',
        }),
        t.Null(),
      ]),
    ),
    categories: t.Optional(
      t.Union([
        t.Array(CategorySchema, { description: 'The notification categories to enable.' }),
        t.Null(),
      ]),
    ),
    enabled: t.Optional(t.Boolean({ description: 'whether the webhook is enabled.' })),
    webhookUrl: t.Optional(
      t.String({ minLength: 6, maxLength: 2000, description: 'the webhook URL to use.' }),
    ),
  },
  {
    example: {
      authorizationHeader: 'authorizationHeader',
      categories: [null, null],
      enabled: true,
      webhookUrl: 'webhookUrl',
    },
  },
)

export const UserDetailsUpdateRequestSchema = t.Object(
  {
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'foo@example.com',
          description: 'the email address of the user',
        }),
        t.Null(),
      ]),
    ),
    firstName: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128, example: 'John' }), t.Null()]),
    ),
    lastName: t.Optional(
      t.Union([t.String({ minLength: 1, maxLength: 128, example: 'Doe' }), t.Null()]),
    ),
    mfaType: t.Optional(MFATypeSchema),
    primaryContactNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555555',
          description: 'The main contact number for the user\n',
        }),
        t.Null(),
      ]),
    ),
    secondaryContactNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555550',
          description: 'The secondary contact number for the user\n',
        }),
        t.Null(),
      ]),
    ),
    smsNumber: t.Optional(
      t.Union([
        t.String({
          pattern: '^\\+[1-9]\\d{1,14}$',
          example: '11235555555',
          description: 'The phone number of a device that the user can receive sms messages on\n',
        }),
        t.Null(),
      ]),
    ),
    verificationCode: t.Optional(
      t.Union([
        t.String({
          minLength: 6,
          maxLength: 6,
          example: '123456',
          description:
            "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      email: 'foo@example.com',
      firstName: 'John',
      lastName: 'Doe',
      mfaType: 'TOTP',
      primaryContactNumber: '11235555555',
      secondaryContactNumber: '11235555550',
      smsNumber: '11235555555',
      verificationCode: '123456',
    },
    description:
      '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
  },
)

export const UserStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'PENDING'], {
  example: 'ENABLED',
  description:
    'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
  default: undefined,
})

export const UserTypeSchema = t.UnionEnum(['BACKOFFICE', 'PAYOR', 'PAYEE'], {
  example: 'PAYOR',
  default: undefined,
})

export const ValidatePasswordResponseSchema = t.Object(
  {
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 4,
        example: 2,
        description:
          'More secure passwords are given a higher score. <P>\nFor a password to be acceptable for use in Velo, it must score at least 3\n',
      }),
    ),
    suggestions: t.Optional(
      t.Array(
        t.String({
          example: '[password has been used before]',
          description:
            'Any suggested changes to password text which would make the password more secure\n',
        }),
      ),
    ),
    valid: t.Optional(t.Boolean({ description: 'if true then the password can be accepted' })),
    warning: t.Optional(
      t.String({
        example: 'Historic Password',
        description: 'Any warning message as a reason for the given score.',
      }),
    ),
  },
  {
    example: {
      score: 2,
      suggestions: ['[password has been used before]', '[password has been used before]'],
      valid: true,
      warning: 'Historic Password',
    },
  },
)

export const VerificationCodeSchema = t.Union([
  t.String({
    minLength: 6,
    maxLength: 6,
    example: '123456',
    description:
      "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
  }),
  t.Null(),
])

export const WatchlistStatusV3Schema = t.String({
  description:
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
})

export const WatchlistStatusV4Schema = t.String({
  description:
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
})

export const WebhookResponseSchema = t.Object(
  {
    authorizationHeader: t.Optional(t.String()),
    categories: t.Optional(t.Array(CategorySchema)),
    enabled: t.Optional(t.Boolean()),
    id: t.Optional(t.String({ format: 'uuid' })),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    webhookUrl: t.Optional(t.String()),
  },
  {
    example: {
      authorizationHeader: 'authorizationHeader',
      categories: [null, null],
      enabled: true,
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      webhookUrl: 'webhookUrl',
    },
  },
)

export const WebhooksResponseSchema = t.Object(
  {
    content: t.Optional(t.Array(WebhookResponseSchema)),
    links: t.Optional(t.Array(PagedPayeeResponseV3LinksSchema)),
    page: t.Optional(PagedPayeeInvitationStatusResponseV3PageSchema),
  },
  {
    example: {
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
    description: 'List Webhooks Object',
  },
)

export const WithdrawPaymentRequestSchema = t.Object(
  {
    reason: t.String({
      minLength: 2,
      maxLength: 256,
      example: 'Payment submitted in error',
      description: 'Reason for withdrawal',
    }),
  },
  { example: { reason: 'Payment submitted in error' } },
)

export const InlineResponse400Schema = t.Object({
  correlationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
      t.Null(),
    ]),
  ),
  errors: t.Optional(
    t.Union([t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }), t.Null()]),
  ),
  httpStatusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 400,
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
    }),
  ),
})

export const InlineResponse401Schema = t.Object({
  correlationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
      t.Null(),
    ]),
  ),
  errors: t.Optional(
    t.Union([t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }), t.Null()]),
  ),
  httpStatusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 401,
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
    }),
  ),
})

export const InlineResponse403Schema = t.Object({
  correlationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
      t.Null(),
    ]),
  ),
  errors: t.Optional(
    t.Union([t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }), t.Null()]),
  ),
  httpStatusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 403,
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
    }),
  ),
})

export const InlineResponse404Schema = t.Object({
  correlationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
      t.Null(),
    ]),
  ),
  errors: t.Optional(
    t.Union([t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }), t.Null()]),
  ),
  httpStatusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 404,
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
    }),
  ),
})

export const InlineResponse409Schema = t.Object({
  correlationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
      t.Null(),
    ]),
  ),
  errors: t.Optional(
    t.Union([t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }), t.Null()]),
  ),
  httpStatusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 409,
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
    }),
  ),
})

export const InlineResponse412Schema = t.Object({
  correlationId: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: 'ee53e01d-c078-43fd-abd4-47e92f4a06cf',
        description: 'a unique identifier to track a request or related sequence of requests',
      }),
      t.Null(),
    ]),
  ),
  errors: t.Optional(
    t.Union([t.Array(ErrorSchema, { minItems: 1, description: 'one or more errors' }), t.Null()]),
  ),
  httpStatusCode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 412,
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
    }),
  ),
})
