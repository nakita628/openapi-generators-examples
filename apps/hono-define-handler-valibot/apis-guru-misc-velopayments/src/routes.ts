import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptedPaymentV3Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount of the payment in minor units'),
      v.metadata({ examples: [10000] }),
    ),
    currencyType: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    paymentMemo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
        v.description(
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        ),
        v.metadata({ examples: ['INV00112'] }),
      ),
    ),
    paymentMetadata: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
        v.description(
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        ),
        v.metadata({ examples: ['invoiceeId_123|abc001:12345|xyz002:4567'] }),
      ),
    ),
    payorPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description('A reference identifier for the payor for the given payee payment'),
      v.metadata({ examples: ['123211321ABSD'] }),
    ),
    railsId: v.pipe(
      v.string(),
      v.description('Indicates the 3rd party system involved in making this payment'),
      v.metadata({ examples: ['SVB'] }),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Your identifier for the payee'),
      v.metadata({ examples: ['remoteId1234'] }),
    ),
    remoteSystemId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('<p>The identifier for the remote payments system if not Velo</p>\n'),
        v.metadata({ examples: ['OB012'] }),
      ),
    ),
    sourceAccountName: v.pipe(
      v.string(),
      v.description('The identifier of the source account to debit the payment from'),
      v.metadata({ examples: ['Chase Bank Account'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type AcceptedPaymentV3 = v.InferOutput<typeof AcceptedPaymentV3Schema>

export const MFATypeSchema = v.pipe(
  v.nullable(v.picklist(['SMS', 'YUBIKEY', 'TOTP'])),
  v.description('The type of the MFA device'),
  v.metadata({ examples: ['TOTP'] }),
)

export type MFAType = v.InferOutput<typeof MFATypeSchema>

export const MFADetailsSchema = v.pipe(
  v.partial(
    v.object({
      mfa_type: MFATypeSchema,
      verified: v.pipe(
        v.boolean(),
        v.description('true if the user has used the MFA device for login'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ mfa_type: 'TOTP', verified: true }] }),
)

export type MFADetails = v.InferOutput<typeof MFADetailsSchema>

export const UserType2Schema = v.pipe(
  v.picklist(['BACKOFFICE', 'PAYOR', 'PAYEE']),
  v.metadata({ examples: ['PAYOR'] }),
)

export type UserType2 = v.InferOutput<typeof UserType2Schema>

export const UserInfoSchema = v.pipe(
  v.partial(
    v.object({
      mfa_details: MFADetailsSchema,
      userType: UserType2Schema,
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('the id of the user'),
        v.metadata({ examples: ['39976ee5-dc4c-4b21-a966-a04fa71ef9e1'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        mfa_details: { mfa_type: 'TOTP', verified: true },
        userType: 'PAYOR',
        user_id: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
      },
    ],
  }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AccessTokenResponseSchema = v.pipe(
  v.object({
    access_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Bearer token used in headers to access secure endpoints\n'),
        v.metadata({ examples: ['9b58410b-e1b7-4f90-bebb-7e09c5427020'] }),
      ),
    ),
    entityIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'If the user is a payee then the payeeId<P>\nIf the user is a payor then the payorId\n',
        ),
        v.metadata({ examples: [['ed89eaa0-4450-4916-a4ff-62a328d60bd6']] }),
      ),
    ),
    expires_in: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The lifetime in seconds of the access token'),
        v.metadata({ examples: [1800] }),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description('can be used to obtain a new access token'),
        v.metadata({ examples: ['c3d0f771-0997-4814-84e3-09690208545a'] }),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description('the scope of the access token'),
        v.metadata({ examples: ['https://api.velopayments.com/scopes/auth/users'] }),
      ),
    ),
    token_type: v.pipe(
      v.optional(v.string(), 'bearer'),
      v.description('the type of the token'),
      v.metadata({ examples: ['bearer'] }),
    ),
    user_info: v.optional(UserInfoSchema),
  }),
  v.metadata({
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
  }),
)

export type AccessTokenResponse = v.InferOutput<typeof AccessTokenResponseSchema>

export const AccessTokenValidationRequestSchema = v.pipe(
  v.object({
    otp: v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(64)),
      v.description('an OTP either sent via sms or generated by a registered MFA device'),
      v.metadata({ examples: ['123456'] }),
    ),
  }),
  v.metadata({ examples: [{ otp: '123456' }] }),
)

export type AccessTokenValidationRequest = v.InferOutput<typeof AccessTokenValidationRequestSchema>

export const AllocationTypeSchema = v.pipe(
  v.string(),
  v.description('Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL'),
)

export type AllocationType = v.InferOutput<typeof AllocationTypeSchema>

export const AuthResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.metadata({ examples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] }),
    ),
    entityIds: v.optional(v.array(v.string())),
    expires_in: v.optional(v.pipe(v.number(), v.metadata({ examples: [1799] }))),
    refresh_token: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] })),
    ),
    scope: v.optional(v.pipe(v.string(), v.metadata({ examples: ['example_scope'] }))),
    token_type: v.pipe(v.string(), v.metadata({ examples: ['bearer'] })),
  }),
  v.metadata({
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
  }),
)

export type AuthResponse = v.InferOutput<typeof AuthResponseSchema>

export const AutoTopUpConfigV2Schema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
      ),
      v.metadata({ examples: [true] }),
    ),
    minBalance: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
    targetBalance: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
        ),
        v.metadata({ examples: [300000] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ enabled: true, minBalance: 10000, targetBalance: 300000 }] }),
)

export type AutoTopUpConfigV2 = v.InferOutput<typeof AutoTopUpConfigV2Schema>

export const AutoTopUpConfigV3Schema = v.pipe(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
      ),
      v.metadata({ examples: [true] }),
    ),
    fundingAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Id of funding account from which to pull funds when auto top-up is triggered.  Note - if this is not set then auto top-up is effectively disabled.',
        ),
        v.metadata({ examples: ['640ab1bd-8a6a-4603-a83a-1edbc3ed5689'] }),
      ),
    ),
    minBalance: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
        ),
        v.metadata({ examples: [10000] }),
      ),
    ),
    targetBalance: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
        ),
        v.metadata({ examples: [300000] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        enabled: true,
        fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
        minBalance: 10000,
        targetBalance: 300000,
      },
    ],
  }),
)

export type AutoTopUpConfigV3 = v.InferOutput<typeof AutoTopUpConfigV3Schema>

export const CategorySchema = v.pipe(
  v.picklist(['payment', 'payee', 'debit']),
  v.description('The notification category.  One of "payment", "payee", "debit".'),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ChallengeV3Schema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['challenge description'] }),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(20)),
      v.metadata({ examples: ['challenge test'] }),
    ),
  }),
  v.metadata({ examples: [{ description: 'challenge description', value: 'challenge test' }] }),
)

export type ChallengeV3 = v.InferOutput<typeof ChallengeV3Schema>

export const ChallengeV4Schema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['challenge description'] }),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(20)),
      v.description('The value that the user will be asked to verify when they onboard'),
      v.metadata({ examples: ['11984567'] }),
    ),
  }),
  v.description(
    '<p>Used to override the default challenge presented to the payee when they onboard</p>\n<p>Not used after the payee has onboarded</p>\n',
  ),
  v.metadata({ examples: [{ description: 'challenge description', value: '11984567' }] }),
)

export type ChallengeV4 = v.InferOutput<typeof ChallengeV4Schema>

export const CompanyV3Schema = v.pipe(
  v.nullable(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(40)),
        v.metadata({ examples: ['ABC Group Plc'] }),
      ),
      operatingName: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
          v.metadata({ examples: ['ABC Co'] }),
        ),
      ),
      taxId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30))),
          v.description('Company Tax Id must be between 6 and 30 characters long'),
          v.metadata({ examples: ['123123123'] }),
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }],
  }),
)

export type CompanyV3 = v.InferOutput<typeof CompanyV3Schema>

export const CompanyV4Schema = v.pipe(
  v.nullable(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(40)),
        v.metadata({ examples: ['ABC Group Plc'] }),
      ),
      operatingName: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
          v.metadata({ examples: ['ABC Co'] }),
        ),
      ),
      taxId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30))),
          v.description('Company Tax Id must be between 6 and 30 characters long'),
          v.metadata({ examples: ['123123123'] }),
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }],
  }),
)

export type CompanyV4 = v.InferOutput<typeof CompanyV4Schema>

export const CreateFundingAccountRequestV2Schema = v.pipe(
  v.object({
    accountName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(22)),
        v.description('Required if type is either FBO or PRIVATE'),
      ),
    ),
    accountNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(17)),
        v.description('Required if type is either FBO or PRIVATE'),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description(
          'ISO 4217 currency code, Required if type is either WUBS_DECOUPLED or PRIVATE',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(30)),
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    routingNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(9)),
        v.description('Required if type is either FBO or PRIVATE'),
      ),
    ),
    type: v.picklist(['FBO', 'WUBS_DECOUPLED', 'PRIVATE']),
  }),
  v.metadata({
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
  }),
)

export type CreateFundingAccountRequestV2 = v.InferOutput<
  typeof CreateFundingAccountRequestV2Schema
>

export const CreateIndividualV3NameSchema = v.pipe(
  v.object({
    firstName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Bob'] }),
    ),
    lastName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Smith'] }),
    ),
    otherNames: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['H'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.metadata({ examples: ['Mr'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }] }),
)

export type CreateIndividualV3Name = v.InferOutput<typeof CreateIndividualV3NameSchema>

export const CreateIndividualV3Schema = v.pipe(
  v.object({
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Must not be date in future. Example - 1970-05-20'),
      v.metadata({ examples: ['1970-05-20'] }),
    ),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
        v.metadata({ examples: ['SA211123K'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        dateOfBirth: '1970-05-20T00:00:00.000+0000',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
        nationalIdentification: 'SA211123K',
      },
    ],
  }),
)

export type CreateIndividualV3 = v.InferOutput<typeof CreateIndividualV3Schema>

export const CreateIndividualV4Schema = v.pipe(
  v.object({
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Must not be date in future. Example - 1970-05-20'),
      v.metadata({ examples: ['1970-05-20'] }),
    ),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
        v.metadata({ examples: ['SA211123K'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        dateOfBirth: '1970-05-20T00:00:00.000+0000',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
        nationalIdentification: 'SA211123K',
      },
    ],
  }),
)

export type CreateIndividualV4 = v.InferOutput<typeof CreateIndividualV4Schema>

export const CreatePayeeAddressV3Schema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.metadata({ examples: ['Key West'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.codePoints(2)),
      v.description('2 letter ISO 3166-1 country code'),
      v.metadata({ examples: ['US'] }),
    ),
    countyOrProvince: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))),
        v.metadata({ examples: ['FL'] }),
      ),
    ),
    line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['500 Duval St'] }),
    ),
    line2: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    line3: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    line4: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    zipOrPostcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(60))),
        v.metadata({ examples: ['33945'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreatePayeeAddressV3 = v.InferOutput<typeof CreatePayeeAddressV3Schema>

export const CreatePayeeAddressV4Schema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.metadata({ examples: ['Key West'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
      v.description(
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    countyOrProvince: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))),
        v.metadata({ examples: ['FL'] }),
      ),
    ),
    line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['500 Duval St'] }),
    ),
    line2: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    line3: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    line4: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)))),
    zipOrPostcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(60))),
        v.metadata({ examples: ['33945'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreatePayeeAddressV4 = v.InferOutput<typeof CreatePayeeAddressV4Schema>

export const CreatePaymentChannelV3Schema = v.pipe(
  v.object({
    accountName: v.pipe(v.string(), v.metadata({ examples: ['My account'] })),
    accountNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(17)),
        v.description('Either routing number and account number or only iban must be set'),
        v.metadata({ examples: ['XXXXXX5678'] }),
      ),
    ),
    countryCode: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
      v.description(
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    iban: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(15), v.maxCodePoints(34)),
        v.description('Must match the regular expression ```^[A-Za-z0-9]+$```.'),
        v.metadata({ examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'] }),
      ),
    ),
    paymentChannelName: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['My Payment Channel'] })),
    ),
    routingNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description('Either routing number and account number or only iban must be set'),
        v.metadata({ examples: ['XXXXX6789'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreatePaymentChannelV3 = v.InferOutput<typeof CreatePaymentChannelV3Schema>

export const PayableIssueV3Schema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['payee-disabled'] })),
  }),
  v.description('payable issues for the payee and payor combination'),
  v.metadata({ examples: [{ code: '3', message: 'payee-disabled' }] }),
)

export type PayableIssueV3 = v.InferOutput<typeof PayableIssueV3Schema>

export const PayeePayorRefV3Schema = v.pipe(
  v.partial(
    v.object({
      invitationStatus: v.string(),
      invitationStatusTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the invitation status is updated'),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      payableIssues: v.pipe(
        v.array(PayableIssueV3Schema),
        v.description(
          'Indicates any conditions which prevent the payee from being payable for this payor',
        ),
      ),
      payableStatus: v.pipe(
        v.boolean(),
        v.description('Indicates if the payee is payable for this payor'),
      ),
      paymentChannelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'] }),
      ),
      payorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'] }),
      ),
      remoteId: v.pipe(v.string(), v.metadata({ examples: ['uniqueIdForRemoteEntity'] })),
    }),
  ),
  v.metadata({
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
  }),
)

export type PayeePayorRefV3 = v.InferOutput<typeof PayeePayorRefV3Schema>

export const CreatePayeeV3Schema = v.pipe(
  v.object({
    address: CreatePayeeAddressV3Schema,
    challenge: v.optional(ChallengeV3Schema),
    company: v.optional(CompanyV3Schema),
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.minCodePoints(3), v.maxCodePoints(255)),
      v.metadata({ examples: ['bob@example.com'] }),
    ),
    individual: v.optional(CreateIndividualV3Schema),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
    ),
    payeeId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
    ),
    paymentChannel: v.optional(CreatePaymentChannelV3Schema),
    payorRefs: v.optional(
      v.pipe(v.nullable(v.array(PayeePayorRefV3Schema)), v.metadata({ readOnly: true })),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['Remote ID'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of Payee. One of the following values: Individual, Company'),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreatePayeeV3 = v.InferOutput<typeof CreatePayeeV3Schema>

export const CreatePaymentChannelV4Schema = v.pipe(
  v.object({
    accountName: v.pipe(v.string(), v.metadata({ examples: ['My account'] })),
    accountNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(17)),
        v.description('Either routing number and account number or only iban must be set'),
        v.metadata({ examples: ['XXXXXX5678'] }),
      ),
    ),
    countryCode: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
      v.description(
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    iban: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(15), v.maxCodePoints(34)),
        v.description('Must match the regular expression ```^[A-Za-z0-9]+$```.'),
        v.metadata({ examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'] }),
      ),
    ),
    paymentChannelName: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['My Payment Channel'] })),
    ),
    routingNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description('Either routing number and account number or only iban must be set'),
        v.metadata({ examples: ['XXXXX6789'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreatePaymentChannelV4 = v.InferOutput<typeof CreatePaymentChannelV4Schema>

export const PayeeTypeEnumSchema = v.pipe(
  v.picklist(['Individual', 'Company']),
  v.description('The type of the payee'),
)

export type PayeeTypeEnum = v.InferOutput<typeof PayeeTypeEnumSchema>

export const CreatePayeeV4Schema = v.pipe(
  v.object({
    address: CreatePayeeAddressV4Schema,
    challenge: v.optional(ChallengeV4Schema),
    company: v.optional(CompanyV4Schema),
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.minCodePoints(3), v.maxCodePoints(255)),
      v.metadata({ examples: ['bob@example.com'] }),
    ),
    individual: v.optional(CreateIndividualV4Schema),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
    ),
    paymentChannel: v.optional(CreatePaymentChannelV4Schema),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['Remote ID'] }),
    ),
    type: PayeeTypeEnumSchema,
  }),
  v.metadata({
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
  }),
)

export type CreatePayeeV4 = v.InferOutput<typeof CreatePayeeV4Schema>

export const CreatePayeesCSVRequestV3Schema = v.object({
  addressCity: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
    v.metadata({ examples: ['Key West'] }),
  ),
  addressCountry: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
    v.description(
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    ),
    v.metadata({ examples: ['US'] }),
  ),
  addressCountyOrProvince: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.metadata({ examples: ['FL'] }),
    ),
  ),
  addressLine1: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
    v.metadata({ examples: ['500 Duval St'] }),
  ),
  addressLine2: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  addressLine3: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  addressLine4: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  addressZipOrPostcode: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
    v.metadata({ examples: ['33945'] }),
  ),
  challengeDescription: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['challenge description'] }),
    ),
  ),
  challengeValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(20)),
      v.metadata({ examples: ['challenge value'] }),
    ),
  ),
  companyEIN: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
      v.metadata({ examples: ['123456789'] }),
    ),
  ),
  companyName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['ABC Ltd'] }),
    ),
  ),
  companyOperatingName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['ABC'] }),
    ),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(3), v.maxCodePoints(255)),
    v.metadata({ examples: ['bob@example.com'] }),
  ),
  individualDateOfBirth: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Must not be date in future. Example - 1970-05-20'),
      v.metadata({ examples: ['1985-01-01'] }),
    ),
  ),
  individualFirstName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
  individualLastName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Smith'] }),
    ),
  ),
  individualNationalIdentification: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
      v.metadata({ examples: ['AB123456C'] }),
    ),
  ),
  individualOtherNames: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Bob'] }),
    ),
  ),
  individualTitle: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Mr'] }),
    ),
  ),
  payeeLanguage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      ),
      v.metadata({ examples: ['en-US'] }),
    ),
  ),
  paymentChannelAccountName: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['My Account'] })),
  ),
  paymentChannelAccountNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(17)),
      v.description('Either routing number and account number or only iban must be set'),
      v.metadata({ examples: ['XXXXXX5678'] }),
    ),
  ),
  paymentChannelCountryCode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
      v.description(
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  paymentChannelCurrency: v.optional(
    v.pipe(v.pipe(v.string(), v.codePoints(3)), v.metadata({ examples: ['USD'] })),
  ),
  paymentChannelIban: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(15), v.maxCodePoints(34)),
      v.description('Must match the regular expression ```^[A-Za-z0-9]+$```.'),
      v.metadata({ examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'] }),
    ),
  ),
  paymentChannelRoutingNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.codePoints(9)),
      v.description('Either routing number and account number or only iban must be set'),
      v.metadata({ examples: ['XXXXX6789'] }),
    ),
  ),
  remoteId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.metadata({ examples: ['remoteId123'] }),
  ),
  type: PayeeTypeEnumSchema,
})

export type CreatePayeesCSVRequestV3 = v.InferOutput<typeof CreatePayeesCSVRequestV3Schema>

export const CreatePayeesCSVRequestV4Schema = v.object({
  addressCity: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
    v.metadata({ examples: ['Key West'] }),
  ),
  addressCountry: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
    v.description(
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    ),
    v.metadata({ examples: ['US'] }),
  ),
  addressCountyOrProvince: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.metadata({ examples: ['FL'] }),
    ),
  ),
  addressLine1: v.pipe(
    v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
    v.metadata({ examples: ['500 Duval St'] }),
  ),
  addressLine2: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  addressLine3: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  addressLine4: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  addressZipOrPostcode: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(60)),
    v.metadata({ examples: ['33945'] }),
  ),
  challengeDescription: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['challenge description'] }),
    ),
  ),
  challengeValue: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(20)),
      v.metadata({ examples: ['challenge value'] }),
    ),
  ),
  companyEIN: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
      v.metadata({ examples: ['123456789'] }),
    ),
  ),
  companyName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['ABC Ltd'] }),
    ),
  ),
  companyOperatingName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['ABC'] }),
    ),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(3), v.maxCodePoints(255)),
    v.metadata({ examples: ['bob@example.com'] }),
  ),
  individualDateOfBirth: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Must not be date in future. Example - 1970-05-20'),
      v.metadata({ examples: ['1985-01-01'] }),
    ),
  ),
  individualFirstName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))),
  individualLastName: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Smith'] }),
    ),
  ),
  individualNationalIdentification: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
      v.metadata({ examples: ['AB123456C'] }),
    ),
  ),
  individualOtherNames: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Bob'] }),
    ),
  ),
  individualTitle: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Mr'] }),
    ),
  ),
  payeeLanguage: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      ),
      v.metadata({ examples: ['en-US'] }),
    ),
  ),
  paymentChannelAccountName: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['My Account'] })),
  ),
  paymentChannelAccountNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(17)),
      v.description('Either routing number and account number or only iban must be set'),
      v.metadata({ examples: ['XXXXXX5678'] }),
    ),
  ),
  paymentChannelCountryCode: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
      v.description(
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  paymentChannelCurrency: v.optional(
    v.pipe(v.pipe(v.string(), v.codePoints(3)), v.metadata({ examples: ['USD'] })),
  ),
  paymentChannelIban: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(15), v.maxCodePoints(34)),
      v.description('Must match the regular expression ```^[A-Za-z0-9]+$```.'),
      v.metadata({ examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'] }),
    ),
  ),
  paymentChannelRoutingNumber: v.optional(
    v.pipe(
      v.pipe(v.string(), v.codePoints(9)),
      v.description('Either routing number and account number or only iban must be set'),
      v.metadata({ examples: ['XXXXX6789'] }),
    ),
  ),
  remoteId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.metadata({ examples: ['remoteId123'] }),
  ),
  type: PayeeTypeEnumSchema,
})

export type CreatePayeesCSVRequestV4 = v.InferOutput<typeof CreatePayeesCSVRequestV4Schema>

export const CreatePayeesCSVResponseV3RejectedCsvRowsSchema = v.pipe(
  v.partial(
    v.object({
      lineNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      message: v.pipe(v.string(), v.metadata({ examples: ['rejected message 1'] })),
      rejectedContent: v.pipe(v.string(), v.metadata({ examples: ['unable,to,process,csv,line'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        lineNumber: 3,
        message: 'rejected message 1',
        rejectedContent: 'unable,to,process,csv,line',
      },
    ],
  }),
)

export type CreatePayeesCSVResponseV3RejectedCsvRows = v.InferOutput<
  typeof CreatePayeesCSVResponseV3RejectedCsvRowsSchema
>

export const CreatePayeesCSVResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'] }),
      ),
      rejectedCsvRows: v.array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreatePayeesCSVResponseV3 = v.InferOutput<typeof CreatePayeesCSVResponseV3Schema>

export const CreatePayeesCSVResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      batchId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'] }),
      ),
      rejectedCsvRows: v.array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreatePayeesCSVResponseV4 = v.InferOutput<typeof CreatePayeesCSVResponseV4Schema>

export const CreatePayeesRequestV3Schema = v.pipe(
  v.object({
    payees: v.array(CreatePayeeV3Schema),
    payorId: v.pipe(v.string(), v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] })),
  }),
  v.metadata({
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
  }),
)

export type CreatePayeesRequestV3 = v.InferOutput<typeof CreatePayeesRequestV3Schema>

export const CreatePayeesRequestV4Schema = v.pipe(
  v.object({
    payees: v.array(CreatePayeeV4Schema),
    payorId: v.pipe(v.string(), v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] })),
  }),
  v.metadata({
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
  }),
)

export type CreatePayeesRequestV4 = v.InferOutput<typeof CreatePayeesRequestV4Schema>

export const CreatePayorLinkRequestSchema = v.pipe(
  v.object({
    fromPayorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    linkType: v.literal('PARENT_OF'),
    toPayorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkType: 'PARENT_OF',
        toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type CreatePayorLinkRequest = v.InferOutput<typeof CreatePayorLinkRequestSchema>

export const PaymentInstructionV3Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      v.description(
        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
      ),
      v.metadata({ examples: [1299] }),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    paymentMemo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
        v.description(
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        ),
        v.metadata({ examples: ['my memo'] }),
      ),
    ),
    paymentMetadata: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
        v.description(
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        ),
        v.metadata({ examples: ['invoiceeId_123|abc001:12345|xyz002:4567'] }),
      ),
    ),
    payorPaymentId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
        v.description('A reference identifier for the payor for the given payee payment'),
        v.metadata({ examples: ['123211321ABSD'] }),
      ),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Your identifier for the payee'),
      v.metadata({ examples: ['remoteId1234'] }),
    ),
    remoteSystemId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
        ),
      ),
    ),
    sourceAccountName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('Must match a valid source account name belonging to the payor'),
      v.metadata({ examples: ['MyAccountName'] }),
    ),
    transmissionType: v.optional(
      v.pipe(
        v.picklist(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT']),
        v.description('Optionally choose a specific transmission method for the payment'),
        v.metadata({ examples: ['ACH'] }),
      ),
    ),
  }),
  v.description('Instruction for creating a payment'),
  v.metadata({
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
  }),
)

export type PaymentInstructionV3 = v.InferOutput<typeof PaymentInstructionV3Schema>

export const CreatePayoutRequestV3Schema = v.pipe(
  v.object({
    payments: v.pipe(v.array(PaymentInstructionV3Schema), v.minLength(1), v.maxLength(2000)),
    payoutFromPayorId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          '<p>The id of the payor whose source account(s) will be debited</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
        ),
        v.metadata({ examples: ['c4261044-13df-4a6c-b1d4-fa8be2b46f5a'] }),
      ),
    ),
    payoutMemo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description(
          '<p>Text applied to all payment memos unless specified explicitly on a payment</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        ),
        v.metadata({ examples: ['Monthly Payment'] }),
      ),
    ),
    payoutToPayorId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          '<p>The id of the payor whose payees will be paid</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
        ),
        v.metadata({ examples: ['9afc6b39-de12-466a-a9ca-07c7a23b312d'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreatePayoutRequestV3 = v.InferOutput<typeof CreatePayoutRequestV3Schema>

export const CreateWebhookRequestSchema = v.pipe(
  v.object({
    authorizationHeader: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(4), v.maxCodePoints(1000)),
        v.description('the authorization header to include with the notification.'),
      ),
    ),
    categories: v.optional(
      v.pipe(v.array(CategorySchema), v.description('the categories to enable.')),
    ),
    enabled: v.pipe(v.boolean(), v.description('whether the webhook is enabled.')),
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    webhookUrl: v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(2000)),
      v.description('the webhook URL to use.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookUrl: 'webhookUrl',
      },
    ],
  }),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const SourceEventSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO8601 timestamp indicating when the source event was created'),
      v.metadata({ examples: ['2020-06-18T15:09:42Z'] }),
    ),
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID id of the source event in the Velo platform'),
      v.metadata({ examples: ['270ab907-27ec-4b83-8028-0ff432bbdec4'] }),
    ),
    sourceType: v.pipe(
      v.string(),
      v.description(
        'OA3 Schema type name for the source info which is used as the discriminator value to ensure that data binding works correctly',
      ),
      v.metadata({ examples: ['payment_status_changed'] }),
    ),
  }),
  v.description('Base type for each source event payload'),
)

export type SourceEvent = v.InferOutput<typeof SourceEventSchema>

export const DebitEventAllOfSchema = v.object({
  debitTransactionId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of this debit transaction within the Velo platform'),
    v.metadata({ examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'] }),
  ),
})

export type DebitEventAllOf = v.InferOutput<typeof DebitEventAllOfSchema>

export const DebitEventSchema = v.pipe(
  v.intersect([SourceEventSchema, DebitEventAllOfSchema]),
  v.description('Base type for all Debit Events'),
)

export type DebitEvent = v.InferOutput<typeof DebitEventSchema>

export const DebitStatusChangedAllOfSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description(
      'The new status of the debit. One of "PENDING" "PROCESSING" "REJECTED" "RELEASED"',
    ),
    v.metadata({ examples: ['PENDING'] }),
  ),
})

export type DebitStatusChangedAllOf = v.InferOutput<typeof DebitStatusChangedAllOfSchema>

export const DebitStatusChangedSchema = v.pipe(
  v.intersect([DebitEventSchema, DebitStatusChangedAllOfSchema]),
  v.description('Base type for all debit status changed events'),
)

export type DebitStatusChanged = v.InferOutput<typeof DebitStatusChangedSchema>

export const ErrorDataSchema = v.partial(
  v.object({
    content: v.pipe(
      v.object({}),
      v.description('Object containing typed error data specific to the API'),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the error data content'),
      v.metadata({ examples: ['The rejected CSV rows'] }),
    ),
  }),
)

export type ErrorData = v.InferOutput<typeof ErrorDataSchema>

export const LocalisationDetailsSchema = v.partial(
  v.object({
    parameters: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'name to value map containing any named parameters that appear in the message template',
      ),
      v.metadata({ examples: [{ max: '10', min: '0' }] }),
    ),
    template: v.pipe(
      v.string(),
      v.description('the English language message template used to construct the error message'),
      v.metadata({ examples: ['size must be between {min} and {max}'] }),
    ),
  }),
)

export type LocalisationDetails = v.InferOutput<typeof LocalisationDetailsSchema>

export const ErrorSchema = v.partial(
  v.object({
    errorCode: v.pipe(
      v.string(),
      v.description(
        'Unique numeric code that can be used for switching client behavior or to drive translated or customised error messages',
      ),
      v.metadata({ examples: ['20110003'] }),
    ),
    errorData: ErrorDataSchema,
    errorMessage: v.pipe(
      v.string(),
      v.description('English language message indicating the nature of the error'),
      v.metadata({ examples: ['size must be between 0 and 10'] }),
    ),
    localisationDetails: LocalisationDetailsSchema,
    location: v.pipe(
      v.string(),
      v.description('the property or object that caused the error'),
      v.metadata({ examples: ['firstName'] }),
    ),
    locationType: v.pipe(
      v.picklist(['requestBody', 'queryParam', 'requestParam', 'header', 'pathParam']),
      v.description('the location type in the request that was the cause of the error\n'),
      v.metadata({ examples: ['requestBody'], deprecated: true }),
    ),
    reasonCode: v.pipe(
      v.string(),
      v.description(
        'a camel-cased string that can be used by clients to localise client error messages (deprecated)',
      ),
      v.metadata({ examples: ['validationError'], deprecated: true }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('a unique identifier to track a request or related sequence of requests'),
        v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
      ),
      errors: v.pipe(
        v.pipe(v.array(ErrorSchema), v.minLength(1)),
        v.description('one or more errors'),
      ),
      httpStatusCode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        ),
        v.metadata({ examples: [400] }),
      ),
    }),
  ),
  v.description('Error response returned by all error conditions in Velo Services'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const FailedPayeeV3Schema = v.pipe(
  v.partial(
    v.object({
      address: CreatePayeeAddressV3Schema,
      challenge: ChallengeV3Schema,
      company: CompanyV3Schema,
      email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
      individual: CreateIndividualV3Schema,
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
      paymentChannel: CreatePaymentChannelV3Schema,
      payorRefs: v.pipe(v.nullable(v.array(PayeePayorRefV3Schema)), v.metadata({ readOnly: true })),
      remoteId: v.pipe(v.string(), v.metadata({ examples: ['Remote ID'] })),
      type: v.pipe(
        v.string(),
        v.description('Type of Payee. One of the following values: Individual, Company'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FailedPayeeV3 = v.InferOutput<typeof FailedPayeeV3Schema>

export const PayableIssueV4Schema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['payee-disabled'] })),
  }),
  v.description('payable issues for the payee and payor combination'),
  v.metadata({ examples: [{ code: '3', message: 'payee-disabled' }] }),
)

export type PayableIssueV4 = v.InferOutput<typeof PayableIssueV4Schema>

export const PayeePayorRefV4Schema = v.pipe(
  v.partial(
    v.object({
      invitationStatus: v.string(),
      invitationStatusTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the invitation status is updated'),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      payableIssues: v.pipe(
        v.array(PayableIssueV4Schema),
        v.description(
          'Indicates any conditions which prevent the payee from being payable for this payor',
        ),
      ),
      payableStatus: v.pipe(
        v.boolean(),
        v.description('Indicates if the payee is payable for this payor'),
      ),
      paymentChannelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'] }),
      ),
      payorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'] }),
      ),
      remoteId: v.pipe(v.string(), v.metadata({ examples: ['uniqueIdForRemoteEntity'] })),
    }),
  ),
  v.metadata({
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
  }),
)

export type PayeePayorRefV4 = v.InferOutput<typeof PayeePayorRefV4Schema>

export const FailedPayeeV4Schema = v.pipe(
  v.partial(
    v.object({
      address: CreatePayeeAddressV4Schema,
      challenge: ChallengeV4Schema,
      company: CompanyV4Schema,
      email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
      individual: CreateIndividualV4Schema,
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
      paymentChannel: CreatePaymentChannelV4Schema,
      payorRefs: v.pipe(v.nullable(v.array(PayeePayorRefV4Schema)), v.metadata({ readOnly: true })),
      remoteId: v.pipe(v.string(), v.metadata({ examples: ['Remote ID'] })),
      type: v.pipe(
        v.string(),
        v.description('Type of Payee. One of the following values: Individual, Company'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FailedPayeeV4 = v.InferOutput<typeof FailedPayeeV4Schema>

export const FailedSubmissionV3Schema = v.pipe(
  v.partial(
    v.object({
      failedSubmission: FailedPayeeV3Schema,
      failureMessage: v.pipe(v.string(), v.metadata({ examples: ['failure reason'] })),
    }),
  ),
  v.metadata({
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
  }),
)

export type FailedSubmissionV3 = v.InferOutput<typeof FailedSubmissionV3Schema>

export const FailedSubmissionV4Schema = v.pipe(
  v.partial(
    v.object({
      failedSubmission: FailedPayeeV4Schema,
      failureMessage: v.pipe(v.string(), v.metadata({ examples: ['failure reason'] })),
    }),
  ),
  v.metadata({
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
  }),
)

export type FailedSubmissionV4 = v.InferOutput<typeof FailedSubmissionV4Schema>

export const FundingAccountResponseV2Schema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(
        v.string(),
        v.description('name on the bank account'),
        v.metadata({ examples: ['Payor Corp'] }),
      ),
      accountNumber: v.pipe(
        v.string(),
        v.description('bank account number'),
        v.metadata({ examples: ['7001001234'] }),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description(
          'A flag for whether the funding account has been archived.  Only present in the response if true.',
        ),
      ),
      country: v.pipe(
        v.pipe(v.string(), v.codePoints(2)),
        v.description('ISO 3166-1 2 letter country code (upper case)'),
        v.metadata({ examples: ['US'] }),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
        v.description(
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Funding Account Id'),
      ),
      name: v.pipe(
        v.string(),
        v.description('name of funding account'),
        v.metadata({ examples: ['My Funding Account'] }),
      ),
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      routingNumber: v.pipe(
        v.string(),
        v.description('bank account routing number'),
        v.metadata({ examples: [12345678] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
        ),
        v.metadata({ examples: ['FBO'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FundingAccountResponseV2 = v.InferOutput<typeof FundingAccountResponseV2Schema>

export const FundingAccountTypeSchema = v.pipe(
  v.string(),
  v.description('Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE'),
  v.metadata({ examples: ['FBO'] }),
)

export type FundingAccountType = v.InferOutput<typeof FundingAccountTypeSchema>

export const FundingAccountTypeV2Schema = v.pipe(
  v.string(),
  v.description('Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE'),
  v.metadata({ examples: ['FBO'] }),
)

export type FundingAccountTypeV2 = v.InferOutput<typeof FundingAccountTypeV2Schema>

export const FundingEventSchema = v.pipe(
  v.partial(
    v.object({
      eventDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      eventId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fundingEventType: v.pipe(
        v.string(),
        v.description(
          'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
        ),
      ),
      principal: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        eventDateTime: '2000-01-23T04:56:07.000+00:00',
        eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        fundingEventType: 'fundingEventType',
        principal: 'principal',
      },
    ],
  }),
)

export type FundingEvent = v.InferOutput<typeof FundingEventSchema>

export const FundingAuditSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.description('The amount funded'),
        v.metadata({ examples: [120000] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The currency of the funding'),
        v.metadata({ examples: ['USD'] }),
      ),
      dateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      events: v.array(FundingEventSchema),
      fundingAccountName: v.string(),
      fundingType: v.pipe(
        v.string(),
        v.description(
          'Funding type. One of the following values: ACH, WIRE, EMBEDDED, BANK_TRANSFER',
        ),
      ),
      sourceAccountName: v.string(),
      status: v.pipe(
        v.string(),
        v.description(
          'Status of the funding. One of the following values: PENDING, FAILED, CREDIT, DEBIT',
        ),
      ),
      topupType: v.pipe(
        v.string(),
        v.description('Type of top up. One of the following values: AUTOMATIC, MANUAL'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type FundingAudit = v.InferOutput<typeof FundingAuditSchema>

export const FundingEventTypeSchema = v.pipe(
  v.string(),
  v.description(
    'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
  ),
)

export type FundingEventType = v.InferOutput<typeof FundingEventTypeSchema>

export const FundingPayorStatusAuditResponseSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
        v.description(
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      fundingId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        amount: 2,
        currency: 'USD',
        fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        status: 'status',
      },
    ],
  }),
)

export type FundingPayorStatusAuditResponse = v.InferOutput<
  typeof FundingPayorStatusAuditResponseSchema
>

export const FundingRequestV2Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9999999999n),
      ),
      v.description('Amount to fund, decimal implied'),
    ),
  }),
  v.metadata({ examples: [{ amount: 800828191 }] }),
)

export type FundingRequestV2 = v.InferOutput<typeof FundingRequestV2Schema>

export const FundingRequestV3Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9999999999n),
      ),
      v.description('Amount to fund in minor units'),
    ),
    fundingAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The funding account id'),
    ),
  }),
  v.metadata({
    examples: [{ amount: 800828191, fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  }),
)

export type FundingRequestV3 = v.InferOutput<typeof FundingRequestV3Schema>

export const FundingResponseSchema = v.pipe(
  v.object({
    allocationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    allocationType: v.optional(
      v.pipe(
        v.string(),
        v.description('Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL'),
      ),
    ),
    amount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    detectedFundingRef: v.optional(v.string()),
    fundingAccountType: v.pipe(
      v.string(),
      v.description(
        'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
      ),
      v.metadata({ examples: ['FBO'] }),
    ),
    fundingId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    hiddenDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    physicalAccountName: v.optional(v.string()),
    reason: v.optional(v.string()),
    sourceAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
      ),
      v.metadata({ examples: ['ALLOCATED'] }),
    ),
    text: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type FundingResponse = v.InferOutput<typeof FundingResponseSchema>

export const FundingStatusSchema = v.pipe(
  v.string(),
  v.description(
    'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
  ),
  v.metadata({ examples: ['ALLOCATED'] }),
)

export type FundingStatus = v.InferOutput<typeof FundingStatusSchema>

export const FxSummarySchema = v.pipe(
  v.object({
    creationDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fundingStatus: v.pipe(
      v.string(),
      v.description(
        'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
      ),
    ),
    invertedRate: v.pipe(v.number(), v.metadata({ examples: [123.23] })),
    paymentCurrency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    quoteId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rate: v.pipe(v.number(), v.metadata({ examples: [123.23] })),
    sourceCurrency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
      ),
    ),
    totalCost: v.pipe(v.number(), v.integer()),
    totalPaymentAmount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [34235] })),
  }),
  v.metadata({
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
  }),
)

export type FxSummary = v.InferOutput<typeof FxSummarySchema>

export const FxSummaryV3Schema = v.pipe(
  v.object({
    creationDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fundingStatus: v.pipe(
      v.string(),
      v.description(
        'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
      ),
    ),
    invertedRate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [1.12] }),
    ),
    paymentCurrency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
    quoteId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [1.12] }),
    ),
    sourceCurrency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
      ),
    ),
    totalCost: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1234] })),
    totalPaymentAmount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1234] })),
  }),
  v.metadata({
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
  }),
)

export type FxSummaryV3 = v.InferOutput<typeof FxSummaryV3Schema>

export const GetFundingsResponseLinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
        rel: 'first',
      },
    ],
  }),
)

export type GetFundingsResponseLinks = v.InferOutput<typeof GetFundingsResponseLinksSchema>

export const PagedUserResponsePageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [33] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 }],
  }),
)

export type PagedUserResponsePage = v.InferOutput<typeof PagedUserResponsePageSchema>

export const GetFundingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(FundingAuditSchema),
      links: v.array(GetFundingsResponseLinksSchema),
      page: PagedUserResponsePageSchema,
    }),
  ),
  v.description('List Users Response Object'),
  v.metadata({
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
  }),
)

export type GetFundingsResponse = v.InferOutput<typeof GetFundingsResponseSchema>

export const GetPayeeListResponseCompanyV3Schema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['ABC Group Plc'] }),
      ),
      operatingName: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        v.metadata({ examples: ['ABC Co'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }] }),
)

export type GetPayeeListResponseCompanyV3 = v.InferOutput<
  typeof GetPayeeListResponseCompanyV3Schema
>

export const GetPayeeListResponseCompanyV4Schema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['ABC Group Plc'] }),
      ),
      operatingName: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        v.metadata({ examples: ['ABC Co'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }] }),
)

export type GetPayeeListResponseCompanyV4 = v.InferOutput<
  typeof GetPayeeListResponseCompanyV4Schema
>

export const NameV3Schema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['Bob'] }),
      ),
      lastName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['Smith'] }),
      ),
      otherNames: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['H'] }),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.metadata({ examples: ['Mr'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }] }),
)

export type NameV3 = v.InferOutput<typeof NameV3Schema>

export const GetPayeeListResponseIndividualV3Schema = v.pipe(
  v.partial(v.object({ name: NameV3Schema })),
  v.metadata({
    examples: [{ name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } }],
  }),
)

export type GetPayeeListResponseIndividualV3 = v.InferOutput<
  typeof GetPayeeListResponseIndividualV3Schema
>

export const NameV4Schema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['Bob'] }),
      ),
      lastName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['Smith'] }),
      ),
      otherNames: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['H'] }),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.metadata({ examples: ['Mr'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }] }),
)

export type NameV4 = v.InferOutput<typeof NameV4Schema>

export const GetPayeeListResponseIndividualV4Schema = v.pipe(
  v.partial(v.object({ name: NameV4Schema })),
  v.metadata({
    examples: [{ name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } }],
  }),
)

export type GetPayeeListResponseIndividualV4 = v.InferOutput<
  typeof GetPayeeListResponseIndividualV4Schema
>

export const GetPayeeListResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      company: GetPayeeListResponseCompanyV3Schema,
      country: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      disabled: v.boolean(),
      disabledComment: v.pipe(v.string(), v.metadata({ examples: ['reason for disabled'] })),
      disabledUpdatedTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      displayName: v.pipe(v.string(), v.metadata({ examples: ['ABC'] })),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['bob@example.com'] }),
      ),
      individual: GetPayeeListResponseIndividualV3Schema,
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      onboardedStatus: v.pipe(
        v.string(),
        v.description(
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
        ),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
      payeeType: v.pipe(
        v.string(),
        v.description('Type of Payee. One of the following values: Individual, Company'),
      ),
      payorRefs: v.pipe(v.nullable(v.array(PayeePayorRefV3Schema)), v.metadata({ readOnly: true })),
      watchlistOverrideComment: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Example reason for the watchlist status being overridden'] }),
      ),
      watchlistStatus: v.pipe(
        v.string(),
        v.description(
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
        ),
      ),
      watchlistStatusUpdatedTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetPayeeListResponseV3 = v.InferOutput<typeof GetPayeeListResponseV3Schema>

export const GetPayeeListResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      company: GetPayeeListResponseCompanyV4Schema,
      country: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      disabled: v.boolean(),
      disabledComment: v.pipe(v.string(), v.metadata({ examples: ['reason for disabled'] })),
      disabledUpdatedTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      displayName: v.pipe(v.string(), v.metadata({ examples: ['ABC'] })),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['bob@example.com'] }),
      ),
      individual: GetPayeeListResponseIndividualV4Schema,
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      onboardedStatus: v.pipe(
        v.string(),
        v.description(
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
        ),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
      payeeType: v.pipe(
        v.string(),
        v.description('Type of Payee. One of the following values: Individual, Company'),
      ),
      payorRefs: v.pipe(v.nullable(v.array(PayeePayorRefV4Schema)), v.metadata({ readOnly: true })),
      watchlistOverrideComment: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Example reason for the watchlist status being overridden'] }),
      ),
      watchlistStatus: v.pipe(
        v.string(),
        v.description(
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
        ),
      ),
      watchlistStatusUpdatedTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetPayeeListResponseV4 = v.InferOutput<typeof GetPayeeListResponseV4Schema>

export const PaymentEventResponseV3Schema = v.pipe(
  v.object({
    accountName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My account'] }))),
    accountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The account number attached to the event.'),
        v.metadata({ examples: ['123123123'] }),
      ),
    ),
    eventDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date/time at which the event occurred.'),
    ),
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the event.'),
    ),
    eventType: v.pipe(
      v.string(),
      v.description(
        'The type of the event. One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN',
      ),
    ),
    iban: v.optional(v.pipe(v.string(), v.metadata({ examples: ['DE89 3704 0044 0532 0130 00'] }))),
    paymentAmount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The destination amount exposed by the event.'),
        v.metadata({ examples: [1299] }),
      ),
    ),
    paymentCurrency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
    principal: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Prinicple example'] }))),
    routingNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The routing number attached to the event.'),
        v.metadata({ examples: ['123123123'] }),
      ),
    ),
    sourceAmount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The source amount exposed by the event.'),
        v.metadata({ examples: [1299] }),
      ),
    ),
    sourceCurrency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaymentEventResponseV3 = v.InferOutput<typeof PaymentEventResponseV3Schema>

export const PaymentResponseV3Schema = v.pipe(
  v.object({
    accountName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Account Name'] }))),
    accountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The account number for the account which will receive the payment.'),
        v.metadata({ examples: ['123123232323'] }),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The country code of the payment channel.'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    events: v.array(PaymentEventResponseV3Schema),
    filenameReference: v.optional(
      v.pipe(
        v.string(),
        v.description('ACH file payment was submitted in, if applicable'),
        v.metadata({ examples: ['file ref'] }),
      ),
    ),
    fundingStatus: v.pipe(
      v.string(),
      v.description(
        'The funding status of the payment. One of the following values: [FUNDED, INSTRUCTED, UNFUNDED',
      ),
    ),
    iban: v.optional(
      v.pipe(
        v.string(),
        v.description('The iban for the payment.'),
        v.metadata({ examples: ['DE89 3704 0044 0532 0130 00'] }),
      ),
    ),
    individualIdentificationNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
        ),
        v.metadata({ examples: ['1231231adf'] }),
      ),
    ),
    invertedRate: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
        ),
      ),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the paymeee'),
    ),
    paymentAmount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount which the payee will receive'),
    ),
    paymentChannelId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123asdf'] }))),
    paymentChannelName: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['My Payment Channel'] })),
    ),
    paymentCurrency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
    paymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payment'),
    ),
    paymentMemo: v.optional(
      v.pipe(
        v.string(),
        v.description('The payment memo set by the payor'),
        v.metadata({ examples: ['Payment memo'] }),
      ),
    ),
    paymentScheme: v.optional(v.string()),
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payor'),
    ),
    payorName: v.optional(v.pipe(v.string(), v.description('The name of the payor'))),
    payorPaymentId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123123asdf'] }))),
    quoteId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The quote Id used for the FX'),
    ),
    railsBatchId: v.optional(v.string()),
    railsId: v.pipe(
      v.optional(v.string(), 'RAILS ID UNAVAILABLE'),
      v.description('The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.'),
      v.metadata({ examples: ['asdf123'] }),
    ),
    railsPaymentId: v.optional(v.string()),
    rate: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
        ),
      ),
    ),
    rejectionReason: v.optional(v.string()),
    remoteId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
        ),
        v.metadata({ examples: ['aasdf123'] }),
      ),
    ),
    returnCost: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The return cost if a returned payment.'),
        v.metadata({ examples: [1232] }),
      ),
    ),
    returnReason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Some Reason Value'] }))),
    routingNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The routing number for the payment.'),
        v.metadata({ examples: ['123123123123'] }),
      ),
    ),
    sourceAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the source account from which the payment was taken'),
    ),
    sourceAccountName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the source account from which the payment was taken'),
        v.metadata({ examples: ['My Account'] }),
      ),
    ),
    sourceAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The source amount for the payment (amount debited to make the payment)'),
        v.metadata({ examples: [12345] }),
      ),
    ),
    sourceCurrency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, FAILED, WITHDRAWN',
      ),
    ),
    submittedDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    traceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Trace Number assigned to the payment in the ACH file, if applicable'),
        v.metadata({ examples: ['abodu123'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaymentResponseV3 = v.InferOutput<typeof PaymentResponseV3Schema>

export const GetPayoutsResponseV3LinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({ examples: [{ href: 'https://example.com', rel: 'first' }] }),
)

export type GetPayoutsResponseV3Links = v.InferOutput<typeof GetPayoutsResponseV3LinksSchema>

export const GetPaymentsForPayoutResponseV3PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 10 }],
  }),
)

export type GetPaymentsForPayoutResponseV3Page = v.InferOutput<
  typeof GetPaymentsForPayoutResponseV3PageSchema
>

export const GetPaymentsForPayoutResponseV3SummarySchema = v.pipe(
  v.partial(
    v.object({
      confirmedPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which have been confirmed.'),
        v.metadata({ examples: [123] }),
      ),
      failedPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The count of payments within the payout which have failed or been returned.',
        ),
        v.metadata({ examples: [0] }),
      ),
      incompletePayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which are incomplete.'),
        v.metadata({ examples: [123] }),
      ),
      instructedDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time at which the payout was instructed.'),
      ),
      payoutMemo: v.pipe(
        v.string(),
        v.description('The memo attached to the payout.'),
        v.metadata({ examples: ['Payment Memo value'] }),
      ),
      payoutStatus: v.pipe(
        v.string(),
        v.description(
          'The current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
        ),
      ),
      releasedPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which have been released.'),
        v.metadata({ examples: [123] }),
      ),
      submittedDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time at which the payout was submitted.'),
      ),
      totalPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout.'),
        v.metadata({ examples: [123] }),
      ),
      withdrawnDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time at which the payout was withdrawn.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetPaymentsForPayoutResponseV3Summary = v.InferOutput<
  typeof GetPaymentsForPayoutResponseV3SummarySchema
>

export const GetPaymentsForPayoutResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentResponseV3Schema),
      links: v.array(GetPayoutsResponseV3LinksSchema),
      page: GetPaymentsForPayoutResponseV3PageSchema,
      summary: GetPaymentsForPayoutResponseV3SummarySchema,
    }),
  ),
  v.description('List Payments for payout'),
  v.metadata({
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
  }),
)

export type GetPaymentsForPayoutResponseV3 = v.InferOutput<
  typeof GetPaymentsForPayoutResponseV3Schema
>

export const PaymentEventResponseSchema = v.pipe(
  v.object({
    accountName: v.optional(v.string()),
    accountNumber: v.optional(
      v.pipe(v.string(), v.description('The account number attached to the event.')),
    ),
    eventDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date/time at which the event occurred.'),
    ),
    eventId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the event.'),
    ),
    eventType: v.pipe(
      v.string(),
      v.description(
        'One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, PAYMENT_TRACKING_DETAILS_UPDATED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN, ORCHESTRATED_PAYMENT_BATCH_REQUESTED, ORCHESTRATED_PAYMENT_BATCH_CONFIRMED, ORCHESTRATED_PAYMENT_REQUESTED',
      ),
    ),
    iban: v.optional(v.string()),
    paymentAmount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The destination amount exposed by the event.'),
        v.metadata({ examples: [1299] }),
      ),
    ),
    paymentCurrency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    principal: v.optional(v.string()),
    routingNumber: v.optional(
      v.pipe(v.string(), v.description('The routing number attached to the event.')),
    ),
    scheduledAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scheduledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
        ),
        v.metadata({ examples: ['Aphra Behn'] }),
      ),
    ),
    scheduledFor: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sourceAmount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The source amount exposed by the event.'),
        v.metadata({ examples: [1299] }),
      ),
    ),
    sourceCurrency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaymentEventResponse = v.InferOutput<typeof PaymentEventResponseSchema>

export const PayoutPayorSchema = v.pipe(
  v.object({
    dbaName: v.pipe(v.string(), v.description('The alternate name of the payor.')),
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payor.'),
    ),
    payorName: v.pipe(v.string(), v.description('The name of the payor.')),
    principal: v.pipe(
      v.string(),
      v.description('Email address if principal is a user or ID if application.'),
    ),
    principalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the principal.'),
    ),
  }),
  v.description('Details of payor and principal participating in a payout.'),
  v.metadata({
    examples: [
      {
        dbaName: 'dbaName',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        principal: 'principal',
        principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type PayoutPayor = v.InferOutput<typeof PayoutPayorSchema>

export const PaymentResponseV4PayoutSchema = v.pipe(
  v.partial(
    v.object({
      payoutFrom: PayoutPayorSchema,
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payoutTo: PayoutPayorSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type PaymentResponseV4Payout = v.InferOutput<typeof PaymentResponseV4PayoutSchema>

export const PostInstructFxInfoSchema = v.pipe(
  v.object({
    fxMode: v.pipe(
      v.string(),
      v.description('The mode by which the FX rate is to be determined (MANUAL or AUTO)'),
      v.metadata({ examples: ['MANUAL'] }),
    ),
    fxStatus: v.pipe(
      v.string(),
      v.description(
        'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
      ),
      v.metadata({ examples: ['INITIATED'] }),
    ),
    fxStatusUpdatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date-time at which the most recent fxStatus was determined.'),
    ),
    fxTransactionReference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference assigned to the FX funding that will fulfil this payment.'),
        v.metadata({ examples: ['AB123GHI'] }),
      ),
    ),
  }),
  v.description(
    'FX details relating to a payout that was executed or is still waiting to be executed',
  ),
  v.metadata({
    examples: [
      {
        fxMode: 'MANUAL',
        fxStatus: 'INITIATED',
        fxStatusUpdatedAt: '2000-01-23T04:56:07.000+00:00',
        fxTransactionReference: 'AB123GHI',
      },
    ],
  }),
)

export type PostInstructFxInfo = v.InferOutput<typeof PostInstructFxInfoSchema>

export const PayoutScheduleSchema = v.pipe(
  v.object({
    notificationsEnabled: v.boolean(),
    scheduleStatus: v.pipe(
      v.string(),
      v.description(
        'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
      ),
      v.metadata({ examples: ['SCHEDULED'] }),
    ),
    scheduledAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    scheduledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
        ),
        v.metadata({ examples: ['Aphra Behn'] }),
      ),
    ),
    scheduledByPrincipalId: v.pipe(
      v.string(),
      v.description('ID of the user or application that scheduled the payout'),
      v.metadata({ examples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'] }),
    ),
    scheduledFor: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
  ),
  v.metadata({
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
  }),
)

export type PayoutSchedule = v.InferOutput<typeof PayoutScheduleSchema>

export const PaymentResponseV4Schema = v.pipe(
  v.object({
    accountName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Account Name'] }))),
    accountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The account number for the account which will receive the payment.'),
        v.metadata({ examples: ['123123232323'] }),
      ),
    ),
    autoWithdrawnReasonCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Populated with rejection reason code if the payment was withdrawn automatically at instruct time',
        ),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The country code of the payment channel.'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    events: v.array(PaymentEventResponseSchema),
    filenameReference: v.optional(
      v.pipe(
        v.string(),
        v.description('ACH file payment was submitted in, if applicable'),
        v.metadata({ examples: ['file ref'] }),
      ),
    ),
    fundingStatus: v.pipe(
      v.string(),
      v.description(
        'Current funding status of the payment. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
      ),
    ),
    iban: v.optional(
      v.pipe(
        v.string(),
        v.description('The iban for the payment.'),
        v.metadata({ examples: ['DE89 3704 0044 0532 0130 00'] }),
      ),
    ),
    individualIdentificationNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
        ),
        v.metadata({ examples: ['1231231adf'] }),
      ),
    ),
    invertedRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
        ),
      ),
    ),
    isPaymentCcyBaseCcy: v.optional(v.boolean()),
    payeeAddressCountryCode: v.optional(
      v.pipe(
        v.string(),
        v.description("The country code of the payee's address."),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the paymeee'),
    ),
    paymentAmount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount which the payee will receive'),
    ),
    paymentChannelId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123asdf'] }))),
    paymentChannelName: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['My Payment Channel'] })),
    ),
    paymentCurrency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    paymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payment'),
    ),
    paymentMemo: v.optional(
      v.pipe(
        v.string(),
        v.description('The payment memo set by the payor'),
        v.metadata({ examples: ['Payment memo'] }),
      ),
    ),
    paymentMetadata: v.optional(
      v.pipe(
        v.string(),
        v.description('Metadata for the payment'),
        v.metadata({ examples: ['sample metadata'] }),
      ),
    ),
    paymentScheme: v.optional(v.string()),
    paymentTrackingReference: v.optional(v.string()),
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payor'),
    ),
    payorName: v.optional(v.pipe(v.string(), v.description('The name of the payor'))),
    payorPaymentId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123123asdf'] }))),
    payout: v.optional(PaymentResponseV4PayoutSchema),
    postInstructFxInfo: v.optional(PostInstructFxInfoSchema),
    quoteId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The quote Id used for the FX'),
    ),
    railsBatchId: v.optional(v.string()),
    railsId: v.pipe(
      v.optional(v.string(), 'RAILS ID UNAVAILABLE'),
      v.description('The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.'),
      v.metadata({ examples: ['asdf123'] }),
    ),
    railsPaymentId: v.optional(v.string()),
    rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
        ),
      ),
    ),
    rejectionReason: v.optional(v.string()),
    remoteId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
        ),
        v.metadata({ examples: ['aasdf123'] }),
      ),
    ),
    remoteSystemId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The velo id of the remote system orchestrating the payment. Not populated for normal Velo payments.',
        ),
        v.metadata({ examples: ['REMOTE_SYSTEM_ID'] }),
      ),
    ),
    remoteSystemPaymentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The id of the payment in the remote system. Not populated for normal Velo payments.',
        ),
      ),
    ),
    returnCost: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The return cost if a returned payment.'),
        v.metadata({ examples: [1232] }),
      ),
    ),
    returnReason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Some Reason Value'] }))),
    routingNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The routing number for the payment.'),
        v.metadata({ examples: ['123123123123'] }),
      ),
    ),
    schedule: v.optional(PayoutScheduleSchema),
    sourceAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the source account from which the payment was taken'),
    ),
    sourceAccountName: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the source account from which the payment was taken'),
        v.metadata({ examples: ['My Account'] }),
      ),
    ),
    sourceAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The source amount for the payment (amount debited to make the payment)'),
        v.metadata({ examples: [12345] }),
      ),
    ),
    sourceCurrency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, RETURNED, WITHDRAWN',
      ),
    ),
    submittedDateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    traceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Trace Number assigned to the payment in the ACH file, if applicable'),
        v.metadata({ examples: ['abodu123'] }),
      ),
    ),
    transmissionType: v.optional(
      v.pipe(
        v.string(),
        v.description('The transmission type of the payment, e.g. ACH, SAME_DAY_ACH, WIRE, GACHO'),
      ),
    ),
    withdrawable: v.optional(v.boolean()),
    withdrawnReason: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type PaymentResponseV4 = v.InferOutput<typeof PaymentResponseV4Schema>

export const PagedPayeeResponseV3LinksSchema = v.pipe(
  v.partial(v.object({ href: v.string(), rel: v.string() })),
  v.metadata({ examples: [{ href: 'href', rel: 'rel' }] }),
)

export type PagedPayeeResponseV3Links = v.InferOutput<typeof PagedPayeeResponseV3LinksSchema>

export const PagedPayeeInvitationStatusResponseV3PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.number(), v.integer()),
      page: v.pipe(v.number(), v.integer()),
      pageSize: v.pipe(v.number(), v.integer()),
      totalElements: v.pipe(v.number(), v.integer()),
      totalPages: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 }],
  }),
)

export type PagedPayeeInvitationStatusResponseV3Page = v.InferOutput<
  typeof PagedPayeeInvitationStatusResponseV3PageSchema
>

export const PayoutPrincipalSchema = v.pipe(
  v.object({
    principal: v.pipe(
      v.string(),
      v.description('Email address if principal is a user or ID if application.'),
    ),
    principalId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the principal.'),
    ),
  }),
  v.description('Details of principal participating in a payout.'),
  v.metadata({
    examples: [{ principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  }),
)

export type PayoutPrincipal = v.InferOutput<typeof PayoutPrincipalSchema>

export const GetPaymentsForPayoutResponseV4SummarySchema = v.pipe(
  v.partial(
    v.object({
      confirmedPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which have been confirmed.'),
      ),
      incompletePayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which are incomplete.'),
      ),
      instructed: PayoutPrincipalSchema,
      instructedDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time at which the payout was instructed.'),
      ),
      payoutFrom: PayoutPayorSchema,
      payoutMemo: v.pipe(v.string(), v.description('The memo attached to the payout.')),
      payoutStatus: v.pipe(
        v.string(),
        v.description(
          'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
        ),
      ),
      payoutTo: PayoutPayorSchema,
      payoutType: v.pipe(
        v.string(),
        v.description(
          'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
        ),
      ),
      quoted: PayoutPrincipalSchema,
      quotedDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time at which the payout was quoted.'),
      ),
      releasedPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which have been released.'),
      ),
      returnedPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which have been returned.'),
      ),
      schedule: PayoutScheduleSchema,
      submittedDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date/time at which the payout was submitted.'),
      ),
      submitting: PayoutPayorSchema,
      totalPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout.'),
      ),
      withdrawn: PayoutPrincipalSchema,
      withdrawnDateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      withdrawnPayments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of payments within the payout which have been withdrawn.'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetPaymentsForPayoutResponseV4Summary = v.InferOutput<
  typeof GetPaymentsForPayoutResponseV4SummarySchema
>

export const GetPaymentsForPayoutResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentResponseV4Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
      summary: GetPaymentsForPayoutResponseV4SummarySchema,
    }),
  ),
  v.description('List Payments for payout'),
  v.metadata({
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
  }),
)

export type GetPaymentsForPayoutResponseV4 = v.InferOutput<
  typeof GetPaymentsForPayoutResponseV4Schema
>

export const GetPayoutStatisticsSchema = v.pipe(
  v.object({
    thisMonthFailedPaymentsCount: v.pipe(v.number(), v.integer()),
    thisMonthPayoutsCount: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ examples: [{ thisMonthFailedPaymentsCount: 6, thisMonthPayoutsCount: 0 }] }),
)

export type GetPayoutStatistics = v.InferOutput<typeof GetPayoutStatisticsSchema>

export const SourceAccountSummarySchema = v.pipe(
  v.object({
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('ISO-4217 3 character currency code'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    totalCost: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [3344] }),
    ),
  }),
  v.metadata({
    examples: [
      { currency: 'EUR', sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', totalCost: 3344 },
    ],
  }),
)

export type SourceAccountSummary = v.InferOutput<typeof SourceAccountSummarySchema>

export const PayoutSummaryAuditSchema = v.pipe(
  v.object({
    dateTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fxSummaries: v.optional(v.array(FxSummarySchema)),
    instructedDateTime: v.optional(v.string()),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorName: v.string(),
    payoutId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payoutMemo: v.optional(v.string()),
    payoutType: v.pipe(
      v.string(),
      v.description('The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF'),
    ),
    schedule: v.optional(PayoutScheduleSchema),
    sourceAccountSummary: v.optional(v.array(SourceAccountSummarySchema)),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      ),
    ),
    submittedDateTime: v.string(),
    totalIncompletePayments: v.optional(v.pipe(v.number(), v.integer())),
    totalPayments: v.optional(v.pipe(v.number(), v.integer())),
    totalReturnedPayments: v.optional(v.pipe(v.number(), v.integer())),
    totalWithdrawnPayments: v.optional(v.pipe(v.number(), v.integer())),
    withdrawnDateTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayoutSummaryAudit = v.InferOutput<typeof PayoutSummaryAuditSchema>

export const GetPayoutsResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PayoutSummaryAuditSchema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Payouts Response'),
  v.metadata({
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
  }),
)

export type GetPayoutsResponse = v.InferOutput<typeof GetPayoutsResponseSchema>

export const SourceAccountSummaryV3Schema = v.pipe(
  v.object({
    currency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.description('ISO 3 character currency code')),
    ),
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    totalCost: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [3434] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        currency: 'currency',
        sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        totalCost: 3434,
      },
    ],
  }),
)

export type SourceAccountSummaryV3 = v.InferOutput<typeof SourceAccountSummaryV3Schema>

export const PayoutSummaryAuditV3Schema = v.pipe(
  v.object({
    fxSummaries: v.optional(v.array(FxSummaryV3Schema)),
    instructedDateTime: v.optional(v.string()),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payoutMemo: v.optional(v.string()),
    sourceAccountSummary: v.optional(v.array(SourceAccountSummaryV3Schema)),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      ),
    ),
    submittedDateTime: v.string(),
    totalFailedPayments: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    ),
    totalIncompletePayments: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    ),
    totalPayments: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    ),
    withdrawnDateTime: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type PayoutSummaryAuditV3 = v.InferOutput<typeof PayoutSummaryAuditV3Schema>

export const GetPayoutsResponseV3PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
    }),
  ),
  v.metadata({
    examples: [
      { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 123, totalPages: 123 },
    ],
  }),
)

export type GetPayoutsResponseV3Page = v.InferOutput<typeof GetPayoutsResponseV3PageSchema>

export const GetPayoutsResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PayoutSummaryAuditV3Schema),
      links: v.array(GetPayoutsResponseV3LinksSchema),
      page: GetPayoutsResponseV3PageSchema,
    }),
  ),
  v.description('List Payouts Response'),
  v.metadata({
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
  }),
)

export type GetPayoutsResponseV3 = v.InferOutput<typeof GetPayoutsResponseV3Schema>

export const IbanSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9]+$/), v.minCodePoints(15), v.maxCodePoints(34)),
  v.description('Must match the regular expression ```^[A-Za-z0-9]+$```.'),
  v.metadata({ examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'] }),
)

export type Iban = v.InferOutput<typeof IbanSchema>

export const IndividualV3NameSchema = v.pipe(
  v.object({
    firstName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Bob'] }),
    ),
    lastName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      v.metadata({ examples: ['Smith'] }),
    ),
    otherNames: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.metadata({ examples: ['A'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
        v.metadata({ examples: ['Mr'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' }] }),
)

export type IndividualV3Name = v.InferOutput<typeof IndividualV3NameSchema>

export const IndividualV3Schema = v.pipe(
  v.object({
    dateOfBirth: v.pipe(
      v.string(),
      v.description('If not authorized to view, value will be masked. Example: - XXXX-XX-XX'),
      v.metadata({ examples: ['1985-01-01'], readOnly: true }),
    ),
    name: IndividualV3NameSchema,
    nationalIdentification: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
        v.description('If not authorized to view, value will be masked. Example: XXXXX1234'),
        v.metadata({ examples: ['AB123456C'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        dateOfBirth: '1985-01-01',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
        nationalIdentification: 'AB123456C',
      },
    ],
  }),
)

export type IndividualV3 = v.InferOutput<typeof IndividualV3Schema>

export const IndividualV4Schema = v.pipe(
  v.object({
    dateOfBirth: v.pipe(
      v.string(),
      v.description('If not authorized to view, value will be masked. Example: - XXXX-XX-XX'),
      v.metadata({ examples: ['1985-01-01'], readOnly: true }),
    ),
    name: IndividualV3NameSchema,
    nationalIdentification: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(30)),
        v.description('If not authorized to view, value will be masked. Example: XXXXX1234'),
        v.metadata({ examples: ['AB123456C'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        dateOfBirth: '1985-01-01',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
        nationalIdentification: 'AB123456C',
      },
    ],
  }),
)

export type IndividualV4 = v.InferOutput<typeof IndividualV4Schema>

export const InstructPayoutRequestV3Schema = v.pipe(
  v.partial(
    v.object({
      fxRateDegredationThresholdPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Halt instruction if the FX rates have become worse since the last quote'),
      ),
    }),
  ),
  v.metadata({ examples: [{ fxRateDegredationThresholdPercentage: 0.8008282 }] }),
)

export type InstructPayoutRequestV3 = v.InferOutput<typeof InstructPayoutRequestV3Schema>

export const InvitationStatusV3Schema = v.string()

export type InvitationStatusV3 = v.InferOutput<typeof InvitationStatusV3Schema>

export const InvitationStatusV4Schema = v.string()

export type InvitationStatusV4 = v.InferOutput<typeof InvitationStatusV4Schema>

export const InvitePayeeRequestV3Schema = v.pipe(
  v.object({
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    ),
  }),
  v.metadata({ examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] }),
)

export type InvitePayeeRequestV3 = v.InferOutput<typeof InvitePayeeRequestV3Schema>

export const InvitePayeeRequestV4Schema = v.pipe(
  v.object({
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    ),
  }),
  v.metadata({ examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] }),
)

export type InvitePayeeRequestV4 = v.InferOutput<typeof InvitePayeeRequestV4Schema>

export const InviteUserRequestSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('the email address of the invited user'),
      v.metadata({ examples: ['foo@example.com'] }),
    ),
    entityId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The payorId or payeeId or null if the user is a backoffice admin\n'),
        v.metadata({ examples: ['7fffa261-ac68-49e6-b605-d24a444d9206'] }),
      ),
    ),
    firstName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.metadata({ examples: ['John'] }),
      ),
    ),
    lastName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.metadata({ examples: ['Doe'] }),
      ),
    ),
    mfaType: v.pipe(
      v.picklist(['SMS', 'YUBIKEY', 'TOTP']),
      v.description(
        '<p>The MFA type that the user will use</p>\n<p>The type may be conditional on the role(s) the user has</p>\n',
      ),
      v.metadata({ examples: ['TOTP'] }),
    ),
    primaryContactNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
      v.description('The main contact number for the user\n'),
      v.metadata({ examples: ['11235555555'] }),
    ),
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        'The role(s) for the user\nThe role must exist\nThe role can be a custom role or a system role but the invoker must have the permissions to assign the role\nSystem roles are: velo.backoffice.admin, velo.payor.master_admin, velo.payor.admin, velo.payor.support, velo.payee.admin, velo.payee.support\n',
      ),
      v.metadata({ examples: [['velo.payor.admin']] }),
    ),
    secondaryContactNumber: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The secondary contact number for the user\n'),
        v.metadata({ examples: ['11235555550'] }),
      ),
    ),
    smsNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
      v.description('The phone number of a device that the user can receive sms messages on\n'),
      v.metadata({ examples: ['11235555555'] }),
    ),
    userType: v.optional(
      v.pipe(
        v.picklist(['BACKOFFICE', 'PAYOR', 'PAYEE']),
        v.description('Will default to PAYOR if not provided but entityId is provided'),
        v.metadata({ examples: ['PAYEE'] }),
      ),
    ),
    verificationCode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(6))),
        v.description(
          "Optional property that MUST be suppied when manually verifying a user\nThe user's smsNumber is registered via a separate endpoint and an OTP sent to them\n",
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type InviteUserRequest = v.InferOutput<typeof InviteUserRequestSchema>

export const IsoCountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
  v.description(
    'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
  ),
  v.metadata({ examples: ['US'] }),
)

export type IsoCountryCode = v.InferOutput<typeof IsoCountryCodeSchema>

export const IsoCurrencySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
  v.description(
    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type IsoCurrency = v.InferOutput<typeof IsoCurrencySchema>

export const KycStateSchema = v.pipe(
  v.string(),
  v.description(
    'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
  ),
  v.metadata({ examples: ['PASSED_KYC'], readOnly: true }),
)

export type KycState = v.InferOutput<typeof KycStateSchema>

export const LanguageV3Schema = v.pipe(
  v.string(),
  v.description(
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  ),
  v.metadata({ examples: ['en-US'] }),
)

export type LanguageV3 = v.InferOutput<typeof LanguageV3Schema>

export const LanguageV4Schema = v.pipe(
  v.string(),
  v.description(
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  ),
  v.metadata({ examples: ['en-US'] }),
)

export type LanguageV4 = v.InferOutput<typeof LanguageV4Schema>

export const LinkForResponseSchema = v.pipe(
  v.partial(v.object({ href: v.string(), rel: v.string() })),
  v.metadata({ examples: [{ href: 'href', rel: 'rel' }] }),
)

export type LinkForResponse = v.InferOutput<typeof LinkForResponseSchema>

export const ListFundingAccountsResponseV2LinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  }),
)

export type ListFundingAccountsResponseV2Links = v.InferOutput<
  typeof ListFundingAccountsResponseV2LinksSchema
>

export const ListFundingAccountsResponseV2PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 1, page: 1, pageSize: 25, totalElements: 1, totalPages: 2 }],
  }),
)

export type ListFundingAccountsResponseV2Page = v.InferOutput<
  typeof ListFundingAccountsResponseV2PageSchema
>

export const ListFundingAccountsResponseV2Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(FundingAccountResponseV2Schema),
      links: v.array(ListFundingAccountsResponseV2LinksSchema),
      page: ListFundingAccountsResponseV2PageSchema,
    }),
  ),
  v.description('List Funding Accounts Response Object'),
  v.metadata({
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
  }),
)

export type ListFundingAccountsResponseV2 = v.InferOutput<
  typeof ListFundingAccountsResponseV2Schema
>

export const ListPaymentsResponseV3PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 }],
  }),
)

export type ListPaymentsResponseV3Page = v.InferOutput<typeof ListPaymentsResponseV3PageSchema>

export const ListPaymentsResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentResponseV3Schema),
      links: v.array(GetPayoutsResponseV3LinksSchema),
      page: ListPaymentsResponseV3PageSchema,
    }),
  ),
  v.description('List Payments Response Object'),
  v.metadata({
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
  }),
)

export type ListPaymentsResponseV3 = v.InferOutput<typeof ListPaymentsResponseV3Schema>

export const ListPaymentsResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentResponseV4Schema),
      links: v.array(GetPayoutsResponseV3LinksSchema),
      page: ListPaymentsResponseV3PageSchema,
    }),
  ),
  v.description('List Payments Response Object'),
  v.metadata({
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
  }),
)

export type ListPaymentsResponseV4 = v.InferOutput<typeof ListPaymentsResponseV4Schema>

export const NotificationsV2Schema = v.pipe(
  v.partial(
    v.object({
      minimumBalance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [120000] })),
    }),
  ),
  v.metadata({ examples: [{ minimumBalance: 120000 }] }),
)

export type NotificationsV2 = v.InferOutput<typeof NotificationsV2Schema>

export const SourceAccountResponseV2Schema = v.pipe(
  v.object({
    accountType: v.pipe(v.string(), v.metadata({ examples: ['FBO'] })),
    autoTopUpConfig: v.optional(AutoTopUpConfigV2Schema),
    balance: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Decimal implied'),
        v.metadata({ examples: [1203489] }),
      ),
    ),
    balanceVisible: v.boolean(),
    currency: v.optional(
      v.pipe(v.pipe(v.string(), v.codePoints(3)), v.metadata({ examples: ['USD'] })),
    ),
    customerId: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Joe Customer'] })),
    ),
    fundingAccountId: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    fundingRef: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4'] })),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Source Account Id'),
    ),
    name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MyAccountName'] }))),
    notifications: v.optional(NotificationsV2Schema),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    physicalAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    physicalAccountName: v.pipe(v.string(), v.metadata({ examples: ['VELO_FBO_MYBANKA_USD'] })),
    pooled: v.boolean(),
    railsId: v.pipe(v.string(), v.metadata({ examples: ['BOA_RAIL'] })),
  }),
  v.metadata({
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
  }),
)

export type SourceAccountResponseV2 = v.InferOutput<typeof SourceAccountResponseV2Schema>

export const ListSourceAccountResponseV2LinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  }),
)

export type ListSourceAccountResponseV2Links = v.InferOutput<
  typeof ListSourceAccountResponseV2LinksSchema
>

export const ListSourceAccountResponseV2Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(SourceAccountResponseV2Schema),
      links: v.array(ListSourceAccountResponseV2LinksSchema),
      page: PagedUserResponsePageSchema,
    }),
  ),
  v.description('List Source Accounts Response Object'),
  v.metadata({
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
  }),
)

export type ListSourceAccountResponseV2 = v.InferOutput<typeof ListSourceAccountResponseV2Schema>

export const NotificationsV3Schema = v.pipe(
  v.partial(
    v.object({
      minimumBalance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [120000] })),
    }),
  ),
  v.metadata({ examples: [{ minimumBalance: 120000 }] }),
)

export type NotificationsV3 = v.InferOutput<typeof NotificationsV3Schema>

export const SourceAccountResponseV3Schema = v.pipe(
  v.object({
    autoTopUpConfig: v.optional(AutoTopUpConfigV3Schema),
    balance: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Decimal implied'),
        v.metadata({ examples: [1203489] }),
      ),
    ),
    country: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
        v.description(
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    customerId: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Joe Customer'] })),
    ),
    deleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'An optional flag for whether the source account has been deleted. Only present in the response if true.',
        ),
      ),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'An optional timestamp when the source account has been deleted. Only present in the response if deleted.',
        ),
        v.metadata({ examples: ['2021-01-27T10:08:25.701Z'] }),
      ),
    ),
    fundingRef: v.optional(
      v.pipe(
        v.string(),
        v.description('The funding reference (will not be set for DECOUPLED accounts).'),
        v.metadata({ examples: ['a1b2c3d4'] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Source Account Id'),
    ),
    name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MyAccountName'] }))),
    notifications: v.optional(NotificationsV3Schema),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    physicalAccountId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The physical account id (will not be set for DECOUPLED accounts).'),
      ),
    ),
    physicalAccountName: v.optional(
      v.pipe(
        v.string(),
        v.description('The physical account name (will not be set for DECOUPLED accounts).'),
        v.metadata({ examples: ['VELO_FBO_MYBANKA_USD'] }),
      ),
    ),
    pooled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('The pooled account flag (will not be set for DECOUPLED accounts).'),
      ),
    ),
    railsId: v.pipe(v.string(), v.metadata({ examples: ['BOA_RAIL'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['FBO'] })),
    userDeleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'An optional flag for whether the source account has been deleted by a user. Only present in the response if true.',
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type SourceAccountResponseV3 = v.InferOutput<typeof SourceAccountResponseV3Schema>

export const ListSourceAccountResponseV3LinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  }),
)

export type ListSourceAccountResponseV3Links = v.InferOutput<
  typeof ListSourceAccountResponseV3LinksSchema
>

export const ListSourceAccountResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(SourceAccountResponseV3Schema),
      links: v.array(ListSourceAccountResponseV3LinksSchema),
      page: PagedUserResponsePageSchema,
    }),
  ),
  v.description('List Source Accounts Response Object'),
  v.metadata({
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
  }),
)

export type ListSourceAccountResponseV3 = v.InferOutput<typeof ListSourceAccountResponseV3Schema>

export const PingSchema = v.pipe(
  SourceEventSchema,
  v.description('Ping event for testing the webhook integration. Can be initiated via the Web UI.'),
)

export type Ping = v.InferOutput<typeof PingSchema>

export const PayoutPayorIdsSchema = v.pipe(
  v.object({
    payoutFromPayorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the Payor providing the source account for the payout'),
      v.metadata({ examples: ['35198f08-1c7b-4a91-8921-cd760ed92bca'] }),
    ),
    payoutToPayorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the Payor that owns the Payee (on behalf of)'),
      v.metadata({ examples: ['3eb99144-6ebf-4b02-9483-ad86b2ff1bca'] }),
    ),
    submittingPayorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the Payor that is submitting the payout'),
      v.metadata({ examples: ['ac207f97-663c-4429-9d57-ba5b35d6672d'] }),
    ),
  }),
  v.description('Holder for all payor ids associated with a Payout'),
)

export type PayoutPayorIds = v.InferOutput<typeof PayoutPayorIdsSchema>

export const PaymentEventAllOfSchema = v.object({
  paymentId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of this payment within the Velo platform'),
    v.metadata({ examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'] }),
  ),
  payorPaymentId: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of this payment in the payors system'),
      v.metadata({ examples: ['ourpayment-id12345'] }),
    ),
  ),
  payoutPayorIds: v.optional(PayoutPayorIdsSchema),
})

export type PaymentEventAllOf = v.InferOutput<typeof PaymentEventAllOfSchema>

export const PaymentEventSchema = v.pipe(
  v.intersect([SourceEventSchema, PaymentEventAllOfSchema]),
  v.description('Base type for all Payment Events'),
)

export type PaymentEvent = v.InferOutput<typeof PaymentEventSchema>

export const PaymentStatusChangedAllOfSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description(
      'The new status of the payment. One of "SUBMITTED" "ACCEPTED" "REJECTED" "ACCEPTED_BY_RAILS" "CONFIRMED" "RETURNED" "WITHDRAWN"',
    ),
    v.metadata({ examples: ['ACCEPTED'] }),
  ),
})

export type PaymentStatusChangedAllOf = v.InferOutput<typeof PaymentStatusChangedAllOfSchema>

export const PaymentStatusChangedSchema = v.pipe(
  v.intersect([PaymentEventSchema, PaymentStatusChangedAllOfSchema]),
  v.description('Base type for all payment status changed events'),
)

export type PaymentStatusChanged = v.InferOutput<typeof PaymentStatusChangedSchema>

export const PaymentRejectedOrReturnedAllOfSchema = v.object({
  reasonCode: v.pipe(
    v.string(),
    v.description('The Velo code that indicates why the payment was rejected or returned'),
    v.metadata({ examples: ['VE0001'] }),
  ),
  reasonMessage: v.pipe(
    v.string(),
    v.description('The description of why the payment was rejected or returned'),
    v.metadata({ examples: ['VE0001'] }),
  ),
})

export type PaymentRejectedOrReturnedAllOf = v.InferOutput<
  typeof PaymentRejectedOrReturnedAllOfSchema
>

export const PaymentRejectedOrReturnedSchema = v.pipe(
  v.intersect([PaymentStatusChangedSchema, PaymentRejectedOrReturnedAllOfSchema]),
  v.description('Base type for all rejection or return payment events'),
)

export type PaymentRejectedOrReturned = v.InferOutput<typeof PaymentRejectedOrReturnedSchema>

export const PayeeEventAllOfReasonsSchema = v.object({
  code: v.pipe(v.string(), v.metadata({ examples: ['00001'] })),
  message: v.pipe(v.string(), v.metadata({ examples: ['payment channel disabled'] })),
})

export type PayeeEventAllOfReasons = v.InferOutput<typeof PayeeEventAllOfReasonsSchema>

export const PayeeEventAllOfSchema = v.object({
  payeeId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of this payee within the Velo platform'),
    v.metadata({ examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'] }),
  ),
  reasons: v.optional(
    v.pipe(
      v.array(PayeeEventAllOfReasonsSchema),
      v.description('The reasons for the event notification.'),
    ),
  ),
})

export type PayeeEventAllOf = v.InferOutput<typeof PayeeEventAllOfSchema>

export const PayeeEventSchema = v.pipe(
  v.intersect([SourceEventSchema, PayeeEventAllOfSchema]),
  v.description('Base type for all Payee Events'),
)

export type PayeeEvent = v.InferOutput<typeof PayeeEventSchema>

export const OnboardingStatusChangedSchema = v.pipe(
  v.intersect([PayeeEventSchema, v.object({})]),
  v.description('Base type for all onboarding status changed events'),
)

export type OnboardingStatusChanged = v.InferOutput<typeof OnboardingStatusChangedSchema>

export const PayableStatusChangedSchema = v.pipe(
  v.intersect([PayeeEventSchema, v.object({})]),
  v.description('Base type for all payable status changed events'),
)

export type PayableStatusChanged = v.InferOutput<typeof PayableStatusChangedSchema>

export const PayeeDetailsChangedSchema = v.pipe(
  v.intersect([PayeeEventSchema, v.object({})]),
  v.description('Base type for all payee details changed events'),
)

export type PayeeDetailsChanged = v.InferOutput<typeof PayeeDetailsChangedSchema>

export const NotificationSchema = v.object({
  apiVersion: v.pipe(
    v.string(),
    v.description('The API version of the notification schema'),
    v.metadata({ examples: ['1'] }),
  ),
  category: v.pipe(
    v.string(),
    v.description(
      'The category that the notification relates to. One of "payment", "payee", "debit" or "system"',
    ),
    v.metadata({ examples: ['payment'] }),
  ),
  eventName: v.pipe(
    v.string(),
    v.description('The name of event that led to this notification'),
    v.metadata({ examples: ['payment.accepted'] }),
  ),
  sequenceNumber: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'This is a payor specific sequence number starting at 1 for the first notification sent',
    ),
    v.metadata({ examples: [1234] }),
  ),
  source: v.optional(
    v.pipe(
      v.union([
        v.intersect([PingSchema, v.object({ sourceType: v.literal('ping') })]),
        v.intersect([
          PaymentStatusChangedSchema,
          v.object({ sourceType: v.literal('payment_status_changed') }),
        ]),
        v.intersect([
          PaymentRejectedOrReturnedSchema,
          v.object({ sourceType: v.literal('payment_rejected_or_returned') }),
        ]),
        v.intersect([
          OnboardingStatusChangedSchema,
          v.object({ sourceType: v.literal('onboarding_status_changed') }),
        ]),
        v.intersect([
          PayableStatusChangedSchema,
          v.object({ sourceType: v.literal('payable_status_changed') }),
        ]),
        v.intersect([
          PayeeDetailsChangedSchema,
          v.object({ sourceType: v.literal('payee_details_changed') }),
        ]),
        v.intersect([
          DebitStatusChangedSchema,
          v.object({ sourceType: v.literal('debit_status_changed') }),
        ]),
      ]),
      v.description('One of the available set of source event payloads'),
      v.metadata({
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
      }),
    ),
  ),
})

export type Notification = v.InferOutput<typeof NotificationSchema>

export const OfacStatusV4Schema = v.pipe(
  v.string(),
  v.description('OFAC status. One of the following values: PENDING, PASSED, FAILED'),
)

export type OfacStatusV4 = v.InferOutput<typeof OfacStatusV4Schema>

export const OnboardedStatusV3Schema = v.pipe(
  v.string(),
  v.description(
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
  ),
)

export type OnboardedStatusV3 = v.InferOutput<typeof OnboardedStatusV3Schema>

export const OnboardedStatusV32Schema = v.pipe(
  v.string(),
  v.description(
    'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
  ),
)

export type OnboardedStatusV32 = v.InferOutput<typeof OnboardedStatusV32Schema>

export const OnboardedStatusV4Schema = v.pipe(
  v.string(),
  v.description(
    'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
  ),
)

export type OnboardedStatusV4 = v.InferOutput<typeof OnboardedStatusV4Schema>

export const OnboardedStatusV42Schema = v.pipe(
  v.string(),
  v.description(
    'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
  ),
)

export type OnboardedStatusV42 = v.InferOutput<typeof OnboardedStatusV42Schema>

export const PageForResponseSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      totalElements: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalPages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 }],
  }),
)

export type PageForResponse = v.InferOutput<typeof PageForResponseSchema>

export const PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        content: v.array(FundingPayorStatusAuditResponseSchema),
        links: v.array(LinkForResponseSchema),
        page: PageForResponseSchema,
      }),
    ),
    v.metadata({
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
    }),
  )

export type PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse =
  v.InferOutput<
    typeof PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema
  >

export const PayeeInvitationStatusResponseV3Schema = v.pipe(
  v.object({
    gracePeriodEndDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20'] }),
      ),
    ),
    invitationStatus: v.pipe(
      v.string(),
      v.description(
        'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
      ),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        invitationStatus: 'invitationStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
      },
    ],
  }),
)

export type PayeeInvitationStatusResponseV3 = v.InferOutput<
  typeof PayeeInvitationStatusResponseV3Schema
>

export const PagedPayeeInvitationStatusResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PayeeInvitationStatusResponseV3Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Payees Invitation Status Object'),
  v.metadata({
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
  }),
)

export type PagedPayeeInvitationStatusResponseV3 = v.InferOutput<
  typeof PagedPayeeInvitationStatusResponseV3Schema
>

export const PayeeInvitationStatusResponseV4Schema = v.pipe(
  v.object({
    gracePeriodEndDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20'] }),
      ),
    ),
    invitationStatus: v.pipe(
      v.string(),
      v.description(
        'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
      ),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        invitationStatus: 'invitationStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
      },
    ],
  }),
)

export type PayeeInvitationStatusResponseV4 = v.InferOutput<
  typeof PayeeInvitationStatusResponseV4Schema
>

export const PagedPayeeInvitationStatusResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PayeeInvitationStatusResponseV4Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Payees Invitation Status Object'),
  v.metadata({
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
  }),
)

export type PagedPayeeInvitationStatusResponseV4 = v.InferOutput<
  typeof PagedPayeeInvitationStatusResponseV4Schema
>

export const PagedPayeeResponseV3PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 }],
  }),
)

export type PagedPayeeResponseV3Page = v.InferOutput<typeof PagedPayeeResponseV3PageSchema>

export const PagedPayeeResponseV3SummarySchema = v.pipe(
  v.partial(
    v.object({
      totalInvitedCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      totalOnboardedCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      totalPayeesCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      totalRegisteredCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      totalWatchlistFailedCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        totalInvitedCount: 10,
        totalOnboardedCount: 10,
        totalPayeesCount: 10,
        totalRegisteredCount: 10,
        totalWatchlistFailedCount: 0,
      },
    ],
  }),
)

export type PagedPayeeResponseV3Summary = v.InferOutput<typeof PagedPayeeResponseV3SummarySchema>

export const PagedPayeeResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(GetPayeeListResponseV3Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeResponseV3PageSchema,
      summary: PagedPayeeResponseV3SummarySchema,
    }),
  ),
  v.description('List Payees Response Object'),
  v.metadata({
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
  }),
)

export type PagedPayeeResponseV3 = v.InferOutput<typeof PagedPayeeResponseV3Schema>

export const PagedPayeeResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(GetPayeeListResponseV4Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeResponseV3PageSchema,
      summary: PagedPayeeResponseV3SummarySchema,
    }),
  ),
  v.description('List Payees Response Object'),
  v.metadata({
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
  }),
)

export type PagedPayeeResponseV4 = v.InferOutput<typeof PagedPayeeResponseV4Schema>

export const PayoutCompanyV3Schema = v.pipe(
  v.object({ companyName: v.pipe(v.string(), v.metadata({ examples: ['ACME Anvils PLC'] })) }),
  v.metadata({ examples: [{ companyName: 'ACME Anvils PLC' }] }),
)

export type PayoutCompanyV3 = v.InferOutput<typeof PayoutCompanyV3Schema>

export const PayoutNameV3Schema = v.pipe(
  v.object({
    firstName: v.pipe(v.string(), v.metadata({ examples: ['Fred'] })),
    lastName: v.pipe(v.string(), v.metadata({ examples: ['Flintstone'] })),
  }),
  v.metadata({ examples: [{ firstName: 'Fred', lastName: 'Flintstone' }] }),
)

export type PayoutNameV3 = v.InferOutput<typeof PayoutNameV3Schema>

export const PayoutIndividualV3Schema = v.pipe(
  v.object({ name: PayoutNameV3Schema }),
  v.metadata({ examples: [{ name: { firstName: 'Fred', lastName: 'Flintstone' } }] }),
)

export type PayoutIndividualV3 = v.InferOutput<typeof PayoutIndividualV3Schema>

export const PayoutPayeeV3Schema = v.pipe(
  v.object({
    company: v.optional(PayoutCompanyV3Schema),
    individual: v.optional(PayoutIndividualV3Schema),
    payeeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Payee data associated with a payment. Either individual or company must be populated',
  ),
  v.metadata({
    examples: [
      {
        company: { companyName: 'ACME Anvils PLC' },
        individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type PayoutPayeeV3 = v.InferOutput<typeof PayoutPayeeV3Schema>

export const PaymentV3Schema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount of the payment in minor units'),
        v.metadata({ examples: [10000] }),
      ),
    ),
    autoWithdrawnReasonCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Populated only if the payment was automatically withdrawn during instruction for being invalid',
        ),
        v.metadata({ examples: ['VE0003'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.codePoints(3)),
        v.description('The currency that the payment was made in'),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    payee: v.optional(PayoutPayeeV3Schema),
    paymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payment'),
      v.metadata({ examples: ['859af785-223b-4d5b-a708-5fa57f006dbb'] }),
    ),
    paymentMemo: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
        v.description(
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        ),
        v.metadata({ examples: ['INV00112'] }),
      ),
    ),
    paymentMetadata: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
        v.description(
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        ),
        v.metadata({ examples: ['invoiceeId_123|abc001:12345|xyz002:4567'] }),
      ),
    ),
    payorPaymentId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
        v.description('A reference identifier for the payor for the given payee payment'),
        v.metadata({ examples: ['123211321ABSD'] }),
      ),
    ),
    railsId: v.optional(
      v.pipe(
        v.string(),
        v.description('Indicates the 3rd party system involved in making this payment'),
        v.metadata({ examples: ['SVB'] }),
      ),
    ),
    remoteId: v.optional(
      v.pipe(
        v.string(),
        v.description('The remoteId supplied by the payor that identifies the payee'),
        v.metadata({ examples: ['remoteIdVal123'] }),
      ),
    ),
    remoteSystemId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('<p>The identifier for the remote payments system if not Velo</p>\n'),
        v.metadata({ examples: ['OB012'] }),
      ),
    ),
    sourceAccountName: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of the source account to debit the payment from'),
        v.metadata({ examples: ['Chase Bank Account'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Current status of payment. One of the following values: SUBMITTED, ACCEPTED, REJECTED, WITHDRAWN, RETURNED, AWAITING_FUNDS, FUNDED, UNFUNDED, CANCELLED, BANK_PAYMENT_REQUESTED',
        ),
        v.metadata({ examples: ['AWAITING_FUNDS'] }),
      ),
    ),
    transmissionType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The transmission method of the payment. One of the following values: ACH, SAME_DAY_ACH, WIRE, LOCAL, SWIFT',
        ),
        v.metadata({ examples: ['LOCAL'] }),
      ),
    ),
    withdrawable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Can this paynent be withdrawn'),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaymentV3 = v.InferOutput<typeof PaymentV3Schema>

export const PagedPaymentsResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentV3Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Payees Response Object'),
  v.metadata({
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
  }),
)

export type PagedPaymentsResponseV3 = v.InferOutput<typeof PagedPaymentsResponseV3Schema>

export const RoleSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('the name of the role'),
    v.metadata({ examples: ['payor.admin'] }),
  ),
})

export type Role = v.InferOutput<typeof RoleSchema>

export const UserResponseSchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'The payor or payee company name or null if the user is not a payor or payee user\n',
        ),
        v.metadata({ examples: ['Acme Corp'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('the email address of the user'),
        v.metadata({ examples: ['foo@example.com'] }),
      ),
      entityId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The payorId or payeeId or null if the user is not a payor or payee user\n'),
        v.metadata({ examples: ['7fffa261-ac68-49e6-b605-d24a444d9206'] }),
      ),
      firstName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.metadata({ examples: ['John'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The id of the user'),
        v.metadata({ examples: ['8bbf301c-948f-4445-b411-357eec53e441'] }),
      ),
      lastName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.metadata({ examples: ['Doe'] }),
      ),
      lockedOut: v.pipe(
        v.boolean(),
        v.description('If true the user is currently locked out and unable to log in'),
        v.metadata({ examples: [true] }),
      ),
      lockedOutTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'A timestamp showing when the user was locked out\nIf null then the user is not currently locked out\n',
        ),
      ),
      mfaStatus: v.pipe(
        v.picklist(['REGISTERED', 'UNREGISTERED']),
        v.description('The status of the MFA device'),
        v.metadata({ examples: ['REGISTERED'] }),
      ),
      mfaType: v.pipe(
        v.picklist(['SMS', 'YUBIKEY', 'TOTP']),
        v.description('The type of the MFA device'),
        v.metadata({ examples: ['TOTP'] }),
      ),
      primaryContactNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
        v.description('The main contact number for the user\n'),
        v.metadata({ examples: ['11235555555'] }),
      ),
      roles: v.pipe(
        v.pipe(v.array(RoleSchema), v.minLength(1)),
        v.description('The role(s) for the user\n'),
        v.metadata({ examples: [['payor.admin']] }),
      ),
      secondaryContactNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
        v.description('The secondary contact number for the user\n'),
        v.metadata({ examples: ['11235555550'] }),
      ),
      smsNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
        v.description('The phone number of a device that the user can receive sms messages on\n'),
        v.metadata({ examples: ['11235555555'] }),
      ),
      status: v.pipe(
        v.picklist(['ENABLED', 'DISABLED', 'PENDING']),
        v.description(
          'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
        ),
        v.metadata({ examples: ['ENABLED'] }),
      ),
      userType: v.pipe(
        v.picklist(['BACKOFFICE', 'PAYOR', 'PAYEE']),
        v.description('Indicates the type of user. Could be BACKOFFICE, PAYOR or PAYEE.'),
        v.metadata({ examples: ['PAYOR'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const PagedUserResponseLinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
        rel: 'first',
      },
    ],
  }),
)

export type PagedUserResponseLinks = v.InferOutput<typeof PagedUserResponseLinksSchema>

export const PagedUserResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(UserResponseSchema),
      links: v.array(PagedUserResponseLinksSchema),
      page: PagedUserResponsePageSchema,
    }),
  ),
  v.description('List Users Response Object'),
  v.metadata({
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
  }),
)

export type PagedUserResponse = v.InferOutput<typeof PagedUserResponseSchema>

export const PasswordRequestSchema = v.pipe(
  v.object({
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(128)),
      v.description('a password that passes validation'),
      v.metadata({ examples: ['My_strong_password'] }),
    ),
  }),
  v.metadata({ examples: [{ password: 'My_strong_password' }] }),
)

export type PasswordRequest = v.InferOutput<typeof PasswordRequestSchema>

export const PayeeAddressV3Schema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
      v.metadata({ examples: ['Key West'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
      v.description(
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    countyOrProvince: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100))),
        v.metadata({ examples: ['FL'] }),
      ),
    ),
    line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      v.metadata({ examples: ['500 Duval St'] }),
    ),
    line2: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line3: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line4: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    zipOrPostcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
        v.metadata({ examples: ['33945'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayeeAddressV3 = v.InferOutput<typeof PayeeAddressV3Schema>

export const PayeeAddressV4Schema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
      v.metadata({ examples: ['Key West'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.metadata({ examples: ['US'] }),
    ),
    countyOrProvince: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100))),
        v.metadata({ examples: ['FL'] }),
      ),
    ),
    line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      v.metadata({ examples: ['500 Duval St'] }),
    ),
    line2: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line3: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line4: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    zipOrPostcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
        v.metadata({ examples: ['33945'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayeeAddressV4 = v.InferOutput<typeof PayeeAddressV4Schema>

export const PayeeDeltaV3Schema = v.pipe(
  v.object({
    dbaName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Payee DBA Name'] }))),
    displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Payee1'] }))),
    email: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['payee1@example.com'] }),
      ),
    ),
    onboardedStatus: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
        ),
      ),
    ),
    payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['payee_1'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayeeDeltaV3 = v.InferOutput<typeof PayeeDeltaV3Schema>

export const PayeeDeltaResponseV3LinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        rel: 'first',
      },
    ],
  }),
)

export type PayeeDeltaResponseV3Links = v.InferOutput<typeof PayeeDeltaResponseV3LinksSchema>

export const PayeeDeltaResponseV3PageSchema = v.pipe(
  v.partial(
    v.object({
      numberOfElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
      totalElements: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({
    examples: [{ numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 }],
  }),
)

export type PayeeDeltaResponseV3Page = v.InferOutput<typeof PayeeDeltaResponseV3PageSchema>

export const PayeeDeltaResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PayeeDeltaV3Schema),
      links: v.array(PayeeDeltaResponseV3LinksSchema),
      page: PayeeDeltaResponseV3PageSchema,
    }),
  ),
  v.description('List Payee Changes Response Object'),
  v.metadata({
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
  }),
)

export type PayeeDeltaResponseV3 = v.InferOutput<typeof PayeeDeltaResponseV3Schema>

export const PayeeDeltaV4Schema = v.pipe(
  v.object({
    dbaName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Payee DBA Name'] }))),
    displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Payee1'] }))),
    email: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['payee1@example.com'] }),
      ),
    ),
    onboardedStatus: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
        ),
      ),
    ),
    payeeCountry: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['payee_1'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayeeDeltaV4 = v.InferOutput<typeof PayeeDeltaV4Schema>

export const PayeeDeltaResponseV4LinksSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
          ],
        }),
      ),
      rel: v.pipe(v.string(), v.metadata({ examples: ['first'] })),
    }),
  ),
  v.metadata({
    examples: [
      {
        href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        rel: 'first',
      },
    ],
  }),
)

export type PayeeDeltaResponseV4Links = v.InferOutput<typeof PayeeDeltaResponseV4LinksSchema>

export const PayeeDeltaResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PayeeDeltaV4Schema),
      links: v.array(PayeeDeltaResponseV4LinksSchema),
      page: PayeeDeltaResponseV3PageSchema,
    }),
  ),
  v.description('List Payee Changes Response Object'),
  v.metadata({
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
  }),
)

export type PayeeDeltaResponseV4 = v.InferOutput<typeof PayeeDeltaResponseV4Schema>

export const PayeeDetailResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      acceptTermsAndConditionsTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the payee last accepted T&Cs'),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'], readOnly: true }),
      ),
      address: PayeeAddressV3Schema,
      cellphoneNumber: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
      challenge: ChallengeV3Schema,
      company: CompanyV3Schema,
      country: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      disabled: v.boolean(),
      disabledComment: v.pipe(v.string(), v.metadata({ examples: ['reason for disabled'] })),
      disabledUpdatedTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      displayName: v.pipe(v.string(), v.metadata({ examples: ['Bob'] })),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['bob@example.com'] }),
      ),
      enhancedKycCompleted: v.boolean(),
      gracePeriodEndDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2019-01-20'], readOnly: true }),
      ),
      individual: IndividualV3Schema,
      kycCompletedTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'] }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      marketingOptInDecision: v.boolean(),
      marketingOptInTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'] }),
      ),
      onboardedStatus: v.pipe(
        v.string(),
        v.description(
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
        ),
      ),
      pausePayment: v.boolean(),
      pausePaymentTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'] }),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
      payeeType: v.pipe(
        v.string(),
        v.description('Type of Payee. One of the following values: Individual, Company'),
      ),
      payorRefs: v.pipe(v.nullable(v.array(PayeePayorRefV3Schema)), v.metadata({ readOnly: true })),
      watchlistOverrideComment: v.pipe(
        v.string(),
        v.metadata({ examples: ['watchlist override comment'] }),
      ),
      watchlistOverrideExpiresAtTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      watchlistStatus: v.pipe(
        v.string(),
        v.description(
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
        ),
      ),
      watchlistStatusUpdatedTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PayeeDetailResponseV3 = v.InferOutput<typeof PayeeDetailResponseV3Schema>

export const PayeeDetailResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      acceptTermsAndConditionsTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the payee last accepted T&Cs'),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'], readOnly: true }),
      ),
      address: PayeeAddressV4Schema,
      cellphoneNumber: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
      challenge: ChallengeV4Schema,
      company: CompanyV4Schema,
      country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      disabled: v.boolean(),
      disabledComment: v.pipe(v.string(), v.metadata({ examples: ['reason for disabled'] })),
      disabledUpdatedTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      displayName: v.pipe(v.string(), v.metadata({ examples: ['Bob'] })),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['bob@example.com'] }),
      ),
      enhancedKycCompleted: v.boolean(),
      gracePeriodEndDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2019-01-20'], readOnly: true }),
      ),
      individual: IndividualV4Schema,
      kycCompletedTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'] }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      marketingOptInDecision: v.boolean(),
      marketingOptInTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'] }),
      ),
      onboardedStatus: v.pipe(
        v.string(),
        v.description(
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
        ),
      ),
      pausePayment: v.boolean(),
      pausePaymentTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'] }),
      ),
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true }),
      ),
      payeeType: v.pipe(
        v.string(),
        v.description('Type of Payee. One of the following values: Individual, Company'),
      ),
      payorRefs: v.pipe(v.nullable(v.array(PayeePayorRefV4Schema)), v.metadata({ readOnly: true })),
      watchlistOverrideComment: v.pipe(
        v.string(),
        v.metadata({ examples: ['watchlist override comment'] }),
      ),
      watchlistOverrideExpiresAtTimestamp: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2019-01-20T09:00:00Z'] }),
      ),
      watchlistStatus: v.pipe(
        v.string(),
        v.description(
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
        ),
      ),
      watchlistStatusUpdatedTimestamp: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type PayeeDetailResponseV4 = v.InferOutput<typeof PayeeDetailResponseV4Schema>

export const PayeeTypeSchema = v.pipe(
  v.picklist(['COMPANY', 'INDIVIDUAL']),
  v.metadata({ examples: ['COMPANY'] }),
)

export type PayeeType = v.InferOutput<typeof PayeeTypeSchema>

export const PayeeType2Schema = v.pipe(
  v.string(),
  v.description('Type of Payee. One of the following values: Individual, Company'),
)

export type PayeeType2 = v.InferOutput<typeof PayeeType2Schema>

export const PayeeUserSelfUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('the email address of the user'),
        v.metadata({ examples: ['foo@example.com'] }),
      ),
      firstName: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        v.metadata({ examples: ['John'] }),
      ),
      lastName: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        v.metadata({ examples: ['Doe'] }),
      ),
      primaryContactNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The main contact number for the user\n'),
        v.metadata({ examples: ['11235555555'] }),
      ),
      secondaryContactNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The secondary contact number for the user\n'),
        v.metadata({ examples: ['11235555550'] }),
      ),
      smsNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The phone number of a device that the user can receive sms messages on\n'),
        v.metadata({ examples: ['11235555555'] }),
      ),
    }),
  ),
  v.description(
    '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
  ),
  v.metadata({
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
  }),
)

export type PayeeUserSelfUpdateRequest = v.InferOutput<typeof PayeeUserSelfUpdateRequestSchema>

export const PaymentAuditCurrencySchema = v.pipe(
  v.pipe(v.string(), v.codePoints(3)),
  v.description('ISO-4217 3 character currency code'),
  v.metadata({ examples: ['EUR'] }),
)

export type PaymentAuditCurrency = v.InferOutput<typeof PaymentAuditCurrencySchema>

export const PaymentAuditCurrencyV3Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(3)),
  v.description('ISO 3 character currency code'),
)

export type PaymentAuditCurrencyV3 = v.InferOutput<typeof PaymentAuditCurrencyV3Schema>

export const PaymentChannelRuleSchema = v.pipe(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description('User friendly name'),
      v.metadata({ examples: ['Account Name'] }),
    ),
    displayOrder: v.optional(v.pipe(v.number(), v.integer())),
    element: v.pipe(
      v.string(),
      v.description(
        '<p>the rule element</p>\n<p>will match a given element name for a payment channel configuration\n',
      ),
      v.metadata({ examples: ['accountName'] }),
    ),
    maxLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('maximum length of the element data'),
        v.metadata({ examples: [50] }),
      ),
    ),
    minLength: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('mininum length of the element data'),
        v.metadata({ examples: [5] }),
      ),
    ),
    required: v.pipe(v.boolean(), v.description('is this element required')),
    validation: v.pipe(
      v.string(),
      v.description('a regex to validate the element data'),
      v.metadata({ examples: ['^[0-9]{6,11}$'] }),
    ),
  }),
  v.description(
    'Rules that will get applied when creating or updating a payment channel for the given country',
  ),
  v.metadata({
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
  }),
)

export type PaymentChannelRule = v.InferOutput<typeof PaymentChannelRuleSchema>

export const PaymentChannelCountrySchema = v.pipe(
  v.object({
    isoCountryCode: v.pipe(
      v.string(),
      v.description('The ISO code for the country'),
      v.metadata({ examples: ['US'] }),
    ),
    rules: v.pipe(
      v.array(PaymentChannelRuleSchema),
      v.description('The rules for the given country'),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaymentChannelCountry = v.InferOutput<typeof PaymentChannelCountrySchema>

export const PaymentChannelRulesResponseSchema = v.pipe(
  v.partial(v.object({ bank: v.array(PaymentChannelCountrySchema) })),
  v.metadata({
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
  }),
)

export type PaymentChannelRulesResponse = v.InferOutput<typeof PaymentChannelRulesResponseSchema>

export const PaymentDeltaSchema = v.pipe(
  v.object({
    paymentAmount: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    paymentCurrency: v.optional(v.nullable(v.string())),
    paymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    payorPaymentId: v.optional(v.nullable(v.string())),
    payoutId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    sourceAmount: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    sourceCurrency: v.optional(v.nullable(v.string())),
    status: v.optional(v.nullable(v.string())),
  }),
  v.metadata({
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
  }),
)

export type PaymentDelta = v.InferOutput<typeof PaymentDeltaSchema>

export const PaymentDeltaResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentDeltaSchema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Payment Changes Response Object'),
  v.metadata({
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
  }),
)

export type PaymentDeltaResponse = v.InferOutput<typeof PaymentDeltaResponseSchema>

export const PaymentDeltaV1Schema = v.pipe(
  v.object({
    paymentAmount: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    paymentCurrency: v.optional(v.nullable(v.string())),
    paymentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    payorPaymentId: v.optional(v.nullable(v.string())),
    payoutId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    sourceAmount: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    sourceCurrency: v.optional(v.nullable(v.string())),
    status: v.optional(v.nullable(v.string())),
  }),
  v.metadata({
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
  }),
)

export type PaymentDeltaV1 = v.InferOutput<typeof PaymentDeltaV1Schema>

export const PaymentDeltaResponseV1Schema = v.pipe(
  v.partial(
    v.object({
      content: v.array(PaymentDeltaV1Schema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Payment Changes Response Object'),
  v.metadata({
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
  }),
)

export type PaymentDeltaResponseV1 = v.InferOutput<typeof PaymentDeltaResponseV1Schema>

export const PaymentRailsSchema = v.pipe(v.string(), v.description('The id of the payment rails'))

export type PaymentRails = v.InferOutput<typeof PaymentRailsSchema>

export const PayorAddressSchema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
      v.metadata({ examples: ['Key West'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.metadata({ examples: ['US'] }),
    ),
    countyOrProvince: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100))),
        v.metadata({ examples: ['FL'] }),
      ),
    ),
    line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      v.metadata({ examples: ['500 Duval St'] }),
    ),
    line2: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line3: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line4: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    zipOrPostcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
        v.metadata({ examples: ['33945'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayorAddress = v.InferOutput<typeof PayorAddressSchema>

export const PayorAddressV2Schema = v.pipe(
  v.object({
    city: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
      v.metadata({ examples: ['Key West'] }),
    ),
    country: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
      v.metadata({ examples: ['US'] }),
    ),
    countyOrProvince: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100))),
        v.metadata({ examples: ['FL'] }),
      ),
    ),
    line1: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      v.metadata({ examples: ['500 Duval St'] }),
    ),
    line2: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line3: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    line4: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)))),
    zipOrPostcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(30))),
        v.metadata({ examples: ['33945'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayorAddressV2 = v.InferOutput<typeof PayorAddressV2Schema>

export const PayorAmlTransactionSchema = v.partial(
  v.object({
    credit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    creditCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
    dateFundingRequested: v.string(),
    debit: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    debitCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
    fundingType: v.string(),
    fxApplied: v.number(),
    payeeEmail: v.pipe(v.string(), v.email()),
    payeeName: v.string(),
    payeeType: v.string(),
    paymentAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    paymentCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
    paymentMemo: v.string(),
    paymentRails: v.string(),
    paymentStatus: v.string(),
    payorPaymentId: v.string(),
    rejectReason: v.string(),
    remoteId: v.pipe(v.string(), v.description('Remote ID of the Payee, set by Payor')),
    reportTransactionType: v.string(),
    returnCode: v.string(),
    returnDescription: v.string(),
    returnFee: v.string(),
    returnFeeCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
    returnFeeDescription: v.string(),
    sourceAccount: v.string(),
    transactionDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    transactionTime: v.string(),
  }),
)

export type PayorAmlTransaction = v.InferOutput<typeof PayorAmlTransactionSchema>

export const PayorAmlTransactionV3Schema = v.pipe(
  v.partial(
    v.object({
      credit: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creditCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
      dateFundingRequested: v.string(),
      debit: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      debitCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
      fundingType: v.string(),
      fxApplied: v.number(),
      payeeType: v.string(),
      paymentAmount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      paymentCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
      paymentMemo: v.string(),
      paymentRails: v.string(),
      paymentStatus: v.string(),
      payorPaymentId: v.string(),
      rejectReason: v.string(),
      remoteId: v.pipe(v.string(), v.description('Remote ID of the Payee, set by Payor')),
      reportTransactionType: v.string(),
      returnCode: v.string(),
      returnDescription: v.string(),
      returnFee: v.string(),
      returnFeeCurrency: v.pipe(v.string(), v.description('ISO 4217 3 character currency code')),
      returnFeeDescription: v.string(),
      sourceAccount: v.string(),
      transactionDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      transactionTime: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type PayorAmlTransactionV3 = v.InferOutput<typeof PayorAmlTransactionV3Schema>

export const PayorBrandingResponseSchema = v.pipe(
  v.object({
    collectiveAlias: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('How the payor has chosen to refer to payees'),
        v.metadata({ examples: ['Contractors'] }),
      ),
    ),
    dbaName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The payor’s 'Doing Business As' name"),
        v.metadata({ examples: ['Key West Imports'] }),
      ),
    ),
    logoUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        '<p>The URL to use for this payor’s logo</p>\n<p>This will be an immutable system-generated URL</p>\n',
      ),
      v.metadata({
        examples: ['https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png'],
      }),
    ),
    payorName: v.pipe(
      v.string(),
      v.description('The name of the payor'),
      v.metadata({ examples: ['Key West Imports, Inc'] }),
    ),
    supportContact: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The payor’s support contact address'),
        v.metadata({ examples: ['support@example.com'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        collectiveAlias: 'Contractors',
        dbaName: 'Key West Imports',
        logoUrl: 'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
        payorName: 'Key West Imports, Inc',
        supportContact: 'support@example.com',
      },
    ],
  }),
)

export type PayorBrandingResponse = v.InferOutput<typeof PayorBrandingResponseSchema>

export const PayorCreateApiKeyRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1024))),
        v.description('Description of the key.'),
        v.metadata({ examples: ['Key for iOS mobile application'] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
      v.description('A name for the key.'),
      v.metadata({ examples: ['iOS Key'] }),
    ),
    roles: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist(['velo.payor.admin', 'velo.payor.support']),
            v.description('Name of role'),
          ),
        ),
        v.length(1),
      ),
      v.description(
        '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
      ),
      v.metadata({ examples: [['velo.payor.admin']] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        description: 'Key for iOS mobile application',
        name: 'iOS Key',
        roles: ['velo.payor.admin'],
      },
    ],
  }),
)

export type PayorCreateApiKeyRequest = v.InferOutput<typeof PayorCreateApiKeyRequestSchema>

export const PayorCreateApiKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('API Key'),
        v.metadata({ examples: ['385d4506-e7dd-446e-a092-5f30b98e7b26'] }),
      ),
      apiSecret: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('API Secret'),
        v.metadata({ examples: ['f25767d9-342a-48ac-a788-0a7a38ae6fb3'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        apiKey: '385d4506-e7dd-446e-a092-5f30b98e7b26',
        apiSecret: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
      },
    ],
  }),
)

export type PayorCreateApiKeyResponse = v.InferOutput<typeof PayorCreateApiKeyResponseSchema>

export const PayorCreateApplicationRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1024))),
        v.description('Description of the application.'),
        v.metadata({ examples: ['SAP Application integration'] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
      v.description('The name of the application.'),
      v.metadata({ examples: ['SAP'] }),
    ),
  }),
  v.metadata({ examples: [{ description: 'SAP Application integration', name: 'SAP' }] }),
)

export type PayorCreateApplicationRequest = v.InferOutput<
  typeof PayorCreateApplicationRequestSchema
>

export const PayorEmailOptOutRequestSchema = v.pipe(
  v.object({ reminderEmailsOptOut: v.boolean() }),
  v.metadata({ examples: [{ reminderEmailsOptOut: true }] }),
)

export type PayorEmailOptOutRequest = v.InferOutput<typeof PayorEmailOptOutRequestSchema>

export const PayorLinksResponseLinksSchema = v.pipe(
  v.object({
    fromPayorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    linkId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    linkType: v.pipe(
      v.string(),
      v.description('The type of the link. One of the following values: PARENT_OF'),
    ),
    toPayorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkType: 'linkType',
        toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type PayorLinksResponseLinks = v.InferOutput<typeof PayorLinksResponseLinksSchema>

export const PayorLinksResponsePayorsSchema = v.pipe(
  v.object({
    kycState: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Current KYC state. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        ),
      ),
    ),
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payorName: v.string(),
    primaryContactEmail: v.optional(v.string()),
  }),
  v.metadata({
    examples: [
      {
        kycState: 'kycState',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        primaryContactEmail: 'primaryContactEmail',
      },
    ],
  }),
)

export type PayorLinksResponsePayors = v.InferOutput<typeof PayorLinksResponsePayorsSchema>

export const PayorLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      links: v.array(PayorLinksResponseLinksSchema),
      payors: v.array(PayorLinksResponsePayorsSchema),
    }),
  ),
  v.description('List Payor Links Response Object'),
  v.metadata({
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
  }),
)

export type PayorLinksResponse = v.InferOutput<typeof PayorLinksResponseSchema>

export const PayorLogoRequestSchema = v.partial(v.object({ logo: v.file() }))

export type PayorLogoRequest = v.InferOutput<typeof PayorLogoRequestSchema>

export const TransmissionTypesSchema = v.pipe(
  v.object({
    ACH: v.pipe(
      v.boolean(),
      v.description('Whether the Payor is allowed to pay via ACH'),
      v.metadata({ examples: [true] }),
    ),
    SAME_DAY_ACH: v.pipe(
      v.boolean(),
      v.description('Whether the Payor is allowed to pay via same day ACH'),
      v.metadata({ examples: [true] }),
    ),
    WIRE: v.pipe(
      v.boolean(),
      v.description('Whether the Payor is allowed to pay via wire'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ examples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] }),
)

export type TransmissionTypes = v.InferOutput<typeof TransmissionTypesSchema>

export const PayorV1Schema = v.pipe(
  v.object({
    address: v.optional(PayorAddressSchema),
    allowsLanguageChoice: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the payor allows language choice in the UI.'),
      ),
    ),
    collectiveAlias: v.optional(
      v.pipe(
        v.string(),
        v.description('How the payor has chosen to refer to payees.'),
        v.metadata({ examples: ['Payee'] }),
      ),
    ),
    dbaName: v.optional(
      v.pipe(
        v.string(),
        v.description("The payor’s 'Doing Business As' name."),
        v.metadata({ examples: ['Some Biz'] }),
      ),
    ),
    fundingAccountAccountName: v.optional(
      v.pipe(
        v.string(),
        v.description('The funding account name to be used for the payor.'),
        v.metadata({ examples: ['Example Corp BOA'] }),
      ),
    ),
    fundingAccountAccountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The funding account number to be used for the payor.'),
        v.metadata({ examples: ['1234567890123'] }),
      ),
    ),
    fundingAccountRoutingNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The funding account routing number to be used for the payor.'),
        v.metadata({ examples: ['123456789'] }),
      ),
    ),
    includesReports: v.optional(v.boolean()),
    kycState: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        ),
        v.metadata({ examples: ['PASSED_KYC'], readOnly: true }),
      ),
    ),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description('The payor’s language preference. Must be one of [EN, FR].'),
        v.metadata({ examples: ['EN'] }),
      ),
    ),
    manualLockout: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the payor has been manually locked by the backoffice.'),
      ),
    ),
    maxMasterPayorAdmins: v.optional(v.pipe(v.number(), v.integer())),
    payeeGracePeriodDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The grace period for paying payees in days.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    payeeGracePeriodProcessingEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether grace period processing is enabled.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    payorId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    payorName: v.pipe(
      v.string(),
      v.description('The name of the payor.'),
      v.metadata({ examples: ['Example, Corp'] }),
    ),
    primaryContactEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Primary contact email for the payor.'),
        v.metadata({ examples: ['joe.buck@example.com'] }),
      ),
    ),
    primaryContactName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of primary contact for the payor.'),
        v.metadata({ examples: ['Joe Buck'] }),
      ),
    ),
    primaryContactPhone: v.optional(
      v.pipe(
        v.string(),
        v.description('Primary contact phone number for the payor.'),
        v.metadata({ examples: ['123-123-1234'] }),
      ),
    ),
    reminderEmailsOptOut: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the payor has opted-out of reminder emails being sent.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    supportContact: v.optional(
      v.pipe(
        v.string(),
        v.description('The payor’s support contact email address.'),
        v.metadata({ examples: ['support@example.com'] }),
      ),
    ),
    transmissionTypes: v.optional(TransmissionTypesSchema),
  }),
  v.metadata({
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
  }),
)

export type PayorV1 = v.InferOutput<typeof PayorV1Schema>

export const TransmissionTypes2Schema = v.pipe(
  v.object({
    ACH: v.pipe(
      v.boolean(),
      v.description('Whether the Payor is allowed to pay via ACH'),
      v.metadata({ examples: [true] }),
    ),
    SAME_DAY_ACH: v.pipe(
      v.boolean(),
      v.description('Whether the Payor is allowed to pay via same day ACH'),
      v.metadata({ examples: [true] }),
    ),
    WIRE: v.pipe(
      v.boolean(),
      v.description('Whether the Payor is allowed to pay via wire'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ examples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] }),
)

export type TransmissionTypes2 = v.InferOutput<typeof TransmissionTypes2Schema>

export const PayorV2Schema = v.pipe(
  v.object({
    address: v.optional(PayorAddressV2Schema),
    allowsLanguageChoice: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the payor allows language choice in the UI.'),
      ),
    ),
    collectiveAlias: v.optional(
      v.pipe(
        v.string(),
        v.description('How the payor has chosen to refer to payees.'),
        v.metadata({ examples: ['Payee'] }),
      ),
    ),
    dbaName: v.optional(
      v.pipe(
        v.string(),
        v.description("The payor’s 'Doing Business As' name."),
        v.metadata({ examples: ['Some Biz'] }),
      ),
    ),
    includesReports: v.optional(v.boolean()),
    kycState: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        ),
        v.metadata({ examples: ['PASSED_KYC'], readOnly: true }),
      ),
    ),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description('The payor’s language preference. Must be one of [EN, FR]'),
        v.metadata({ examples: ['EN'] }),
      ),
    ),
    managingPayees: v.optional(v.boolean()),
    manualLockout: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the payor has been manually locked by the backoffice.'),
      ),
    ),
    maxMasterPayorAdmins: v.optional(v.pipe(v.number(), v.integer())),
    openBankingEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Is Open Banking supported for this payor')),
    ),
    payeeGracePeriodDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The grace period for paying payees in days.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    payeeGracePeriodProcessingEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether grace period processing is enabled.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    paymentRails: v.optional(v.pipe(v.string(), v.description('The id of the payment rails'))),
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    payorName: v.pipe(
      v.string(),
      v.description('The name of the payor.'),
      v.metadata({ examples: ['Example, Corp'] }),
    ),
    payorXid: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique identifier that an external system uses to reference the payor in their system',
        ),
        v.metadata({ examples: ['ABC_201234'] }),
      ),
    ),
    primaryContactEmail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Primary contact email for the payor.'),
        v.metadata({ examples: ['joe.buck@example.com'] }),
      ),
    ),
    primaryContactName: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of primary contact for the payor.'),
        v.metadata({ examples: ['Joe Buck'] }),
      ),
    ),
    primaryContactPhone: v.optional(
      v.pipe(
        v.string(),
        v.description('Primary contact phone number for the payor.'),
        v.metadata({ examples: ['123-123-1234'] }),
      ),
    ),
    provider: v.optional(
      v.pipe(
        v.string(),
        v.description('The source of the payorXid, default is null which means Velo'),
      ),
    ),
    reminderEmailsOptOut: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the payor has opted-out of reminder emails being sent.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    remoteSystemIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['REMOTE_SYSTEM_ID'] }))),
        v.description('The payor’s supported remote systems by id'),
      ),
    ),
    supportContact: v.optional(
      v.pipe(
        v.string(),
        v.description('The payor’s support contact email address.'),
        v.metadata({ examples: ['support@example.com'] }),
      ),
    ),
    transmissionTypes: v.optional(TransmissionTypes2Schema),
    usdTxnValueReportingThreshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('USD in minor units'),
        v.metadata({ examples: [1000000] }),
      ),
    ),
    wuCustomerId: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type PayorV2 = v.InferOutput<typeof PayorV2Schema>

export const PayoutScheduleV3Schema = v.pipe(
  v.object({
    notificationsEnabled: v.boolean(),
    scheduleStatus: v.pipe(
      v.string(),
      v.description(
        'The current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
      ),
      v.metadata({ examples: ['SCHEDULED'] }),
    ),
    scheduledAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    scheduledByPrincipalId: v.pipe(
      v.string(),
      v.description('ID of the user or application that scheduled the payout'),
      v.metadata({ examples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'] }),
    ),
    scheduledFor: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    'Details relating to a payout that was executed via a schedule or is still waiting to be executed',
  ),
  v.metadata({
    examples: [
      {
        notificationsEnabled: true,
        scheduleStatus: 'SCHEDULED',
        scheduledAt: '2000-01-23T04:56:07.000+00:00',
        scheduledByPrincipalId: '8946953b-1e3b-49cf-9da4-b704cbb78f3e',
        scheduledFor: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  }),
)

export type PayoutScheduleV3 = v.InferOutput<typeof PayoutScheduleV3Schema>

export const PayoutStatusSchema = v.pipe(
  v.string(),
  v.description(
    'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
  ),
)

export type PayoutStatus = v.InferOutput<typeof PayoutStatusSchema>

export const PayoutStatusV3Schema = v.pipe(
  v.string(),
  v.description(
    'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
  ),
)

export type PayoutStatusV3 = v.InferOutput<typeof PayoutStatusV3Schema>

export const SourceAccountV3Schema = v.pipe(
  v.object({
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    sourceAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payout'),
      v.metadata({ examples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'] }),
    ),
    sourceAccountName: v.pipe(
      v.string(),
      v.description('The name of the source account as referencec in the payout'),
      v.metadata({ examples: ['AccountName'] }),
    ),
    totalPayoutCost: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total amount (in mnor units) that will be debited from the source account for the payout',
      ),
      v.metadata({ examples: [1000000] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        currency: 'USD',
        sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
        sourceAccountName: 'AccountName',
        totalPayoutCost: 1000000,
      },
    ],
  }),
)

export type SourceAccountV3 = v.InferOutput<typeof SourceAccountV3Schema>

export const QuoteFxSummaryV3Schema = v.pipe(
  v.object({
    creationTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the quote was created'),
      v.metadata({ examples: ['2022-10-30T09:45:09Z'] }),
    ),
    expiryTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp for when the quote will expire'),
        v.metadata({ examples: ['2022-10-30T09:50:09Z'] }),
      ),
    ),
    fundingStatus: v.pipe(
      v.string(),
      v.description(
        'Current status of the funding associated with this quote. One of the following values: UNFUNDED, INSTRUCTED, FUNDED',
      ),
      v.metadata({ examples: ['FUNDED'] }),
    ),
    invertedRate: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The inverse conversion rate (from paymnent currency to source currency)'),
        v.metadata({ examples: [1.12] }),
      ),
    ),
    paymentCurrency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    quoteId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the created quote'),
      v.metadata({ examples: ['af80d455-29dd-4e72-a000-495a9829a7d0'] }),
    ),
    rate: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The conversion rate (from the source currency to the payment currency)'),
      v.metadata({ examples: [0.89] }),
    ),
    sourceCurrency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Current status of the fx quote. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED, REJECTED',
      ),
      v.metadata({ examples: ['QUOTED'] }),
    ),
    totalPaymentAmount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount (in minor units) that the payee will receive'),
      v.metadata({ examples: [890000] }),
    ),
    totalSourceAmount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount (in minor units) that will be paid from the source account'),
      v.metadata({ examples: [1000000] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type QuoteFxSummaryV3 = v.InferOutput<typeof QuoteFxSummaryV3Schema>

export const RejectedPaymentV3Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount of the payment in minor units'),
      v.metadata({ examples: [10000] }),
    ),
    currencyType: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    lineNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'If the payment was submitted in a csv payout then this will be the line number of the payment in the file',
        ),
        v.metadata({ examples: [34] }),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('A more general rejection message than the reason property'),
        v.metadata({
          examples: [
            "Payment cannot be processed because of the Payee's OFAC or Compliance Status",
          ],
        }),
      ),
    ),
    paymentMetadata: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
        v.description(
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        ),
        v.metadata({ examples: ['invoiceeId_123|abc001:12345|xyz002:4567'] }),
      ),
    ),
    payorPaymentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
      v.description('A reference identifier for the payor for the given payee payment'),
      v.metadata({ examples: ['123211321ABSD'] }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('The reason for the payment being rejected'),
      v.metadata({ examples: ['The payee has not been onboarded'] }),
    ),
    reasonCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The reason code as determined by Velo'),
        v.metadata({ examples: ['VE1012'] }),
      ),
    ),
    remoteId: v.pipe(
      v.string(),
      v.description('The remoteId supplied by the payor that identifies the payee'),
      v.metadata({ examples: ['remoteIdVal123'] }),
    ),
    remoteSystemId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('<p>The identifier for the remote payments system if not Velo</p>\n'),
        v.metadata({ examples: ['OB012'] }),
      ),
    ),
    sourceAccountName: v.pipe(
      v.string(),
      v.description('The identifier of the source account to debit the payment from'),
      v.metadata({ examples: ['Chase Bank Account'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type RejectedPaymentV3 = v.InferOutput<typeof RejectedPaymentV3Schema>

export const PayoutSummaryResponseV3Schema = v.pipe(
  v.object({
    acceptedPayments: v.array(AcceptedPaymentV3Schema),
    accounts: v.array(SourceAccountV3Schema),
    fxSummaries: v.array(QuoteFxSummaryV3Schema),
    paymentsAccepted: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of payments that were accepted in the payout'),
        v.metadata({ examples: [9] }),
      ),
    ),
    paymentsRejected: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of payments that were rejected in the payout'),
        v.metadata({ examples: [1] }),
      ),
    ),
    paymentsSubmitted: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of payments that were submitted in the payout'),
        v.metadata({ examples: [10] }),
      ),
    ),
    paymentsWithdrawn: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of payments that were withdrawn in the payout'),
      v.metadata({ examples: [0] }),
    ),
    payoutId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The id of the payout'),
        v.metadata({ examples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'] }),
      ),
    ),
    rejectedPayments: v.array(RejectedPaymentV3Schema),
    schedule: v.optional(PayoutScheduleV3Schema),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the payout (one of SUBMITTED, ACCEPTED, REJECTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, WITHDRAWN)',
        ),
        v.metadata({ examples: ['COMPLETED'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type PayoutSummaryResponseV3 = v.InferOutput<typeof PayoutSummaryResponseV3Schema>

export const PayoutTypeSchema = v.pipe(
  v.string(),
  v.description('The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF'),
)

export type PayoutType = v.InferOutput<typeof PayoutTypeSchema>

export const PingResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      webhookId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type PingResponse = v.InferOutput<typeof PingResponseSchema>

export const PostInstructFxModeSchema = v.pipe(
  v.string(),
  v.description('The mode by which the FX rate is to be determined (MANUAL or AUTO)'),
  v.metadata({ examples: ['MANUAL'] }),
)

export type PostInstructFxMode = v.InferOutput<typeof PostInstructFxModeSchema>

export const PostInstructFxStatusSchema = v.pipe(
  v.string(),
  v.description(
    'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
  ),
  v.metadata({ examples: ['INITIATED'] }),
)

export type PostInstructFxStatus = v.InferOutput<typeof PostInstructFxStatusSchema>

export const QueryBatchResponseV3Schema = v.pipe(
  v.partial(
    v.object({
      failureCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [2] }),
      ),
      failures: v.array(FailedSubmissionV3Schema),
      pendingCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [2] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Batch Status. One of the following values: SUBMITTED, ACCEPTED'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type QueryBatchResponseV3 = v.InferOutput<typeof QueryBatchResponseV3Schema>

export const QueryBatchResponseV4Schema = v.pipe(
  v.partial(
    v.object({
      failureCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [2] }),
      ),
      failures: v.array(FailedSubmissionV4Schema),
      pendingCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [2] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Batch Status. One of the following values: SUBMITTED, ACCEPTED'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type QueryBatchResponseV4 = v.InferOutput<typeof QueryBatchResponseV4Schema>

export const QuoteResponseV3Schema = v.pipe(
  v.partial(v.object({ fxSummaries: v.array(QuoteFxSummaryV3Schema) })),
  v.metadata({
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
  }),
)

export type QuoteResponseV3 = v.InferOutput<typeof QuoteResponseV3Schema>

export const RegionV2Schema = v.pipe(
  v.partial(
    v.object({
      abbreviation: v.pipe(v.string(), v.metadata({ examples: ['CA'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['California'] })),
    }),
  ),
  v.metadata({ examples: [{ abbreviation: 'CA', name: 'California' }] }),
)

export type RegionV2 = v.InferOutput<typeof RegionV2Schema>

export const RegisterSmsRequestSchema = v.pipe(
  v.object({
    smsNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
      v.description('The phone number of a device that the user can receive sms messages on\n'),
      v.metadata({ examples: ['11235555555'] }),
    ),
  }),
  v.metadata({ examples: [{ smsNumber: '11235555555' }] }),
)

export type RegisterSmsRequest = v.InferOutput<typeof RegisterSmsRequestSchema>

export const ResendTokenRequestSchema = v.pipe(
  v.object({
    tokenType: v.pipe(
      v.picklist(['INVITE_MFA_USER', 'MFA_REGISTRATION']),
      v.description('The type of the token to resend'),
      v.metadata({ examples: ['INVITE_MFA_USER'] }),
    ),
    verificationCode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(6))),
        v.description(
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ tokenType: 'INVITE_MFA_USER', verificationCode: '123456' }] }),
)

export type ResendTokenRequest = v.InferOutput<typeof ResendTokenRequestSchema>

export const ResetPasswordRequestSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('the email address of the user requesting the reset password'),
      v.metadata({ examples: ['foo@example.com'] }),
    ),
  }),
  v.metadata({ examples: [{ email: 'foo@example.com' }] }),
)

export type ResetPasswordRequest = v.InferOutput<typeof ResetPasswordRequestSchema>

export const RoleUpdateRequestSchema = v.pipe(
  v.object({
    roles: v.pipe(
      v.array(v.string()),
      v.description(
        '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
      ),
      v.metadata({ examples: [['payor.admin']] }),
    ),
    verificationCode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(6))),
        v.description(
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ roles: ['payor.admin'], verificationCode: '123456' }] }),
)

export type RoleUpdateRequest = v.InferOutput<typeof RoleUpdateRequestSchema>

export const SchedulePayoutRequestV3Schema = v.pipe(
  v.object({
    notificationsEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Flag to indicate whether to receive notifications when scheduled payout is processed',
      ),
    ),
    scheduledFor: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp for instructing the payout. Format is ISO-8601.'),
      v.metadata({ examples: ['2025-01-01T10:00:00Z'] }),
    ),
  }),
  v.metadata({ examples: [{ notificationsEnabled: true, scheduledFor: '2025-01-01T10:00:00Z' }] }),
)

export type SchedulePayoutRequestV3 = v.InferOutput<typeof SchedulePayoutRequestV3Schema>

export const ScheduleStatusSchema = v.pipe(
  v.string(),
  v.description(
    'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
  ),
  v.metadata({ examples: ['SCHEDULED'] }),
)

export type ScheduleStatus = v.InferOutput<typeof ScheduleStatusSchema>

export const SelfMFATypeUnregisterRequestSchema = v.pipe(
  v.object({
    mfaType: v.pipe(
      v.picklist(['SMS', 'YUBIKEY', 'TOTP']),
      v.description('The type of the MFA device'),
      v.metadata({ examples: ['TOTP'] }),
    ),
  }),
  v.metadata({ examples: [{ mfaType: 'TOTP' }] }),
)

export type SelfMFATypeUnregisterRequest = v.InferOutput<typeof SelfMFATypeUnregisterRequestSchema>

export const SelfUpdatePasswordRequestSchema = v.pipe(
  v.object({
    newPassword: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(128)),
      v.description('The new password'),
      v.metadata({ examples: ['My_new_password'] }),
    ),
    oldPassword: v.pipe(
      v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(128)),
      v.description("The user's current password"),
      v.metadata({ examples: ['My_current_password'] }),
    ),
  }),
  v.metadata({
    examples: [{ newPassword: 'My_new_password', oldPassword: 'My_current_password' }],
  }),
)

export type SelfUpdatePasswordRequest = v.InferOutput<typeof SelfUpdatePasswordRequestSchema>

export const SetNotificationsRequestSchema = v.pipe(
  v.object({
    minimumBalance: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(9999999999n),
      ),
      v.description('Amount to set as minimum balance in minor units'),
    ),
  }),
  v.metadata({ examples: [{ minimumBalance: 800828190 }] }),
)

export type SetNotificationsRequest = v.InferOutput<typeof SetNotificationsRequestSchema>

export const SetNotificationsRequest2Schema = v.object({
  minimumBalance: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(9999999999n),
    ),
    v.description('Amount to set as minimum balance for notifications in minor units'),
    v.metadata({ examples: [10000000] }),
  ),
})

export type SetNotificationsRequest2 = v.InferOutput<typeof SetNotificationsRequest2Schema>

export const SourceAccountTypeV3Schema = v.pipe(
  v.string(),
  v.description('Type of source account. One of the following values: FBO,PRIVATE,WUBS_DECOUPLED'),
)

export type SourceAccountTypeV3 = v.InferOutput<typeof SourceAccountTypeV3Schema>

export const SupportedCountrySchema = v.pipe(
  v.partial(
    v.object({
      currencies: v.array(IsoCurrencySchema),
      isoCountryCode: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ currencies: ['USD', 'USD'], isoCountryCode: 'US' }] }),
)

export type SupportedCountry = v.InferOutput<typeof SupportedCountrySchema>

export const SupportedCountriesResponseSchema = v.pipe(
  v.partial(v.object({ countries: v.array(SupportedCountrySchema) })),
  v.metadata({
    examples: [
      {
        countries: [
          { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
          { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
        ],
      },
    ],
  }),
)

export type SupportedCountriesResponse = v.InferOutput<typeof SupportedCountriesResponseSchema>

export const SupportedCountryV2Schema = v.pipe(
  v.partial(
    v.object({
      currencies: v.array(IsoCurrencySchema),
      isoCountryCode: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.codePoints(2)),
        v.description(
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['US'] }),
      ),
      regions: v.array(RegionV2Schema),
    }),
  ),
  v.metadata({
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
  }),
)

export type SupportedCountryV2 = v.InferOutput<typeof SupportedCountryV2Schema>

export const SupportedCountriesResponseV2Schema = v.pipe(
  v.partial(v.object({ countries: v.array(SupportedCountryV2Schema) })),
  v.metadata({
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
  }),
)

export type SupportedCountriesResponseV2 = v.InferOutput<typeof SupportedCountriesResponseV2Schema>

export const SupportedCurrencyV2Schema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
        v.description(
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      maxPaymentAmount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The max amount allowed in this currency'),
        v.metadata({ examples: [100000] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ currency: 'USD', maxPaymentAmount: 100000 }] }),
)

export type SupportedCurrencyV2 = v.InferOutput<typeof SupportedCurrencyV2Schema>

export const SupportedCurrencyResponseV2Schema = v.pipe(
  v.partial(v.object({ currencies: v.array(SupportedCurrencyV2Schema) })),
  v.metadata({
    examples: [
      {
        currencies: [
          { currency: 'USD', maxPaymentAmount: 100000 },
          { currency: 'USD', maxPaymentAmount: 100000 },
        ],
      },
    ],
  }),
)

export type SupportedCurrencyResponseV2 = v.InferOutput<typeof SupportedCurrencyResponseV2Schema>

export const SupportedLanguageSchema = v.pipe(
  v.string(),
  v.description(
    'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
  ),
  v.metadata({ examples: ['en-US'] }),
)

export type SupportedLanguage = v.InferOutput<typeof SupportedLanguageSchema>

export const TransferRequestV2Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9999999999n),
      ),
      v.description('Amount to transfer, in minor units'),
    ),
    currency: v.pipe(v.pipe(v.string(), v.codePoints(3)), v.metadata({ examples: ['USD'] })),
    toSourceAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The 'to' source account id, which will be credited"),
    ),
  }),
  v.metadata({
    examples: [
      {
        amount: 800828191,
        currency: 'USD',
        toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type TransferRequestV2 = v.InferOutput<typeof TransferRequestV2Schema>

export const TransferRequestV3Schema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9999999999n),
      ),
      v.description('Amount to transfer, in minor units'),
    ),
    currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
      v.description(
        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    toSourceAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The 'to' source account id, which will be credited"),
    ),
  }),
  v.metadata({
    examples: [
      {
        amount: 800828191,
        currency: 'USD',
        toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  }),
)

export type TransferRequestV3 = v.InferOutput<typeof TransferRequestV3Schema>

export const UnregisterMFARequestSchema = v.pipe(
  v.object({
    mfaType: v.pipe(
      v.picklist(['YUBIKEY', 'TOTP']),
      v.description('The type of the MFA device'),
      v.metadata({ examples: ['TOTP'] }),
    ),
    verificationCode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(6))),
        v.description(
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ mfaType: 'TOTP', verificationCode: '123456' }] }),
)

export type UnregisterMFARequest = v.InferOutput<typeof UnregisterMFARequestSchema>

export const UpdatePayeeDetailsRequestV3Schema = v.pipe(
  v.partial(
    v.object({
      address: PayeeAddressV3Schema,
      challenge: ChallengeV3Schema,
      company: CompanyV3Schema,
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['bob@example.com'] }),
      ),
      individual: IndividualV3Schema,
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      payeeType: PayeeTypeEnumSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdatePayeeDetailsRequestV3 = v.InferOutput<typeof UpdatePayeeDetailsRequestV3Schema>

export const UpdatePayeeDetailsRequestV4Schema = v.pipe(
  v.partial(
    v.object({
      address: PayeeAddressV4Schema,
      challenge: ChallengeV4Schema,
      company: CompanyV4Schema,
      contactSmsNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
        v.description(
          'The phone number of a device that the payee wishes to receive sms messages on\n',
        ),
        v.metadata({ examples: ['11235555555'] }),
      ),
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.metadata({ examples: ['bob@example.com'] }),
      ),
      individual: IndividualV4Schema,
      language: v.pipe(
        v.string(),
        v.description(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
      payeeType: PayeeTypeEnumSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdatePayeeDetailsRequestV4 = v.InferOutput<typeof UpdatePayeeDetailsRequestV4Schema>

export const UpdateRemoteIdRequestV3Schema = v.pipe(
  v.object({
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['remoteId123'] }),
    ),
  }),
  v.metadata({
    examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' }],
  }),
)

export type UpdateRemoteIdRequestV3 = v.InferOutput<typeof UpdateRemoteIdRequestV3Schema>

export const UpdateRemoteIdRequestV4Schema = v.pipe(
  v.object({
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    ),
    remoteId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.metadata({ examples: ['remoteId123'] }),
    ),
  }),
  v.metadata({
    examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' }],
  }),
)

export type UpdateRemoteIdRequestV4 = v.InferOutput<typeof UpdateRemoteIdRequestV4Schema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.partial(
    v.object({
      authorizationHeader: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(4), v.maxCodePoints(1000))),
        v.description('the authorization header to include with the notification.'),
      ),
      categories: v.pipe(
        v.nullable(v.array(CategorySchema)),
        v.description('The notification categories to enable.'),
      ),
      enabled: v.pipe(v.boolean(), v.description('whether the webhook is enabled.')),
      webhookUrl: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(2000)),
        v.description('the webhook URL to use.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        webhookUrl: 'webhookUrl',
      },
    ],
  }),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const UserDetailsUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('the email address of the user'),
        v.metadata({ examples: ['foo@example.com'] }),
      ),
      firstName: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        v.metadata({ examples: ['John'] }),
      ),
      lastName: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        v.metadata({ examples: ['Doe'] }),
      ),
      mfaType: MFATypeSchema,
      primaryContactNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The main contact number for the user\n'),
        v.metadata({ examples: ['11235555555'] }),
      ),
      secondaryContactNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The secondary contact number for the user\n'),
        v.metadata({ examples: ['11235555550'] }),
      ),
      smsNumber: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/))),
        v.description('The phone number of a device that the user can receive sms messages on\n'),
        v.metadata({ examples: ['11235555555'] }),
      ),
      verificationCode: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(6))),
        v.description(
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    }),
  ),
  v.description(
    '<p>All properties are optional</p>\n<p>Only provided properties will be updated</p>\n<p>Use null to null out a property that is allowed to be nullable</p>\n',
  ),
  v.metadata({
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
  }),
)

export type UserDetailsUpdateRequest = v.InferOutput<typeof UserDetailsUpdateRequestSchema>

export const UserStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED', 'PENDING']),
  v.description(
    'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
  ),
  v.metadata({ examples: ['ENABLED'] }),
)

export type UserStatus = v.InferOutput<typeof UserStatusSchema>

export const UserTypeSchema = v.pipe(
  v.picklist(['BACKOFFICE', 'PAYOR', 'PAYEE']),
  v.metadata({ examples: ['PAYOR'] }),
)

export type UserType = v.InferOutput<typeof UserTypeSchema>

export const ValidatePasswordResponseSchema = v.pipe(
  v.partial(
    v.object({
      score: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(4),
        ),
        v.description(
          'More secure passwords are given a higher score. <P>\nFor a password to be acceptable for use in Velo, it must score at least 3\n',
        ),
        v.metadata({ examples: [2] }),
      ),
      suggestions: v.array(
        v.pipe(
          v.string(),
          v.description(
            'Any suggested changes to password text which would make the password more secure\n',
          ),
          v.metadata({ examples: ['[password has been used before]'] }),
        ),
      ),
      valid: v.pipe(v.boolean(), v.description('if true then the password can be accepted')),
      warning: v.pipe(
        v.string(),
        v.description('Any warning message as a reason for the given score.'),
        v.metadata({ examples: ['Historic Password'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        score: 2,
        suggestions: ['[password has been used before]', '[password has been used before]'],
        valid: true,
        warning: 'Historic Password',
      },
    ],
  }),
)

export type ValidatePasswordResponse = v.InferOutput<typeof ValidatePasswordResponseSchema>

export const VerificationCodeSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.codePoints(6))),
  v.description(
    "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
  ),
  v.metadata({ examples: ['123456'] }),
)

export type VerificationCode = v.InferOutput<typeof VerificationCodeSchema>

export const WatchlistStatusV3Schema = v.pipe(
  v.string(),
  v.description(
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
  ),
)

export type WatchlistStatusV3 = v.InferOutput<typeof WatchlistStatusV3Schema>

export const WatchlistStatusV4Schema = v.pipe(
  v.string(),
  v.description(
    'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
  ),
)

export type WatchlistStatusV4 = v.InferOutput<typeof WatchlistStatusV4Schema>

export const WebhookResponseSchema = v.pipe(
  v.partial(
    v.object({
      authorizationHeader: v.string(),
      categories: v.array(CategorySchema),
      enabled: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      webhookUrl: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(WebhookResponseSchema),
      links: v.array(PagedPayeeResponseV3LinksSchema),
      page: PagedPayeeInvitationStatusResponseV3PageSchema,
    }),
  ),
  v.description('List Webhooks Object'),
  v.metadata({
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
  }),
)

export type WebhooksResponse = v.InferOutput<typeof WebhooksResponseSchema>

export const WithdrawPaymentRequestSchema = v.pipe(
  v.object({
    reason: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(256)),
      v.description('Reason for withdrawal'),
      v.metadata({ examples: ['Payment submitted in error'] }),
    ),
  }),
  v.metadata({ examples: [{ reason: 'Payment submitted in error' }] }),
)

export type WithdrawPaymentRequest = v.InferOutput<typeof WithdrawPaymentRequestSchema>

export const InlineResponse400Schema = v.partial(
  v.object({
    correlationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('a unique identifier to track a request or related sequence of requests'),
      v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
    ),
    errors: v.pipe(
      v.nullable(v.pipe(v.array(ErrorSchema), v.minLength(1))),
      v.description('one or more errors'),
    ),
    httpStatusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      ),
      v.metadata({ examples: [400] }),
    ),
  }),
)

export type InlineResponse400 = v.InferOutput<typeof InlineResponse400Schema>

export const InlineResponse401Schema = v.partial(
  v.object({
    correlationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('a unique identifier to track a request or related sequence of requests'),
      v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
    ),
    errors: v.pipe(
      v.nullable(v.pipe(v.array(ErrorSchema), v.minLength(1))),
      v.description('one or more errors'),
    ),
    httpStatusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      ),
      v.metadata({ examples: [401] }),
    ),
  }),
)

export type InlineResponse401 = v.InferOutput<typeof InlineResponse401Schema>

export const InlineResponse403Schema = v.partial(
  v.object({
    correlationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('a unique identifier to track a request or related sequence of requests'),
      v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
    ),
    errors: v.pipe(
      v.nullable(v.pipe(v.array(ErrorSchema), v.minLength(1))),
      v.description('one or more errors'),
    ),
    httpStatusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      ),
      v.metadata({ examples: [403] }),
    ),
  }),
)

export type InlineResponse403 = v.InferOutput<typeof InlineResponse403Schema>

export const InlineResponse404Schema = v.partial(
  v.object({
    correlationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('a unique identifier to track a request or related sequence of requests'),
      v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
    ),
    errors: v.pipe(
      v.nullable(v.pipe(v.array(ErrorSchema), v.minLength(1))),
      v.description('one or more errors'),
    ),
    httpStatusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      ),
      v.metadata({ examples: [404] }),
    ),
  }),
)

export type InlineResponse404 = v.InferOutput<typeof InlineResponse404Schema>

export const InlineResponse409Schema = v.partial(
  v.object({
    correlationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('a unique identifier to track a request or related sequence of requests'),
      v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
    ),
    errors: v.pipe(
      v.nullable(v.pipe(v.array(ErrorSchema), v.minLength(1))),
      v.description('one or more errors'),
    ),
    httpStatusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      ),
      v.metadata({ examples: [409] }),
    ),
  }),
)

export type InlineResponse409 = v.InferOutput<typeof InlineResponse409Schema>

export const InlineResponse412Schema = v.partial(
  v.object({
    correlationId: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('a unique identifier to track a request or related sequence of requests'),
      v.metadata({ examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'] }),
    ),
    errors: v.pipe(
      v.nullable(v.pipe(v.array(ErrorSchema), v.minLength(1))),
      v.description('one or more errors'),
    ),
    httpStatusCode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      ),
      v.metadata({ examples: [412] }),
    ),
  }),
)

export type InlineResponse412 = v.InferOutput<typeof InlineResponse412Schema>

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
  query: v.object({ grant_type: v.optional(v.string(), 'client_credentials') }),
  response: AuthResponseSchema,
})

export const getV1DeltasFundingsHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
})

export const getV1DeltasPaymentsHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PaymentDeltaResponseV1Schema,
})

export const getV1FundingsFundingIdHandler = defineHandler({
  param: v.object({
    fundingId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: FundingResponseSchema,
})

export const postV1LogoutHandler = defineHandler({})

export const postV1PasswordResetHandler = defineHandler({ json: ResetPasswordRequestSchema })

export const getV1PaymentChannelRulesHandler = defineHandler({
  response: PaymentChannelRulesResponseSchema,
})

export const getV1PaymentauditFundingsHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
  }),
  response: GetFundingsResponseSchema,
})

export const getV1PaymentauditPayoutStatisticsHandler = defineHandler({
  query: v.partial(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: GetPayoutStatisticsSchema,
})

export const postV1PaymentsPaymentIdWithdrawHandler = defineHandler({
  param: v.object({
    paymentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: WithdrawPaymentRequestSchema,
})

export const getV1PayorLinksHandler = defineHandler({
  query: v.partial(
    v.object({
      descendantsOfPayor: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      parentOfPayor: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fields: v.string(),
    }),
  ),
  response: PayorLinksResponseSchema,
})

export const postV1PayorLinksHandler = defineHandler({ json: CreatePayorLinkRequestSchema })

export const getV1PayorsPayorIdHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PayorV1Schema,
})

export const postV1PayorsPayorIdApplicationsHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PayorCreateApplicationRequestSchema,
})

export const postV1PayorsPayorIdApplicationsApplicationIdKeysHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    applicationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PayorCreateApiKeyRequestSchema,
  response: PayorCreateApiKeyResponseSchema,
})

export const getV1PayorsPayorIdBrandingHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PayorBrandingResponseSchema,
})

export const postV1PayorsPayorIdBrandingLogosHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  form: PayorLogoRequestSchema,
})

export const postV1PayorsPayorIdReminderEmailsUpdateHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PayorEmailOptOutRequestSchema,
})

export const postV1SourceAccountsSourceAccountIdNotificationsHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SetNotificationsRequestSchema,
})

export const getV1SupportedCountriesHandler = defineHandler({
  response: SupportedCountriesResponseSchema,
})

export const postV1ValidateHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string() })),
  json: AccessTokenValidationRequestSchema,
  response: AccessTokenResponseSchema,
})

export const getV1WebhooksHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WebhooksResponseSchema,
})

export const postV1WebhooksHandler = defineHandler({ json: CreateWebhookRequestSchema })

export const getV1WebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WebhookResponseSchema,
})

export const postV1WebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateWebhookRequestSchema,
})

export const postV1WebhooksWebhookIdPingHandler = defineHandler({
  param: v.object({
    webhookId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PingResponseSchema,
})

export const getV2CurrenciesHandler = defineHandler({ response: SupportedCurrencyResponseV2Schema })

export const getV2FundingAccountsHandler = defineHandler({
  query: v.object({
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    name: v.optional(v.string()),
    country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
    currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['USD'] }))),
    type: v.optional(FundingAccountTypeV2Schema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'accountName:asc'),
    sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ListFundingAccountsResponseV2Schema,
})

export const postV2FundingAccountsHandler = defineHandler({
  json: CreateFundingAccountRequestV2Schema,
})

export const getV2FundingAccountsFundingAccountIdHandler = defineHandler({
  param: v.object({
    fundingAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: FundingAccountResponseV2Schema,
})

export const getV2PayorsPayorIdHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PayorV2Schema,
})

export const getV2SourceAccountsHandler = defineHandler({
  query: v.object({
    physicalAccountName: v.optional(v.string()),
    physicalAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fundingAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(
      v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
      'fundingRef:asc',
    ),
  }),
  response: ListSourceAccountResponseV2Schema,
})

export const getV2SourceAccountsSourceAccountIdHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SourceAccountResponseV2Schema,
})

export const postV2SourceAccountsSourceAccountIdFundingRequestHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FundingRequestV2Schema,
})

export const postV2SourceAccountsSourceAccountIdTransfersHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: TransferRequestV2Schema,
})

export const getV2SupportedCountriesHandler = defineHandler({
  response: SupportedCountriesResponseV2Schema,
})

export const getV2UsersHandler = defineHandler({
  query: v.object({
    type: v.optional(UserTypeSchema),
    status: v.optional(UserStatusSchema),
    entityId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payeeType: v.optional(PayeeTypeSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'email:asc'),
  }),
  response: PagedUserResponseSchema,
})

export const postV2UsersInviteHandler = defineHandler({ json: InviteUserRequestSchema })

export const postV2UsersRegistrationSmsHandler = defineHandler({ json: RegisterSmsRequestSchema })

export const getV2UsersSelfHandler = defineHandler({ response: UserResponseSchema })

export const postV2UsersSelfMfaUnregisterHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string() })),
  json: SelfMFATypeUnregisterRequestSchema,
})

export const postV2UsersSelfPasswordHandler = defineHandler({
  json: SelfUpdatePasswordRequestSchema,
})

export const postV2UsersSelfPasswordValidateHandler = defineHandler({
  json: PasswordRequestSchema,
  response: ValidatePasswordResponseSchema,
})

export const postV2UsersSelfUserDetailsUpdateHandler = defineHandler({
  json: PayeeUserSelfUpdateRequestSchema,
})

export const getV2UsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UserResponseSchema,
})

export const deleteV2UsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV2UsersUserIdDisableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV2UsersUserIdEnableHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV2UsersUserIdMfaUnregisterHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UnregisterMFARequestSchema,
})

export const postV2UsersUserIdRoleUpdateHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: RoleUpdateRequestSchema,
})

export const postV2UsersUserIdTokensHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ResendTokenRequestSchema,
})

export const postV2UsersUserIdUnlockHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV2UsersUserIdUserDetailsUpdateHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UserDetailsUpdateRequestSchema,
})

export const getV3PayeesHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    watchlistStatus: v.optional(WatchlistStatusV3Schema),
    disabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onboardedStatus: v.optional(OnboardedStatusV4Schema),
    email: v.optional(
      v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
    ),
    displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bob Smith'] }))),
    remoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['remoteId123'] }))),
    payeeType: v.optional(PayeeType2Schema),
    payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ examples: [25], default: 25 }),
    ),
    sort: v.pipe(
      v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'displayName:asc'),
      v.metadata({ examples: ['displayName:asc'] }),
    ),
  }),
  response: PagedPayeeResponseV3Schema,
})

export const postV3PayeesHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CreatePayeesCSVRequestV3Schema),
        ),
        v.description('CSV File of payee data'),
      ),
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: CreatePayeesRequestV3Schema,
  response: CreatePayeesCSVResponseV3Schema,
})

export const getV3PayeesBatchBatchIdHandler = defineHandler({
  param: v.object({
    batchId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: QueryBatchResponseV3Schema,
})

export const getV3PayeesDeltasHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ examples: [100], default: 100 }),
    ),
  }),
  response: PayeeDeltaResponseV3Schema,
})

export const getV3PayeesPayorsPayorIdInvitationStatusHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    ),
  }),
  query: v.object({
    payeeId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
    ),
    invitationStatus: v.optional(InvitationStatusV4Schema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ examples: [25], default: 25 }),
    ),
  }),
  response: PagedPayeeInvitationStatusResponseV3Schema,
})

export const getV3PayeesPayeeIdHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  query: v.partial(
    v.object({
      sensitive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PayeeDetailResponseV3Schema,
})

export const deleteV3PayeesPayeeIdHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
})

export const postV3PayeesPayeeIdInviteHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  json: InvitePayeeRequestV3Schema,
})

export const postV3PayeesPayeeIdPayeeDetailsUpdateHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  json: UpdatePayeeDetailsRequestV3Schema,
})

export const postV3PayeesPayeeIdRemoteIdUpdateHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  json: UpdateRemoteIdRequestV3Schema,
})

export const getV3PaymentauditPaymentsHandler = defineHandler({
  query: v.object({
    payeeId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorName: v.optional(v.string()),
    remoteId: v.optional(v.string()),
    status: v.optional(
      v.picklist([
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
    sourceAccountName: v.optional(v.string()),
    sourceAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sourceAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sourceCurrency: v.optional(v.string()),
    paymentAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentCurrency: v.optional(v.string()),
    submittedDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    submittedDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    paymentMemo: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
    sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ListPaymentsResponseV3Schema,
})

export const getV3PaymentauditPaymentsPaymentIdHandler = defineHandler({
  param: v.object({
    paymentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      sensitive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PaymentResponseV3Schema,
})

export const getV3PaymentauditPayoutsHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    payoutMemo: v.optional(v.string()),
    status: v.optional(
      v.picklist([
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
    submittedDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    submittedDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
  }),
  response: GetPayoutsResponseV3Schema,
})

export const getV3PaymentauditPayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    remoteId: v.optional(v.string()),
    status: v.optional(
      v.picklist([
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
    sourceAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sourceAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    submittedDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    submittedDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
    sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: GetPaymentsForPayoutResponseV3Schema,
})

export const getV3PaymentauditTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
})

export const postV3PayoutsHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                amount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                  ),
                  v.description(
                    '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                  ),
                  v.metadata({ examples: [1299] }),
                ),
                currency: v.pipe(
                  v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
                  v.description(
                    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                  ),
                  v.metadata({ examples: ['USD'] }),
                ),
                paymentMemo: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
                    v.description(
                      '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                    ),
                    v.metadata({ examples: ['my memo'] }),
                  ),
                ),
                paymentMetadata: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
                    v.description(
                      '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                    ),
                    v.metadata({ examples: ['invoiceeId_123|abc001:12345|xyz002:4567'] }),
                  ),
                ),
                payorPaymentId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
                    v.description(
                      'A reference identifier for the payor for the given payee payment',
                    ),
                    v.metadata({ examples: ['123211321ABSD'] }),
                  ),
                ),
                remoteId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                  v.description('Your identifier for the payee'),
                  v.metadata({ examples: ['remoteId1234'] }),
                ),
                remoteSystemId: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                    v.description(
                      '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                    ),
                  ),
                ),
                sourceAccountName: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                  v.description('Must match a valid source account name belonging to the payor'),
                  v.metadata({ examples: ['MyAccountName'] }),
                ),
                transmissionType: v.optional(
                  v.pipe(
                    v.picklist(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT']),
                    v.description(
                      'Optionally choose a specific transmission method for the payment',
                    ),
                    v.metadata({ examples: ['ACH'] }),
                  ),
                ),
              }),
              v.description('Instruction for creating a payment'),
              v.metadata({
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
              }),
            ),
          ),
        ),
        v.description(
          'Create a new payout from a CSV source file and return a location header with a link to get the payout',
        ),
      ),
      payorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Deprecated in v2.16. Any value supplied here will be ignored.'),
        v.metadata({ deprecated: true }),
      ),
      payoutFromPayorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
        ),
      ),
      payoutToPayorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
        ),
      ),
    }),
  ),
  json: CreatePayoutRequestV3Schema,
})

export const getV3PayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PayoutSummaryResponseV3Schema,
})

export const postV3PayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InstructPayoutRequestV3Schema,
})

export const deleteV3PayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV3PayoutsPayoutIdPaymentsHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    status: v.optional(v.picklist(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE'])),
    remoteId: v.optional(v.string()),
    payorPaymentId: v.optional(v.string()),
    sourceAccountName: v.optional(v.string()),
    transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
    paymentMemo: v.optional(v.string()),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: PagedPaymentsResponseV3Schema,
})

export const postV3PayoutsPayoutIdQuoteHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: QuoteResponseV3Schema,
})

export const postV3PayoutsPayoutIdScheduleHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SchedulePayoutRequestV3Schema,
})

export const deleteV3PayoutsPayoutIdScheduleHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV3SourceAccountsHandler = defineHandler({
  query: v.object({
    physicalAccountName: v.optional(v.string()),
    physicalAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    fundingAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    includeUserDeleted: v.optional(v.string()),
    type: v.optional(SourceAccountTypeV3Schema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(
      v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
      'fundingRef:asc',
    ),
  }),
  response: ListSourceAccountResponseV3Schema,
})

export const getV3SourceAccountsSourceAccountIdHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SourceAccountResponseV3Schema,
})

export const deleteV3SourceAccountsSourceAccountIdHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV3SourceAccountsSourceAccountIdFundingRequestHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: FundingRequestV3Schema,
})

export const postV3SourceAccountsSourceAccountIdNotificationsHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SetNotificationsRequest2Schema,
})

export const postV3SourceAccountsSourceAccountIdTransfersHandler = defineHandler({
  param: v.object({
    sourceAccountId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: TransferRequestV3Schema,
})

export const getV4PayeesHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    watchlistStatus: v.optional(WatchlistStatusV3Schema),
    disabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    onboardedStatus: v.optional(OnboardedStatusV4Schema),
    email: v.optional(
      v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
    ),
    displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bob Smith'] }))),
    remoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['remoteId123'] }))),
    payeeType: v.optional(PayeeType2Schema),
    payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
    ofacStatus: v.optional(OfacStatusV4Schema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ examples: [25], default: 25 }),
    ),
    sort: v.pipe(
      v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'displayName:asc'),
      v.metadata({ examples: ['displayName:asc'] }),
    ),
  }),
  response: PagedPayeeResponseV4Schema,
})

export const postV4PayeesHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CreatePayeesCSVRequestV4Schema),
        ),
        v.description('CSV File of payee data'),
      ),
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: CreatePayeesRequestV4Schema,
  response: CreatePayeesCSVResponseV4Schema,
})

export const getV4PayeesBatchBatchIdHandler = defineHandler({
  param: v.object({
    batchId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: QueryBatchResponseV4Schema,
})

export const getV4PayeesDeltasHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '100',
      ),
      v.metadata({ examples: [100], default: 100 }),
    ),
  }),
  response: PayeeDeltaResponseV4Schema,
})

export const getV4PayeesPayorsPayorIdInvitationStatusHandler = defineHandler({
  param: v.object({
    payorId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    ),
  }),
  query: v.object({
    payeeId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
    ),
    invitationStatus: v.optional(InvitationStatusV4Schema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.metadata({ examples: [25], default: 25 }),
    ),
  }),
  response: PagedPayeeInvitationStatusResponseV4Schema,
})

export const getV4PayeesPayeeIdHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  query: v.partial(
    v.object({
      sensitive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PayeeDetailResponseV4Schema,
})

export const deleteV4PayeesPayeeIdHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
})

export const postV4PayeesPayeeIdInviteHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  json: InvitePayeeRequestV4Schema,
})

export const postV4PayeesPayeeIdPayeeDetailsUpdateHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  json: UpdatePayeeDetailsRequestV4Schema,
})

export const postV4PayeesPayeeIdRemoteIdUpdateHandler = defineHandler({
  param: v.object({
    payeeId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
    ),
  }),
  json: UpdateRemoteIdRequestV4Schema,
})

export const getV4PaymentauditFundingsHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sourceAccountName: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
  }),
  response: GetFundingsResponseSchema,
})

export const getV4PaymentauditPaymentsHandler = defineHandler({
  query: v.object({
    payeeId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payorName: v.optional(v.string()),
    remoteId: v.optional(v.string()),
    remoteSystemId: v.optional(v.string()),
    status: v.optional(
      v.picklist([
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
    transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
    sourceAccountName: v.optional(v.string()),
    sourceAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sourceAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sourceCurrency: v.optional(v.string()),
    paymentAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentCurrency: v.optional(v.string()),
    submittedDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    submittedDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    paymentMemo: v.optional(v.string()),
    railsId: v.optional(v.string()),
    scheduledForDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    scheduledForDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
    postInstructFxStatus: v.optional(
      v.picklist([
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
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
    sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ListPaymentsResponseV4Schema,
})

export const getV4PaymentauditPaymentsPaymentIdHandler = defineHandler({
  param: v.object({
    paymentId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      sensitive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: PaymentResponseV4Schema,
})

export const getV4PaymentauditPayoutStatisticsHandler = defineHandler({
  query: v.partial(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: GetPayoutStatisticsSchema,
})

export const getV4PaymentauditPayoutsHandler = defineHandler({
  query: v.object({
    payorId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    payoutMemo: v.optional(v.string()),
    status: v.optional(
      v.picklist([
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
    submittedDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    submittedDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    fromPayorName: v.optional(v.string()),
    scheduledForDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    scheduledForDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
  }),
  response: GetPayoutsResponseSchema,
})

export const getV4PaymentauditPayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    remoteId: v.optional(v.string()),
    remoteSystemId: v.optional(v.string()),
    status: v.optional(
      v.picklist([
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
    sourceAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sourceAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentAmountFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    paymentAmountTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    submittedDateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    submittedDateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    sort: v.optional(v.string()),
    sensitive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: GetPaymentsForPayoutResponseV4Schema,
})

export const getV4PaymentauditTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      include: v.picklist(['payorOnly', 'payorAndDescendants']),
    }),
  ),
})

export const getV4PaymentsDeltasHandler = defineHandler({
  query: v.object({
    payorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    updatedSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: PaymentDeltaResponseSchema,
})
