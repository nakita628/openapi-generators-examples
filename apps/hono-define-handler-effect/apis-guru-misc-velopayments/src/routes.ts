import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AcceptedPaymentV3Schema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount of the payment in minor units',
    jsonSchemaExamples: [10000],
  }),
  currencyType: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  paymentMemo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      jsonSchemaExamples: ['INV00112'],
    }),
  ),
  paymentMetadata: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      jsonSchemaExamples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
    }),
  ),
  payorPaymentId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description: 'A reference identifier for the payor for the given payee payment',
    jsonSchemaExamples: ['123211321ABSD'],
  }),
  railsId: Schema.String.annotate({
    description: 'Indicates the 3rd party system involved in making this payment',
    jsonSchemaExamples: ['SVB'],
  }),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Your identifier for the payee',
    jsonSchemaExamples: ['remoteId1234'],
  }),
  remoteSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: '<p>The identifier for the remote payments system if not Velo</p>\n',
      jsonSchemaExamples: ['OB012'],
    }),
  ),
  sourceAccountName: Schema.String.annotate({
    description: 'The identifier of the source account to debit the payment from',
    jsonSchemaExamples: ['Chase Bank Account'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type AcceptedPaymentV3 = Schema.Schema.Type<typeof AcceptedPaymentV3Schema>

export const MFATypeSchema = Schema.NullOr(Schema.Literals(['SMS', 'YUBIKEY', 'TOTP'])).annotate({
  description: 'The type of the MFA device',
  jsonSchemaExamples: ['TOTP'],
})

export type MFAType = Schema.Schema.Type<typeof MFATypeSchema>

export const MFADetailsSchema = Schema.Struct({
  mfa_type: Schema.optionalKey(MFATypeSchema),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'true if the user has used the MFA device for login',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ mfa_type: 'TOTP', verified: true }] })

export type MFADetails = Schema.Schema.Type<typeof MFADetailsSchema>

export const UserType2Schema = Schema.Literals(['BACKOFFICE', 'PAYOR', 'PAYEE']).annotate({
  jsonSchemaExamples: ['PAYOR'],
})

export type UserType2 = Schema.Schema.Type<typeof UserType2Schema>

export const UserInfoSchema = Schema.Struct({
  mfa_details: Schema.optionalKey(MFADetailsSchema),
  userType: Schema.optionalKey(UserType2Schema),
  user_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'the id of the user',
      jsonSchemaExamples: ['39976ee5-dc4c-4b21-a966-a04fa71ef9e1'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      mfa_details: { mfa_type: 'TOTP', verified: true },
      userType: 'PAYOR',
      user_id: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
    },
  ],
})

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const AccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bearer token used in headers to access secure endpoints\n',
      jsonSchemaExamples: ['9b58410b-e1b7-4f90-bebb-7e09c5427020'],
    }),
  ),
  entityIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If the user is a payee then the payeeId<P>\nIf the user is a payor then the payorId\n',
      jsonSchemaExamples: [['ed89eaa0-4450-4916-a4ff-62a328d60bd6']],
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The lifetime in seconds of the access token',
      jsonSchemaExamples: [1800],
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'can be used to obtain a new access token',
      jsonSchemaExamples: ['c3d0f771-0997-4814-84e3-09690208545a'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the scope of the access token',
      jsonSchemaExamples: ['https://api.velopayments.com/scopes/auth/users'],
    }),
  ),
  token_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('bearer'))).annotate({
    description: 'the type of the token',
    jsonSchemaExamples: ['bearer'],
  }),
  user_info: Schema.optionalKey(UserInfoSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type AccessTokenResponse = Schema.Schema.Type<typeof AccessTokenResponseSchema>

export const AccessTokenValidationRequestSchema = Schema.Struct({
  otp: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'an OTP either sent via sms or generated by a registered MFA device',
    jsonSchemaExamples: ['123456'],
  }),
}).annotate({ jsonSchemaExamples: [{ otp: '123456' }] })

export type AccessTokenValidationRequest = Schema.Schema.Type<
  typeof AccessTokenValidationRequestSchema
>

export const AllocationTypeSchema = Schema.String.annotate({
  description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
})

export type AllocationType = Schema.Schema.Type<typeof AllocationTypeSchema>

export const AuthResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    jsonSchemaExamples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'],
  }),
  entityIds: Schema.optionalKey(Schema.Array(Schema.String)),
  expires_in: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1799] })),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] }),
  ),
  scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example_scope'] })),
  token_type: Schema.String.annotate({ jsonSchemaExamples: ['bearer'] }),
}).annotate({
  jsonSchemaExamples: [
    {
      access_token: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk',
      entityIds: ['entityIds', 'entityIds'],
      expires_in: 1799,
      refresh_token: 'IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk',
      scope: 'example_scope',
      token_type: 'bearer',
    },
  ],
})

export type AuthResponse = Schema.Schema.Type<typeof AuthResponseSchema>

export const AutoTopUpConfigV2Schema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description:
      'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
    jsonSchemaExamples: [true],
  }),
  minBalance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
      jsonSchemaExamples: [10000],
    }),
  ),
  targetBalance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
      jsonSchemaExamples: [300000],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ enabled: true, minBalance: 10000, targetBalance: 300000 }] })

export type AutoTopUpConfigV2 = Schema.Schema.Type<typeof AutoTopUpConfigV2Schema>

export const AutoTopUpConfigV3Schema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description:
      'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
    jsonSchemaExamples: [true],
  }),
  fundingAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Id of funding account from which to pull funds when auto top-up is triggered.  Note - if this is not set then auto top-up is effectively disabled.',
      jsonSchemaExamples: ['640ab1bd-8a6a-4603-a83a-1edbc3ed5689'],
    }),
  ),
  minBalance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
      jsonSchemaExamples: [10000],
    }),
  ),
  targetBalance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
      jsonSchemaExamples: [300000],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      enabled: true,
      fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
      minBalance: 10000,
      targetBalance: 300000,
    },
  ],
})

export type AutoTopUpConfigV3 = Schema.Schema.Type<typeof AutoTopUpConfigV3Schema>

export const CategorySchema = Schema.Literals(['payment', 'payee', 'debit']).annotate({
  description: 'The notification category.  One of "payment", "payee", "debit".',
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ChallengeV3Schema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['challenge description'] }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['challenge test'] }),
}).annotate({
  jsonSchemaExamples: [{ description: 'challenge description', value: 'challenge test' }],
})

export type ChallengeV3 = Schema.Schema.Type<typeof ChallengeV3Schema>

export const ChallengeV4Schema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['challenge description'] }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({
    description: 'The value that the user will be asked to verify when they onboard',
    jsonSchemaExamples: ['11984567'],
  }),
}).annotate({
  description:
    '<p>Used to override the default challenge presented to the payee when they onboard</p>\n<p>Not used after the payee has onboarded</p>\n',
  jsonSchemaExamples: [{ description: 'challenge description', value: '11984567' }],
})

export type ChallengeV4 = Schema.Schema.Type<typeof ChallengeV4Schema>

export const CompanyV3Schema = Schema.NullOr(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC Group Plc'] }),
    operatingName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ jsonSchemaExamples: ['ABC Co'] }),
    ),
    taxId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 6, {
            expected: 'a string of at least 6 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ),
      ).annotate({
        description: 'Company Tax Id must be between 6 and 30 characters long',
        jsonSchemaExamples: ['123123123'],
      }),
    ),
  }),
).annotate({
  jsonSchemaExamples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }],
})

export type CompanyV3 = Schema.Schema.Type<typeof CompanyV3Schema>

export const CompanyV4Schema = Schema.NullOr(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC Group Plc'] }),
    operatingName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).annotate({ jsonSchemaExamples: ['ABC Co'] }),
    ),
    taxId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 6, {
            expected: 'a string of at least 6 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 30, {
            expected: 'a string of at most 30 characters',
          }),
        ),
      ).annotate({
        description: 'Company Tax Id must be between 6 and 30 characters long',
        jsonSchemaExamples: ['123123123'],
      }),
    ),
  }),
).annotate({
  jsonSchemaExamples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }],
})

export type CompanyV4 = Schema.Schema.Type<typeof CompanyV4Schema>

export const CreateFundingAccountRequestV2Schema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({ description: 'Required if type is either FBO or PRIVATE' }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({ description: 'Required if type is either FBO or PRIVATE' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description: 'ISO 4217 currency code, Required if type is either WUBS_DECOUPLED or PRIVATE',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  payorId: Schema.String.check(Schema.isUUID()),
  routingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 9, {
        expected: 'a string of at most 9 characters',
      }),
    ).annotate({ description: 'Required if type is either FBO or PRIVATE' }),
  ),
  type: Schema.Literals(['FBO', 'WUBS_DECOUPLED', 'PRIVATE']),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreateFundingAccountRequestV2 = Schema.Schema.Type<
  typeof CreateFundingAccountRequestV2Schema
>

export const CreateIndividualV3NameSchema = Schema.Struct({
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Bob'] }),
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Smith'] }),
  otherNames: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['H'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Mr'] }),
  ),
}).annotate({
  jsonSchemaExamples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }],
})

export type CreateIndividualV3Name = Schema.Schema.Type<typeof CreateIndividualV3NameSchema>

export const CreateIndividualV3Schema = Schema.Struct({
  dateOfBirth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Must not be date in future. Example - 1970-05-20',
    jsonSchemaExamples: ['1970-05-20'],
  }),
  name: CreateIndividualV3NameSchema,
  nationalIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['SA211123K'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      dateOfBirth: '1970-05-20T00:00:00.000+0000',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
      nationalIdentification: 'SA211123K',
    },
  ],
})

export type CreateIndividualV3 = Schema.Schema.Type<typeof CreateIndividualV3Schema>

export const CreateIndividualV4Schema = Schema.Struct({
  dateOfBirth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Must not be date in future. Example - 1970-05-20',
    jsonSchemaExamples: ['1970-05-20'],
  }),
  name: CreateIndividualV3NameSchema,
  nationalIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['SA211123K'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      dateOfBirth: '1970-05-20T00:00:00.000+0000',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
      nationalIdentification: 'SA211123K',
    },
  ],
})

export type CreateIndividualV4 = Schema.Schema.Type<typeof CreateIndividualV4Schema>

export const CreatePayeeAddressV3Schema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  country: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({ description: '2 letter ISO 3166-1 country code', jsonSchemaExamples: ['US'] }),
  countyOrProvince: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  line3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  line4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  zipOrPostcode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['33945'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeeAddressV3 = Schema.Schema.Type<typeof CreatePayeeAddressV3Schema>

export const CreatePayeeAddressV4Schema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  country: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['US'],
  }),
  countyOrProvince: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  line3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  line4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  zipOrPostcode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['33945'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeeAddressV4 = Schema.Schema.Type<typeof CreatePayeeAddressV4Schema>

export const CreatePaymentChannelV3Schema = Schema.Struct({
  accountName: Schema.String.annotate({ jsonSchemaExamples: ['My account'] }),
  accountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXXX5678'],
    }),
  ),
  countryCode: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['US'],
  }),
  currency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  iban: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 15, {
        expected: 'a string of at least 15 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      jsonSchemaExamples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
    }),
  ),
  paymentChannelName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Payment Channel'] }),
  ),
  routingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXX6789'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePaymentChannelV3 = Schema.Schema.Type<typeof CreatePaymentChannelV3Schema>

export const PayableIssueV3Schema = Schema.Struct({
  code: Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['payee-disabled'] }),
}).annotate({
  description: 'payable issues for the payee and payor combination',
  jsonSchemaExamples: [{ code: '3', message: 'payee-disabled' }],
})

export type PayableIssueV3 = Schema.Schema.Type<typeof PayableIssueV3Schema>

export const PayeePayorRefV3Schema = Schema.Struct({
  invitationStatus: Schema.optionalKey(Schema.String),
  invitationStatusTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp when the invitation status is updated',
      jsonSchemaExamples: ['2019-01-20T09:00:00Z'],
    }),
  ),
  payableIssues: Schema.optionalKey(
    Schema.Array(PayableIssueV3Schema).annotate({
      description:
        'Indicates any conditions which prevent the payee from being payable for this payor',
    }),
  ),
  payableStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the payee is payable for this payor' }),
  ),
  paymentChannelId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'],
    }),
  ),
  payorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'],
    }),
  ),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['uniqueIdForRemoteEntity'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeePayorRefV3 = Schema.Schema.Type<typeof PayeePayorRefV3Schema>

export const CreatePayeeV3Schema = Schema.Struct({
  address: CreatePayeeAddressV3Schema,
  challenge: Schema.optionalKey(ChallengeV3Schema),
  company: Schema.optionalKey(CompanyV3Schema),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  individual: Schema.optionalKey(CreateIndividualV3Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  paymentChannel: Schema.optionalKey(CreatePaymentChannelV3Schema),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV3Schema)).annotate({ readOnly: true }),
  ),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Remote ID'] }),
  type: Schema.String.annotate({
    description: 'Type of Payee. One of the following values: Individual, Company',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeeV3 = Schema.Schema.Type<typeof CreatePayeeV3Schema>

export const CreatePaymentChannelV4Schema = Schema.Struct({
  accountName: Schema.String.annotate({ jsonSchemaExamples: ['My account'] }),
  accountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXXX5678'],
    }),
  ),
  countryCode: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['US'],
  }),
  currency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  iban: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 15, {
        expected: 'a string of at least 15 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      jsonSchemaExamples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
    }),
  ),
  paymentChannelName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Payment Channel'] }),
  ),
  routingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXX6789'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePaymentChannelV4 = Schema.Schema.Type<typeof CreatePaymentChannelV4Schema>

export const PayeeTypeEnumSchema = Schema.Literals(['Individual', 'Company']).annotate({
  description: 'The type of the payee',
})

export type PayeeTypeEnum = Schema.Schema.Type<typeof PayeeTypeEnumSchema>

export const CreatePayeeV4Schema = Schema.Struct({
  address: CreatePayeeAddressV4Schema,
  challenge: Schema.optionalKey(ChallengeV4Schema),
  company: Schema.optionalKey(CompanyV4Schema),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  individual: Schema.optionalKey(CreateIndividualV4Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  paymentChannel: Schema.optionalKey(CreatePaymentChannelV4Schema),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Remote ID'] }),
  type: PayeeTypeEnumSchema,
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeeV4 = Schema.Schema.Type<typeof CreatePayeeV4Schema>

export const CreatePayeesCSVRequestV3Schema = Schema.Struct({
  addressCity: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  addressCountry: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['US'],
  }),
  addressCountyOrProvince: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  addressLine1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  addressLine2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  addressLine3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  addressLine4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  addressZipOrPostcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['33945'] }),
  challengeDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['challenge description'] }),
  ),
  challengeValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['challenge value'] }),
  ),
  companyEIN: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['123456789'] }),
  ),
  companyName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC Ltd'] }),
  ),
  companyOperatingName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC'] }),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  individualDateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Must not be date in future. Example - 1970-05-20',
      jsonSchemaExamples: ['1985-01-01'],
    }),
  ),
  individualFirstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  individualLastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Smith'] }),
  ),
  individualNationalIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['AB123456C'] }),
  ),
  individualOtherNames: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Bob'] }),
  ),
  individualTitle: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Mr'] }),
  ),
  payeeLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  paymentChannelAccountName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Account'] }),
  ),
  paymentChannelAccountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXXX5678'],
    }),
  ),
  paymentChannelCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  paymentChannelCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['USD'] }),
  ),
  paymentChannelIban: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 15, {
        expected: 'a string of at least 15 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      jsonSchemaExamples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
    }),
  ),
  paymentChannelRoutingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXX6789'],
    }),
  ),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['remoteId123'] }),
  type: PayeeTypeEnumSchema,
})

export type CreatePayeesCSVRequestV3 = Schema.Schema.Type<typeof CreatePayeesCSVRequestV3Schema>

export const CreatePayeesCSVRequestV4Schema = Schema.Struct({
  addressCity: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  addressCountry: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['US'],
  }),
  addressCountyOrProvince: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  addressLine1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  addressLine2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  addressLine3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  addressLine4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  addressZipOrPostcode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['33945'] }),
  challengeDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['challenge description'] }),
  ),
  challengeValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['challenge value'] }),
  ),
  companyEIN: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['123456789'] }),
  ),
  companyName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC Ltd'] }),
  ),
  companyOperatingName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC'] }),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  individualDateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Must not be date in future. Example - 1970-05-20',
      jsonSchemaExamples: ['1985-01-01'],
    }),
  ),
  individualFirstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  individualLastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Smith'] }),
  ),
  individualNationalIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['AB123456C'] }),
  ),
  individualOtherNames: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Bob'] }),
  ),
  individualTitle: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Mr'] }),
  ),
  payeeLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  paymentChannelAccountName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Account'] }),
  ),
  paymentChannelAccountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXXX5678'],
    }),
  ),
  paymentChannelCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  paymentChannelCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['USD'] }),
  ),
  paymentChannelIban: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 15, {
        expected: 'a string of at least 15 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      jsonSchemaExamples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
    }),
  ),
  paymentChannelRoutingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description: 'Either routing number and account number or only iban must be set',
      jsonSchemaExamples: ['XXXXX6789'],
    }),
  ),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['remoteId123'] }),
  type: PayeeTypeEnumSchema,
})

export type CreatePayeesCSVRequestV4 = Schema.Schema.Type<typeof CreatePayeesCSVRequestV4Schema>

export const CreatePayeesCSVResponseV3RejectedCsvRowsSchema = Schema.Struct({
  lineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rejected message 1'] }),
  ),
  rejectedContent: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['unable,to,process,csv,line'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { lineNumber: 3, message: 'rejected message 1', rejectedContent: 'unable,to,process,csv,line' },
  ],
})

export type CreatePayeesCSVResponseV3RejectedCsvRows = Schema.Schema.Type<
  typeof CreatePayeesCSVResponseV3RejectedCsvRowsSchema
>

export const CreatePayeesCSVResponseV3Schema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'],
    }),
  ),
  rejectedCsvRows: Schema.optionalKey(Schema.Array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeesCSVResponseV3 = Schema.Schema.Type<typeof CreatePayeesCSVResponseV3Schema>

export const CreatePayeesCSVResponseV4Schema = Schema.Struct({
  batchId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'],
    }),
  ),
  rejectedCsvRows: Schema.optionalKey(Schema.Array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeesCSVResponseV4 = Schema.Schema.Type<typeof CreatePayeesCSVResponseV4Schema>

export const CreatePayeesRequestV3Schema = Schema.Struct({
  payees: Schema.Array(CreatePayeeV3Schema),
  payorId: Schema.String.annotate({ jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeesRequestV3 = Schema.Schema.Type<typeof CreatePayeesRequestV3Schema>

export const CreatePayeesRequestV4Schema = Schema.Struct({
  payees: Schema.Array(CreatePayeeV4Schema),
  payorId: Schema.String.annotate({ jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayeesRequestV4 = Schema.Schema.Type<typeof CreatePayeesRequestV4Schema>

export const CreatePayorLinkRequestSchema = Schema.Struct({
  fromPayorId: Schema.String.check(Schema.isUUID()),
  linkType: Schema.Literal('PARENT_OF'),
  toPayorId: Schema.String.check(Schema.isUUID()),
}).annotate({
  jsonSchemaExamples: [
    {
      fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      linkType: 'PARENT_OF',
      toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type CreatePayorLinkRequest = Schema.Schema.Type<typeof CreatePayorLinkRequestSchema>

export const PaymentInstructionV3Schema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
    )
    .annotate({
      description:
        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
      jsonSchemaExamples: [1299],
    }),
  currency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  paymentMemo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      jsonSchemaExamples: ['my memo'],
    }),
  ),
  paymentMetadata: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      jsonSchemaExamples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
    }),
  ),
  payorPaymentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description: 'A reference identifier for the payor for the given payee payment',
      jsonSchemaExamples: ['123211321ABSD'],
    }),
  ),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Your identifier for the payee',
    jsonSchemaExamples: ['remoteId1234'],
  }),
  remoteSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
    }),
  ),
  sourceAccountName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Must match a valid source account name belonging to the payor',
    jsonSchemaExamples: ['MyAccountName'],
  }),
  transmissionType: Schema.optionalKey(
    Schema.Literals(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT']).annotate({
      description: 'Optionally choose a specific transmission method for the payment',
      jsonSchemaExamples: ['ACH'],
    }),
  ),
}).annotate({
  description: 'Instruction for creating a payment',
  jsonSchemaExamples: [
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
})

export type PaymentInstructionV3 = Schema.Schema.Type<typeof PaymentInstructionV3Schema>

export const CreatePayoutRequestV3Schema = Schema.Struct({
  payments: Schema.Array(PaymentInstructionV3Schema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2000),
  ),
  payoutFromPayorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        '<p>The id of the payor whose source account(s) will be debited</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
      jsonSchemaExamples: ['c4261044-13df-4a6c-b1d4-fa8be2b46f5a'],
    }),
  ),
  payoutMemo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        '<p>Text applied to all payment memos unless specified explicitly on a payment</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      jsonSchemaExamples: ['Monthly Payment'],
    }),
  ),
  payoutToPayorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        '<p>The id of the payor whose payees will be paid</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
      jsonSchemaExamples: ['9afc6b39-de12-466a-a9ca-07c7a23b312d'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CreatePayoutRequestV3 = Schema.Schema.Type<typeof CreatePayoutRequestV3Schema>

export const CreateWebhookRequestSchema = Schema.Struct({
  authorizationHeader: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/.*/),
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'the authorization header to include with the notification.' }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({ description: 'the categories to enable.' }),
  ),
  enabled: Schema.Boolean.annotate({ description: 'whether the webhook is enabled.' }),
  payorId: Schema.String.check(Schema.isUUID()),
  webhookUrl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({ description: 'the webhook URL to use.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      authorizationHeader: 'authorizationHeader',
      categories: [null, null],
      enabled: true,
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      webhookUrl: 'webhookUrl',
    },
  ],
})

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const SourceEventSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO8601 timestamp indicating when the source event was created',
    jsonSchemaExamples: ['2020-06-18T15:09:42Z'],
  }),
  eventId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID id of the source event in the Velo platform',
    jsonSchemaExamples: ['270ab907-27ec-4b83-8028-0ff432bbdec4'],
  }),
  sourceType: Schema.String.annotate({
    description:
      'OA3 Schema type name for the source info which is used as the discriminator value to ensure that data binding works correctly',
    jsonSchemaExamples: ['payment_status_changed'],
  }),
}).annotate({ description: 'Base type for each source event payload' })

export type SourceEvent = Schema.Schema.Type<typeof SourceEventSchema>

export const DebitEventAllOfSchema = Schema.Struct({
  debitTransactionId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of this debit transaction within the Velo platform',
    jsonSchemaExamples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
  }),
})

export type DebitEventAllOf = Schema.Schema.Type<typeof DebitEventAllOfSchema>

export const DebitEventSchema = (() => {
  const M0 = SourceEventSchema
  const M1 = DebitEventAllOfSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all Debit Events' })

export type DebitEvent = Schema.Schema.Type<typeof DebitEventSchema>

export const DebitStatusChangedAllOfSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: 'The new status of the debit. One of "PENDING" "PROCESSING" "REJECTED" "RELEASED"',
    jsonSchemaExamples: ['PENDING'],
  }),
})

export type DebitStatusChangedAllOf = Schema.Schema.Type<typeof DebitStatusChangedAllOfSchema>

export const DebitStatusChangedSchema = (() => {
  const M0 = DebitEventSchema
  const M1 = DebitStatusChangedAllOfSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all debit status changed events' })

export type DebitStatusChanged = Schema.Schema.Type<typeof DebitStatusChangedSchema>

export const ErrorDataSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Object containing typed error data specific to the API',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the error data content',
      jsonSchemaExamples: ['The rejected CSV rows'],
    }),
  ),
})

export type ErrorData = Schema.Schema.Type<typeof ErrorDataSchema>

export const LocalisationDetailsSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'name to value map containing any named parameters that appear in the message template',
      jsonSchemaExamples: [{ max: '10', min: '0' }],
    }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the English language message template used to construct the error message',
      jsonSchemaExamples: ['size must be between {min} and {max}'],
    }),
  ),
})

export type LocalisationDetails = Schema.Schema.Type<typeof LocalisationDetailsSchema>

export const ErrorSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique numeric code that can be used for switching client behavior or to drive translated or customised error messages',
      jsonSchemaExamples: ['20110003'],
    }),
  ),
  errorData: Schema.optionalKey(ErrorDataSchema),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'English language message indicating the nature of the error',
      jsonSchemaExamples: ['size must be between 0 and 10'],
    }),
  ),
  localisationDetails: Schema.optionalKey(LocalisationDetailsSchema),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the property or object that caused the error',
      jsonSchemaExamples: ['firstName'],
    }),
  ),
  locationType: Schema.optionalKey(
    Schema.Literals(['requestBody', 'queryParam', 'requestParam', 'header', 'pathParam']).annotate({
      description: 'the location type in the request that was the cause of the error\n',
      jsonSchemaExamples: ['requestBody'],
      jsonSchemaDeprecated: true,
    }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a camel-cased string that can be used by clients to localise client error messages (deprecated)',
      jsonSchemaExamples: ['validationError'],
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'one or more errors' }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [400],
    }),
  ),
}).annotate({ description: 'Error response returned by all error conditions in Velo Services' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const FailedPayeeV3Schema = Schema.Struct({
  address: Schema.optionalKey(CreatePayeeAddressV3Schema),
  challenge: Schema.optionalKey(ChallengeV3Schema),
  company: Schema.optionalKey(CompanyV3Schema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  individual: Schema.optionalKey(CreateIndividualV3Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  paymentChannel: Schema.optionalKey(CreatePaymentChannelV3Schema),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV3Schema)).annotate({ readOnly: true }),
  ),
  remoteId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Remote ID'] })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FailedPayeeV3 = Schema.Schema.Type<typeof FailedPayeeV3Schema>

export const PayableIssueV4Schema = Schema.Struct({
  code: Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['payee-disabled'] }),
}).annotate({
  description: 'payable issues for the payee and payor combination',
  jsonSchemaExamples: [{ code: '3', message: 'payee-disabled' }],
})

export type PayableIssueV4 = Schema.Schema.Type<typeof PayableIssueV4Schema>

export const PayeePayorRefV4Schema = Schema.Struct({
  invitationStatus: Schema.optionalKey(Schema.String),
  invitationStatusTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp when the invitation status is updated',
      jsonSchemaExamples: ['2019-01-20T09:00:00Z'],
    }),
  ),
  payableIssues: Schema.optionalKey(
    Schema.Array(PayableIssueV4Schema).annotate({
      description:
        'Indicates any conditions which prevent the payee from being payable for this payor',
    }),
  ),
  payableStatus: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the payee is payable for this payor' }),
  ),
  paymentChannelId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'],
    }),
  ),
  payorId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'],
    }),
  ),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['uniqueIdForRemoteEntity'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeePayorRefV4 = Schema.Schema.Type<typeof PayeePayorRefV4Schema>

export const FailedPayeeV4Schema = Schema.Struct({
  address: Schema.optionalKey(CreatePayeeAddressV4Schema),
  challenge: Schema.optionalKey(ChallengeV4Schema),
  company: Schema.optionalKey(CompanyV4Schema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  individual: Schema.optionalKey(CreateIndividualV4Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  paymentChannel: Schema.optionalKey(CreatePaymentChannelV4Schema),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV4Schema)).annotate({ readOnly: true }),
  ),
  remoteId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Remote ID'] })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FailedPayeeV4 = Schema.Schema.Type<typeof FailedPayeeV4Schema>

export const FailedSubmissionV3Schema = Schema.Struct({
  failedSubmission: Schema.optionalKey(FailedPayeeV3Schema),
  failureMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['failure reason'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FailedSubmissionV3 = Schema.Schema.Type<typeof FailedSubmissionV3Schema>

export const FailedSubmissionV4Schema = Schema.Struct({
  failedSubmission: Schema.optionalKey(FailedPayeeV4Schema),
  failureMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['failure reason'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FailedSubmissionV4 = Schema.Schema.Type<typeof FailedSubmissionV4Schema>

export const FundingAccountResponseV2Schema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name on the bank account',
      jsonSchemaExamples: ['Payor Corp'],
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'bank account number',
      jsonSchemaExamples: ['7001001234'],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag for whether the funding account has been archived.  Only present in the response if true.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description: 'ISO 3166-1 2 letter country code (upper case)',
      jsonSchemaExamples: ['US'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{3}$/),
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Funding Account Id' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name of funding account',
      jsonSchemaExamples: ['My Funding Account'],
    }),
  ),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  routingNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'bank account routing number',
      jsonSchemaExamples: [12345678],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
      jsonSchemaExamples: ['FBO'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FundingAccountResponseV2 = Schema.Schema.Type<typeof FundingAccountResponseV2Schema>

export const FundingAccountTypeSchema = Schema.String.annotate({
  description: 'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
  jsonSchemaExamples: ['FBO'],
})

export type FundingAccountType = Schema.Schema.Type<typeof FundingAccountTypeSchema>

export const FundingAccountTypeV2Schema = Schema.String.annotate({
  description: 'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
  jsonSchemaExamples: ['FBO'],
})

export type FundingAccountTypeV2 = Schema.Schema.Type<typeof FundingAccountTypeV2Schema>

export const FundingEventSchema = Schema.Struct({
  eventDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  eventId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  fundingEventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
    }),
  ),
  principal: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      eventDateTime: '2000-01-23T04:56:07.000+00:00',
      eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      fundingEventType: 'fundingEventType',
      principal: 'principal',
    },
  ],
})

export type FundingEvent = Schema.Schema.Type<typeof FundingEventSchema>

export const FundingAuditSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount funded', jsonSchemaExamples: [120000] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the funding',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  events: Schema.optionalKey(Schema.Array(FundingEventSchema)),
  fundingAccountName: Schema.optionalKey(Schema.String),
  fundingType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Funding type. One of the following values: ACH, WIRE, EMBEDDED, BANK_TRANSFER',
    }),
  ),
  sourceAccountName: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the funding. One of the following values: PENDING, FAILED, CREDIT, DEBIT',
    }),
  ),
  topupType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of top up. One of the following values: AUTOMATIC, MANUAL',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FundingAudit = Schema.Schema.Type<typeof FundingAuditSchema>

export const FundingEventTypeSchema = Schema.String.annotate({
  description:
    'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
})

export type FundingEventType = Schema.Schema.Type<typeof FundingEventTypeSchema>

export const FundingPayorStatusAuditResponseSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{3}$/),
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  fundingId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 2,
      currency: 'USD',
      fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      status: 'status',
    },
  ],
})

export type FundingPayorStatusAuditResponse = Schema.Schema.Type<
  typeof FundingPayorStatusAuditResponseSchema
>

export const FundingRequestV2Schema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9999999999n),
    )
    .annotate({ description: 'Amount to fund, decimal implied' }),
}).annotate({ jsonSchemaExamples: [{ amount: 800828191 }] })

export type FundingRequestV2 = Schema.Schema.Type<typeof FundingRequestV2Schema>

export const FundingRequestV3Schema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9999999999n),
    )
    .annotate({ description: 'Amount to fund in minor units' }),
  fundingAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The funding account id',
  }),
}).annotate({
  jsonSchemaExamples: [
    { amount: 800828191, fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
  ],
})

export type FundingRequestV3 = Schema.Schema.Type<typeof FundingRequestV3Schema>

export const FundingResponseSchema = Schema.Struct({
  allocationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  allocationType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
    }),
  ),
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  currency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  detectedFundingRef: Schema.optionalKey(Schema.String),
  fundingAccountType: Schema.String.annotate({
    description: 'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
    jsonSchemaExamples: ['FBO'],
  }),
  fundingId: Schema.String.check(Schema.isUUID()),
  hiddenDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  payorId: Schema.String.check(Schema.isUUID()),
  physicalAccountName: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  sourceAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.String.annotate({
    description:
      'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
    jsonSchemaExamples: ['ALLOCATED'],
  }),
  text: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FundingResponse = Schema.Schema.Type<typeof FundingResponseSchema>

export const FundingStatusSchema = Schema.String.annotate({
  description:
    'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
  jsonSchemaExamples: ['ALLOCATED'],
})

export type FundingStatus = Schema.Schema.Type<typeof FundingStatusSchema>

export const FxSummarySchema = Schema.Struct({
  creationDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  fundingStatus: Schema.String.annotate({
    description:
      'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
  }),
  invertedRate: Schema.Number.annotate({ jsonSchemaExamples: [123.23] }),
  paymentCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  quoteId: Schema.String.check(Schema.isUUID()),
  rate: Schema.Number.annotate({ jsonSchemaExamples: [123.23] }),
  sourceCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  status: Schema.String.annotate({
    description:
      'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
  }),
  totalCost: Schema.Number.check(Schema.isInt()),
  totalPaymentAmount: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [34235] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FxSummary = Schema.Schema.Type<typeof FxSummarySchema>

export const FxSummaryV3Schema = Schema.Struct({
  creationDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  fundingStatus: Schema.String.annotate({
    description:
      'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
  }),
  invertedRate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ jsonSchemaExamples: [1.12] }),
  paymentCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
  quoteId: Schema.String.check(Schema.isUUID()),
  rate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ jsonSchemaExamples: [1.12] }),
  sourceCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
  status: Schema.String.annotate({
    description:
      'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
  }),
  totalCost: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234] }),
  totalPaymentAmount: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type FxSummaryV3 = Schema.Schema.Type<typeof FxSummaryV3Schema>

export const GetFundingsResponseLinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
      rel: 'first',
    },
  ],
})

export type GetFundingsResponseLinks = Schema.Schema.Type<typeof GetFundingsResponseLinksSchema>

export const PagedUserResponsePageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [33] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 },
  ],
})

export type PagedUserResponsePage = Schema.Schema.Type<typeof PagedUserResponsePageSchema>

export const GetFundingsResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(FundingAuditSchema)),
  links: Schema.optionalKey(Schema.Array(GetFundingsResponseLinksSchema)),
  page: Schema.optionalKey(PagedUserResponsePageSchema),
}).annotate({
  description: 'List Users Response Object',
  jsonSchemaExamples: [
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
})

export type GetFundingsResponse = Schema.Schema.Type<typeof GetFundingsResponseSchema>

export const GetPayeeListResponseCompanyV3Schema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC Group Plc'] }),
  ),
  operatingName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['ABC Co'] }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }] })

export type GetPayeeListResponseCompanyV3 = Schema.Schema.Type<
  typeof GetPayeeListResponseCompanyV3Schema
>

export const GetPayeeListResponseCompanyV4Schema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ABC Group Plc'] }),
  ),
  operatingName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['ABC Co'] }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }] })

export type GetPayeeListResponseCompanyV4 = Schema.Schema.Type<
  typeof GetPayeeListResponseCompanyV4Schema
>

export const NameV3Schema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Bob'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Smith'] }),
  ),
  otherNames: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['H'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Mr'] }),
  ),
}).annotate({
  jsonSchemaExamples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }],
})

export type NameV3 = Schema.Schema.Type<typeof NameV3Schema>

export const GetPayeeListResponseIndividualV3Schema = Schema.Struct({
  name: Schema.optionalKey(NameV3Schema),
}).annotate({
  jsonSchemaExamples: [
    { name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
  ],
})

export type GetPayeeListResponseIndividualV3 = Schema.Schema.Type<
  typeof GetPayeeListResponseIndividualV3Schema
>

export const NameV4Schema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Bob'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Smith'] }),
  ),
  otherNames: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['H'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Mr'] }),
  ),
}).annotate({
  jsonSchemaExamples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }],
})

export type NameV4 = Schema.Schema.Type<typeof NameV4Schema>

export const GetPayeeListResponseIndividualV4Schema = Schema.Struct({
  name: Schema.optionalKey(NameV4Schema),
}).annotate({
  jsonSchemaExamples: [
    { name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } },
  ],
})

export type GetPayeeListResponseIndividualV4 = Schema.Schema.Type<
  typeof GetPayeeListResponseIndividualV4Schema
>

export const GetPayeeListResponseV3Schema = Schema.Struct({
  company: Schema.optionalKey(GetPayeeListResponseCompanyV3Schema),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  disabledComment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['reason for disabled'] }),
  ),
  disabledUpdatedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ABC'] })),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  individual: Schema.optionalKey(GetPayeeListResponseIndividualV3Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  onboardedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
    }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  payeeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  ),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV3Schema)).annotate({ readOnly: true }),
  ),
  watchlistOverrideComment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['Example reason for the watchlist status being overridden'],
    }),
  ),
  watchlistStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
    }),
  ),
  watchlistStatusUpdatedTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetPayeeListResponseV3 = Schema.Schema.Type<typeof GetPayeeListResponseV3Schema>

export const GetPayeeListResponseV4Schema = Schema.Struct({
  company: Schema.optionalKey(GetPayeeListResponseCompanyV4Schema),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  disabledComment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['reason for disabled'] }),
  ),
  disabledUpdatedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ABC'] })),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  individual: Schema.optionalKey(GetPayeeListResponseIndividualV4Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  onboardedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
    }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  payeeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  ),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV4Schema)).annotate({ readOnly: true }),
  ),
  watchlistOverrideComment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['Example reason for the watchlist status being overridden'],
    }),
  ),
  watchlistStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
    }),
  ),
  watchlistStatusUpdatedTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetPayeeListResponseV4 = Schema.Schema.Type<typeof GetPayeeListResponseV4Schema>

export const PaymentEventResponseV3Schema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My account'] })),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number attached to the event.',
      jsonSchemaExamples: ['123123123'],
    }),
  ),
  eventDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time at which the event occurred.' }),
  eventId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the event.' }),
  eventType: Schema.String.annotate({
    description:
      'The type of the event. One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN',
  }),
  iban: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['DE89 3704 0044 0532 0130 00'] }),
  ),
  paymentAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The destination amount exposed by the event.',
        jsonSchemaExamples: [1299],
      }),
  ),
  paymentCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
  principal: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Prinicple example'] }),
  ),
  routingNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The routing number attached to the event.',
      jsonSchemaExamples: ['123123123'],
    }),
  ),
  sourceAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The source amount exposed by the event.',
        jsonSchemaExamples: [1299],
      }),
  ),
  sourceCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentEventResponseV3 = Schema.Schema.Type<typeof PaymentEventResponseV3Schema>

export const PaymentResponseV3Schema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Account Name'] }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number for the account which will receive the payment.',
      jsonSchemaExamples: ['123123232323'],
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country code of the payment channel.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  events: Schema.Array(PaymentEventResponseV3Schema),
  filenameReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ACH file payment was submitted in, if applicable',
      jsonSchemaExamples: ['file ref'],
    }),
  ),
  fundingStatus: Schema.String.annotate({
    description:
      'The funding status of the payment. One of the following values: [FUNDED, INSTRUCTED, UNFUNDED',
  }),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The iban for the payment.',
      jsonSchemaExamples: ['DE89 3704 0044 0532 0130 00'],
    }),
  ),
  individualIdentificationNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Individual Identification Number assigned to the payment in the ACH file, if applicable',
      jsonSchemaExamples: ['1231231adf'],
    }),
  ),
  invertedRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
    }),
  ),
  payeeId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the paymeee' }),
  paymentAmount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount which the payee will receive',
  }),
  paymentChannelId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123asdf'] })),
  paymentChannelName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Payment Channel'] }),
  ),
  paymentCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
  paymentId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the payment',
  }),
  paymentMemo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment memo set by the payor',
      jsonSchemaExamples: ['Payment memo'],
    }),
  ),
  paymentScheme: Schema.optionalKey(Schema.String),
  payorId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the payor' }),
  payorName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the payor' })),
  payorPaymentId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['123123asdf'] }),
  ),
  quoteId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The quote Id used for the FX',
  }),
  railsBatchId: Schema.optionalKey(Schema.String),
  railsId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('RAILS ID UNAVAILABLE')),
  ).annotate({
    description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
    jsonSchemaExamples: ['asdf123'],
  }),
  railsPaymentId: Schema.optionalKey(Schema.String),
  rate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
    }),
  ),
  rejectionReason: Schema.optionalKey(Schema.String),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
      jsonSchemaExamples: ['aasdf123'],
    }),
  ),
  returnCost: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The return cost if a returned payment.',
      jsonSchemaExamples: [1232],
    }),
  ),
  returnReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Some Reason Value'] }),
  ),
  routingNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The routing number for the payment.',
      jsonSchemaExamples: ['123123123123'],
    }),
  ),
  sourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the source account from which the payment was taken',
  }),
  sourceAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the source account from which the payment was taken',
      jsonSchemaExamples: ['My Account'],
    }),
  ),
  sourceAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The source amount for the payment (amount debited to make the payment)',
      jsonSchemaExamples: [12345],
    }),
  ),
  sourceCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
  status: Schema.String.annotate({
    description:
      'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, FAILED, WITHDRAWN',
  }),
  submittedDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  traceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trace Number assigned to the payment in the ACH file, if applicable',
      jsonSchemaExamples: ['abodu123'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentResponseV3 = Schema.Schema.Type<typeof PaymentResponseV3Schema>

export const GetPayoutsResponseV3LinksSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] })),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({ jsonSchemaExamples: [{ href: 'https://example.com', rel: 'first' }] })

export type GetPayoutsResponseV3Links = Schema.Schema.Type<typeof GetPayoutsResponseV3LinksSchema>

export const GetPaymentsForPayoutResponseV3PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 10 },
  ],
})

export type GetPaymentsForPayoutResponseV3Page = Schema.Schema.Type<
  typeof GetPaymentsForPayoutResponseV3PageSchema
>

export const GetPaymentsForPayoutResponseV3SummarySchema = Schema.Struct({
  confirmedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have been confirmed.',
      jsonSchemaExamples: [123],
    }),
  ),
  failedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have failed or been returned.',
      jsonSchemaExamples: [0],
    }),
  ),
  incompletePayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which are incomplete.',
      jsonSchemaExamples: [123],
    }),
  ),
  instructedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time at which the payout was instructed.' }),
  ),
  payoutMemo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The memo attached to the payout.',
      jsonSchemaExamples: ['Payment Memo value'],
    }),
  ),
  payoutStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
    }),
  ),
  releasedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have been released.',
      jsonSchemaExamples: [123],
    }),
  ),
  submittedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time at which the payout was submitted.' }),
  ),
  totalPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout.',
      jsonSchemaExamples: [123],
    }),
  ),
  withdrawnDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time at which the payout was withdrawn.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetPaymentsForPayoutResponseV3Summary = Schema.Schema.Type<
  typeof GetPaymentsForPayoutResponseV3SummarySchema
>

export const GetPaymentsForPayoutResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentResponseV3Schema)),
  links: Schema.optionalKey(Schema.Array(GetPayoutsResponseV3LinksSchema)),
  page: Schema.optionalKey(GetPaymentsForPayoutResponseV3PageSchema),
  summary: Schema.optionalKey(GetPaymentsForPayoutResponseV3SummarySchema),
}).annotate({
  description: 'List Payments for payout',
  jsonSchemaExamples: [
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
})

export type GetPaymentsForPayoutResponseV3 = Schema.Schema.Type<
  typeof GetPaymentsForPayoutResponseV3Schema
>

export const PaymentEventResponseSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account number attached to the event.' }),
  ),
  eventDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date/time at which the event occurred.' }),
  eventId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the event.' }),
  eventType: Schema.String.annotate({
    description:
      'One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, PAYMENT_TRACKING_DETAILS_UPDATED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN, ORCHESTRATED_PAYMENT_BATCH_REQUESTED, ORCHESTRATED_PAYMENT_BATCH_CONFIRMED, ORCHESTRATED_PAYMENT_REQUESTED',
  }),
  iban: Schema.optionalKey(Schema.String),
  paymentAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The destination amount exposed by the event.',
        jsonSchemaExamples: [1299],
      }),
  ),
  paymentCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  principal: Schema.optionalKey(Schema.String),
  routingNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The routing number attached to the event.' }),
  ),
  scheduledAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduledBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
      jsonSchemaExamples: ['Aphra Behn'],
    }),
  ),
  scheduledFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  sourceAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The source amount exposed by the event.',
        jsonSchemaExamples: [1299],
      }),
  ),
  sourceCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentEventResponse = Schema.Schema.Type<typeof PaymentEventResponseSchema>

export const PayoutPayorSchema = Schema.Struct({
  dbaName: Schema.String.annotate({ description: 'The alternate name of the payor.' }),
  payorId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the payor.' }),
  payorName: Schema.String.annotate({ description: 'The name of the payor.' }),
  principal: Schema.String.annotate({
    description: 'Email address if principal is a user or ID if application.',
  }),
  principalId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the principal.',
  }),
}).annotate({
  description: 'Details of payor and principal participating in a payout.',
  jsonSchemaExamples: [
    {
      dbaName: 'dbaName',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorName: 'payorName',
      principal: 'principal',
      principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type PayoutPayor = Schema.Schema.Type<typeof PayoutPayorSchema>

export const PaymentResponseV4PayoutSchema = Schema.Struct({
  payoutFrom: Schema.optionalKey(PayoutPayorSchema),
  payoutId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payoutTo: Schema.optionalKey(PayoutPayorSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentResponseV4Payout = Schema.Schema.Type<typeof PaymentResponseV4PayoutSchema>

export const PostInstructFxInfoSchema = Schema.Struct({
  fxMode: Schema.String.annotate({
    description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
    jsonSchemaExamples: ['MANUAL'],
  }),
  fxStatus: Schema.String.annotate({
    description:
      'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
    jsonSchemaExamples: ['INITIATED'],
  }),
  fxStatusUpdatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date-time at which the most recent fxStatus was determined.' }),
  fxTransactionReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference assigned to the FX funding that will fulfil this payment.',
      jsonSchemaExamples: ['AB123GHI'],
    }),
  ),
}).annotate({
  description:
    'FX details relating to a payout that was executed or is still waiting to be executed',
  jsonSchemaExamples: [
    {
      fxMode: 'MANUAL',
      fxStatus: 'INITIATED',
      fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
      fxTransactionReference: 'AB123GHI',
    },
  ],
})

export type PostInstructFxInfo = Schema.Schema.Type<typeof PostInstructFxInfoSchema>

export const PayoutScheduleSchema = Schema.Struct({
  notificationsEnabled: Schema.Boolean,
  scheduleStatus: Schema.String.annotate({
    description:
      'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
    jsonSchemaExamples: ['SCHEDULED'],
  }),
  scheduledAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scheduledBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
      jsonSchemaExamples: ['Aphra Behn'],
    }),
  ),
  scheduledByPrincipalId: Schema.String.annotate({
    description: 'ID of the user or application that scheduled the payout',
    jsonSchemaExamples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'],
  }),
  scheduledFor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
  jsonSchemaExamples: [
    {
      notificationsEnabled: true,
      scheduleStatus: 'SCHEDULED',
      scheduledAt: '2000-01-23T04:56:07.000+00:00',
      scheduledBy: 'Aphra Behn',
      scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
      scheduledFor: '2000-01-23T04:56:07.000+00:00',
    },
  ],
})

export type PayoutSchedule = Schema.Schema.Type<typeof PayoutScheduleSchema>

export const PaymentResponseV4Schema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Account Name'] }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number for the account which will receive the payment.',
      jsonSchemaExamples: ['123123232323'],
    }),
  ),
  autoWithdrawnReasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Populated with rejection reason code if the payment was withdrawn automatically at instruct time',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country code of the payment channel.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  events: Schema.Array(PaymentEventResponseSchema),
  filenameReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ACH file payment was submitted in, if applicable',
      jsonSchemaExamples: ['file ref'],
    }),
  ),
  fundingStatus: Schema.String.annotate({
    description:
      'Current funding status of the payment. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
  }),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The iban for the payment.',
      jsonSchemaExamples: ['DE89 3704 0044 0532 0130 00'],
    }),
  ),
  individualIdentificationNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Individual Identification Number assigned to the payment in the ACH file, if applicable',
      jsonSchemaExamples: ['1231231adf'],
    }),
  ),
  invertedRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
    }),
  ),
  isPaymentCcyBaseCcy: Schema.optionalKey(Schema.Boolean),
  payeeAddressCountryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The country code of the payee's address.",
      jsonSchemaExamples: ['US'],
    }),
  ),
  payeeId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the paymeee' }),
  paymentAmount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount which the payee will receive',
  }),
  paymentChannelId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123asdf'] })),
  paymentChannelName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Payment Channel'] }),
  ),
  paymentCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  paymentId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the payment',
  }),
  paymentMemo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment memo set by the payor',
      jsonSchemaExamples: ['Payment memo'],
    }),
  ),
  paymentMetadata: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metadata for the payment',
      jsonSchemaExamples: ['sample metadata'],
    }),
  ),
  paymentScheme: Schema.optionalKey(Schema.String),
  paymentTrackingReference: Schema.optionalKey(Schema.String),
  payorId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The id of the payor' }),
  payorName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the payor' })),
  payorPaymentId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['123123asdf'] }),
  ),
  payout: Schema.optionalKey(PaymentResponseV4PayoutSchema),
  postInstructFxInfo: Schema.optionalKey(PostInstructFxInfoSchema),
  quoteId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The quote Id used for the FX',
  }),
  railsBatchId: Schema.optionalKey(Schema.String),
  railsId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('RAILS ID UNAVAILABLE')),
  ).annotate({
    description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
    jsonSchemaExamples: ['asdf123'],
  }),
  railsPaymentId: Schema.optionalKey(Schema.String),
  rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
    }),
  ),
  rejectionReason: Schema.optionalKey(Schema.String),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
      jsonSchemaExamples: ['aasdf123'],
    }),
  ),
  remoteSystemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The velo id of the remote system orchestrating the payment. Not populated for normal Velo payments.',
      jsonSchemaExamples: ['REMOTE_SYSTEM_ID'],
    }),
  ),
  remoteSystemPaymentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the payment in the remote system. Not populated for normal Velo payments.',
    }),
  ),
  returnCost: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The return cost if a returned payment.',
      jsonSchemaExamples: [1232],
    }),
  ),
  returnReason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Some Reason Value'] }),
  ),
  routingNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The routing number for the payment.',
      jsonSchemaExamples: ['123123123123'],
    }),
  ),
  schedule: Schema.optionalKey(PayoutScheduleSchema),
  sourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the source account from which the payment was taken',
  }),
  sourceAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the source account from which the payment was taken',
      jsonSchemaExamples: ['My Account'],
    }),
  ),
  sourceAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The source amount for the payment (amount debited to make the payment)',
      jsonSchemaExamples: [12345],
    }),
  ),
  sourceCurrency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  status: Schema.String.annotate({
    description:
      'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, RETURNED, WITHDRAWN',
  }),
  submittedDateTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  traceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trace Number assigned to the payment in the ACH file, if applicable',
      jsonSchemaExamples: ['abodu123'],
    }),
  ),
  transmissionType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transmission type of the payment, e.g. ACH, SAME_DAY_ACH, WIRE, GACHO',
    }),
  ),
  withdrawable: Schema.optionalKey(Schema.Boolean),
  withdrawnReason: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentResponseV4 = Schema.Schema.Type<typeof PaymentResponseV4Schema>

export const PagedPayeeResponseV3LinksSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String),
  rel: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ href: 'href', rel: 'rel' }] })

export type PagedPayeeResponseV3Links = Schema.Schema.Type<typeof PagedPayeeResponseV3LinksSchema>

export const PagedPayeeInvitationStatusResponseV3PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalElements: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
  ],
})

export type PagedPayeeInvitationStatusResponseV3Page = Schema.Schema.Type<
  typeof PagedPayeeInvitationStatusResponseV3PageSchema
>

export const PayoutPrincipalSchema = Schema.Struct({
  principal: Schema.String.annotate({
    description: 'Email address if principal is a user or ID if application.',
  }),
  principalId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the principal.',
  }),
}).annotate({
  description: 'Details of principal participating in a payout.',
  jsonSchemaExamples: [
    { principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' },
  ],
})

export type PayoutPrincipal = Schema.Schema.Type<typeof PayoutPrincipalSchema>

export const GetPaymentsForPayoutResponseV4SummarySchema = Schema.Struct({
  confirmedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have been confirmed.',
    }),
  ),
  incompletePayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which are incomplete.',
    }),
  ),
  instructed: Schema.optionalKey(PayoutPrincipalSchema),
  instructedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time at which the payout was instructed.' }),
  ),
  payoutFrom: Schema.optionalKey(PayoutPayorSchema),
  payoutMemo: Schema.optionalKey(
    Schema.String.annotate({ description: 'The memo attached to the payout.' }),
  ),
  payoutStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
    }),
  ),
  payoutTo: Schema.optionalKey(PayoutPayorSchema),
  payoutType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
    }),
  ),
  quoted: Schema.optionalKey(PayoutPrincipalSchema),
  quotedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time at which the payout was quoted.' }),
  ),
  releasedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have been released.',
    }),
  ),
  returnedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have been returned.',
    }),
  ),
  schedule: Schema.optionalKey(PayoutScheduleSchema),
  submittedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date/time at which the payout was submitted.' }),
  ),
  submitting: Schema.optionalKey(PayoutPayorSchema),
  totalPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout.',
    }),
  ),
  withdrawn: Schema.optionalKey(PayoutPrincipalSchema),
  withdrawnDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  withdrawnPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of payments within the payout which have been withdrawn.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type GetPaymentsForPayoutResponseV4Summary = Schema.Schema.Type<
  typeof GetPaymentsForPayoutResponseV4SummarySchema
>

export const GetPaymentsForPayoutResponseV4Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentResponseV4Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
  summary: Schema.optionalKey(GetPaymentsForPayoutResponseV4SummarySchema),
}).annotate({
  description: 'List Payments for payout',
  jsonSchemaExamples: [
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
  ],
})

export type GetPaymentsForPayoutResponseV4 = Schema.Schema.Type<
  typeof GetPaymentsForPayoutResponseV4Schema
>

export const GetPayoutStatisticsSchema = Schema.Struct({
  thisMonthFailedPaymentsCount: Schema.Number.check(Schema.isInt()),
  thisMonthPayoutsCount: Schema.Number.check(Schema.isInt()),
}).annotate({ jsonSchemaExamples: [{ thisMonthFailedPaymentsCount: 6, thisMonthPayoutsCount: 0 }] })

export type GetPayoutStatistics = Schema.Schema.Type<typeof GetPayoutStatisticsSchema>

export const SourceAccountSummarySchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] }),
  ),
  sourceAccountId: Schema.String.check(Schema.isUUID()),
  totalCost: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [3344] }),
}).annotate({
  jsonSchemaExamples: [
    { currency: 'EUR', sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', totalCost: 3344 },
  ],
})

export type SourceAccountSummary = Schema.Schema.Type<typeof SourceAccountSummarySchema>

export const PayoutSummaryAuditSchema = Schema.Struct({
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fxSummaries: Schema.optionalKey(Schema.Array(FxSummarySchema)),
  instructedDateTime: Schema.optionalKey(Schema.String),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payorName: Schema.String,
  payoutId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payoutMemo: Schema.optionalKey(Schema.String),
  payoutType: Schema.String.annotate({
    description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
  }),
  schedule: Schema.optionalKey(PayoutScheduleSchema),
  sourceAccountSummary: Schema.optionalKey(Schema.Array(SourceAccountSummarySchema)),
  status: Schema.String.annotate({
    description:
      'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
  }),
  submittedDateTime: Schema.String,
  totalIncompletePayments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPayments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalReturnedPayments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalWithdrawnPayments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  withdrawnDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayoutSummaryAudit = Schema.Schema.Type<typeof PayoutSummaryAuditSchema>

export const GetPayoutsResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PayoutSummaryAuditSchema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Payouts Response',
  jsonSchemaExamples: [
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
})

export type GetPayoutsResponse = Schema.Schema.Type<typeof GetPayoutsResponseSchema>

export const SourceAccountSummaryV3Schema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'ISO 3 character currency code' }),
  ),
  sourceAccountId: Schema.String.check(Schema.isUUID()),
  totalCost: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [3434] }),
}).annotate({
  jsonSchemaExamples: [
    {
      currency: 'currency',
      sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      totalCost: 3434,
    },
  ],
})

export type SourceAccountSummaryV3 = Schema.Schema.Type<typeof SourceAccountSummaryV3Schema>

export const PayoutSummaryAuditV3Schema = Schema.Struct({
  fxSummaries: Schema.optionalKey(Schema.Array(FxSummaryV3Schema)),
  instructedDateTime: Schema.optionalKey(Schema.String),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payoutId: Schema.String.check(Schema.isUUID()),
  payoutMemo: Schema.optionalKey(Schema.String),
  sourceAccountSummary: Schema.optionalKey(Schema.Array(SourceAccountSummaryV3Schema)),
  status: Schema.String.annotate({
    description:
      'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
  }),
  submittedDateTime: Schema.String,
  totalFailedPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  totalIncompletePayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  totalPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  withdrawnDateTime: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayoutSummaryAuditV3 = Schema.Schema.Type<typeof PayoutSummaryAuditV3Schema>

export const GetPayoutsResponseV3PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 123, totalPages: 123 },
  ],
})

export type GetPayoutsResponseV3Page = Schema.Schema.Type<typeof GetPayoutsResponseV3PageSchema>

export const GetPayoutsResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PayoutSummaryAuditV3Schema)),
  links: Schema.optionalKey(Schema.Array(GetPayoutsResponseV3LinksSchema)),
  page: Schema.optionalKey(GetPayoutsResponseV3PageSchema),
}).annotate({
  description: 'List Payouts Response',
  jsonSchemaExamples: [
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
})

export type GetPayoutsResponseV3 = Schema.Schema.Type<typeof GetPayoutsResponseV3Schema>

export const IbanSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z0-9]+$/),
  Schema.makeFilter((input) => [...input].length >= 15, {
    expected: 'a string of at least 15 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({
  description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
  jsonSchemaExamples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
})

export type Iban = Schema.Schema.Type<typeof IbanSchema>

export const IndividualV3NameSchema = Schema.Struct({
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Bob'] }),
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Smith'] }),
  otherNames: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['A'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Mr'] }),
  ),
}).annotate({
  jsonSchemaExamples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' }],
})

export type IndividualV3Name = Schema.Schema.Type<typeof IndividualV3NameSchema>

export const IndividualV3Schema = Schema.Struct({
  dateOfBirth: Schema.String.annotate({
    description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
    jsonSchemaExamples: ['1985-01-01'],
    readOnly: true,
  }),
  name: IndividualV3NameSchema,
  nationalIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
      jsonSchemaExamples: ['AB123456C'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      dateOfBirth: '1985-01-01',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
      nationalIdentification: 'AB123456C',
    },
  ],
})

export type IndividualV3 = Schema.Schema.Type<typeof IndividualV3Schema>

export const IndividualV4Schema = Schema.Struct({
  dateOfBirth: Schema.String.annotate({
    description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
    jsonSchemaExamples: ['1985-01-01'],
    readOnly: true,
  }),
  name: IndividualV3NameSchema,
  nationalIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
      jsonSchemaExamples: ['AB123456C'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      dateOfBirth: '1985-01-01',
      name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
      nationalIdentification: 'AB123456C',
    },
  ],
})

export type IndividualV4 = Schema.Schema.Type<typeof IndividualV4Schema>

export const InstructPayoutRequestV3Schema = Schema.Struct({
  fxRateDegredationThresholdPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Halt instruction if the FX rates have become worse since the last quote',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ fxRateDegredationThresholdPercentage: 0.8008282 }] })

export type InstructPayoutRequestV3 = Schema.Schema.Type<typeof InstructPayoutRequestV3Schema>

export const InvitationStatusV3Schema = Schema.String

export type InvitationStatusV3 = Schema.Schema.Type<typeof InvitationStatusV3Schema>

export const InvitationStatusV4Schema = Schema.String

export type InvitationStatusV4 = Schema.Schema.Type<typeof InvitationStatusV4Schema>

export const InvitePayeeRequestV3Schema = Schema.Struct({
  payorId: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
  }),
}).annotate({ jsonSchemaExamples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] })

export type InvitePayeeRequestV3 = Schema.Schema.Type<typeof InvitePayeeRequestV3Schema>

export const InvitePayeeRequestV4Schema = Schema.Struct({
  payorId: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
  }),
}).annotate({ jsonSchemaExamples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] })

export type InvitePayeeRequestV4 = Schema.Schema.Type<typeof InvitePayeeRequestV4Schema>

export const InviteUserRequestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'the email address of the invited user',
    jsonSchemaExamples: ['foo@example.com'],
  }),
  entityId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The payorId or payeeId or null if the user is a backoffice admin\n',
      jsonSchemaExamples: ['7fffa261-ac68-49e6-b605-d24a444d9206'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['John'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Doe'] }),
  ),
  mfaType: Schema.Literals(['SMS', 'YUBIKEY', 'TOTP']).annotate({
    description:
      '<p>The MFA type that the user will use</p>\n<p>The type may be conditional on the role(s) the user has</p>\n',
    jsonSchemaExamples: ['TOTP'],
  }),
  primaryContactNumber: Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
    description: 'The main contact number for the user\n',
    jsonSchemaExamples: ['11235555555'],
  }),
  roles: Schema.Array(Schema.String).annotate({
    description:
      'The role(s) for the user\nThe role must exist\nThe role can be a custom role or a system role but the invoker must have the permissions to assign the role\nSystem roles are: velo.backoffice.admin, velo.payor.master_admin, velo.payor.admin, velo.payor.support, velo.payee.admin, velo.payee.support\n',
    jsonSchemaExamples: [['velo.payor.admin']],
  }),
  secondaryContactNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The secondary contact number for the user\n',
      jsonSchemaExamples: ['11235555550'],
    }),
  ),
  smsNumber: Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
    description: 'The phone number of a device that the user can receive sms messages on\n',
    jsonSchemaExamples: ['11235555555'],
  }),
  userType: Schema.optionalKey(
    Schema.Literals(['BACKOFFICE', 'PAYOR', 'PAYEE']).annotate({
      description: 'Will default to PAYOR if not provided but entityId is provided',
      jsonSchemaExamples: ['PAYEE'],
    }),
  ),
  verificationCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ),
    ).annotate({
      description:
        "Optional property that MUST be suppied when manually verifying a user\nThe user's smsNumber is registered via a separate endpoint and an OTP sent to them\n",
      jsonSchemaExamples: ['123456'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type InviteUserRequest = Schema.Schema.Type<typeof InviteUserRequestSchema>

export const IsoCountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{2}$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
  jsonSchemaExamples: ['US'],
})

export type IsoCountryCode = Schema.Schema.Type<typeof IsoCountryCodeSchema>

export const IsoCurrencySchema = Schema.String.check(
  Schema.isPattern(/^[A-Z]{3}$/),
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
  jsonSchemaExamples: ['USD'],
})

export type IsoCurrency = Schema.Schema.Type<typeof IsoCurrencySchema>

export const KycStateSchema = Schema.String.annotate({
  description:
    'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
  jsonSchemaExamples: ['PASSED_KYC'],
  readOnly: true,
})

export type KycState = Schema.Schema.Type<typeof KycStateSchema>

export const LanguageV3Schema = Schema.String.annotate({
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  jsonSchemaExamples: ['en-US'],
})

export type LanguageV3 = Schema.Schema.Type<typeof LanguageV3Schema>

export const LanguageV4Schema = Schema.String.annotate({
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  jsonSchemaExamples: ['en-US'],
})

export type LanguageV4 = Schema.Schema.Type<typeof LanguageV4Schema>

export const LinkForResponseSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String),
  rel: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ href: 'href', rel: 'rel' }] })

export type LinkForResponse = Schema.Schema.Type<typeof LinkForResponseSchema>

export const ListFundingAccountsResponseV2LinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      rel: 'first',
    },
  ],
})

export type ListFundingAccountsResponseV2Links = Schema.Schema.Type<
  typeof ListFundingAccountsResponseV2LinksSchema
>

export const ListFundingAccountsResponseV2PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 1, page: 1, pageSize: 25, totalElements: 1, totalPages: 2 },
  ],
})

export type ListFundingAccountsResponseV2Page = Schema.Schema.Type<
  typeof ListFundingAccountsResponseV2PageSchema
>

export const ListFundingAccountsResponseV2Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(FundingAccountResponseV2Schema)),
  links: Schema.optionalKey(Schema.Array(ListFundingAccountsResponseV2LinksSchema)),
  page: Schema.optionalKey(ListFundingAccountsResponseV2PageSchema),
}).annotate({
  description: 'List Funding Accounts Response Object',
  jsonSchemaExamples: [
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
})

export type ListFundingAccountsResponseV2 = Schema.Schema.Type<
  typeof ListFundingAccountsResponseV2Schema
>

export const ListPaymentsResponseV3PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 },
  ],
})

export type ListPaymentsResponseV3Page = Schema.Schema.Type<typeof ListPaymentsResponseV3PageSchema>

export const ListPaymentsResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentResponseV3Schema)),
  links: Schema.optionalKey(Schema.Array(GetPayoutsResponseV3LinksSchema)),
  page: Schema.optionalKey(ListPaymentsResponseV3PageSchema),
}).annotate({
  description: 'List Payments Response Object',
  jsonSchemaExamples: [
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
})

export type ListPaymentsResponseV3 = Schema.Schema.Type<typeof ListPaymentsResponseV3Schema>

export const ListPaymentsResponseV4Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentResponseV4Schema)),
  links: Schema.optionalKey(Schema.Array(GetPayoutsResponseV3LinksSchema)),
  page: Schema.optionalKey(ListPaymentsResponseV3PageSchema),
}).annotate({
  description: 'List Payments Response Object',
  jsonSchemaExamples: [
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
})

export type ListPaymentsResponseV4 = Schema.Schema.Type<typeof ListPaymentsResponseV4Schema>

export const NotificationsV2Schema = Schema.Struct({
  minimumBalance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [120000] }),
  ),
}).annotate({ jsonSchemaExamples: [{ minimumBalance: 120000 }] })

export type NotificationsV2 = Schema.Schema.Type<typeof NotificationsV2Schema>

export const SourceAccountResponseV2Schema = Schema.Struct({
  accountType: Schema.String.annotate({ jsonSchemaExamples: ['FBO'] }),
  autoTopUpConfig: Schema.optionalKey(AutoTopUpConfigV2Schema),
  balance: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Decimal implied', jsonSchemaExamples: [1203489] }),
  ),
  balanceVisible: Schema.Boolean,
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['USD'] }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Joe Customer'] }),
  ),
  fundingAccountId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  fundingRef: Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4'] }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Source Account Id' }),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MyAccountName'] })),
  notifications: Schema.optionalKey(NotificationsV2Schema),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  physicalAccountName: Schema.String.annotate({ jsonSchemaExamples: ['VELO_FBO_MYBANKA_USD'] }),
  pooled: Schema.Boolean,
  railsId: Schema.String.annotate({ jsonSchemaExamples: ['BOA_RAIL'] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SourceAccountResponseV2 = Schema.Schema.Type<typeof SourceAccountResponseV2Schema>

export const ListSourceAccountResponseV2LinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      rel: 'first',
    },
  ],
})

export type ListSourceAccountResponseV2Links = Schema.Schema.Type<
  typeof ListSourceAccountResponseV2LinksSchema
>

export const ListSourceAccountResponseV2Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(SourceAccountResponseV2Schema)),
  links: Schema.optionalKey(Schema.Array(ListSourceAccountResponseV2LinksSchema)),
  page: Schema.optionalKey(PagedUserResponsePageSchema),
}).annotate({
  description: 'List Source Accounts Response Object',
  jsonSchemaExamples: [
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
})

export type ListSourceAccountResponseV2 = Schema.Schema.Type<
  typeof ListSourceAccountResponseV2Schema
>

export const NotificationsV3Schema = Schema.Struct({
  minimumBalance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [120000] }),
  ),
}).annotate({ jsonSchemaExamples: [{ minimumBalance: 120000 }] })

export type NotificationsV3 = Schema.Schema.Type<typeof NotificationsV3Schema>

export const SourceAccountResponseV3Schema = Schema.Struct({
  autoTopUpConfig: Schema.optionalKey(AutoTopUpConfigV3Schema),
  balance: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Decimal implied', jsonSchemaExamples: [1203489] }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{3}$/),
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Joe Customer'] }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An optional flag for whether the source account has been deleted. Only present in the response if true.',
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'An optional timestamp when the source account has been deleted. Only present in the response if deleted.',
      jsonSchemaExamples: ['2021-01-27T10:08:25.701Z'],
    }),
  ),
  fundingRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The funding reference (will not be set for DECOUPLED accounts).',
      jsonSchemaExamples: ['a1b2c3d4'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Source Account Id' }),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MyAccountName'] })),
  notifications: Schema.optionalKey(NotificationsV3Schema),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  physicalAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The physical account id (will not be set for DECOUPLED accounts).',
    }),
  ),
  physicalAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The physical account name (will not be set for DECOUPLED accounts).',
      jsonSchemaExamples: ['VELO_FBO_MYBANKA_USD'],
    }),
  ),
  pooled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The pooled account flag (will not be set for DECOUPLED accounts).',
    }),
  ),
  railsId: Schema.String.annotate({ jsonSchemaExamples: ['BOA_RAIL'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['FBO'] }),
  userDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An optional flag for whether the source account has been deleted by a user. Only present in the response if true.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SourceAccountResponseV3 = Schema.Schema.Type<typeof SourceAccountResponseV3Schema>

export const ListSourceAccountResponseV3LinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
      rel: 'first',
    },
  ],
})

export type ListSourceAccountResponseV3Links = Schema.Schema.Type<
  typeof ListSourceAccountResponseV3LinksSchema
>

export const ListSourceAccountResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(SourceAccountResponseV3Schema)),
  links: Schema.optionalKey(Schema.Array(ListSourceAccountResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedUserResponsePageSchema),
}).annotate({
  description: 'List Source Accounts Response Object',
  jsonSchemaExamples: [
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
})

export type ListSourceAccountResponseV3 = Schema.Schema.Type<
  typeof ListSourceAccountResponseV3Schema
>

export const PingSchema = SourceEventSchema.annotate({
  description: 'Ping event for testing the webhook integration. Can be initiated via the Web UI.',
})

export type Ping = Schema.Schema.Type<typeof PingSchema>

export const PayoutPayorIdsSchema = Schema.Struct({
  payoutFromPayorId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the Payor providing the source account for the payout',
    jsonSchemaExamples: ['35198f08-1c7b-4a91-8921-cd760ed92bca'],
  }),
  payoutToPayorId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the Payor that owns the Payee (on behalf of)',
    jsonSchemaExamples: ['3eb99144-6ebf-4b02-9483-ad86b2ff1bca'],
  }),
  submittingPayorId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the Payor that is submitting the payout',
    jsonSchemaExamples: ['ac207f97-663c-4429-9d57-ba5b35d6672d'],
  }),
}).annotate({ description: 'Holder for all payor ids associated with a Payout' })

export type PayoutPayorIds = Schema.Schema.Type<typeof PayoutPayorIdsSchema>

export const PaymentEventAllOfSchema = Schema.Struct({
  paymentId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of this payment within the Velo platform',
    jsonSchemaExamples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
  }),
  payorPaymentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of this payment in the payors system',
      jsonSchemaExamples: ['ourpayment-id12345'],
    }),
  ),
  payoutPayorIds: Schema.optionalKey(PayoutPayorIdsSchema),
})

export type PaymentEventAllOf = Schema.Schema.Type<typeof PaymentEventAllOfSchema>

export const PaymentEventSchema = (() => {
  const M0 = SourceEventSchema
  const M1 = PaymentEventAllOfSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all Payment Events' })

export type PaymentEvent = Schema.Schema.Type<typeof PaymentEventSchema>

export const PaymentStatusChangedAllOfSchema = Schema.Struct({
  status: Schema.String.annotate({
    description:
      'The new status of the payment. One of "SUBMITTED" "ACCEPTED" "REJECTED" "ACCEPTED_BY_RAILS" "CONFIRMED" "RETURNED" "WITHDRAWN"',
    jsonSchemaExamples: ['ACCEPTED'],
  }),
})

export type PaymentStatusChangedAllOf = Schema.Schema.Type<typeof PaymentStatusChangedAllOfSchema>

export const PaymentStatusChangedSchema = (() => {
  const M0 = PaymentEventSchema
  const M1 = PaymentStatusChangedAllOfSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all payment status changed events' })

export type PaymentStatusChanged = Schema.Schema.Type<typeof PaymentStatusChangedSchema>

export const PaymentRejectedOrReturnedAllOfSchema = Schema.Struct({
  reasonCode: Schema.String.annotate({
    description: 'The Velo code that indicates why the payment was rejected or returned',
    jsonSchemaExamples: ['VE0001'],
  }),
  reasonMessage: Schema.String.annotate({
    description: 'The description of why the payment was rejected or returned',
    jsonSchemaExamples: ['VE0001'],
  }),
})

export type PaymentRejectedOrReturnedAllOf = Schema.Schema.Type<
  typeof PaymentRejectedOrReturnedAllOfSchema
>

export const PaymentRejectedOrReturnedSchema = (() => {
  const M0 = PaymentStatusChangedSchema
  const M1 = PaymentRejectedOrReturnedAllOfSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all rejection or return payment events' })

export type PaymentRejectedOrReturned = Schema.Schema.Type<typeof PaymentRejectedOrReturnedSchema>

export const PayeeEventAllOfReasonsSchema = Schema.Struct({
  code: Schema.String.annotate({ jsonSchemaExamples: ['00001'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['payment channel disabled'] }),
})

export type PayeeEventAllOfReasons = Schema.Schema.Type<typeof PayeeEventAllOfReasonsSchema>

export const PayeeEventAllOfSchema = Schema.Struct({
  payeeId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of this payee within the Velo platform',
    jsonSchemaExamples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
  }),
  reasons: Schema.optionalKey(
    Schema.Array(PayeeEventAllOfReasonsSchema).annotate({
      description: 'The reasons for the event notification.',
    }),
  ),
})

export type PayeeEventAllOf = Schema.Schema.Type<typeof PayeeEventAllOfSchema>

export const PayeeEventSchema = (() => {
  const M0 = SourceEventSchema
  const M1 = PayeeEventAllOfSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all Payee Events' })

export type PayeeEvent = Schema.Schema.Type<typeof PayeeEventSchema>

export const OnboardingStatusChangedSchema = (() => {
  const M0 = PayeeEventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all onboarding status changed events' })

export type OnboardingStatusChanged = Schema.Schema.Type<typeof OnboardingStatusChangedSchema>

export const PayableStatusChangedSchema = (() => {
  const M0 = PayeeEventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all payable status changed events' })

export type PayableStatusChanged = Schema.Schema.Type<typeof PayableStatusChangedSchema>

export const PayeeDetailsChangedSchema = (() => {
  const M0 = PayeeEventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Base type for all payee details changed events' })

export type PayeeDetailsChanged = Schema.Schema.Type<typeof PayeeDetailsChangedSchema>

export const NotificationSchema = Schema.Struct({
  apiVersion: Schema.String.annotate({
    description: 'The API version of the notification schema',
    jsonSchemaExamples: ['1'],
  }),
  category: Schema.String.annotate({
    description:
      'The category that the notification relates to. One of "payment", "payee", "debit" or "system"',
    jsonSchemaExamples: ['payment'],
  }),
  eventName: Schema.String.annotate({
    description: 'The name of event that led to this notification',
    jsonSchemaExamples: ['payment.accepted'],
  }),
  sequenceNumber: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'This is a payor specific sequence number starting at 1 for the first notification sent',
      jsonSchemaExamples: [1234],
    }),
  source: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = PingSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('ping') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PaymentStatusChangedSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('payment_status_changed') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PaymentRejectedOrReturnedSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('payment_rejected_or_returned') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = OnboardingStatusChangedSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('onboarding_status_changed') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayableStatusChangedSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('payable_status_changed') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PayeeDetailsChangedSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('payee_details_changed') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DebitStatusChangedSchema
        const M1 = Schema.Struct({ sourceType: Schema.Literal('debit_status_changed') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({
      description: 'One of the available set of source event payloads',
      jsonSchemaExamples: [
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
    }),
  ),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const OfacStatusV4Schema = Schema.String.annotate({
  description: 'OFAC status. One of the following values: PENDING, PASSED, FAILED',
})

export type OfacStatusV4 = Schema.Schema.Type<typeof OfacStatusV4Schema>

export const OnboardedStatusV3Schema = Schema.String.annotate({
  description:
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV3 = Schema.Schema.Type<typeof OnboardedStatusV3Schema>

export const OnboardedStatusV32Schema = Schema.String.annotate({
  description:
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV32 = Schema.Schema.Type<typeof OnboardedStatusV32Schema>

export const OnboardedStatusV4Schema = Schema.String.annotate({
  description:
    'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV4 = Schema.Schema.Type<typeof OnboardedStatusV4Schema>

export const OnboardedStatusV42Schema = Schema.String.annotate({
  description:
    'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
})

export type OnboardedStatusV42 = Schema.Schema.Type<typeof OnboardedStatusV42Schema>

export const PageForResponseSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  totalElements: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 },
  ],
})

export type PageForResponse = Schema.Schema.Type<typeof PageForResponseSchema>

export const PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema =
  Schema.Struct({
    content: Schema.optionalKey(Schema.Array(FundingPayorStatusAuditResponseSchema)),
    links: Schema.optionalKey(Schema.Array(LinkForResponseSchema)),
    page: Schema.optionalKey(PageForResponseSchema),
  }).annotate({
    jsonSchemaExamples: [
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
  })

export type PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse =
  Schema.Schema.Type<
    typeof PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema
  >

export const PayeeInvitationStatusResponseV3Schema = Schema.Struct({
  gracePeriodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20'] }),
  ),
  invitationStatus: Schema.String.annotate({
    description:
      'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
  }),
  payeeId: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
      invitationStatus: 'invitationStatus',
      payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
    },
  ],
})

export type PayeeInvitationStatusResponseV3 = Schema.Schema.Type<
  typeof PayeeInvitationStatusResponseV3Schema
>

export const PagedPayeeInvitationStatusResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PayeeInvitationStatusResponseV3Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Payees Invitation Status Object',
  jsonSchemaExamples: [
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
})

export type PagedPayeeInvitationStatusResponseV3 = Schema.Schema.Type<
  typeof PagedPayeeInvitationStatusResponseV3Schema
>

export const PayeeInvitationStatusResponseV4Schema = Schema.Struct({
  gracePeriodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20'] }),
  ),
  invitationStatus: Schema.String.annotate({
    description:
      'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
  }),
  payeeId: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
      invitationStatus: 'invitationStatus',
      payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
    },
  ],
})

export type PayeeInvitationStatusResponseV4 = Schema.Schema.Type<
  typeof PayeeInvitationStatusResponseV4Schema
>

export const PagedPayeeInvitationStatusResponseV4Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PayeeInvitationStatusResponseV4Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Payees Invitation Status Object',
  jsonSchemaExamples: [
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
})

export type PagedPayeeInvitationStatusResponseV4 = Schema.Schema.Type<
  typeof PagedPayeeInvitationStatusResponseV4Schema
>

export const PagedPayeeResponseV3PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 },
  ],
})

export type PagedPayeeResponseV3Page = Schema.Schema.Type<typeof PagedPayeeResponseV3PageSchema>

export const PagedPayeeResponseV3SummarySchema = Schema.Struct({
  totalInvitedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  totalOnboardedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  totalPayeesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  totalRegisteredCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  totalWatchlistFailedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      totalInvitedCount: 10,
      totalOnboardedCount: 10,
      totalPayeesCount: 10,
      totalRegisteredCount: 10,
      totalWatchlistFailedCount: 0,
    },
  ],
})

export type PagedPayeeResponseV3Summary = Schema.Schema.Type<
  typeof PagedPayeeResponseV3SummarySchema
>

export const PagedPayeeResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(GetPayeeListResponseV3Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeResponseV3PageSchema),
  summary: Schema.optionalKey(PagedPayeeResponseV3SummarySchema),
}).annotate({
  description: 'List Payees Response Object',
  jsonSchemaExamples: [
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
})

export type PagedPayeeResponseV3 = Schema.Schema.Type<typeof PagedPayeeResponseV3Schema>

export const PagedPayeeResponseV4Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(GetPayeeListResponseV4Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeResponseV3PageSchema),
  summary: Schema.optionalKey(PagedPayeeResponseV3SummarySchema),
}).annotate({
  description: 'List Payees Response Object',
  jsonSchemaExamples: [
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
})

export type PagedPayeeResponseV4 = Schema.Schema.Type<typeof PagedPayeeResponseV4Schema>

export const PayoutCompanyV3Schema = Schema.Struct({
  companyName: Schema.String.annotate({ jsonSchemaExamples: ['ACME Anvils PLC'] }),
}).annotate({ jsonSchemaExamples: [{ companyName: 'ACME Anvils PLC' }] })

export type PayoutCompanyV3 = Schema.Schema.Type<typeof PayoutCompanyV3Schema>

export const PayoutNameV3Schema = Schema.Struct({
  firstName: Schema.String.annotate({ jsonSchemaExamples: ['Fred'] }),
  lastName: Schema.String.annotate({ jsonSchemaExamples: ['Flintstone'] }),
}).annotate({ jsonSchemaExamples: [{ firstName: 'Fred', lastName: 'Flintstone' }] })

export type PayoutNameV3 = Schema.Schema.Type<typeof PayoutNameV3Schema>

export const PayoutIndividualV3Schema = Schema.Struct({ name: PayoutNameV3Schema }).annotate({
  jsonSchemaExamples: [{ name: { firstName: 'Fred', lastName: 'Flintstone' } }],
})

export type PayoutIndividualV3 = Schema.Schema.Type<typeof PayoutIndividualV3Schema>

export const PayoutPayeeV3Schema = Schema.Struct({
  company: Schema.optionalKey(PayoutCompanyV3Schema),
  individual: Schema.optionalKey(PayoutIndividualV3Schema),
  payeeId: Schema.String.check(Schema.isUUID()),
}).annotate({
  description:
    'Payee data associated with a payment. Either individual or company must be populated',
  jsonSchemaExamples: [
    {
      company: { companyName: 'ACME Anvils PLC' },
      individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
      payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type PayoutPayeeV3 = Schema.Schema.Type<typeof PayoutPayeeV3Schema>

export const PaymentV3Schema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount of the payment in minor units',
      jsonSchemaExamples: [10000],
    }),
  ),
  autoWithdrawnReasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Populated only if the payment was automatically withdrawn during instruction for being invalid',
      jsonSchemaExamples: ['VE0003'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description: 'The currency that the payment was made in',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  payee: Schema.optionalKey(PayoutPayeeV3Schema),
  paymentId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the payment',
    jsonSchemaExamples: ['859af785-223b-4d5b-a708-5fa57f006dbb'],
  }),
  paymentMemo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
      jsonSchemaExamples: ['INV00112'],
    }),
  ),
  paymentMetadata: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      jsonSchemaExamples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
    }),
  ),
  payorPaymentId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description: 'A reference identifier for the payor for the given payee payment',
      jsonSchemaExamples: ['123211321ABSD'],
    }),
  ),
  railsId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the 3rd party system involved in making this payment',
      jsonSchemaExamples: ['SVB'],
    }),
  ),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The remoteId supplied by the payor that identifies the payee',
      jsonSchemaExamples: ['remoteIdVal123'],
    }),
  ),
  remoteSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: '<p>The identifier for the remote payments system if not Velo</p>\n',
      jsonSchemaExamples: ['OB012'],
    }),
  ),
  sourceAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the source account to debit the payment from',
      jsonSchemaExamples: ['Chase Bank Account'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current status of payment. One of the following values: SUBMITTED, ACCEPTED, REJECTED, WITHDRAWN, RETURNED, AWAITING_FUNDS, FUNDED, UNFUNDED, CANCELLED, BANK_PAYMENT_REQUESTED',
      jsonSchemaExamples: ['AWAITING_FUNDS'],
    }),
  ),
  transmissionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The transmission method of the payment. One of the following values: ACH, SAME_DAY_ACH, WIRE, LOCAL, SWIFT',
      jsonSchemaExamples: ['LOCAL'],
    }),
  ),
  withdrawable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can this paynent be withdrawn',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentV3 = Schema.Schema.Type<typeof PaymentV3Schema>

export const PagedPaymentsResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentV3Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Payees Response Object',
  jsonSchemaExamples: [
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
})

export type PagedPaymentsResponseV3 = Schema.Schema.Type<typeof PagedPaymentsResponseV3Schema>

export const RoleSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'the name of the role',
    jsonSchemaExamples: ['payor.admin'],
  }),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const UserResponseSchema = Schema.Struct({
  companyName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The payor or payee company name or null if the user is not a payor or payee user\n',
      jsonSchemaExamples: ['Acme Corp'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'the email address of the user',
      jsonSchemaExamples: ['foo@example.com'],
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The payorId or payeeId or null if the user is not a payor or payee user\n',
      jsonSchemaExamples: ['7fffa261-ac68-49e6-b605-d24a444d9206'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['John'] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the user',
      jsonSchemaExamples: ['8bbf301c-948f-4445-b411-357eec53e441'],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Doe'] }),
  ),
  lockedOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true the user is currently locked out and unable to log in',
      jsonSchemaExamples: [true],
    }),
  ),
  lockedOutTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'A timestamp showing when the user was locked out\nIf null then the user is not currently locked out\n',
    }),
  ),
  mfaStatus: Schema.optionalKey(
    Schema.Literals(['REGISTERED', 'UNREGISTERED']).annotate({
      description: 'The status of the MFA device',
      jsonSchemaExamples: ['REGISTERED'],
    }),
  ),
  mfaType: Schema.optionalKey(
    Schema.Literals(['SMS', 'YUBIKEY', 'TOTP']).annotate({
      description: 'The type of the MFA device',
      jsonSchemaExamples: ['TOTP'],
    }),
  ),
  primaryContactNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
      description: 'The main contact number for the user\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(RoleSchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description: 'The role(s) for the user\n',
        jsonSchemaExamples: [['payor.admin']],
      }),
  ),
  secondaryContactNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
      description: 'The secondary contact number for the user\n',
      jsonSchemaExamples: ['11235555550'],
    }),
  ),
  smsNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
      description: 'The phone number of a device that the user can receive sms messages on\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ENABLED', 'DISABLED', 'PENDING']).annotate({
      description:
        'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
      jsonSchemaExamples: ['ENABLED'],
    }),
  ),
  userType: Schema.optionalKey(
    Schema.Literals(['BACKOFFICE', 'PAYOR', 'PAYEE']).annotate({
      description: 'Indicates the type of user. Could be BACKOFFICE, PAYOR or PAYEE.',
      jsonSchemaExamples: ['PAYOR'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const PagedUserResponseLinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
      rel: 'first',
    },
  ],
})

export type PagedUserResponseLinks = Schema.Schema.Type<typeof PagedUserResponseLinksSchema>

export const PagedUserResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(UserResponseSchema)),
  links: Schema.optionalKey(Schema.Array(PagedUserResponseLinksSchema)),
  page: Schema.optionalKey(PagedUserResponsePageSchema),
}).annotate({
  description: 'List Users Response Object',
  jsonSchemaExamples: [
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
})

export type PagedUserResponse = Schema.Schema.Type<typeof PagedUserResponseSchema>

export const PasswordRequestSchema = Schema.Struct({
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description: 'a password that passes validation',
    jsonSchemaExamples: ['My_strong_password'],
  }),
}).annotate({ jsonSchemaExamples: [{ password: 'My_strong_password' }] })

export type PasswordRequest = Schema.Schema.Type<typeof PasswordRequestSchema>

export const PayeeAddressV3Schema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  country: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
  ).annotate({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['US'],
  }),
  countyOrProvince: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  zipOrPostcode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['33945'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeeAddressV3 = Schema.Schema.Type<typeof PayeeAddressV3Schema>

export const PayeeAddressV4Schema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  country: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['US'] }),
  countyOrProvince: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  zipOrPostcode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['33945'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeeAddressV4 = Schema.Schema.Type<typeof PayeeAddressV4Schema>

export const PayeeDeltaV3Schema = Schema.Struct({
  dbaName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Payee DBA Name'] })),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Payee1'] })),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['payee1@example.com'] }),
  ),
  onboardedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
    }),
  ),
  payeeCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
  payeeId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['payee_1'] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeeDeltaV3 = Schema.Schema.Type<typeof PayeeDeltaV3Schema>

export const PayeeDeltaResponseV3LinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      rel: 'first',
    },
  ],
})

export type PayeeDeltaResponseV3Links = Schema.Schema.Type<typeof PayeeDeltaResponseV3LinksSchema>

export const PayeeDeltaResponseV3PageSchema = Schema.Struct({
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 },
  ],
})

export type PayeeDeltaResponseV3Page = Schema.Schema.Type<typeof PayeeDeltaResponseV3PageSchema>

export const PayeeDeltaResponseV3Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PayeeDeltaV3Schema)),
  links: Schema.optionalKey(Schema.Array(PayeeDeltaResponseV3LinksSchema)),
  page: Schema.optionalKey(PayeeDeltaResponseV3PageSchema),
}).annotate({
  description: 'List Payee Changes Response Object',
  jsonSchemaExamples: [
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
})

export type PayeeDeltaResponseV3 = Schema.Schema.Type<typeof PayeeDeltaResponseV3Schema>

export const PayeeDeltaV4Schema = Schema.Struct({
  dbaName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Payee DBA Name'] })),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Payee1'] })),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['payee1@example.com'] }),
  ),
  onboardedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
    }),
  ),
  payeeCountry: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  payeeId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['payee_1'] }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeeDeltaV4 = Schema.Schema.Type<typeof PayeeDeltaV4Schema>

export const PayeeDeltaResponseV4LinksSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      ],
    }),
  ),
  rel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first'] })),
}).annotate({
  jsonSchemaExamples: [
    {
      href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
      rel: 'first',
    },
  ],
})

export type PayeeDeltaResponseV4Links = Schema.Schema.Type<typeof PayeeDeltaResponseV4LinksSchema>

export const PayeeDeltaResponseV4Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PayeeDeltaV4Schema)),
  links: Schema.optionalKey(Schema.Array(PayeeDeltaResponseV4LinksSchema)),
  page: Schema.optionalKey(PayeeDeltaResponseV3PageSchema),
}).annotate({
  description: 'List Payee Changes Response Object',
  jsonSchemaExamples: [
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
})

export type PayeeDeltaResponseV4 = Schema.Schema.Type<typeof PayeeDeltaResponseV4Schema>

export const PayeeDetailResponseV3Schema = Schema.Struct({
  acceptTermsAndConditionsTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp when the payee last accepted T&Cs',
      jsonSchemaExamples: ['2019-01-20T09:00:00Z'],
      readOnly: true,
    }),
  ),
  address: Schema.optionalKey(PayeeAddressV3Schema),
  cellphoneNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
  ),
  challenge: Schema.optionalKey(ChallengeV3Schema),
  company: Schema.optionalKey(CompanyV3Schema),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  disabledComment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['reason for disabled'] }),
  ),
  disabledUpdatedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bob'] })),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  enhancedKycCompleted: Schema.optionalKey(Schema.Boolean),
  gracePeriodEndDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20'], readOnly: true }),
  ),
  individual: Schema.optionalKey(IndividualV3Schema),
  kycCompletedTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'] }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  marketingOptInDecision: Schema.optionalKey(Schema.Boolean),
  marketingOptInTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'] }),
  ),
  onboardedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
    }),
  ),
  pausePayment: Schema.optionalKey(Schema.Boolean),
  pausePaymentTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'] }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  payeeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  ),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV3Schema)).annotate({ readOnly: true }),
  ),
  watchlistOverrideComment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['watchlist override comment'] }),
  ),
  watchlistOverrideExpiresAtTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  watchlistStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
    }),
  ),
  watchlistStatusUpdatedTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeeDetailResponseV3 = Schema.Schema.Type<typeof PayeeDetailResponseV3Schema>

export const PayeeDetailResponseV4Schema = Schema.Struct({
  acceptTermsAndConditionsTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp when the payee last accepted T&Cs',
      jsonSchemaExamples: ['2019-01-20T09:00:00Z'],
      readOnly: true,
    }),
  ),
  address: Schema.optionalKey(PayeeAddressV4Schema),
  cellphoneNumber: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
  ),
  challenge: Schema.optionalKey(ChallengeV4Schema),
  company: Schema.optionalKey(CompanyV4Schema),
  country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
  disabledComment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['reason for disabled'] }),
  ),
  disabledUpdatedTimestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bob'] })),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  enhancedKycCompleted: Schema.optionalKey(Schema.Boolean),
  gracePeriodEndDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20'], readOnly: true }),
  ),
  individual: Schema.optionalKey(IndividualV4Schema),
  kycCompletedTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'] }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  marketingOptInDecision: Schema.optionalKey(Schema.Boolean),
  marketingOptInTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'] }),
  ),
  onboardedStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
    }),
  ),
  pausePayment: Schema.optionalKey(Schema.Boolean),
  pausePaymentTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'] }),
  ),
  payeeId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      readOnly: true,
    }),
  ),
  payeeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of Payee. One of the following values: Individual, Company',
    }),
  ),
  payorRefs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PayeePayorRefV4Schema)).annotate({ readOnly: true }),
  ),
  watchlistOverrideComment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['watchlist override comment'] }),
  ),
  watchlistOverrideExpiresAtTimestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-20T09:00:00Z'] }),
  ),
  watchlistStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
    }),
  ),
  watchlistStatusUpdatedTimestamp: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['2019-01-20T09:00:00+00:00'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayeeDetailResponseV4 = Schema.Schema.Type<typeof PayeeDetailResponseV4Schema>

export const PayeeTypeSchema = Schema.Literals(['COMPANY', 'INDIVIDUAL']).annotate({
  jsonSchemaExamples: ['COMPANY'],
})

export type PayeeType = Schema.Schema.Type<typeof PayeeTypeSchema>

export const PayeeType2Schema = Schema.String.annotate({
  description: 'Type of Payee. One of the following values: Individual, Company',
})

export type PayeeType2 = Schema.Schema.Type<typeof PayeeType2Schema>

export const PayeeUserSelfUpdateRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description: 'the email address of the user',
      jsonSchemaExamples: ['foo@example.com'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['John'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['Doe'] }),
  ),
  primaryContactNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The main contact number for the user\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
  secondaryContactNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The secondary contact number for the user\n',
      jsonSchemaExamples: ['11235555550'],
    }),
  ),
  smsNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The phone number of a device that the user can receive sms messages on\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
}).annotate({
  description:
    '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
  jsonSchemaExamples: [
    {
      email: 'foo@example.com',
      firstName: 'John',
      lastName: 'Doe',
      primaryContactNumber: '11235555555',
      secondaryContactNumber: '11235555550',
      smsNumber: '11235555555',
    },
  ],
})

export type PayeeUserSelfUpdateRequest = Schema.Schema.Type<typeof PayeeUserSelfUpdateRequestSchema>

export const PaymentAuditCurrencySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({ description: 'ISO-4217 3 character currency code', jsonSchemaExamples: ['EUR'] })

export type PaymentAuditCurrency = Schema.Schema.Type<typeof PaymentAuditCurrencySchema>

export const PaymentAuditCurrencyV3Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({ description: 'ISO 3 character currency code' })

export type PaymentAuditCurrencyV3 = Schema.Schema.Type<typeof PaymentAuditCurrencyV3Schema>

export const PaymentChannelRuleSchema = Schema.Struct({
  displayName: Schema.String.annotate({
    description: 'User friendly name',
    jsonSchemaExamples: ['Account Name'],
  }),
  displayOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  element: Schema.String.annotate({
    description:
      '<p>the rule element</p>\n<p>will match a given element name for a payment channel configuration\n',
    jsonSchemaExamples: ['accountName'],
  }),
  maxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'maximum length of the element data',
      jsonSchemaExamples: [50],
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'mininum length of the element data',
      jsonSchemaExamples: [5],
    }),
  ),
  required: Schema.Boolean.annotate({ description: 'is this element required' }),
  validation: Schema.String.annotate({
    description: 'a regex to validate the element data',
    jsonSchemaExamples: ['^[0-9]{6,11}$'],
  }),
}).annotate({
  description:
    'Rules that will get applied when creating or updating a payment channel for the given country',
  jsonSchemaExamples: [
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
})

export type PaymentChannelRule = Schema.Schema.Type<typeof PaymentChannelRuleSchema>

export const PaymentChannelCountrySchema = Schema.Struct({
  isoCountryCode: Schema.String.annotate({
    description: 'The ISO code for the country',
    jsonSchemaExamples: ['US'],
  }),
  rules: Schema.Array(PaymentChannelRuleSchema).annotate({
    description: 'The rules for the given country',
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentChannelCountry = Schema.Schema.Type<typeof PaymentChannelCountrySchema>

export const PaymentChannelRulesResponseSchema = Schema.Struct({
  bank: Schema.optionalKey(Schema.Array(PaymentChannelCountrySchema)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentChannelRulesResponse = Schema.Schema.Type<
  typeof PaymentChannelRulesResponseSchema
>

export const PaymentDeltaSchema = Schema.Struct({
  paymentAmount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  paymentCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
  paymentId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  payorPaymentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payoutId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  sourceAmount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sourceCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentDelta = Schema.Schema.Type<typeof PaymentDeltaSchema>

export const PaymentDeltaResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentDeltaSchema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Payment Changes Response Object',
  jsonSchemaExamples: [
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
})

export type PaymentDeltaResponse = Schema.Schema.Type<typeof PaymentDeltaResponseSchema>

export const PaymentDeltaV1Schema = Schema.Struct({
  paymentAmount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  paymentCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
  paymentId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  payorPaymentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  payoutId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  sourceAmount: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sourceCurrency: Schema.optionalKey(Schema.NullOr(Schema.String)),
  status: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PaymentDeltaV1 = Schema.Schema.Type<typeof PaymentDeltaV1Schema>

export const PaymentDeltaResponseV1Schema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(PaymentDeltaV1Schema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Payment Changes Response Object',
  jsonSchemaExamples: [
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
})

export type PaymentDeltaResponseV1 = Schema.Schema.Type<typeof PaymentDeltaResponseV1Schema>

export const PaymentRailsSchema = Schema.String.annotate({
  description: 'The id of the payment rails',
})

export type PaymentRails = Schema.Schema.Type<typeof PaymentRailsSchema>

export const PayorAddressSchema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  country: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['US'] }),
  countyOrProvince: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  zipOrPostcode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['33945'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayorAddress = Schema.Schema.Type<typeof PayorAddressSchema>

export const PayorAddressV2Schema = Schema.Struct({
  city: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Key West'] }),
  country: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['US'] }),
  countyOrProvince: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['FL'] }),
  ),
  line1: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['500 Duval St'] }),
  line2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line3: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  line4: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ),
  zipOrPostcode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['33945'] }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayorAddressV2 = Schema.Schema.Type<typeof PayorAddressV2Schema>

export const PayorAmlTransactionSchema = Schema.Struct({
  credit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  creditCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  dateFundingRequested: Schema.optionalKey(Schema.String),
  debit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  debitCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  fundingType: Schema.optionalKey(Schema.String),
  fxApplied: Schema.optionalKey(Schema.Number),
  payeeEmail: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  payeeName: Schema.optionalKey(Schema.String),
  payeeType: Schema.optionalKey(Schema.String),
  paymentAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  paymentCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  paymentMemo: Schema.optionalKey(Schema.String),
  paymentRails: Schema.optionalKey(Schema.String),
  paymentStatus: Schema.optionalKey(Schema.String),
  payorPaymentId: Schema.optionalKey(Schema.String),
  rejectReason: Schema.optionalKey(Schema.String),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Remote ID of the Payee, set by Payor' }),
  ),
  reportTransactionType: Schema.optionalKey(Schema.String),
  returnCode: Schema.optionalKey(Schema.String),
  returnDescription: Schema.optionalKey(Schema.String),
  returnFee: Schema.optionalKey(Schema.String),
  returnFeeCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  returnFeeDescription: Schema.optionalKey(Schema.String),
  sourceAccount: Schema.optionalKey(Schema.String),
  transactionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transactionTime: Schema.optionalKey(Schema.String),
})

export type PayorAmlTransaction = Schema.Schema.Type<typeof PayorAmlTransactionSchema>

export const PayorAmlTransactionV3Schema = Schema.Struct({
  credit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  creditCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  dateFundingRequested: Schema.optionalKey(Schema.String),
  debit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  debitCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  fundingType: Schema.optionalKey(Schema.String),
  fxApplied: Schema.optionalKey(Schema.Number),
  payeeType: Schema.optionalKey(Schema.String),
  paymentAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  paymentCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  paymentMemo: Schema.optionalKey(Schema.String),
  paymentRails: Schema.optionalKey(Schema.String),
  paymentStatus: Schema.optionalKey(Schema.String),
  payorPaymentId: Schema.optionalKey(Schema.String),
  rejectReason: Schema.optionalKey(Schema.String),
  remoteId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Remote ID of the Payee, set by Payor' }),
  ),
  reportTransactionType: Schema.optionalKey(Schema.String),
  returnCode: Schema.optionalKey(Schema.String),
  returnDescription: Schema.optionalKey(Schema.String),
  returnFee: Schema.optionalKey(Schema.String),
  returnFeeCurrency: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 3 character currency code' }),
  ),
  returnFeeDescription: Schema.optionalKey(Schema.String),
  sourceAccount: Schema.optionalKey(Schema.String),
  transactionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transactionTime: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayorAmlTransactionV3 = Schema.Schema.Type<typeof PayorAmlTransactionV3Schema>

export const PayorBrandingResponseSchema = Schema.Struct({
  collectiveAlias: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'How the payor has chosen to refer to payees',
      jsonSchemaExamples: ['Contractors'],
    }),
  ),
  dbaName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The payor’s 'Doing Business As' name",
      jsonSchemaExamples: ['Key West Imports'],
    }),
  ),
  logoUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      '<p>The URL to use for this payor’s logo</p>\n<p>This will be an immutable system-generated URL</p>\n',
    jsonSchemaExamples: [
      'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
    ],
  }),
  payorName: Schema.String.annotate({
    description: 'The name of the payor',
    jsonSchemaExamples: ['Key West Imports, Inc'],
  }),
  supportContact: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The payor’s support contact address',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      collectiveAlias: 'Contractors',
      dbaName: 'Key West Imports',
      logoUrl: 'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
      payorName: 'Key West Imports, Inc',
      supportContact: 'support@example.com',
    },
  ],
})

export type PayorBrandingResponse = Schema.Schema.Type<typeof PayorBrandingResponseSchema>

export const PayorCreateApiKeyRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description: 'Description of the key.',
      jsonSchemaExamples: ['Key for iOS mobile application'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'A name for the key.', jsonSchemaExamples: ['iOS Key'] }),
  roles: Schema.Array(
    Schema.Literals(['velo.payor.admin', 'velo.payor.support']).annotate({
      description: 'Name of role',
    }),
  )
    .check(Schema.isBetweenLength(1, 1))
    .annotate({
      description:
        '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
      jsonSchemaExamples: [['velo.payor.admin']],
    }),
}).annotate({
  jsonSchemaExamples: [
    { description: 'Key for iOS mobile application', name: 'iOS Key', roles: ['velo.payor.admin'] },
  ],
})

export type PayorCreateApiKeyRequest = Schema.Schema.Type<typeof PayorCreateApiKeyRequestSchema>

export const PayorCreateApiKeyResponseSchema = Schema.Struct({
  apiKey: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'API Key',
      jsonSchemaExamples: ['385d4506-e7dd-446e-a092-5f30b98e7b26'],
    }),
  ),
  apiSecret: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'API Secret',
      jsonSchemaExamples: ['f25767d9-342a-48ac-a788-0a7a38ae6fb3'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      apiKey: '385d4506-e7dd-446e-a092-5f30b98e7b26',
      apiSecret: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
    },
  ],
})

export type PayorCreateApiKeyResponse = Schema.Schema.Type<typeof PayorCreateApiKeyResponseSchema>

export const PayorCreateApplicationRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).annotate({
      description: 'Description of the application.',
      jsonSchemaExamples: ['SAP Application integration'],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name of the application.', jsonSchemaExamples: ['SAP'] }),
}).annotate({ jsonSchemaExamples: [{ description: 'SAP Application integration', name: 'SAP' }] })

export type PayorCreateApplicationRequest = Schema.Schema.Type<
  typeof PayorCreateApplicationRequestSchema
>

export const PayorEmailOptOutRequestSchema = Schema.Struct({
  reminderEmailsOptOut: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ reminderEmailsOptOut: true }] })

export type PayorEmailOptOutRequest = Schema.Schema.Type<typeof PayorEmailOptOutRequestSchema>

export const PayorLinksResponseLinksSchema = Schema.Struct({
  fromPayorId: Schema.String.check(Schema.isUUID()),
  linkId: Schema.String.check(Schema.isUUID()),
  linkType: Schema.String.annotate({
    description: 'The type of the link. One of the following values: PARENT_OF',
  }),
  toPayorId: Schema.String.check(Schema.isUUID()),
}).annotate({
  jsonSchemaExamples: [
    {
      fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      linkType: 'linkType',
      toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type PayorLinksResponseLinks = Schema.Schema.Type<typeof PayorLinksResponseLinksSchema>

export const PayorLinksResponsePayorsSchema = Schema.Struct({
  kycState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current KYC state. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
    }),
  ),
  payorId: Schema.String.check(Schema.isUUID()),
  payorName: Schema.String,
  primaryContactEmail: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      kycState: 'kycState',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorName: 'payorName',
      primaryContactEmail: 'primaryContactEmail',
    },
  ],
})

export type PayorLinksResponsePayors = Schema.Schema.Type<typeof PayorLinksResponsePayorsSchema>

export const PayorLinksResponseSchema = Schema.Struct({
  links: Schema.optionalKey(Schema.Array(PayorLinksResponseLinksSchema)),
  payors: Schema.optionalKey(Schema.Array(PayorLinksResponsePayorsSchema)),
}).annotate({
  description: 'List Payor Links Response Object',
  jsonSchemaExamples: [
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
})

export type PayorLinksResponse = Schema.Schema.Type<typeof PayorLinksResponseSchema>

export const PayorLogoRequestSchema = Schema.Struct({
  logo: Schema.optionalKey(Schema.instanceOf(File)),
})

export type PayorLogoRequest = Schema.Schema.Type<typeof PayorLogoRequestSchema>

export const TransmissionTypesSchema = Schema.Struct({
  ACH: Schema.Boolean.annotate({
    description: 'Whether the Payor is allowed to pay via ACH',
    jsonSchemaExamples: [true],
  }),
  SAME_DAY_ACH: Schema.Boolean.annotate({
    description: 'Whether the Payor is allowed to pay via same day ACH',
    jsonSchemaExamples: [true],
  }),
  WIRE: Schema.Boolean.annotate({
    description: 'Whether the Payor is allowed to pay via wire',
    jsonSchemaExamples: [true],
  }),
}).annotate({ jsonSchemaExamples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] })

export type TransmissionTypes = Schema.Schema.Type<typeof TransmissionTypesSchema>

export const PayorV1Schema = Schema.Struct({
  address: Schema.optionalKey(PayorAddressSchema),
  allowsLanguageChoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the payor allows language choice in the UI.',
    }),
  ),
  collectiveAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How the payor has chosen to refer to payees.',
      jsonSchemaExamples: ['Payee'],
    }),
  ),
  dbaName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The payor’s 'Doing Business As' name.",
      jsonSchemaExamples: ['Some Biz'],
    }),
  ),
  fundingAccountAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The funding account name to be used for the payor.',
      jsonSchemaExamples: ['Example Corp BOA'],
    }),
  ),
  fundingAccountAccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The funding account number to be used for the payor.',
      jsonSchemaExamples: ['1234567890123'],
    }),
  ),
  fundingAccountRoutingNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The funding account routing number to be used for the payor.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  includesReports: Schema.optionalKey(Schema.Boolean),
  kycState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
      jsonSchemaExamples: ['PASSED_KYC'],
      readOnly: true,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payor’s language preference. Must be one of [EN, FR].',
      jsonSchemaExamples: ['EN'],
    }),
  ),
  manualLockout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the payor has been manually locked by the backoffice.',
    }),
  ),
  maxMasterPayorAdmins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  payeeGracePeriodDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The grace period for paying payees in days.',
      readOnly: true,
    }),
  ),
  payeeGracePeriodProcessingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether grace period processing is enabled.',
      readOnly: true,
    }),
  ),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  payorName: Schema.String.annotate({
    description: 'The name of the payor.',
    jsonSchemaExamples: ['Example, Corp'],
  }),
  primaryContactEmail: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Primary contact email for the payor.',
      jsonSchemaExamples: ['joe.buck@example.com'],
    }),
  ),
  primaryContactName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of primary contact for the payor.',
      jsonSchemaExamples: ['Joe Buck'],
    }),
  ),
  primaryContactPhone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary contact phone number for the payor.',
      jsonSchemaExamples: ['123-123-1234'],
    }),
  ),
  reminderEmailsOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the payor has opted-out of reminder emails being sent.',
      readOnly: true,
    }),
  ),
  supportContact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payor’s support contact email address.',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  transmissionTypes: Schema.optionalKey(TransmissionTypesSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayorV1 = Schema.Schema.Type<typeof PayorV1Schema>

export const TransmissionTypes2Schema = Schema.Struct({
  ACH: Schema.Boolean.annotate({
    description: 'Whether the Payor is allowed to pay via ACH',
    jsonSchemaExamples: [true],
  }),
  SAME_DAY_ACH: Schema.Boolean.annotate({
    description: 'Whether the Payor is allowed to pay via same day ACH',
    jsonSchemaExamples: [true],
  }),
  WIRE: Schema.Boolean.annotate({
    description: 'Whether the Payor is allowed to pay via wire',
    jsonSchemaExamples: [true],
  }),
}).annotate({ jsonSchemaExamples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] })

export type TransmissionTypes2 = Schema.Schema.Type<typeof TransmissionTypes2Schema>

export const PayorV2Schema = Schema.Struct({
  address: Schema.optionalKey(PayorAddressV2Schema),
  allowsLanguageChoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the payor allows language choice in the UI.',
    }),
  ),
  collectiveAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How the payor has chosen to refer to payees.',
      jsonSchemaExamples: ['Payee'],
    }),
  ),
  dbaName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The payor’s 'Doing Business As' name.",
      jsonSchemaExamples: ['Some Biz'],
    }),
  ),
  includesReports: Schema.optionalKey(Schema.Boolean),
  kycState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
      jsonSchemaExamples: ['PASSED_KYC'],
      readOnly: true,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payor’s language preference. Must be one of [EN, FR]',
      jsonSchemaExamples: ['EN'],
    }),
  ),
  managingPayees: Schema.optionalKey(Schema.Boolean),
  manualLockout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the payor has been manually locked by the backoffice.',
    }),
  ),
  maxMasterPayorAdmins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  openBankingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is Open Banking supported for this payor' }),
  ),
  payeeGracePeriodDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The grace period for paying payees in days.',
      readOnly: true,
    }),
  ),
  payeeGracePeriodProcessingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether grace period processing is enabled.',
      readOnly: true,
    }),
  ),
  paymentRails: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the payment rails' }),
  ),
  payorId: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  payorName: Schema.String.annotate({
    description: 'The name of the payor.',
    jsonSchemaExamples: ['Example, Corp'],
  }),
  payorXid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier that an external system uses to reference the payor in their system',
      jsonSchemaExamples: ['ABC_201234'],
    }),
  ),
  primaryContactEmail: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Primary contact email for the payor.',
      jsonSchemaExamples: ['joe.buck@example.com'],
    }),
  ),
  primaryContactName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of primary contact for the payor.',
      jsonSchemaExamples: ['Joe Buck'],
    }),
  ),
  primaryContactPhone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary contact phone number for the payor.',
      jsonSchemaExamples: ['123-123-1234'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source of the payorXid, default is null which means Velo',
    }),
  ),
  reminderEmailsOptOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the payor has opted-out of reminder emails being sent.',
      readOnly: true,
    }),
  ),
  remoteSystemIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['REMOTE_SYSTEM_ID'] })).annotate({
      description: 'The payor’s supported remote systems by id',
    }),
  ),
  supportContact: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payor’s support contact email address.',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  transmissionTypes: Schema.optionalKey(TransmissionTypes2Schema),
  usdTxnValueReportingThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'USD in minor units',
      jsonSchemaExamples: [1000000],
    }),
  ),
  wuCustomerId: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayorV2 = Schema.Schema.Type<typeof PayorV2Schema>

export const PayoutScheduleV3Schema = Schema.Struct({
  notificationsEnabled: Schema.Boolean,
  scheduleStatus: Schema.String.annotate({
    description:
      'The current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
    jsonSchemaExamples: ['SCHEDULED'],
  }),
  scheduledAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scheduledByPrincipalId: Schema.String.annotate({
    description: 'ID of the user or application that scheduled the payout',
    jsonSchemaExamples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'],
  }),
  scheduledFor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
  jsonSchemaExamples: [
    {
      notificationsEnabled: true,
      scheduleStatus: 'SCHEDULED',
      scheduledAt: '2000-01-23T04:56:07.000+00:00',
      scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
      scheduledFor: '2000-01-23T04:56:07.000+00:00',
    },
  ],
})

export type PayoutScheduleV3 = Schema.Schema.Type<typeof PayoutScheduleV3Schema>

export const PayoutStatusSchema = Schema.String.annotate({
  description:
    'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
})

export type PayoutStatus = Schema.Schema.Type<typeof PayoutStatusSchema>

export const PayoutStatusV3Schema = Schema.String.annotate({
  description:
    'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
})

export type PayoutStatusV3 = Schema.Schema.Type<typeof PayoutStatusV3Schema>

export const SourceAccountV3Schema = Schema.Struct({
  currency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  sourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the payout',
    jsonSchemaExamples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'],
  }),
  sourceAccountName: Schema.String.annotate({
    description: 'The name of the source account as referencec in the payout',
    jsonSchemaExamples: ['AccountName'],
  }),
  totalPayoutCost: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total amount (in mnor units) that will be debited from the source account for the payout',
    jsonSchemaExamples: [1000000],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      currency: 'USD',
      sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
      sourceAccountName: 'AccountName',
      totalPayoutCost: 1000000,
    },
  ],
})

export type SourceAccountV3 = Schema.Schema.Type<typeof SourceAccountV3Schema>

export const QuoteFxSummaryV3Schema = Schema.Struct({
  creationTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp of when the quote was created',
    jsonSchemaExamples: ['2022-10-30T09:45:09Z'],
  }),
  expiryTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp for when the quote will expire',
      jsonSchemaExamples: ['2022-10-30T09:50:09Z'],
    }),
  ),
  fundingStatus: Schema.String.annotate({
    description:
      'Current status of the funding associated with this quote. One of the following values: UNFUNDED, INSTRUCTED, FUNDED',
    jsonSchemaExamples: ['FUNDED'],
  }),
  invertedRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The inverse conversion rate (from paymnent currency to source currency)',
      jsonSchemaExamples: [1.12],
    }),
  ),
  paymentCurrency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  quoteId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the created quote',
    jsonSchemaExamples: ['af80d455-29dd-4e72-a000-495a9829a7d0'],
  }),
  rate: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'The conversion rate (from the source currency to the payment currency)',
    jsonSchemaExamples: [0.89],
  }),
  sourceCurrency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  status: Schema.String.annotate({
    description:
      'Current status of the fx quote. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED, REJECTED',
    jsonSchemaExamples: ['QUOTED'],
  }),
  totalPaymentAmount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount (in minor units) that the payee will receive',
    jsonSchemaExamples: [890000],
  }),
  totalSourceAmount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount (in minor units) that will be paid from the source account',
    jsonSchemaExamples: [1000000],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type QuoteFxSummaryV3 = Schema.Schema.Type<typeof QuoteFxSummaryV3Schema>

export const RejectedPaymentV3Schema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount of the payment in minor units',
    jsonSchemaExamples: [10000],
  }),
  currencyType: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  lineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If the payment was submitted in a csv payout then this will be the line number of the payment in the file',
      jsonSchemaExamples: [34],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A more general rejection message than the reason property',
      jsonSchemaExamples: [
        "Payment cannot be processed because of the Payee's OFAC or Compliance Status",
      ],
    }),
  ),
  paymentMetadata: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
      jsonSchemaExamples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
    }),
  ),
  payorPaymentId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description: 'A reference identifier for the payor for the given payee payment',
    jsonSchemaExamples: ['123211321ABSD'],
  }),
  reason: Schema.String.annotate({
    description: 'The reason for the payment being rejected',
    jsonSchemaExamples: ['The payee has not been onboarded'],
  }),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason code as determined by Velo',
      jsonSchemaExamples: ['VE1012'],
    }),
  ),
  remoteId: Schema.String.annotate({
    description: 'The remoteId supplied by the payor that identifies the payee',
    jsonSchemaExamples: ['remoteIdVal123'],
  }),
  remoteSystemId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: '<p>The identifier for the remote payments system if not Velo</p>\n',
      jsonSchemaExamples: ['OB012'],
    }),
  ),
  sourceAccountName: Schema.String.annotate({
    description: 'The identifier of the source account to debit the payment from',
    jsonSchemaExamples: ['Chase Bank Account'],
  }),
}).annotate({
  jsonSchemaExamples: [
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
})

export type RejectedPaymentV3 = Schema.Schema.Type<typeof RejectedPaymentV3Schema>

export const PayoutSummaryResponseV3Schema = Schema.Struct({
  acceptedPayments: Schema.Array(AcceptedPaymentV3Schema),
  accounts: Schema.Array(SourceAccountV3Schema),
  fxSummaries: Schema.Array(QuoteFxSummaryV3Schema),
  paymentsAccepted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of payments that were accepted in the payout',
      jsonSchemaExamples: [9],
    }),
  ),
  paymentsRejected: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of payments that were rejected in the payout',
      jsonSchemaExamples: [1],
    }),
  ),
  paymentsSubmitted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of payments that were submitted in the payout',
      jsonSchemaExamples: [10],
    }),
  ),
  paymentsWithdrawn: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of payments that were withdrawn in the payout',
    jsonSchemaExamples: [0],
  }),
  payoutId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the payout',
      jsonSchemaExamples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'],
    }),
  ),
  rejectedPayments: Schema.Array(RejectedPaymentV3Schema),
  schedule: Schema.optionalKey(PayoutScheduleV3Schema),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the payout (one of SUBMITTED, ACCEPTED, REJECTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, WITHDRAWN)',
      jsonSchemaExamples: ['COMPLETED'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type PayoutSummaryResponseV3 = Schema.Schema.Type<typeof PayoutSummaryResponseV3Schema>

export const PayoutTypeSchema = Schema.String.annotate({
  description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
})

export type PayoutType = Schema.Schema.Type<typeof PayoutTypeSchema>

export const PingResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      webhookId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type PingResponse = Schema.Schema.Type<typeof PingResponseSchema>

export const PostInstructFxModeSchema = Schema.String.annotate({
  description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
  jsonSchemaExamples: ['MANUAL'],
})

export type PostInstructFxMode = Schema.Schema.Type<typeof PostInstructFxModeSchema>

export const PostInstructFxStatusSchema = Schema.String.annotate({
  description:
    'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
  jsonSchemaExamples: ['INITIATED'],
})

export type PostInstructFxStatus = Schema.Schema.Type<typeof PostInstructFxStatusSchema>

export const QueryBatchResponseV3Schema = Schema.Struct({
  failureCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [2] }),
  ),
  failures: Schema.optionalKey(Schema.Array(FailedSubmissionV3Schema)),
  pendingCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [2] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type QueryBatchResponseV3 = Schema.Schema.Type<typeof QueryBatchResponseV3Schema>

export const QueryBatchResponseV4Schema = Schema.Struct({
  failureCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [2] }),
  ),
  failures: Schema.optionalKey(Schema.Array(FailedSubmissionV4Schema)),
  pendingCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [2] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type QueryBatchResponseV4 = Schema.Schema.Type<typeof QueryBatchResponseV4Schema>

export const QuoteResponseV3Schema = Schema.Struct({
  fxSummaries: Schema.optionalKey(Schema.Array(QuoteFxSummaryV3Schema)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type QuoteResponseV3 = Schema.Schema.Type<typeof QuoteResponseV3Schema>

export const RegionV2Schema = Schema.Struct({
  abbreviation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CA'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['California'] })),
}).annotate({ jsonSchemaExamples: [{ abbreviation: 'CA', name: 'California' }] })

export type RegionV2 = Schema.Schema.Type<typeof RegionV2Schema>

export const RegisterSmsRequestSchema = Schema.Struct({
  smsNumber: Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
    description: 'The phone number of a device that the user can receive sms messages on\n',
    jsonSchemaExamples: ['11235555555'],
  }),
}).annotate({ jsonSchemaExamples: [{ smsNumber: '11235555555' }] })

export type RegisterSmsRequest = Schema.Schema.Type<typeof RegisterSmsRequestSchema>

export const ResendTokenRequestSchema = Schema.Struct({
  tokenType: Schema.Literals(['INVITE_MFA_USER', 'MFA_REGISTRATION']).annotate({
    description: 'The type of the token to resend',
    jsonSchemaExamples: ['INVITE_MFA_USER'],
  }),
  verificationCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ),
    ).annotate({
      description:
        "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
      jsonSchemaExamples: ['123456'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ tokenType: 'INVITE_MFA_USER', verificationCode: '123456' }] })

export type ResendTokenRequest = Schema.Schema.Type<typeof ResendTokenRequestSchema>

export const ResetPasswordRequestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description: 'the email address of the user requesting the reset password',
    jsonSchemaExamples: ['foo@example.com'],
  }),
}).annotate({ jsonSchemaExamples: [{ email: 'foo@example.com' }] })

export type ResetPasswordRequest = Schema.Schema.Type<typeof ResetPasswordRequestSchema>

export const RoleUpdateRequestSchema = Schema.Struct({
  roles: Schema.Array(Schema.String).annotate({
    description:
      '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
    jsonSchemaExamples: [['payor.admin']],
  }),
  verificationCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ),
    ).annotate({
      description:
        "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
      jsonSchemaExamples: ['123456'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ roles: ['payor.admin'], verificationCode: '123456' }] })

export type RoleUpdateRequest = Schema.Schema.Type<typeof RoleUpdateRequestSchema>

export const SchedulePayoutRequestV3Schema = Schema.Struct({
  notificationsEnabled: Schema.Boolean.annotate({
    description:
      'Flag to indicate whether to receive notifications when scheduled payout is processed',
  }),
  scheduledFor: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
    jsonSchemaExamples: ['2025-01-01T10:00:00Z'],
  }),
}).annotate({
  jsonSchemaExamples: [{ notificationsEnabled: true, scheduledFor: '2025-01-01T10:00:00Z' }],
})

export type SchedulePayoutRequestV3 = Schema.Schema.Type<typeof SchedulePayoutRequestV3Schema>

export const ScheduleStatusSchema = Schema.String.annotate({
  description:
    'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
  jsonSchemaExamples: ['SCHEDULED'],
})

export type ScheduleStatus = Schema.Schema.Type<typeof ScheduleStatusSchema>

export const SelfMFATypeUnregisterRequestSchema = Schema.Struct({
  mfaType: Schema.Literals(['SMS', 'YUBIKEY', 'TOTP']).annotate({
    description: 'The type of the MFA device',
    jsonSchemaExamples: ['TOTP'],
  }),
}).annotate({ jsonSchemaExamples: [{ mfaType: 'TOTP' }] })

export type SelfMFATypeUnregisterRequest = Schema.Schema.Type<
  typeof SelfMFATypeUnregisterRequestSchema
>

export const SelfUpdatePasswordRequestSchema = Schema.Struct({
  newPassword: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The new password', jsonSchemaExamples: ['My_new_password'] }),
  oldPassword: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description: "The user's current password",
    jsonSchemaExamples: ['My_current_password'],
  }),
}).annotate({
  jsonSchemaExamples: [{ newPassword: 'My_new_password', oldPassword: 'My_current_password' }],
})

export type SelfUpdatePasswordRequest = Schema.Schema.Type<typeof SelfUpdatePasswordRequestSchema>

export const SetNotificationsRequestSchema = Schema.Struct({
  minimumBalance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(9999999999n),
    )
    .annotate({ description: 'Amount to set as minimum balance in minor units' }),
}).annotate({ jsonSchemaExamples: [{ minimumBalance: 800828190 }] })

export type SetNotificationsRequest = Schema.Schema.Type<typeof SetNotificationsRequestSchema>

export const SetNotificationsRequest2Schema = Schema.Struct({
  minimumBalance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(9999999999n),
    )
    .annotate({
      description: 'Amount to set as minimum balance for notifications in minor units',
      jsonSchemaExamples: [10000000],
    }),
})

export type SetNotificationsRequest2 = Schema.Schema.Type<typeof SetNotificationsRequest2Schema>

export const SourceAccountTypeV3Schema = Schema.String.annotate({
  description: 'Type of source account. One of the following values: FBO,PRIVATE,WUBS_DECOUPLED',
})

export type SourceAccountTypeV3 = Schema.Schema.Type<typeof SourceAccountTypeV3Schema>

export const SupportedCountrySchema = Schema.Struct({
  currencies: Schema.optionalKey(Schema.Array(IsoCurrencySchema)),
  isoCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ currencies: ['USD', 'USD'], isoCountryCode: 'US' }] })

export type SupportedCountry = Schema.Schema.Type<typeof SupportedCountrySchema>

export const SupportedCountriesResponseSchema = Schema.Struct({
  countries: Schema.optionalKey(Schema.Array(SupportedCountrySchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      countries: [
        { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
        { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
      ],
    },
  ],
})

export type SupportedCountriesResponse = Schema.Schema.Type<typeof SupportedCountriesResponseSchema>

export const SupportedCountryV2Schema = Schema.Struct({
  currencies: Schema.optionalKey(Schema.Array(IsoCurrencySchema)),
  isoCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{2}$/),
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  regions: Schema.optionalKey(Schema.Array(RegionV2Schema)),
}).annotate({
  jsonSchemaExamples: [
    {
      currencies: ['USD', 'USD'],
      isoCountryCode: 'US',
      regions: [
        { abbreviation: 'CA', name: 'California' },
        { abbreviation: 'CA', name: 'California' },
      ],
    },
  ],
})

export type SupportedCountryV2 = Schema.Schema.Type<typeof SupportedCountryV2Schema>

export const SupportedCountriesResponseV2Schema = Schema.Struct({
  countries: Schema.optionalKey(Schema.Array(SupportedCountryV2Schema)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type SupportedCountriesResponseV2 = Schema.Schema.Type<
  typeof SupportedCountriesResponseV2Schema
>

export const SupportedCurrencyV2Schema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z]{3}$/),
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description:
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  maxPaymentAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The max amount allowed in this currency',
      jsonSchemaExamples: [100000],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ currency: 'USD', maxPaymentAmount: 100000 }] })

export type SupportedCurrencyV2 = Schema.Schema.Type<typeof SupportedCurrencyV2Schema>

export const SupportedCurrencyResponseV2Schema = Schema.Struct({
  currencies: Schema.optionalKey(Schema.Array(SupportedCurrencyV2Schema)),
}).annotate({
  jsonSchemaExamples: [
    {
      currencies: [
        { currency: 'USD', maxPaymentAmount: 100000 },
        { currency: 'USD', maxPaymentAmount: 100000 },
      ],
    },
  ],
})

export type SupportedCurrencyResponseV2 = Schema.Schema.Type<
  typeof SupportedCurrencyResponseV2Schema
>

export const SupportedLanguageSchema = Schema.String.annotate({
  description:
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  jsonSchemaExamples: ['en-US'],
})

export type SupportedLanguage = Schema.Schema.Type<typeof SupportedLanguageSchema>

export const TransferRequestV2Schema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9999999999n),
    )
    .annotate({ description: 'Amount to transfer, in minor units' }),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({ jsonSchemaExamples: ['USD'] }),
  toSourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: "The 'to' source account id, which will be credited",
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 800828191,
      currency: 'USD',
      toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type TransferRequestV2 = Schema.Schema.Type<typeof TransferRequestV2Schema>

export const TransferRequestV3Schema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9999999999n),
    )
    .annotate({ description: 'Amount to transfer, in minor units' }),
  currency: Schema.String.check(
    Schema.isPattern(/^[A-Z]{3}$/),
    Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
  ).annotate({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    jsonSchemaExamples: ['USD'],
  }),
  toSourceAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: "The 'to' source account id, which will be credited",
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 800828191,
      currency: 'USD',
      toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
    },
  ],
})

export type TransferRequestV3 = Schema.Schema.Type<typeof TransferRequestV3Schema>

export const UnregisterMFARequestSchema = Schema.Struct({
  mfaType: Schema.Literals(['YUBIKEY', 'TOTP']).annotate({
    description: 'The type of the MFA device',
    jsonSchemaExamples: ['TOTP'],
  }),
  verificationCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ),
    ).annotate({
      description:
        "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
      jsonSchemaExamples: ['123456'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ mfaType: 'TOTP', verificationCode: '123456' }] })

export type UnregisterMFARequest = Schema.Schema.Type<typeof UnregisterMFARequestSchema>

export const UpdatePayeeDetailsRequestV3Schema = Schema.Struct({
  address: Schema.optionalKey(PayeeAddressV3Schema),
  challenge: Schema.optionalKey(ChallengeV3Schema),
  company: Schema.optionalKey(CompanyV3Schema),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  individual: Schema.optionalKey(IndividualV3Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  payeeType: Schema.optionalKey(PayeeTypeEnumSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type UpdatePayeeDetailsRequestV3 = Schema.Schema.Type<
  typeof UpdatePayeeDetailsRequestV3Schema
>

export const UpdatePayeeDetailsRequestV4Schema = Schema.Struct({
  address: Schema.optionalKey(PayeeAddressV4Schema),
  challenge: Schema.optionalKey(ChallengeV4Schema),
  company: Schema.optionalKey(CompanyV4Schema),
  contactSmsNumber: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/)).annotate({
      description:
        'The phone number of a device that the payee wishes to receive sms messages on\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
  ),
  individual: Schema.optionalKey(IndividualV4Schema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  payeeType: Schema.optionalKey(PayeeTypeEnumSchema),
}).annotate({
  jsonSchemaExamples: [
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
})

export type UpdatePayeeDetailsRequestV4 = Schema.Schema.Type<
  typeof UpdatePayeeDetailsRequestV4Schema
>

export const UpdateRemoteIdRequestV3Schema = Schema.Struct({
  payorId: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
  }),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['remoteId123'] }),
}).annotate({
  jsonSchemaExamples: [
    { payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' },
  ],
})

export type UpdateRemoteIdRequestV3 = Schema.Schema.Type<typeof UpdateRemoteIdRequestV3Schema>

export const UpdateRemoteIdRequestV4Schema = Schema.Struct({
  payorId: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
  }),
  remoteId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['remoteId123'] }),
}).annotate({
  jsonSchemaExamples: [
    { payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' },
  ],
})

export type UpdateRemoteIdRequestV4 = Schema.Schema.Type<typeof UpdateRemoteIdRequestV4Schema>

export const UpdateWebhookRequestSchema = Schema.Struct({
  authorizationHeader: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/.*/),
        Schema.makeFilter((input) => [...input].length >= 4, {
          expected: 'a string of at least 4 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'the authorization header to include with the notification.' }),
  ),
  categories: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CategorySchema)).annotate({
      description: 'The notification categories to enable.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether the webhook is enabled.' }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'the webhook URL to use.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      authorizationHeader: 'authorizationHeader',
      categories: [null, null],
      enabled: true,
      webhookUrl: 'webhookUrl',
    },
  ],
})

export type UpdateWebhookRequest = Schema.Schema.Type<typeof UpdateWebhookRequestSchema>

export const UserDetailsUpdateRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({
      description: 'the email address of the user',
      jsonSchemaExamples: ['foo@example.com'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['John'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['Doe'] }),
  ),
  mfaType: Schema.optionalKey(MFATypeSchema),
  primaryContactNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The main contact number for the user\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
  secondaryContactNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The secondary contact number for the user\n',
      jsonSchemaExamples: ['11235555550'],
    }),
  ),
  smsNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\+[1-9]\d{1,14}$/))).annotate({
      description: 'The phone number of a device that the user can receive sms messages on\n',
      jsonSchemaExamples: ['11235555555'],
    }),
  ),
  verificationCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ),
    ).annotate({
      description:
        "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
      jsonSchemaExamples: ['123456'],
    }),
  ),
}).annotate({
  description:
    '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
  jsonSchemaExamples: [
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
})

export type UserDetailsUpdateRequest = Schema.Schema.Type<typeof UserDetailsUpdateRequestSchema>

export const UserStatusSchema = Schema.Literals(['ENABLED', 'DISABLED', 'PENDING']).annotate({
  description:
    'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
  jsonSchemaExamples: ['ENABLED'],
})

export type UserStatus = Schema.Schema.Type<typeof UserStatusSchema>

export const UserTypeSchema = Schema.Literals(['BACKOFFICE', 'PAYOR', 'PAYEE']).annotate({
  jsonSchemaExamples: ['PAYOR'],
})

export type UserType = Schema.Schema.Type<typeof UserTypeSchema>

export const ValidatePasswordResponseSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4),
    ).annotate({
      description:
        'More secure passwords are given a higher score. <P>\nFor a password to be acceptable for use in Velo, it must score at least 3\n',
      jsonSchemaExamples: [2],
    }),
  ),
  suggestions: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Any suggested changes to password text which would make the password more secure\n',
        jsonSchemaExamples: ['[password has been used before]'],
      }),
    ),
  ),
  valid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'if true then the password can be accepted' }),
  ),
  warning: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Any warning message as a reason for the given score.',
      jsonSchemaExamples: ['Historic Password'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      score: 2,
      suggestions: ['[password has been used before]', '[password has been used before]'],
      valid: true,
      warning: 'Historic Password',
    },
  ],
})

export type ValidatePasswordResponse = Schema.Schema.Type<typeof ValidatePasswordResponseSchema>

export const VerificationCodeSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 6, { expected: 'a string of 6 characters' }),
  ),
).annotate({
  description:
    "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
  jsonSchemaExamples: ['123456'],
})

export type VerificationCode = Schema.Schema.Type<typeof VerificationCodeSchema>

export const WatchlistStatusV3Schema = Schema.String.annotate({
  description:
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
})

export type WatchlistStatusV3 = Schema.Schema.Type<typeof WatchlistStatusV3Schema>

export const WatchlistStatusV4Schema = Schema.String.annotate({
  description:
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
})

export type WatchlistStatusV4 = Schema.Schema.Type<typeof WatchlistStatusV4Schema>

export const WebhookResponseSchema = Schema.Struct({
  authorizationHeader: Schema.optionalKey(Schema.String),
  categories: Schema.optionalKey(Schema.Array(CategorySchema)),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  webhookUrl: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      authorizationHeader: 'authorizationHeader',
      categories: [null, null],
      enabled: true,
      id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      webhookUrl: 'webhookUrl',
    },
  ],
})

export type WebhookResponse = Schema.Schema.Type<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(WebhookResponseSchema)),
  links: Schema.optionalKey(Schema.Array(PagedPayeeResponseV3LinksSchema)),
  page: Schema.optionalKey(PagedPayeeInvitationStatusResponseV3PageSchema),
}).annotate({
  description: 'List Webhooks Object',
  jsonSchemaExamples: [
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
})

export type WebhooksResponse = Schema.Schema.Type<typeof WebhooksResponseSchema>

export const WithdrawPaymentRequestSchema = Schema.Struct({
  reason: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Reason for withdrawal',
    jsonSchemaExamples: ['Payment submitted in error'],
  }),
}).annotate({ jsonSchemaExamples: [{ reason: 'Payment submitted in error' }] })

export type WithdrawPaymentRequest = Schema.Schema.Type<typeof WithdrawPaymentRequestSchema>

export const InlineResponse400Schema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ErrorSchema).check(Schema.isMinLength(1))).annotate({
      description: 'one or more errors',
    }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [400],
    }),
  ),
})

export type InlineResponse400 = Schema.Schema.Type<typeof InlineResponse400Schema>

export const InlineResponse401Schema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ErrorSchema).check(Schema.isMinLength(1))).annotate({
      description: 'one or more errors',
    }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [401],
    }),
  ),
})

export type InlineResponse401 = Schema.Schema.Type<typeof InlineResponse401Schema>

export const InlineResponse403Schema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ErrorSchema).check(Schema.isMinLength(1))).annotate({
      description: 'one or more errors',
    }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [403],
    }),
  ),
})

export type InlineResponse403 = Schema.Schema.Type<typeof InlineResponse403Schema>

export const InlineResponse404Schema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ErrorSchema).check(Schema.isMinLength(1))).annotate({
      description: 'one or more errors',
    }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [404],
    }),
  ),
})

export type InlineResponse404 = Schema.Schema.Type<typeof InlineResponse404Schema>

export const InlineResponse409Schema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ErrorSchema).check(Schema.isMinLength(1))).annotate({
      description: 'one or more errors',
    }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [409],
    }),
  ),
})

export type InlineResponse409 = Schema.Schema.Type<typeof InlineResponse409Schema>

export const InlineResponse412Schema = Schema.Struct({
  correlationId: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'a unique identifier to track a request or related sequence of requests',
      jsonSchemaExamples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    }),
  ),
  errors: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ErrorSchema).check(Schema.isMinLength(1))).annotate({
      description: 'one or more errors',
    }),
  ),
  httpStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      jsonSchemaExamples: [412],
    }),
  ),
})

export type InlineResponse412 = Schema.Schema.Type<typeof InlineResponse412Schema>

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

export const postV1AuthenticateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('client_credentials')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthResponseSchema),
})

export const getV1DeltasFundingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      updatedSince: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  ),
})

export const getV1DeltasPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      updatedSince: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentDeltaResponseV1Schema),
})

export const getV1FundingsFundingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fundingId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(FundingResponseSchema),
})

export const postV1LogoutHandler = defineHandler({})

export const postV1PasswordResetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ResetPasswordRequestSchema),
})

export const getV1PaymentChannelRulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PaymentChannelRulesResponseSchema),
})

export const getV1PaymentauditFundingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetFundingsResponseSchema),
})

export const getV1PaymentauditPayoutStatisticsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(GetPayoutStatisticsSchema),
})

export const postV1PaymentsPaymentIdWithdrawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(WithdrawPaymentRequestSchema),
})

export const getV1PayorLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      descendantsOfPayor: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      parentOfPayor: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayorLinksResponseSchema),
})

export const postV1PayorLinksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePayorLinkRequestSchema),
})

export const getV1PayorsPayorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PayorV1Schema),
})

export const postV1PayorsPayorIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(PayorCreateApplicationRequestSchema),
})

export const postV1PayorsPayorIdApplicationsApplicationIdKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      applicationId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayorCreateApiKeyRequestSchema),
  response: Schema.toStandardSchemaV1(PayorCreateApiKeyResponseSchema),
})

export const getV1PayorsPayorIdBrandingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PayorBrandingResponseSchema),
})

export const postV1PayorsPayorIdBrandingLogosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) }),
  ),
  form: Schema.toStandardSchemaV1(PayorLogoRequestSchema),
})

export const postV1PayorsPayorIdReminderEmailsUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(PayorEmailOptOutRequestSchema),
})

export const postV1SourceAccountsSourceAccountIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(SetNotificationsRequestSchema),
})

export const getV1SupportedCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SupportedCountriesResponseSchema),
})

export const postV1ValidateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AccessTokenValidationRequestSchema),
  response: Schema.toStandardSchemaV1(AccessTokenResponseSchema),
})

export const getV1WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      payorId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhooksResponseSchema),
})

export const postV1WebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
})

export const getV1WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookResponseSchema),
})

export const postV1WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestSchema),
})

export const postV1WebhooksWebhookIdPingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PingResponseSchema),
})

export const getV2CurrenciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SupportedCurrencyResponseV2Schema),
})

export const getV2FundingAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      name: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
      type: Schema.optionalKey(FundingAccountTypeV2Schema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('accountName:asc')),
      ),
      sensitive: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFundingAccountsResponseV2Schema),
})

export const postV2FundingAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateFundingAccountRequestV2Schema),
})

export const getV2FundingAccountsFundingAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ fundingAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sensitive: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FundingAccountResponseV2Schema),
})

export const getV2PayorsPayorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PayorV2Schema),
})

export const getV2SourceAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      physicalAccountName: Schema.optionalKey(Schema.String),
      physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.String.check(Schema.isPattern(/[fundingRef|name|balance]+[:desc|:asc]/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fundingRef:asc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSourceAccountResponseV2Schema),
})

export const getV2SourceAccountsSourceAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SourceAccountResponseV2Schema),
})

export const postV2SourceAccountsSourceAccountIdFundingRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(FundingRequestV2Schema),
})

export const postV2SourceAccountsSourceAccountIdTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(TransferRequestV2Schema),
})

export const getV2SupportedCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SupportedCountriesResponseV2Schema),
})

export const getV2UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(UserTypeSchema),
      status: Schema.optionalKey(UserStatusSchema),
      entityId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payeeType: Schema.optionalKey(PayeeTypeSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('email:asc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedUserResponseSchema),
})

export const postV2UsersInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InviteUserRequestSchema),
})

export const postV2UsersRegistrationSmsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterSmsRequestSchema),
})

export const getV2UsersSelfHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const postV2UsersSelfMfaUnregisterHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SelfMFATypeUnregisterRequestSchema),
})

export const postV2UsersSelfPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SelfUpdatePasswordRequestSchema),
})

export const postV2UsersSelfPasswordValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordRequestSchema),
  response: Schema.toStandardSchemaV1(ValidatePasswordResponseSchema),
})

export const postV2UsersSelfUserDetailsUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PayeeUserSelfUpdateRequestSchema),
})

export const getV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const deleteV2UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
})

export const postV2UsersUserIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
})

export const postV2UsersUserIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
})

export const postV2UsersUserIdMfaUnregisterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(UnregisterMFARequestSchema),
})

export const postV2UsersUserIdRoleUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(RoleUpdateRequestSchema),
})

export const postV2UsersUserIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ResendTokenRequestSchema),
})

export const postV2UsersUserIdUnlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
})

export const postV2UsersUserIdUserDetailsUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(UserDetailsUpdateRequestSchema),
})

export const getV3PayeesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      watchlistStatus: Schema.optionalKey(WatchlistStatusV3Schema),
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onboardedStatus: Schema.optionalKey(OnboardedStatusV4Schema),
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
      ),
      displayName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bob Smith'] }),
      ),
      remoteId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['remoteId123'] })),
      payeeType: Schema.optionalKey(PayeeType2Schema),
      payeeCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [25] }),
      sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('displayName:asc')))
        .annotate({ jsonSchemaExamples: ['displayName:asc'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedPayeeResponseV3Schema),
})

export const postV3PayeesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CreatePayeesCSVRequestV3Schema)),
        ).annotate({ description: 'CSV File of payee data' }),
      ),
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePayeesRequestV3Schema),
  response: Schema.toStandardSchemaV1(CreatePayeesCSVResponseV3Schema),
})

export const getV3PayeesBatchBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(QueryBatchResponseV3Schema),
})

export const getV3PayeesDeltasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      updatedSince: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [100] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayeeDeltaResponseV3Schema),
})

export const getV3PayeesPayorsPayorIdInvitationStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      ),
      invitationStatus: Schema.optionalKey(InvitationStatusV4Schema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [25] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedPayeeInvitationStatusResponseV3Schema),
})

export const getV3PayeesPayeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayeeDetailResponseV3Schema),
})

export const deleteV3PayeesPayeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
})

export const postV3PayeesPayeeIdInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvitePayeeRequestV3Schema),
})

export const postV3PayeesPayeeIdPayeeDetailsUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePayeeDetailsRequestV3Schema),
})

export const postV3PayeesPayeeIdRemoteIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRemoteIdRequestV3Schema),
})

export const getV3PaymentauditPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payorName: Schema.optionalKey(Schema.String),
      remoteId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ]),
      ),
      sourceAccountName: Schema.optionalKey(Schema.String),
      sourceAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sourceAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sourceCurrency: Schema.optionalKey(Schema.String),
      paymentAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentCurrency: Schema.optionalKey(Schema.String),
      submittedDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      paymentMemo: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPaymentsResponseV3Schema),
})

export const getV3PaymentauditPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentResponseV3Schema),
})

export const getV3PaymentauditPayoutsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      payoutMemo: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'REJECTED',
          'SUBMITTED',
          'QUOTED',
          'INSTRUCTED',
          'COMPLETED',
          'INCOMPLETE',
          'CONFIRMED',
          'WITHDRAWN',
        ]),
      ),
      submittedDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPayoutsResponseV3Schema),
})

export const getV3PaymentauditPayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      remoteId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ]),
      ),
      sourceAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sourceAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      submittedDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPaymentsForPayoutResponseV3Schema),
})

export const getV3PaymentauditTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
})

export const postV3PayoutsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                amount: Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                ).annotate({
                  description:
                    '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                  jsonSchemaExamples: [1299],
                }),
                currency: Schema.String.check(
                  Schema.isPattern(/^[A-Z]{3}$/),
                  Schema.makeFilter((input) => [...input].length === 3, {
                    expected: 'a string of 3 characters',
                  }),
                ).annotate({
                  description:
                    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                  jsonSchemaExamples: ['USD'],
                }),
                paymentMemo: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 40, {
                      expected: 'a string of at most 40 characters',
                    }),
                  ).annotate({
                    description:
                      '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                    jsonSchemaExamples: ['my memo'],
                  }),
                ),
                paymentMetadata: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 512, {
                      expected: 'a string of at most 512 characters',
                    }),
                  ).annotate({
                    description:
                      '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                    jsonSchemaExamples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
                  }),
                ),
                payorPaymentId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 40, {
                      expected: 'a string of at most 40 characters',
                    }),
                  ).annotate({
                    description: 'A reference identifier for the payor for the given payee payment',
                    jsonSchemaExamples: ['123211321ABSD'],
                  }),
                ),
                remoteId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description: 'Your identifier for the payee',
                  jsonSchemaExamples: ['remoteId1234'],
                }),
                remoteSystemId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({
                    description:
                      '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                  }),
                ),
                sourceAccountName: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 64, {
                    expected: 'a string of at most 64 characters',
                  }),
                ).annotate({
                  description: 'Must match a valid source account name belonging to the payor',
                  jsonSchemaExamples: ['MyAccountName'],
                }),
                transmissionType: Schema.optionalKey(
                  Schema.Literals(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT']).annotate({
                    description: 'Optionally choose a specific transmission method for the payment',
                    jsonSchemaExamples: ['ACH'],
                  }),
                ),
              }).annotate({
                description: 'Instruction for creating a payment',
                jsonSchemaExamples: [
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
              }),
            ),
          ),
        ).annotate({
          description:
            'Create a new payout from a CSV source file and return a location header with a link to get the payout',
        }),
      ),
      payorId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'Deprecated in v2.16. Any value supplied here will be ignored.',
          jsonSchemaDeprecated: true,
        }),
      ),
      payoutFromPayorId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
        }),
      ),
      payoutToPayorId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePayoutRequestV3Schema),
})

export const getV3PayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PayoutSummaryResponseV3Schema),
})

export const postV3PayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(InstructPayoutRequestV3Schema),
})

export const deleteV3PayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV3PayoutsPayoutIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']),
      ),
      remoteId: Schema.optionalKey(Schema.String),
      payorPaymentId: Schema.optionalKey(Schema.String),
      sourceAccountName: Schema.optionalKey(Schema.String),
      transmissionType: Schema.optionalKey(Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
      paymentMemo: Schema.optionalKey(Schema.String),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedPaymentsResponseV3Schema),
})

export const postV3PayoutsPayoutIdQuoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(QuoteResponseV3Schema),
})

export const postV3PayoutsPayoutIdScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(SchedulePayoutRequestV3Schema),
})

export const deleteV3PayoutsPayoutIdScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getV3SourceAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      physicalAccountName: Schema.optionalKey(Schema.String),
      physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      includeUserDeleted: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(SourceAccountTypeV3Schema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.String.check(Schema.isPattern(/[fundingRef|name|balance]+[:desc|:asc]/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fundingRef:asc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSourceAccountResponseV3Schema),
})

export const getV3SourceAccountsSourceAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SourceAccountResponseV3Schema),
})

export const deleteV3SourceAccountsSourceAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postV3SourceAccountsSourceAccountIdFundingRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(FundingRequestV3Schema),
})

export const postV3SourceAccountsSourceAccountIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(SetNotificationsRequest2Schema),
})

export const postV3SourceAccountsSourceAccountIdTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(TransferRequestV3Schema),
})

export const getV4PayeesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      watchlistStatus: Schema.optionalKey(WatchlistStatusV3Schema),
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      onboardedStatus: Schema.optionalKey(OnboardedStatusV4Schema),
      email: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
      ),
      displayName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bob Smith'] }),
      ),
      remoteId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['remoteId123'] })),
      payeeType: Schema.optionalKey(PayeeType2Schema),
      payeeCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
      ofacStatus: Schema.optionalKey(OfacStatusV4Schema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [25] }),
      sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('displayName:asc')))
        .annotate({ jsonSchemaExamples: ['displayName:asc'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedPayeeResponseV4Schema),
})

export const postV4PayeesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CreatePayeesCSVRequestV4Schema)),
        ).annotate({ description: 'CSV File of payee data' }),
      ),
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePayeesRequestV4Schema),
  response: Schema.toStandardSchemaV1(CreatePayeesCSVResponseV4Schema),
})

export const getV4PayeesBatchBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(QueryBatchResponseV4Schema),
})

export const getV4PayeesDeltasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      updatedSince: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [100] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayeeDeltaResponseV4Schema),
})

export const getV4PayeesPayorsPayorIdInvitationStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      ),
      invitationStatus: Schema.optionalKey(InvitationStatusV4Schema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [25] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedPayeeInvitationStatusResponseV4Schema),
})

export const getV4PayeesPayeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayeeDetailResponseV4Schema),
})

export const deleteV4PayeesPayeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
})

export const postV4PayeesPayeeIdInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvitePayeeRequestV4Schema),
})

export const postV4PayeesPayeeIdPayeeDetailsUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePayeeDetailsRequestV4Schema),
})

export const postV4PayeesPayeeIdRemoteIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRemoteIdRequestV4Schema),
})

export const getV4PaymentauditFundingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      sourceAccountName: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetFundingsResponseSchema),
})

export const getV4PaymentauditPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payorName: Schema.optionalKey(Schema.String),
      remoteId: Schema.optionalKey(Schema.String),
      remoteSystemId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ]),
      ),
      transmissionType: Schema.optionalKey(
        Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
      ),
      sourceAccountName: Schema.optionalKey(Schema.String),
      sourceAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sourceAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sourceCurrency: Schema.optionalKey(Schema.String),
      paymentAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentCurrency: Schema.optionalKey(Schema.String),
      submittedDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      paymentMemo: Schema.optionalKey(Schema.String),
      railsId: Schema.optionalKey(Schema.String),
      scheduledForDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduledForDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduleStatus: Schema.optionalKey(
        Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
      ),
      postInstructFxStatus: Schema.optionalKey(
        Schema.Literals([
          'ANY',
          'INITIATED',
          'CANCELLED',
          'EXECUTED',
          'COMPLETED',
          'RETURNED',
          'RESUBMITTED',
          'REFUNDED',
        ]),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPaymentsResponseV4Schema),
})

export const getV4PaymentauditPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentResponseV4Schema),
})

export const getV4PaymentauditPayoutStatisticsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(GetPayoutStatisticsSchema),
})

export const getV4PaymentauditPayoutsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payoutMemo: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'REJECTED',
          'SUBMITTED',
          'QUOTED',
          'INSTRUCTED',
          'COMPLETED',
          'INCOMPLETE',
          'CONFIRMED',
          'WITHDRAWN',
        ]),
      ),
      submittedDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      fromPayorName: Schema.optionalKey(Schema.String),
      scheduledForDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduledForDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduleStatus: Schema.optionalKey(
        Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPayoutsResponseSchema),
})

export const getV4PaymentauditPayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      remoteId: Schema.optionalKey(Schema.String),
      remoteSystemId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ]),
      ),
      sourceAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      sourceAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentAmountFrom: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      paymentAmountTo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      submittedDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      transmissionType: Schema.optionalKey(
        Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      sort: Schema.optionalKey(Schema.String),
      sensitive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPaymentsForPayoutResponseV4Schema),
})

export const getV4PaymentauditTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      include: Schema.optionalKey(Schema.Literals(['payorOnly', 'payorAndDescendants'])),
    }),
  ),
})

export const getV4PaymentsDeltasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payorId: Schema.String.check(Schema.isUUID()),
      updatedSince: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentDeltaResponseSchema),
})
