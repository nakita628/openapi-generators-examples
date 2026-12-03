import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptedPaymentV3Schema = z
  .object({
    amount: z
      .int()
      .meta({ description: 'The amount of the payment in minor units', examples: [10000] }),
    currencyType: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    paymentMemo: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['INV00112'],
      })
      .exactOptional(),
    paymentMetadata: z
      .string()
      .min(0)
      .max(512)
      .meta({
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      })
      .exactOptional(),
    payorPaymentId: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description: 'A reference identifier for the payor for the given payee payment',
        examples: ['123211321ABSD'],
      }),
    railsId: z
      .string()
      .meta({
        description: 'Indicates the 3rd party system involved in making this payment',
        examples: ['SVB'],
      }),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'Your identifier for the payee', examples: ['remoteId1234'] }),
    remoteSystemId: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
        examples: ['OB012'],
      })
      .exactOptional(),
    sourceAccountName: z
      .string()
      .meta({
        description: 'The identifier of the source account to debit the payment from',
        examples: ['Chase Bank Account'],
      }),
  })
  .meta({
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
  })

export type AcceptedPaymentV3 = z.infer<typeof AcceptedPaymentV3Schema>

export const MFATypeSchema = z
  .enum(['SMS', 'YUBIKEY', 'TOTP'])
  .nullable()
  .meta({ description: 'The type of the MFA device', examples: ['TOTP'] })

export type MFAType = z.infer<typeof MFATypeSchema>

export const MFADetailsSchema = z
  .object({
    mfa_type: MFATypeSchema.exactOptional(),
    verified: z
      .boolean()
      .meta({ description: 'true if the user has used the MFA device for login', examples: [true] })
      .exactOptional(),
  })
  .meta({ examples: [{ mfa_type: 'TOTP', verified: true }] })

export type MFADetails = z.infer<typeof MFADetailsSchema>

export const UserType2Schema = z
  .enum(['BACKOFFICE', 'PAYOR', 'PAYEE'])
  .meta({ examples: ['PAYOR'] })

export type UserType2 = z.infer<typeof UserType2Schema>

export const UserInfoSchema = z
  .object({
    mfa_details: MFADetailsSchema.exactOptional(),
    userType: UserType2Schema.exactOptional(),
    user_id: z
      .uuid()
      .meta({
        description: 'the id of the user',
        examples: ['39976ee5-dc4c-4b21-a966-a04fa71ef9e1'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        mfa_details: { mfa_type: 'TOTP', verified: true },
        userType: 'PAYOR',
        user_id: '39976ee5-dc4c-4b21-a966-a04fa71ef9e1',
      },
    ],
  })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AccessTokenResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'Bearer token used in headers to access secure endpoints\n',
        examples: ['9b58410b-e1b7-4f90-bebb-7e09c5427020'],
      })
      .exactOptional(),
    entityIds: z
      .array(z.string())
      .meta({
        description:
          'If the user is a payee then the payeeId<P>\nIf the user is a payor then the payorId\n',
        examples: [['ed89eaa0-4450-4916-a4ff-62a328d60bd6']],
      })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({ description: 'The lifetime in seconds of the access token', examples: [1800] })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description: 'can be used to obtain a new access token',
        examples: ['c3d0f771-0997-4814-84e3-09690208545a'],
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({
        description: 'the scope of the access token',
        examples: ['https://api.velopayments.com/scopes/auth/users'],
      })
      .exactOptional(),
    token_type: z
      .string()
      .default('bearer')
      .meta({ description: 'the type of the token', examples: ['bearer'] })
      .exactOptional(),
    user_info: UserInfoSchema.exactOptional(),
  })
  .meta({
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
  })

export type AccessTokenResponse = z.infer<typeof AccessTokenResponseSchema>

export const AccessTokenValidationRequestSchema = z
  .object({
    otp: z
      .string()
      .min(6)
      .max(64)
      .meta({
        description: 'an OTP either sent via sms or generated by a registered MFA device',
        examples: ['123456'],
      }),
  })
  .meta({ examples: [{ otp: '123456' }] })

export type AccessTokenValidationRequest = z.infer<typeof AccessTokenValidationRequestSchema>

export const AllocationTypeSchema = z
  .string()
  .meta({ description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL' })

export type AllocationType = z.infer<typeof AllocationTypeSchema>

export const AuthResponseSchema = z
  .object({
    access_token: z.string().meta({ examples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] }),
    entityIds: z.array(z.string()).exactOptional(),
    expires_in: z
      .number()
      .meta({ examples: [1799] })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ examples: ['IwOGYzYTlmM2YxOTQ5MGE3YmNmMDFkNTVk'] })
      .exactOptional(),
    scope: z
      .string()
      .meta({ examples: ['example_scope'] })
      .exactOptional(),
    token_type: z.string().meta({ examples: ['bearer'] }),
  })
  .meta({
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
  })

export type AuthResponse = z.infer<typeof AuthResponseSchema>

export const AutoTopUpConfigV2Schema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
        examples: [true],
      }),
    minBalance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
        examples: [10000],
      })
      .exactOptional(),
    targetBalance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
        examples: [300000],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ enabled: true, minBalance: 10000, targetBalance: 300000 }] })

export type AutoTopUpConfigV2 = z.infer<typeof AutoTopUpConfigV2Schema>

export const AutoTopUpConfigV3Schema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Is auto top-up enabled? automatically trigger funding to top-up the source account balance when the balance falls below the configured minimum level.',
        examples: [true],
      }),
    fundingAccountId: z
      .uuid()
      .meta({
        description:
          'Id of funding account from which to pull funds when auto top-up is triggered.  Note - if this is not set then auto top-up is effectively disabled.',
        examples: ['640ab1bd-8a6a-4603-a83a-1edbc3ed5689'],
      })
      .exactOptional(),
    minBalance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'When the payor balance falls below this level then auto top-up will be triggered. Note - This is in minor units.',
        examples: [10000],
      })
      .exactOptional(),
    targetBalance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'When the payor balance falls below the min balance then auto top-up will request funds bring the balance to this level. Note - this is in minor units.',
        examples: [300000],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        enabled: true,
        fundingAccountId: '640ab1bd-8a6a-4603-a83a-1edbc3ed5689',
        minBalance: 10000,
        targetBalance: 300000,
      },
    ],
  })

export type AutoTopUpConfigV3 = z.infer<typeof AutoTopUpConfigV3Schema>

export const CategorySchema = z
  .enum(['payment', 'payee', 'debit'])
  .meta({ description: 'The notification category.  One of "payment", "payee", "debit".' })

export type Category = z.infer<typeof CategorySchema>

export const ChallengeV3Schema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['challenge description'] }),
    value: z
      .string()
      .min(3)
      .max(20)
      .meta({ examples: ['challenge test'] }),
  })
  .meta({ examples: [{ description: 'challenge description', value: 'challenge test' }] })

export type ChallengeV3 = z.infer<typeof ChallengeV3Schema>

export const ChallengeV4Schema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['challenge description'] }),
    value: z
      .string()
      .min(3)
      .max(20)
      .meta({
        description: 'The value that the user will be asked to verify when they onboard',
        examples: ['11984567'],
      }),
  })
  .meta({
    description:
      '<p>Used to override the default challenge presented to the payee when they onboard</p>\n<p>Not used after the payee has onboarded</p>\n',
    examples: [{ description: 'challenge description', value: '11984567' }],
  })

export type ChallengeV4 = z.infer<typeof ChallengeV4Schema>

export const CompanyV3Schema = z
  .object({
    name: z
      .string()
      .min(3)
      .max(40)
      .meta({ examples: ['ABC Group Plc'] }),
    operatingName: z
      .string()
      .min(1)
      .max(100)
      .nullable()
      .meta({ examples: ['ABC Co'] })
      .exactOptional(),
    taxId: z
      .string()
      .min(6)
      .max(30)
      .nullable()
      .meta({
        description: 'Company Tax Id must be between 6 and 30 characters long',
        examples: ['123123123'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }] })

export type CompanyV3 = z.infer<typeof CompanyV3Schema>

export const CompanyV4Schema = z
  .object({
    name: z
      .string()
      .min(3)
      .max(40)
      .meta({ examples: ['ABC Group Plc'] }),
    operatingName: z
      .string()
      .min(1)
      .max(100)
      .nullable()
      .meta({ examples: ['ABC Co'] })
      .exactOptional(),
    taxId: z
      .string()
      .min(6)
      .max(30)
      .nullable()
      .meta({
        description: 'Company Tax Id must be between 6 and 30 characters long',
        examples: ['123123123'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co', taxId: '123123123' }] })

export type CompanyV4 = z.infer<typeof CompanyV4Schema>

export const CreateFundingAccountRequestV2Schema = z
  .object({
    accountName: z
      .string()
      .min(1)
      .max(22)
      .meta({ description: 'Required if type is either FBO or PRIVATE' })
      .exactOptional(),
    accountNumber: z
      .string()
      .min(4)
      .max(17)
      .meta({ description: 'Required if type is either FBO or PRIVATE' })
      .exactOptional(),
    currency: z
      .string()
      .length(3)
      .meta({
        description: 'ISO 4217 currency code, Required if type is either WUBS_DECOUPLED or PRIVATE',
        examples: ['USD'],
      })
      .exactOptional(),
    name: z.string().min(3).max(30),
    payorId: z.uuid(),
    routingNumber: z
      .string()
      .min(6)
      .max(9)
      .meta({ description: 'Required if type is either FBO or PRIVATE' })
      .exactOptional(),
    type: z.enum(['FBO', 'WUBS_DECOUPLED', 'PRIVATE']),
  })
  .meta({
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
  })

export type CreateFundingAccountRequestV2 = z.infer<typeof CreateFundingAccountRequestV2Schema>

export const CreateIndividualV3NameSchema = z
  .object({
    firstName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Bob'] }),
    lastName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Smith'] }),
    otherNames: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['H'] })
      .exactOptional(),
    title: z
      .string()
      .min(1)
      .max(10)
      .meta({ examples: ['Mr'] })
      .exactOptional(),
  })
  .meta({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }] })

export type CreateIndividualV3Name = z.infer<typeof CreateIndividualV3NameSchema>

export const CreateIndividualV3Schema = z
  .object({
    dateOfBirth: z.iso
      .date()
      .meta({
        description: 'Must not be date in future. Example - 1970-05-20',
        examples: ['1970-05-20'],
      }),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: z
      .string()
      .min(6)
      .max(30)
      .meta({ examples: ['SA211123K'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        dateOfBirth: '1970-05-20T00:00:00.000+0000',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
        nationalIdentification: 'SA211123K',
      },
    ],
  })

export type CreateIndividualV3 = z.infer<typeof CreateIndividualV3Schema>

export const CreateIndividualV4Schema = z
  .object({
    dateOfBirth: z.iso
      .date()
      .meta({
        description: 'Must not be date in future. Example - 1970-05-20',
        examples: ['1970-05-20'],
      }),
    name: CreateIndividualV3NameSchema,
    nationalIdentification: z
      .string()
      .min(6)
      .max(30)
      .meta({ examples: ['SA211123K'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        dateOfBirth: '1970-05-20T00:00:00.000+0000',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' },
        nationalIdentification: 'SA211123K',
      },
    ],
  })

export type CreateIndividualV4 = z.infer<typeof CreateIndividualV4Schema>

export const CreatePayeeAddressV3Schema = z
  .object({
    city: z
      .string()
      .min(2)
      .max(50)
      .meta({ examples: ['Key West'] }),
    country: z
      .string()
      .length(2)
      .meta({ description: '2 letter ISO 3166-1 country code', examples: ['US'] }),
    countyOrProvince: z
      .string()
      .min(2)
      .max(50)
      .nullable()
      .meta({ examples: ['FL'] })
      .exactOptional(),
    line1: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['500 Duval St'] }),
    line2: z.string().min(0).max(100).nullable().exactOptional(),
    line3: z.string().min(0).max(100).nullable().exactOptional(),
    line4: z.string().min(0).max(100).nullable().exactOptional(),
    zipOrPostcode: z
      .string()
      .min(2)
      .max(60)
      .nullable()
      .meta({ examples: ['33945'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreatePayeeAddressV3 = z.infer<typeof CreatePayeeAddressV3Schema>

export const CreatePayeeAddressV4Schema = z
  .object({
    city: z
      .string()
      .min(2)
      .max(50)
      .meta({ examples: ['Key West'] }),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    countyOrProvince: z
      .string()
      .min(2)
      .max(50)
      .nullable()
      .meta({ examples: ['FL'] })
      .exactOptional(),
    line1: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['500 Duval St'] }),
    line2: z.string().min(0).max(100).nullable().exactOptional(),
    line3: z.string().min(0).max(100).nullable().exactOptional(),
    line4: z.string().min(0).max(100).nullable().exactOptional(),
    zipOrPostcode: z
      .string()
      .min(2)
      .max(60)
      .nullable()
      .meta({ examples: ['33945'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreatePayeeAddressV4 = z.infer<typeof CreatePayeeAddressV4Schema>

export const CreatePaymentChannelV3Schema = z
  .object({
    accountName: z.string().meta({ examples: ['My account'] }),
    accountNumber: z
      .string()
      .min(6)
      .max(17)
      .meta({
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXXX5678'],
      })
      .exactOptional(),
    countryCode: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    iban: z
      .string()
      .regex(/^[A-Za-z0-9]+$/)
      .min(15)
      .max(34)
      .meta({
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
        examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
      })
      .exactOptional(),
    paymentChannelName: z
      .string()
      .meta({ examples: ['My Payment Channel'] })
      .exactOptional(),
    routingNumber: z
      .string()
      .length(9)
      .meta({
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXX6789'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreatePaymentChannelV3 = z.infer<typeof CreatePaymentChannelV3Schema>

export const PayableIssueV3Schema = z
  .object({
    code: z.string().meta({ examples: ['3'] }),
    message: z.string().meta({ examples: ['payee-disabled'] }),
  })
  .meta({
    description: 'payable issues for the payee and payor combination',
    examples: [{ code: '3', message: 'payee-disabled' }],
  })

export type PayableIssueV3 = z.infer<typeof PayableIssueV3Schema>

export const PayeePayorRefV3Schema = z
  .object({
    invitationStatus: z.string().exactOptional(),
    invitationStatusTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The timestamp when the invitation status is updated',
        examples: ['2019-01-20T09:00:00Z'],
      })
      .exactOptional(),
    payableIssues: z
      .array(PayableIssueV3Schema)
      .meta({
        description:
          'Indicates any conditions which prevent the payee from being payable for this payor',
      })
      .exactOptional(),
    payableStatus: z
      .boolean()
      .meta({ description: 'Indicates if the payee is payable for this payor' })
      .exactOptional(),
    paymentChannelId: z
      .uuid()
      .meta({ examples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'] })
      .exactOptional(),
    payorId: z
      .uuid()
      .meta({ examples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'] })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({ examples: ['uniqueIdForRemoteEntity'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeePayorRefV3 = z.infer<typeof PayeePayorRefV3Schema>

export const CreatePayeeV3Schema = z
  .object({
    address: CreatePayeeAddressV3Schema,
    challenge: ChallengeV3Schema.exactOptional(),
    company: CompanyV3Schema.exactOptional(),
    email: z
      .email()
      .min(3)
      .max(255)
      .meta({ examples: ['bob@example.com'] }),
    individual: CreateIndividualV3Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    paymentChannel: CreatePaymentChannelV3Schema.exactOptional(),
    payorRefs: z.array(PayeePayorRefV3Schema).nullable().meta({ readOnly: true }).exactOptional(),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['Remote ID'] }),
    type: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' }),
  })
  .meta({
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
  })

export type CreatePayeeV3 = z.infer<typeof CreatePayeeV3Schema>

export const CreatePaymentChannelV4Schema = z
  .object({
    accountName: z.string().meta({ examples: ['My account'] }),
    accountNumber: z
      .string()
      .min(6)
      .max(17)
      .meta({
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXXX5678'],
      })
      .exactOptional(),
    countryCode: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    iban: z
      .string()
      .regex(/^[A-Za-z0-9]+$/)
      .min(15)
      .max(34)
      .meta({
        description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
        examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
      })
      .exactOptional(),
    paymentChannelName: z
      .string()
      .meta({ examples: ['My Payment Channel'] })
      .exactOptional(),
    routingNumber: z
      .string()
      .length(9)
      .meta({
        description: 'Either routing number and account number or only iban must be set',
        examples: ['XXXXX6789'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreatePaymentChannelV4 = z.infer<typeof CreatePaymentChannelV4Schema>

export const PayeeTypeEnumSchema = z
  .enum(['Individual', 'Company'])
  .meta({ description: 'The type of the payee' })

export type PayeeTypeEnum = z.infer<typeof PayeeTypeEnumSchema>

export const CreatePayeeV4Schema = z
  .object({
    address: CreatePayeeAddressV4Schema,
    challenge: ChallengeV4Schema.exactOptional(),
    company: CompanyV4Schema.exactOptional(),
    email: z
      .email()
      .min(3)
      .max(255)
      .meta({ examples: ['bob@example.com'] }),
    individual: CreateIndividualV4Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    paymentChannel: CreatePaymentChannelV4Schema.exactOptional(),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['Remote ID'] }),
    type: PayeeTypeEnumSchema,
  })
  .meta({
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
  })

export type CreatePayeeV4 = z.infer<typeof CreatePayeeV4Schema>

export const CreatePayeesCSVRequestV3Schema = z.object({
  addressCity: z
    .string()
    .min(2)
    .max(50)
    .meta({ examples: ['Key West'] }),
  addressCountry: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .length(2)
    .meta({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
  addressCountyOrProvince: z
    .string()
    .min(1)
    .max(50)
    .meta({ examples: ['FL'] })
    .exactOptional(),
  addressLine1: z
    .string()
    .min(2)
    .max(100)
    .meta({ examples: ['500 Duval St'] }),
  addressLine2: z.string().min(0).max(100).exactOptional(),
  addressLine3: z.string().min(0).max(100).exactOptional(),
  addressLine4: z.string().min(0).max(100).exactOptional(),
  addressZipOrPostcode: z
    .string()
    .min(1)
    .max(60)
    .meta({ examples: ['33945'] }),
  challengeDescription: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['challenge description'] })
    .exactOptional(),
  challengeValue: z
    .string()
    .min(3)
    .max(20)
    .meta({ examples: ['challenge value'] })
    .exactOptional(),
  companyEIN: z
    .string()
    .min(6)
    .max(30)
    .meta({ examples: ['123456789'] })
    .exactOptional(),
  companyName: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['ABC Ltd'] })
    .exactOptional(),
  companyOperatingName: z
    .string()
    .min(1)
    .max(100)
    .meta({ examples: ['ABC'] })
    .exactOptional(),
  email: z
    .email()
    .min(3)
    .max(255)
    .meta({ examples: ['bob@example.com'] }),
  individualDateOfBirth: z.iso
    .date()
    .meta({
      description: 'Must not be date in future. Example - 1970-05-20',
      examples: ['1985-01-01'],
    })
    .exactOptional(),
  individualFirstName: z.string().min(1).max(40).exactOptional(),
  individualLastName: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['Smith'] })
    .exactOptional(),
  individualNationalIdentification: z
    .string()
    .min(6)
    .max(30)
    .meta({ examples: ['AB123456C'] })
    .exactOptional(),
  individualOtherNames: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['Bob'] })
    .exactOptional(),
  individualTitle: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['Mr'] })
    .exactOptional(),
  payeeLanguage: z
    .string()
    .meta({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      examples: ['en-US'],
    })
    .exactOptional(),
  paymentChannelAccountName: z
    .string()
    .meta({ examples: ['My Account'] })
    .exactOptional(),
  paymentChannelAccountNumber: z
    .string()
    .min(6)
    .max(17)
    .meta({
      description: 'Either routing number and account number or only iban must be set',
      examples: ['XXXXXX5678'],
    })
    .exactOptional(),
  paymentChannelCountryCode: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .length(2)
    .meta({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    })
    .exactOptional(),
  paymentChannelCurrency: z
    .string()
    .length(3)
    .meta({ examples: ['USD'] })
    .exactOptional(),
  paymentChannelIban: z
    .string()
    .regex(/^[A-Za-z0-9]+$/)
    .min(15)
    .max(34)
    .meta({
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
    })
    .exactOptional(),
  paymentChannelRoutingNumber: z
    .string()
    .length(9)
    .meta({
      description: 'Either routing number and account number or only iban must be set',
      examples: ['XXXXX6789'],
    })
    .exactOptional(),
  remoteId: z
    .string()
    .min(1)
    .max(100)
    .meta({ examples: ['remoteId123'] }),
  type: PayeeTypeEnumSchema,
})

export type CreatePayeesCSVRequestV3 = z.infer<typeof CreatePayeesCSVRequestV3Schema>

export const CreatePayeesCSVRequestV4Schema = z.object({
  addressCity: z
    .string()
    .min(2)
    .max(50)
    .meta({ examples: ['Key West'] }),
  addressCountry: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .length(2)
    .meta({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    }),
  addressCountyOrProvince: z
    .string()
    .min(1)
    .max(50)
    .meta({ examples: ['FL'] })
    .exactOptional(),
  addressLine1: z
    .string()
    .min(2)
    .max(100)
    .meta({ examples: ['500 Duval St'] }),
  addressLine2: z.string().min(0).max(100).exactOptional(),
  addressLine3: z.string().min(0).max(100).exactOptional(),
  addressLine4: z.string().min(0).max(100).exactOptional(),
  addressZipOrPostcode: z
    .string()
    .min(1)
    .max(60)
    .meta({ examples: ['33945'] }),
  challengeDescription: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['challenge description'] })
    .exactOptional(),
  challengeValue: z
    .string()
    .min(3)
    .max(20)
    .meta({ examples: ['challenge value'] })
    .exactOptional(),
  companyEIN: z
    .string()
    .min(6)
    .max(30)
    .meta({ examples: ['123456789'] })
    .exactOptional(),
  companyName: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['ABC Ltd'] })
    .exactOptional(),
  companyOperatingName: z
    .string()
    .min(1)
    .max(100)
    .meta({ examples: ['ABC'] })
    .exactOptional(),
  email: z
    .email()
    .min(3)
    .max(255)
    .meta({ examples: ['bob@example.com'] }),
  individualDateOfBirth: z.iso
    .date()
    .meta({
      description: 'Must not be date in future. Example - 1970-05-20',
      examples: ['1985-01-01'],
    })
    .exactOptional(),
  individualFirstName: z.string().min(1).max(40).exactOptional(),
  individualLastName: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['Smith'] })
    .exactOptional(),
  individualNationalIdentification: z
    .string()
    .min(6)
    .max(30)
    .meta({ examples: ['AB123456C'] })
    .exactOptional(),
  individualOtherNames: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['Bob'] })
    .exactOptional(),
  individualTitle: z
    .string()
    .min(1)
    .max(40)
    .meta({ examples: ['Mr'] })
    .exactOptional(),
  payeeLanguage: z
    .string()
    .meta({
      description:
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      examples: ['en-US'],
    })
    .exactOptional(),
  paymentChannelAccountName: z
    .string()
    .meta({ examples: ['My Account'] })
    .exactOptional(),
  paymentChannelAccountNumber: z
    .string()
    .min(6)
    .max(17)
    .meta({
      description: 'Either routing number and account number or only iban must be set',
      examples: ['XXXXXX5678'],
    })
    .exactOptional(),
  paymentChannelCountryCode: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .length(2)
    .meta({
      description:
        'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
      examples: ['US'],
    })
    .exactOptional(),
  paymentChannelCurrency: z
    .string()
    .length(3)
    .meta({ examples: ['USD'] })
    .exactOptional(),
  paymentChannelIban: z
    .string()
    .regex(/^[A-Za-z0-9]+$/)
    .min(15)
    .max(34)
    .meta({
      description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
      examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
    })
    .exactOptional(),
  paymentChannelRoutingNumber: z
    .string()
    .length(9)
    .meta({
      description: 'Either routing number and account number or only iban must be set',
      examples: ['XXXXX6789'],
    })
    .exactOptional(),
  remoteId: z
    .string()
    .min(1)
    .max(100)
    .meta({ examples: ['remoteId123'] }),
  type: PayeeTypeEnumSchema,
})

export type CreatePayeesCSVRequestV4 = z.infer<typeof CreatePayeesCSVRequestV4Schema>

export const CreatePayeesCSVResponseV3RejectedCsvRowsSchema = z
  .object({
    lineNumber: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['rejected message 1'] })
      .exactOptional(),
    rejectedContent: z
      .string()
      .meta({ examples: ['unable,to,process,csv,line'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        lineNumber: 3,
        message: 'rejected message 1',
        rejectedContent: 'unable,to,process,csv,line',
      },
    ],
  })

export type CreatePayeesCSVResponseV3RejectedCsvRows = z.infer<
  typeof CreatePayeesCSVResponseV3RejectedCsvRowsSchema
>

export const CreatePayeesCSVResponseV3Schema = z
  .object({
    batchId: z
      .uuid()
      .meta({ examples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'] })
      .exactOptional(),
    rejectedCsvRows: z.array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema).exactOptional(),
  })
  .meta({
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
  })

export type CreatePayeesCSVResponseV3 = z.infer<typeof CreatePayeesCSVResponseV3Schema>

export const CreatePayeesCSVResponseV4Schema = z
  .object({
    batchId: z
      .uuid()
      .meta({ examples: ['cb6ff8c6-85e9-45a6-b7d9-d05305db67f3'] })
      .exactOptional(),
    rejectedCsvRows: z.array(CreatePayeesCSVResponseV3RejectedCsvRowsSchema).exactOptional(),
  })
  .meta({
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
  })

export type CreatePayeesCSVResponseV4 = z.infer<typeof CreatePayeesCSVResponseV4Schema>

export const CreatePayeesRequestV3Schema = z
  .object({
    payees: z.array(CreatePayeeV3Schema),
    payorId: z.string().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
  })
  .meta({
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
  })

export type CreatePayeesRequestV3 = z.infer<typeof CreatePayeesRequestV3Schema>

export const CreatePayeesRequestV4Schema = z
  .object({
    payees: z.array(CreatePayeeV4Schema),
    payorId: z.string().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
  })
  .meta({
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
  })

export type CreatePayeesRequestV4 = z.infer<typeof CreatePayeesRequestV4Schema>

export const CreatePayorLinkRequestSchema = z
  .object({ fromPayorId: z.uuid(), linkType: z.literal('PARENT_OF'), toPayorId: z.uuid() })
  .meta({
    examples: [
      {
        fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkType: 'PARENT_OF',
        toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type CreatePayorLinkRequest = z.infer<typeof CreatePayorLinkRequestSchema>

export const PaymentInstructionV3Schema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .meta({
        description:
          '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
        examples: [1299],
      }),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    paymentMemo: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['my memo'],
      })
      .exactOptional(),
    paymentMetadata: z
      .string()
      .min(0)
      .max(512)
      .meta({
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      })
      .exactOptional(),
    payorPaymentId: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description: 'A reference identifier for the payor for the given payee payment',
        examples: ['123211321ABSD'],
      })
      .exactOptional(),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'Your identifier for the payee', examples: ['remoteId1234'] }),
    remoteSystemId: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description:
          '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
      })
      .exactOptional(),
    sourceAccountName: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Must match a valid source account name belonging to the payor',
        examples: ['MyAccountName'],
      }),
    transmissionType: z
      .enum(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT'])
      .meta({
        description: 'Optionally choose a specific transmission method for the payment',
        examples: ['ACH'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PaymentInstructionV3 = z.infer<typeof PaymentInstructionV3Schema>

export const CreatePayoutRequestV3Schema = z
  .object({
    payments: z.array(PaymentInstructionV3Schema).min(1).max(2000),
    payoutFromPayorId: z
      .uuid()
      .meta({
        description:
          '<p>The id of the payor whose source account(s) will be debited</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
        examples: ['c4261044-13df-4a6c-b1d4-fa8be2b46f5a'],
      })
      .exactOptional(),
    payoutMemo: z
      .string()
      .max(40)
      .meta({
        description:
          '<p>Text applied to all payment memos unless specified explicitly on a payment</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['Monthly Payment'],
      })
      .exactOptional(),
    payoutToPayorId: z
      .uuid()
      .meta({
        description:
          '<p>The id of the payor whose payees will be paid</p>\n<p>payoutFromPayorId and payoutToPayorId must be both supplied or both omitted</p>\n',
        examples: ['9afc6b39-de12-466a-a9ca-07c7a23b312d'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreatePayoutRequestV3 = z.infer<typeof CreatePayoutRequestV3Schema>

export const CreateWebhookRequestSchema = z
  .object({
    authorizationHeader: z
      .string()
      .regex(/.*/)
      .min(4)
      .max(1000)
      .meta({ description: 'the authorization header to include with the notification.' })
      .exactOptional(),
    categories: z
      .array(CategorySchema)
      .meta({ description: 'the categories to enable.' })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'whether the webhook is enabled.' }),
    payorId: z.uuid(),
    webhookUrl: z.string().min(6).max(2000).meta({ description: 'the webhook URL to use.' }),
  })
  .meta({
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookUrl: 'webhookUrl',
      },
    ],
  })

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const SourceEventSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO8601 timestamp indicating when the source event was created',
        examples: ['2020-06-18T15:09:42Z'],
      }),
    eventId: z
      .uuid()
      .meta({
        description: 'UUID id of the source event in the Velo platform',
        examples: ['270ab907-27ec-4b83-8028-0ff432bbdec4'],
      }),
    sourceType: z
      .string()
      .meta({
        description:
          'OA3 Schema type name for the source info which is used as the discriminator value to ensure that data binding works correctly',
        examples: ['payment_status_changed'],
      }),
  })
  .meta({ description: 'Base type for each source event payload' })

export type SourceEvent = z.infer<typeof SourceEventSchema>

export const DebitEventAllOfSchema = z.object({
  debitTransactionId: z
    .uuid()
    .meta({
      description: 'ID of this debit transaction within the Velo platform',
      examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
    }),
})

export type DebitEventAllOf = z.infer<typeof DebitEventAllOfSchema>

export const DebitEventSchema = z
  .intersection(SourceEventSchema, DebitEventAllOfSchema)
  .meta({ description: 'Base type for all Debit Events' })

export type DebitEvent = z.infer<typeof DebitEventSchema>

export const DebitStatusChangedAllOfSchema = z.object({
  status: z
    .string()
    .meta({
      description:
        'The new status of the debit. One of "PENDING" "PROCESSING" "REJECTED" "RELEASED"',
      examples: ['PENDING'],
    }),
})

export type DebitStatusChangedAllOf = z.infer<typeof DebitStatusChangedAllOfSchema>

export const DebitStatusChangedSchema = z
  .intersection(DebitEventSchema, DebitStatusChangedAllOfSchema)
  .meta({ description: 'Base type for all debit status changed events' })

export type DebitStatusChanged = z.infer<typeof DebitStatusChangedSchema>

export const ErrorDataSchema = z.object({
  content: z
    .object({})
    .meta({ description: 'Object containing typed error data specific to the API' })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the error data content',
      examples: ['The rejected CSV rows'],
    })
    .exactOptional(),
})

export type ErrorData = z.infer<typeof ErrorDataSchema>

export const LocalisationDetailsSchema = z.object({
  parameters: z
    .record(z.string(), z.string())
    .meta({
      description:
        'name to value map containing any named parameters that appear in the message template',
      examples: [{ max: '10', min: '0' }],
    })
    .exactOptional(),
  template: z
    .string()
    .meta({
      description: 'the English language message template used to construct the error message',
      examples: ['size must be between {min} and {max}'],
    })
    .exactOptional(),
})

export type LocalisationDetails = z.infer<typeof LocalisationDetailsSchema>

export const ErrorSchema = z.object({
  errorCode: z
    .string()
    .meta({
      description:
        'Unique numeric code that can be used for switching client behavior or to drive translated or customised error messages',
      examples: ['20110003'],
    })
    .exactOptional(),
  errorData: ErrorDataSchema.exactOptional(),
  errorMessage: z
    .string()
    .meta({
      description: 'English language message indicating the nature of the error',
      examples: ['size must be between 0 and 10'],
    })
    .exactOptional(),
  localisationDetails: LocalisationDetailsSchema.exactOptional(),
  location: z
    .string()
    .meta({ description: 'the property or object that caused the error', examples: ['firstName'] })
    .exactOptional(),
  locationType: z
    .enum(['requestBody', 'queryParam', 'requestParam', 'header', 'pathParam'])
    .meta({
      description: 'the location type in the request that was the cause of the error\n',
      examples: ['requestBody'],
      deprecated: true,
    })
    .exactOptional(),
  reasonCode: z
    .string()
    .meta({
      description:
        'a camel-cased string that can be used by clients to localise client error messages (deprecated)',
      examples: ['validationError'],
      deprecated: true,
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z
  .object({
    correlationId: z
      .uuid()
      .meta({
        description: 'a unique identifier to track a request or related sequence of requests',
        examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
      })
      .exactOptional(),
    errors: z.array(ErrorSchema).min(1).meta({ description: 'one or more errors' }).exactOptional(),
    httpStatusCode: z
      .int()
      .meta({
        description:
          'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
        examples: [400],
      })
      .exactOptional(),
  })
  .meta({ description: 'Error response returned by all error conditions in Velo Services' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const FailedPayeeV3Schema = z
  .object({
    address: CreatePayeeAddressV3Schema.exactOptional(),
    challenge: ChallengeV3Schema.exactOptional(),
    company: CompanyV3Schema.exactOptional(),
    email: z
      .email()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    individual: CreateIndividualV3Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    paymentChannel: CreatePaymentChannelV3Schema.exactOptional(),
    payorRefs: z.array(PayeePayorRefV3Schema).nullable().meta({ readOnly: true }).exactOptional(),
    remoteId: z
      .string()
      .meta({ examples: ['Remote ID'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })
      .exactOptional(),
  })
  .meta({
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
  })

export type FailedPayeeV3 = z.infer<typeof FailedPayeeV3Schema>

export const PayableIssueV4Schema = z
  .object({
    code: z.string().meta({ examples: ['3'] }),
    message: z.string().meta({ examples: ['payee-disabled'] }),
  })
  .meta({
    description: 'payable issues for the payee and payor combination',
    examples: [{ code: '3', message: 'payee-disabled' }],
  })

export type PayableIssueV4 = z.infer<typeof PayableIssueV4Schema>

export const PayeePayorRefV4Schema = z
  .object({
    invitationStatus: z.string().exactOptional(),
    invitationStatusTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The timestamp when the invitation status is updated',
        examples: ['2019-01-20T09:00:00Z'],
      })
      .exactOptional(),
    payableIssues: z
      .array(PayableIssueV4Schema)
      .meta({
        description:
          'Indicates any conditions which prevent the payee from being payable for this payor',
      })
      .exactOptional(),
    payableStatus: z
      .boolean()
      .meta({ description: 'Indicates if the payee is payable for this payor' })
      .exactOptional(),
    paymentChannelId: z
      .uuid()
      .meta({ examples: ['70faaff7-2c32-4b44-b27f-f0b6c484e6f3'] })
      .exactOptional(),
    payorId: z
      .uuid()
      .meta({ examples: ['ba08877f-9d96-41e4-9c26-44a872d856ae'] })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({ examples: ['uniqueIdForRemoteEntity'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeePayorRefV4 = z.infer<typeof PayeePayorRefV4Schema>

export const FailedPayeeV4Schema = z
  .object({
    address: CreatePayeeAddressV4Schema.exactOptional(),
    challenge: ChallengeV4Schema.exactOptional(),
    company: CompanyV4Schema.exactOptional(),
    email: z
      .email()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    individual: CreateIndividualV4Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    paymentChannel: CreatePaymentChannelV4Schema.exactOptional(),
    payorRefs: z.array(PayeePayorRefV4Schema).nullable().meta({ readOnly: true }).exactOptional(),
    remoteId: z
      .string()
      .meta({ examples: ['Remote ID'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })
      .exactOptional(),
  })
  .meta({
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
  })

export type FailedPayeeV4 = z.infer<typeof FailedPayeeV4Schema>

export const FailedSubmissionV3Schema = z
  .object({
    failedSubmission: FailedPayeeV3Schema.exactOptional(),
    failureMessage: z
      .string()
      .meta({ examples: ['failure reason'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type FailedSubmissionV3 = z.infer<typeof FailedSubmissionV3Schema>

export const FailedSubmissionV4Schema = z
  .object({
    failedSubmission: FailedPayeeV4Schema.exactOptional(),
    failureMessage: z
      .string()
      .meta({ examples: ['failure reason'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type FailedSubmissionV4 = z.infer<typeof FailedSubmissionV4Schema>

export const FundingAccountResponseV2Schema = z
  .object({
    accountName: z
      .string()
      .meta({ description: 'name on the bank account', examples: ['Payor Corp'] })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({ description: 'bank account number', examples: ['7001001234'] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'A flag for whether the funding account has been archived.  Only present in the response if true.',
      })
      .exactOptional(),
    country: z
      .string()
      .length(2)
      .meta({ description: 'ISO 3166-1 2 letter country code (upper case)', examples: ['US'] })
      .exactOptional(),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Funding Account Id' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'name of funding account', examples: ['My Funding Account'] })
      .exactOptional(),
    payorId: z.uuid().exactOptional(),
    routingNumber: z
      .string()
      .meta({ description: 'bank account routing number', examples: [12345678] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
        examples: ['FBO'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type FundingAccountResponseV2 = z.infer<typeof FundingAccountResponseV2Schema>

export const FundingAccountTypeSchema = z
  .string()
  .meta({
    description: 'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
    examples: ['FBO'],
  })

export type FundingAccountType = z.infer<typeof FundingAccountTypeSchema>

export const FundingAccountTypeV2Schema = z
  .string()
  .meta({
    description: 'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
    examples: ['FBO'],
  })

export type FundingAccountTypeV2 = z.infer<typeof FundingAccountTypeV2Schema>

export const FundingEventSchema = z
  .object({
    eventDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    eventId: z.uuid().exactOptional(),
    fundingEventType: z
      .string()
      .meta({
        description:
          'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
      })
      .exactOptional(),
    principal: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        eventDateTime: '2000-01-23T04:56:07.000+00:00',
        eventId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        fundingEventType: 'fundingEventType',
        principal: 'principal',
      },
    ],
  })

export type FundingEvent = z.infer<typeof FundingEventSchema>

export const FundingAuditSchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'The amount funded', examples: [120000] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency of the funding', examples: ['USD'] })
      .exactOptional(),
    dateTime: z.iso.datetime({ offset: true }).exactOptional(),
    events: z.array(FundingEventSchema).exactOptional(),
    fundingAccountName: z.string().exactOptional(),
    fundingType: z
      .string()
      .meta({
        description:
          'Funding type. One of the following values: ACH, WIRE, EMBEDDED, BANK_TRANSFER',
      })
      .exactOptional(),
    sourceAccountName: z.string().exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of the funding. One of the following values: PENDING, FAILED, CREDIT, DEBIT',
      })
      .exactOptional(),
    topupType: z
      .string()
      .meta({ description: 'Type of top up. One of the following values: AUTOMATIC, MANUAL' })
      .exactOptional(),
  })
  .meta({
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
  })

export type FundingAudit = z.infer<typeof FundingAuditSchema>

export const FundingEventTypeSchema = z
  .string()
  .meta({
    description:
      'Funding event type. One of the following values: PAYOR_FUNDING_DETECTED, PAYOR_FUNDING_REQUESTED, PAYOR_FUNDING_RETURN_RECEIVED, FUNDING_RETURN_DETECTED, PAYOR_FUNDING_REQUEST_SUBMITTED, PAYOR_FUNDING_ENTRY_DETAIL_RECEIVED, FUNDING_DEALLOCATED',
  })

export type FundingEventType = z.infer<typeof FundingEventTypeSchema>

export const FundingPayorStatusAuditResponseSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      })
      .exactOptional(),
    fundingId: z.uuid().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        amount: 2,
        currency: 'USD',
        fundingId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        status: 'status',
      },
    ],
  })

export type FundingPayorStatusAuditResponse = z.infer<typeof FundingPayorStatusAuditResponseSchema>

export const FundingRequestV2Schema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9999999999n))
      .meta({ description: 'Amount to fund, decimal implied' }),
  })
  .meta({ examples: [{ amount: 800828191 }] })

export type FundingRequestV2 = z.infer<typeof FundingRequestV2Schema>

export const FundingRequestV3Schema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9999999999n))
      .meta({ description: 'Amount to fund in minor units' }),
    fundingAccountId: z.uuid().meta({ description: 'The funding account id' }),
  })
  .meta({
    examples: [{ amount: 800828191, fundingAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  })

export type FundingRequestV3 = z.infer<typeof FundingRequestV3Schema>

export const FundingResponseSchema = z
  .object({
    allocationDate: z.iso.datetime({ offset: true }),
    allocationType: z
      .string()
      .meta({
        description: 'Funding Allocation Type. One of the following values: AUTOMATIC, MANUAL',
      })
      .exactOptional(),
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    detectedFundingRef: z.string().exactOptional(),
    fundingAccountType: z
      .string()
      .meta({
        description:
          'Funding Account Type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
        examples: ['FBO'],
      }),
    fundingId: z.uuid(),
    hiddenDate: z.iso.datetime({ offset: true }).exactOptional(),
    payorId: z.uuid(),
    physicalAccountName: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    sourceAccountId: z.uuid().exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
        examples: ['ALLOCATED'],
      }),
    text: z.string().exactOptional(),
  })
  .meta({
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
  })

export type FundingResponse = z.infer<typeof FundingResponseSchema>

export const FundingStatusSchema = z
  .string()
  .meta({
    description:
      'Current status of the funding. One of the follwing values: PENDING, UNALLOCATED, ALLOCATED, HIDDEN, RETURNED, RETURNING, BULK_RETURN, OTHER',
    examples: ['ALLOCATED'],
  })

export type FundingStatus = z.infer<typeof FundingStatusSchema>

export const FxSummarySchema = z
  .object({
    creationDateTime: z.iso.datetime({ offset: true }),
    fundingStatus: z
      .string()
      .meta({
        description:
          'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
      }),
    invertedRate: z.number().meta({ examples: [123.23] }),
    paymentCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
    quoteId: z.uuid(),
    rate: z.number().meta({ examples: [123.23] }),
    sourceCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
      }),
    totalCost: z.int(),
    totalPaymentAmount: z.int().meta({ examples: [34235] }),
  })
  .meta({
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
  })

export type FxSummary = z.infer<typeof FxSummarySchema>

export const FxSummaryV3Schema = z
  .object({
    creationDateTime: z.iso.datetime({ offset: true }),
    fundingStatus: z
      .string()
      .meta({
        description:
          'Current status of the funding. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
      }),
    invertedRate: z.float32().meta({ examples: [1.12] }),
    paymentCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
    quoteId: z.uuid(),
    rate: z.float32().meta({ examples: [1.12] }),
    sourceCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the FX Summary. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED',
      }),
    totalCost: z.int().meta({ examples: [1234] }),
    totalPaymentAmount: z.int().meta({ examples: [1234] }),
  })
  .meta({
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
  })

export type FxSummaryV3 = z.infer<typeof FxSummaryV3Schema>

export const GetFundingsResponseLinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: [
          'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
        ],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v1/paymentaudit/fundings?payorId=2a5d8af2-a1ed-4d7f-b9a7-ebe4b333be5a&page=1&pageSize=10',
        rel: 'first',
      },
    ],
  })

export type GetFundingsResponseLinks = z.infer<typeof GetFundingsResponseLinksSchema>

export const PagedUserResponsePageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [33] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 33, totalPages: 2 }],
  })

export type PagedUserResponsePage = z.infer<typeof PagedUserResponsePageSchema>

export const GetFundingsResponseSchema = z
  .object({
    content: z.array(FundingAuditSchema).exactOptional(),
    links: z.array(GetFundingsResponseLinksSchema).exactOptional(),
    page: PagedUserResponsePageSchema.exactOptional(),
  })
  .meta({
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
  })

export type GetFundingsResponse = z.infer<typeof GetFundingsResponseSchema>

export const GetPayeeListResponseCompanyV3Schema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['ABC Group Plc'] })
      .exactOptional(),
    operatingName: z
      .string()
      .min(1)
      .max(100)
      .nullable()
      .meta({ examples: ['ABC Co'] })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }] })

export type GetPayeeListResponseCompanyV3 = z.infer<typeof GetPayeeListResponseCompanyV3Schema>

export const GetPayeeListResponseCompanyV4Schema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['ABC Group Plc'] })
      .exactOptional(),
    operatingName: z
      .string()
      .min(1)
      .max(100)
      .nullable()
      .meta({ examples: ['ABC Co'] })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'ABC Group Plc', operatingName: 'ABC Co' }] })

export type GetPayeeListResponseCompanyV4 = z.infer<typeof GetPayeeListResponseCompanyV4Schema>

export const NameV3Schema = z
  .object({
    firstName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Bob'] })
      .exactOptional(),
    lastName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Smith'] })
      .exactOptional(),
    otherNames: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['H'] })
      .exactOptional(),
    title: z
      .string()
      .min(1)
      .max(10)
      .meta({ examples: ['Mr'] })
      .exactOptional(),
  })
  .meta({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }] })

export type NameV3 = z.infer<typeof NameV3Schema>

export const GetPayeeListResponseIndividualV3Schema = z
  .object({ name: NameV3Schema.exactOptional() })
  .meta({
    examples: [{ name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } }],
  })

export type GetPayeeListResponseIndividualV3 = z.infer<
  typeof GetPayeeListResponseIndividualV3Schema
>

export const NameV4Schema = z
  .object({
    firstName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Bob'] })
      .exactOptional(),
    lastName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Smith'] })
      .exactOptional(),
    otherNames: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['H'] })
      .exactOptional(),
    title: z
      .string()
      .min(1)
      .max(10)
      .meta({ examples: ['Mr'] })
      .exactOptional(),
  })
  .meta({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' }] })

export type NameV4 = z.infer<typeof NameV4Schema>

export const GetPayeeListResponseIndividualV4Schema = z
  .object({ name: NameV4Schema.exactOptional() })
  .meta({
    examples: [{ name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'H', title: 'Mr' } }],
  })

export type GetPayeeListResponseIndividualV4 = z.infer<
  typeof GetPayeeListResponseIndividualV4Schema
>

export const GetPayeeListResponseV3Schema = z
  .object({
    company: GetPayeeListResponseCompanyV3Schema.exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    disabledComment: z
      .string()
      .meta({ examples: ['reason for disabled'] })
      .exactOptional(),
    disabledUpdatedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['ABC'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    individual: GetPayeeListResponseIndividualV3Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    onboardedStatus: z
      .string()
      .meta({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    payeeType: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })
      .exactOptional(),
    payorRefs: z.array(PayeePayorRefV3Schema).nullable().meta({ readOnly: true }).exactOptional(),
    watchlistOverrideComment: z
      .string()
      .nullable()
      .meta({ examples: ['Example reason for the watchlist status being overridden'] })
      .exactOptional(),
    watchlistStatus: z
      .string()
      .meta({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      })
      .exactOptional(),
    watchlistStatusUpdatedTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type GetPayeeListResponseV3 = z.infer<typeof GetPayeeListResponseV3Schema>

export const GetPayeeListResponseV4Schema = z
  .object({
    company: GetPayeeListResponseCompanyV4Schema.exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    disabledComment: z
      .string()
      .meta({ examples: ['reason for disabled'] })
      .exactOptional(),
    disabledUpdatedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['ABC'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    individual: GetPayeeListResponseIndividualV4Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    onboardedStatus: z
      .string()
      .meta({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    payeeType: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })
      .exactOptional(),
    payorRefs: z.array(PayeePayorRefV4Schema).nullable().meta({ readOnly: true }).exactOptional(),
    watchlistOverrideComment: z
      .string()
      .nullable()
      .meta({ examples: ['Example reason for the watchlist status being overridden'] })
      .exactOptional(),
    watchlistStatus: z
      .string()
      .meta({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      })
      .exactOptional(),
    watchlistStatusUpdatedTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type GetPayeeListResponseV4 = z.infer<typeof GetPayeeListResponseV4Schema>

export const PaymentEventResponseV3Schema = z
  .object({
    accountName: z
      .string()
      .meta({ examples: ['My account'] })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({ description: 'The account number attached to the event.', examples: ['123123123'] })
      .exactOptional(),
    eventDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the event occurred.' }),
    eventId: z.uuid().meta({ description: 'The id of the event.' }),
    eventType: z
      .string()
      .meta({
        description:
          'The type of the event. One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN',
      }),
    iban: z
      .string()
      .meta({ examples: ['DE89 3704 0044 0532 0130 00'] })
      .exactOptional(),
    paymentAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The destination amount exposed by the event.', examples: [1299] })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
    principal: z
      .string()
      .meta({ examples: ['Prinicple example'] })
      .exactOptional(),
    routingNumber: z
      .string()
      .meta({ description: 'The routing number attached to the event.', examples: ['123123123'] })
      .exactOptional(),
    sourceAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The source amount exposed by the event.', examples: [1299] })
      .exactOptional(),
    sourceCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
  })
  .meta({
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
  })

export type PaymentEventResponseV3 = z.infer<typeof PaymentEventResponseV3Schema>

export const PaymentResponseV3Schema = z
  .object({
    accountName: z
      .string()
      .meta({ examples: ['My Account Name'] })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({
        description: 'The account number for the account which will receive the payment.',
        examples: ['123123232323'],
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'The country code of the payment channel.', examples: ['US'] })
      .exactOptional(),
    events: z.array(PaymentEventResponseV3Schema),
    filenameReference: z
      .string()
      .meta({
        description: 'ACH file payment was submitted in, if applicable',
        examples: ['file ref'],
      })
      .exactOptional(),
    fundingStatus: z
      .string()
      .meta({
        description:
          'The funding status of the payment. One of the following values: [FUNDED, INSTRUCTED, UNFUNDED',
      }),
    iban: z
      .string()
      .meta({ description: 'The iban for the payment.', examples: ['DE89 3704 0044 0532 0130 00'] })
      .exactOptional(),
    individualIdentificationNumber: z
      .string()
      .meta({
        description:
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
        examples: ['1231231adf'],
      })
      .exactOptional(),
    invertedRate: z
      .float32()
      .meta({
        description:
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      })
      .exactOptional(),
    payeeId: z.uuid().meta({ description: 'The id of the paymeee' }),
    paymentAmount: z.int().meta({ description: 'The amount which the payee will receive' }),
    paymentChannelId: z
      .string()
      .meta({ examples: ['123asdf'] })
      .exactOptional(),
    paymentChannelName: z
      .string()
      .meta({ examples: ['My Payment Channel'] })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
    paymentId: z.uuid().meta({ description: 'The id of the payment' }),
    paymentMemo: z
      .string()
      .meta({ description: 'The payment memo set by the payor', examples: ['Payment memo'] })
      .exactOptional(),
    paymentScheme: z.string().exactOptional(),
    payorId: z.uuid().meta({ description: 'The id of the payor' }),
    payorName: z.string().meta({ description: 'The name of the payor' }).exactOptional(),
    payorPaymentId: z
      .string()
      .meta({ examples: ['123123asdf'] })
      .exactOptional(),
    quoteId: z.uuid().meta({ description: 'The quote Id used for the FX' }),
    railsBatchId: z.string().exactOptional(),
    railsId: z
      .string()
      .default('RAILS ID UNAVAILABLE')
      .meta({
        description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
        examples: ['asdf123'],
      }),
    railsPaymentId: z.string().exactOptional(),
    rate: z
      .float32()
      .meta({
        description:
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      })
      .exactOptional(),
    rejectionReason: z.string().exactOptional(),
    remoteId: z
      .string()
      .meta({
        description:
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
        examples: ['aasdf123'],
      })
      .exactOptional(),
    returnCost: z
      .int()
      .meta({ description: 'The return cost if a returned payment.', examples: [1232] })
      .exactOptional(),
    returnReason: z
      .string()
      .meta({ examples: ['Some Reason Value'] })
      .exactOptional(),
    routingNumber: z
      .string()
      .meta({ description: 'The routing number for the payment.', examples: ['123123123123'] })
      .exactOptional(),
    sourceAccountId: z
      .uuid()
      .meta({ description: 'The id of the source account from which the payment was taken' }),
    sourceAccountName: z
      .string()
      .meta({
        description: 'The name of the source account from which the payment was taken',
        examples: ['My Account'],
      })
      .exactOptional(),
    sourceAmount: z
      .int()
      .meta({
        description: 'The source amount for the payment (amount debited to make the payment)',
        examples: [12345],
      })
      .exactOptional(),
    sourceCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, FAILED, WITHDRAWN',
      }),
    submittedDateTime: z.iso.datetime({ offset: true }),
    traceNumber: z
      .string()
      .meta({
        description: 'Trace Number assigned to the payment in the ACH file, if applicable',
        examples: ['abodu123'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PaymentResponseV3 = z.infer<typeof PaymentResponseV3Schema>

export const GetPayoutsResponseV3LinksSchema = z
  .object({
    href: z
      .string()
      .meta({ examples: ['https://example.com'] })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({ examples: [{ href: 'https://example.com', rel: 'first' }] })

export type GetPayoutsResponseV3Links = z.infer<typeof GetPayoutsResponseV3LinksSchema>

export const GetPaymentsForPayoutResponseV3PageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 10 }],
  })

export type GetPaymentsForPayoutResponseV3Page = z.infer<
  typeof GetPaymentsForPayoutResponseV3PageSchema
>

export const GetPaymentsForPayoutResponseV3SummarySchema = z
  .object({
    confirmedPayments: z
      .int()
      .meta({
        description: 'The count of payments within the payout which have been confirmed.',
        examples: [123],
      })
      .exactOptional(),
    failedPayments: z
      .int()
      .meta({
        description: 'The count of payments within the payout which have failed or been returned.',
        examples: [0],
      })
      .exactOptional(),
    incompletePayments: z
      .int()
      .meta({
        description: 'The count of payments within the payout which are incomplete.',
        examples: [123],
      })
      .exactOptional(),
    instructedDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the payout was instructed.' })
      .exactOptional(),
    payoutMemo: z
      .string()
      .meta({ description: 'The memo attached to the payout.', examples: ['Payment Memo value'] })
      .exactOptional(),
    payoutStatus: z
      .string()
      .meta({
        description:
          'The current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      })
      .exactOptional(),
    releasedPayments: z
      .int()
      .meta({
        description: 'The count of payments within the payout which have been released.',
        examples: [123],
      })
      .exactOptional(),
    submittedDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the payout was submitted.' })
      .exactOptional(),
    totalPayments: z
      .int()
      .meta({ description: 'The count of payments within the payout.', examples: [123] })
      .exactOptional(),
    withdrawnDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the payout was withdrawn.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type GetPaymentsForPayoutResponseV3Summary = z.infer<
  typeof GetPaymentsForPayoutResponseV3SummarySchema
>

export const GetPaymentsForPayoutResponseV3Schema = z
  .object({
    content: z.array(PaymentResponseV3Schema).exactOptional(),
    links: z.array(GetPayoutsResponseV3LinksSchema).exactOptional(),
    page: GetPaymentsForPayoutResponseV3PageSchema.exactOptional(),
    summary: GetPaymentsForPayoutResponseV3SummarySchema.exactOptional(),
  })
  .meta({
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
  })

export type GetPaymentsForPayoutResponseV3 = z.infer<typeof GetPaymentsForPayoutResponseV3Schema>

export const PaymentEventResponseSchema = z
  .object({
    accountName: z.string().exactOptional(),
    accountNumber: z
      .string()
      .meta({ description: 'The account number attached to the event.' })
      .exactOptional(),
    eventDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the event occurred.' }),
    eventId: z.uuid().meta({ description: 'The id of the event.' }),
    eventType: z
      .string()
      .meta({
        description:
          'One of the following values: PAYOUT_SUBMITTED, PAYOUT_COMPLETED, PAYOUT_INSTRUCTED_V3, BANK_PAYMENT_REQUESTED, SOURCE_AMOUNT_CONFIRMED, PAYMENT_SUBMITTED, PAYMENT_SUBMITTED_ACCEPTED, PAYMENT_SUBMITTED_REJECTED, PAYMENT_CONFIRMED, PAYMENT_AWAITING_FUNDS, PAYMENT_FUNDED, PAYMENT_UNFUNDED, PAYMENT_FAILED, PAYMENT_TRACKING_DETAILS_UPDATED, ACH_SUBMITTED_TO_ODFI, PAYMENT_ACCEPTED_BY_RAILS, ACH_RETURN_RECEIVED, RETURN_PAYMENT_FUNDING_REQUESTED, PAYOUT_BATCH_EXECUTED, PAYOUT_BATCH_QUOTE_EXPIRED, PAYOUT_BATCH_FUNDED, PAYOUT_BATCH_FUNDS_RETURN_REQUEST, PAYOUT_BATCH_FUNDS_RETURNED, PAYOUT_FUNDS_REQUEST, PAYOUT_FUNDS_GRANTED, PAYOUT_FUNDS_DENIED, PAYOUT_BATCH_QUOTED, PAYOUT_QUOTED, ACH_PAYMENT_RETURN_CANCELLED, RETURN_PAYMENT_CANCELLATION_REQUESTED, PAYOUT_WITHDRAWN, ORCHESTRATED_PAYMENT_BATCH_REQUESTED, ORCHESTRATED_PAYMENT_BATCH_CONFIRMED, ORCHESTRATED_PAYMENT_REQUESTED',
      }),
    iban: z.string().exactOptional(),
    paymentAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The destination amount exposed by the event.', examples: [1299] })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
    principal: z.string().exactOptional(),
    routingNumber: z
      .string()
      .meta({ description: 'The routing number attached to the event.' })
      .exactOptional(),
    scheduledAt: z.iso.datetime({ offset: true }).exactOptional(),
    scheduledBy: z
      .string()
      .meta({
        description:
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
        examples: ['Aphra Behn'],
      })
      .exactOptional(),
    scheduledFor: z.iso.datetime({ offset: true }).exactOptional(),
    sourceAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The source amount exposed by the event.', examples: [1299] })
      .exactOptional(),
    sourceCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PaymentEventResponse = z.infer<typeof PaymentEventResponseSchema>

export const PayoutPayorSchema = z
  .object({
    dbaName: z.string().meta({ description: 'The alternate name of the payor.' }),
    payorId: z.uuid().meta({ description: 'The id of the payor.' }),
    payorName: z.string().meta({ description: 'The name of the payor.' }),
    principal: z
      .string()
      .meta({ description: 'Email address if principal is a user or ID if application.' }),
    principalId: z.uuid().meta({ description: 'The id of the principal.' }),
  })
  .meta({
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
  })

export type PayoutPayor = z.infer<typeof PayoutPayorSchema>

export const PaymentResponseV4PayoutSchema = z
  .object({
    payoutFrom: PayoutPayorSchema.exactOptional(),
    payoutId: z.uuid().exactOptional(),
    payoutTo: PayoutPayorSchema.exactOptional(),
  })
  .meta({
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
  })

export type PaymentResponseV4Payout = z.infer<typeof PaymentResponseV4PayoutSchema>

export const PostInstructFxInfoSchema = z
  .object({
    fxMode: z
      .string()
      .meta({
        description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
        examples: ['MANUAL'],
      }),
    fxStatus: z
      .string()
      .meta({
        description:
          'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
        examples: ['INITIATED'],
      }),
    fxStatusUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date-time at which the most recent fxStatus was determined.' }),
    fxTransactionReference: z
      .string()
      .meta({
        description: 'The reference assigned to the FX funding that will fulfil this payment.',
        examples: ['AB123GHI'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PostInstructFxInfo = z.infer<typeof PostInstructFxInfoSchema>

export const PayoutScheduleSchema = z
  .object({
    notificationsEnabled: z.boolean(),
    scheduleStatus: z
      .string()
      .meta({
        description:
          'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
        examples: ['SCHEDULED'],
      }),
    scheduledAt: z.iso.datetime({ offset: true }),
    scheduledBy: z
      .string()
      .meta({
        description:
          'Optional display name as a hint for who scheduled the payout. Not populated if payout was scheduled by an application.',
        examples: ['Aphra Behn'],
      })
      .exactOptional(),
    scheduledByPrincipalId: z
      .string()
      .meta({
        description: 'ID of the user or application that scheduled the payout',
        examples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'],
      }),
    scheduledFor: z.iso.datetime({ offset: true }),
  })
  .meta({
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
  })

export type PayoutSchedule = z.infer<typeof PayoutScheduleSchema>

export const PaymentResponseV4Schema = z
  .object({
    accountName: z
      .string()
      .meta({ examples: ['My Account Name'] })
      .exactOptional(),
    accountNumber: z
      .string()
      .meta({
        description: 'The account number for the account which will receive the payment.',
        examples: ['123123232323'],
      })
      .exactOptional(),
    autoWithdrawnReasonCode: z
      .string()
      .meta({
        description:
          'Populated with rejection reason code if the payment was withdrawn automatically at instruct time',
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'The country code of the payment channel.', examples: ['US'] })
      .exactOptional(),
    events: z.array(PaymentEventResponseSchema),
    filenameReference: z
      .string()
      .meta({
        description: 'ACH file payment was submitted in, if applicable',
        examples: ['file ref'],
      })
      .exactOptional(),
    fundingStatus: z
      .string()
      .meta({
        description:
          'Current funding status of the payment. One of the following values: FUNDED, INSTRUCTED, UNFUNDED',
      }),
    iban: z
      .string()
      .meta({ description: 'The iban for the payment.', examples: ['DE89 3704 0044 0532 0130 00'] })
      .exactOptional(),
    individualIdentificationNumber: z
      .string()
      .meta({
        description:
          'Individual Identification Number assigned to the payment in the ACH file, if applicable',
        examples: ['1231231adf'],
      })
      .exactOptional(),
    invertedRate: z
      .number()
      .meta({
        description:
          'The inverted FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      })
      .exactOptional(),
    isPaymentCcyBaseCcy: z.boolean().exactOptional(),
    payeeAddressCountryCode: z
      .string()
      .meta({ description: "The country code of the payee's address.", examples: ['US'] })
      .exactOptional(),
    payeeId: z.uuid().meta({ description: 'The id of the paymeee' }),
    paymentAmount: z.int().meta({ description: 'The amount which the payee will receive' }),
    paymentChannelId: z
      .string()
      .meta({ examples: ['123asdf'] })
      .exactOptional(),
    paymentChannelName: z
      .string()
      .meta({ examples: ['My Payment Channel'] })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
    paymentId: z.uuid().meta({ description: 'The id of the payment' }),
    paymentMemo: z
      .string()
      .meta({ description: 'The payment memo set by the payor', examples: ['Payment memo'] })
      .exactOptional(),
    paymentMetadata: z
      .string()
      .meta({ description: 'Metadata for the payment', examples: ['sample metadata'] })
      .exactOptional(),
    paymentScheme: z.string().exactOptional(),
    paymentTrackingReference: z.string().exactOptional(),
    payorId: z.uuid().meta({ description: 'The id of the payor' }),
    payorName: z.string().meta({ description: 'The name of the payor' }).exactOptional(),
    payorPaymentId: z
      .string()
      .meta({ examples: ['123123asdf'] })
      .exactOptional(),
    payout: PaymentResponseV4PayoutSchema.exactOptional(),
    postInstructFxInfo: PostInstructFxInfoSchema.exactOptional(),
    quoteId: z.uuid().meta({ description: 'The quote Id used for the FX' }),
    railsBatchId: z.string().exactOptional(),
    railsId: z
      .string()
      .default('RAILS ID UNAVAILABLE')
      .meta({
        description: 'The rails ID. Default value is RAILS ID UNAVAILABLE when not populated.',
        examples: ['asdf123'],
      }),
    railsPaymentId: z.string().exactOptional(),
    rate: z
      .number()
      .meta({
        description:
          'The FX rate for the payment, if FX was involved. **Note** that (depending on the role of the caller) this information may not be displayed',
      })
      .exactOptional(),
    rejectionReason: z.string().exactOptional(),
    remoteId: z
      .string()
      .meta({
        description:
          'The remote id by which the payor refers to the payee. Only populated once payment is confirmed',
        examples: ['aasdf123'],
      })
      .exactOptional(),
    remoteSystemId: z
      .string()
      .meta({
        description:
          'The velo id of the remote system orchestrating the payment. Not populated for normal Velo payments.',
        examples: ['REMOTE_SYSTEM_ID'],
      })
      .exactOptional(),
    remoteSystemPaymentId: z
      .string()
      .meta({
        description:
          'The id of the payment in the remote system. Not populated for normal Velo payments.',
      })
      .exactOptional(),
    returnCost: z
      .int()
      .meta({ description: 'The return cost if a returned payment.', examples: [1232] })
      .exactOptional(),
    returnReason: z
      .string()
      .meta({ examples: ['Some Reason Value'] })
      .exactOptional(),
    routingNumber: z
      .string()
      .meta({ description: 'The routing number for the payment.', examples: ['123123123123'] })
      .exactOptional(),
    schedule: PayoutScheduleSchema.exactOptional(),
    sourceAccountId: z
      .uuid()
      .meta({ description: 'The id of the source account from which the payment was taken' }),
    sourceAccountName: z
      .string()
      .meta({
        description: 'The name of the source account from which the payment was taken',
        examples: ['My Account'],
      })
      .exactOptional(),
    sourceAmount: z
      .int()
      .meta({
        description: 'The source amount for the payment (amount debited to make the payment)',
        examples: [12345],
      })
      .exactOptional(),
    sourceCurrency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the payment. One of the following values: ACCEPTED, AWAITING_FUNDS, FUNDED, UNFUNDED, BANK_PAYMENT_REQUESTED, REJECTED, ACCEPTED_BY_RAILS, CONFIRMED, RETURNED, WITHDRAWN',
      }),
    submittedDateTime: z.iso.datetime({ offset: true }),
    traceNumber: z
      .string()
      .meta({
        description: 'Trace Number assigned to the payment in the ACH file, if applicable',
        examples: ['abodu123'],
      })
      .exactOptional(),
    transmissionType: z
      .string()
      .meta({
        description: 'The transmission type of the payment, e.g. ACH, SAME_DAY_ACH, WIRE, GACHO',
      })
      .exactOptional(),
    withdrawable: z.boolean().exactOptional(),
    withdrawnReason: z.string().exactOptional(),
  })
  .meta({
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
  })

export type PaymentResponseV4 = z.infer<typeof PaymentResponseV4Schema>

export const PagedPayeeResponseV3LinksSchema = z
  .object({ href: z.string().exactOptional(), rel: z.string().exactOptional() })
  .meta({ examples: [{ href: 'href', rel: 'rel' }] })

export type PagedPayeeResponseV3Links = z.infer<typeof PagedPayeeResponseV3LinksSchema>

export const PagedPayeeInvitationStatusResponseV3PageSchema = z
  .object({
    numberOfElements: z.int().exactOptional(),
    page: z.int().exactOptional(),
    pageSize: z.int().exactOptional(),
    totalElements: z.int().exactOptional(),
    totalPages: z.int().exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 }],
  })

export type PagedPayeeInvitationStatusResponseV3Page = z.infer<
  typeof PagedPayeeInvitationStatusResponseV3PageSchema
>

export const PayoutPrincipalSchema = z
  .object({
    principal: z
      .string()
      .meta({ description: 'Email address if principal is a user or ID if application.' }),
    principalId: z.uuid().meta({ description: 'The id of the principal.' }),
  })
  .meta({
    description: 'Details of principal participating in a payout.',
    examples: [{ principal: 'principal', principalId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91' }],
  })

export type PayoutPrincipal = z.infer<typeof PayoutPrincipalSchema>

export const GetPaymentsForPayoutResponseV4SummarySchema = z
  .object({
    confirmedPayments: z
      .int()
      .meta({ description: 'The count of payments within the payout which have been confirmed.' })
      .exactOptional(),
    incompletePayments: z
      .int()
      .meta({ description: 'The count of payments within the payout which are incomplete.' })
      .exactOptional(),
    instructed: PayoutPrincipalSchema.exactOptional(),
    instructedDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the payout was instructed.' })
      .exactOptional(),
    payoutFrom: PayoutPayorSchema.exactOptional(),
    payoutMemo: z
      .string()
      .meta({ description: 'The memo attached to the payout.' })
      .exactOptional(),
    payoutStatus: z
      .string()
      .meta({
        description:
          'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      })
      .exactOptional(),
    payoutTo: PayoutPayorSchema.exactOptional(),
    payoutType: z
      .string()
      .meta({
        description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
      })
      .exactOptional(),
    quoted: PayoutPrincipalSchema.exactOptional(),
    quotedDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the payout was quoted.' })
      .exactOptional(),
    releasedPayments: z
      .int()
      .meta({ description: 'The count of payments within the payout which have been released.' })
      .exactOptional(),
    returnedPayments: z
      .int()
      .meta({ description: 'The count of payments within the payout which have been returned.' })
      .exactOptional(),
    schedule: PayoutScheduleSchema.exactOptional(),
    submittedDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date/time at which the payout was submitted.' })
      .exactOptional(),
    submitting: PayoutPayorSchema.exactOptional(),
    totalPayments: z
      .int()
      .meta({ description: 'The count of payments within the payout.' })
      .exactOptional(),
    withdrawn: PayoutPrincipalSchema.exactOptional(),
    withdrawnDateTime: z.iso.datetime({ offset: true }).exactOptional(),
    withdrawnPayments: z
      .int()
      .meta({ description: 'The count of payments within the payout which have been withdrawn.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type GetPaymentsForPayoutResponseV4Summary = z.infer<
  typeof GetPaymentsForPayoutResponseV4SummarySchema
>

export const GetPaymentsForPayoutResponseV4Schema = z
  .object({
    content: z.array(PaymentResponseV4Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
    summary: GetPaymentsForPayoutResponseV4SummarySchema.exactOptional(),
  })
  .meta({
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
  })

export type GetPaymentsForPayoutResponseV4 = z.infer<typeof GetPaymentsForPayoutResponseV4Schema>

export const GetPayoutStatisticsSchema = z
  .object({ thisMonthFailedPaymentsCount: z.int(), thisMonthPayoutsCount: z.int() })
  .meta({ examples: [{ thisMonthFailedPaymentsCount: 6, thisMonthPayoutsCount: 0 }] })

export type GetPayoutStatistics = z.infer<typeof GetPayoutStatisticsSchema>

export const SourceAccountSummarySchema = z
  .object({
    currency: z
      .string()
      .length(3)
      .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })
      .exactOptional(),
    sourceAccountId: z.uuid(),
    totalCost: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [3344] }),
  })
  .meta({
    examples: [
      { currency: 'EUR', sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91', totalCost: 3344 },
    ],
  })

export type SourceAccountSummary = z.infer<typeof SourceAccountSummarySchema>

export const PayoutSummaryAuditSchema = z
  .object({
    dateTime: z.iso.datetime({ offset: true }).exactOptional(),
    fxSummaries: z.array(FxSummarySchema).exactOptional(),
    instructedDateTime: z.string().exactOptional(),
    payorId: z.uuid().exactOptional(),
    payorName: z.string(),
    payoutId: z.uuid().exactOptional(),
    payoutMemo: z.string().exactOptional(),
    payoutType: z
      .string()
      .meta({
        description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
      }),
    schedule: PayoutScheduleSchema.exactOptional(),
    sourceAccountSummary: z.array(SourceAccountSummarySchema).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      }),
    submittedDateTime: z.string(),
    totalIncompletePayments: z.int().exactOptional(),
    totalPayments: z.int().exactOptional(),
    totalReturnedPayments: z.int().exactOptional(),
    totalWithdrawnPayments: z.int().exactOptional(),
    withdrawnDateTime: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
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
  })

export type PayoutSummaryAudit = z.infer<typeof PayoutSummaryAuditSchema>

export const GetPayoutsResponseSchema = z
  .object({
    content: z.array(PayoutSummaryAuditSchema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type GetPayoutsResponse = z.infer<typeof GetPayoutsResponseSchema>

export const SourceAccountSummaryV3Schema = z
  .object({
    currency: z
      .string()
      .length(3)
      .meta({ description: 'ISO 3 character currency code' })
      .exactOptional(),
    sourceAccountId: z.uuid(),
    totalCost: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [3434] }),
  })
  .meta({
    examples: [
      {
        currency: 'currency',
        sourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        totalCost: 3434,
      },
    ],
  })

export type SourceAccountSummaryV3 = z.infer<typeof SourceAccountSummaryV3Schema>

export const PayoutSummaryAuditV3Schema = z
  .object({
    fxSummaries: z.array(FxSummaryV3Schema).exactOptional(),
    instructedDateTime: z.string().exactOptional(),
    payorId: z.uuid().exactOptional(),
    payoutId: z.uuid(),
    payoutMemo: z.string().exactOptional(),
    sourceAccountSummary: z.array(SourceAccountSummaryV3Schema).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
      }),
    submittedDateTime: z.string(),
    totalFailedPayments: z
      .int()
      .meta({ examples: [123] })
      .exactOptional(),
    totalIncompletePayments: z
      .int()
      .meta({ examples: [123] })
      .exactOptional(),
    totalPayments: z
      .int()
      .meta({ examples: [123] })
      .exactOptional(),
    withdrawnDateTime: z.string().exactOptional(),
  })
  .meta({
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
  })

export type PayoutSummaryAuditV3 = z.infer<typeof PayoutSummaryAuditV3Schema>

export const GetPayoutsResponseV3PageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [123] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [123] })
      .exactOptional(),
  })
  .meta({
    examples: [
      { numberOfElements: 12, page: 1, pageSize: 25, totalElements: 123, totalPages: 123 },
    ],
  })

export type GetPayoutsResponseV3Page = z.infer<typeof GetPayoutsResponseV3PageSchema>

export const GetPayoutsResponseV3Schema = z
  .object({
    content: z.array(PayoutSummaryAuditV3Schema).exactOptional(),
    links: z.array(GetPayoutsResponseV3LinksSchema).exactOptional(),
    page: GetPayoutsResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type GetPayoutsResponseV3 = z.infer<typeof GetPayoutsResponseV3Schema>

export const IbanSchema = z
  .string()
  .regex(/^[A-Za-z0-9]+$/)
  .min(15)
  .max(34)
  .meta({
    description: 'Must match the regular expression ```^[A-Za-z0-9]+$```.',
    examples: ['XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX1234'],
  })

export type Iban = z.infer<typeof IbanSchema>

export const IndividualV3NameSchema = z
  .object({
    firstName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Bob'] }),
    lastName: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['Smith'] }),
    otherNames: z
      .string()
      .min(1)
      .max(40)
      .meta({ examples: ['A'] })
      .exactOptional(),
    title: z
      .string()
      .min(1)
      .max(10)
      .meta({ examples: ['Mr'] })
      .exactOptional(),
  })
  .meta({ examples: [{ firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' }] })

export type IndividualV3Name = z.infer<typeof IndividualV3NameSchema>

export const IndividualV3Schema = z
  .object({
    dateOfBirth: z
      .string()
      .meta({
        description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
        examples: ['1985-01-01'],
        readOnly: true,
      }),
    name: IndividualV3NameSchema,
    nationalIdentification: z
      .string()
      .min(6)
      .max(30)
      .meta({
        description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
        examples: ['AB123456C'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        dateOfBirth: '1985-01-01',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
        nationalIdentification: 'AB123456C',
      },
    ],
  })

export type IndividualV3 = z.infer<typeof IndividualV3Schema>

export const IndividualV4Schema = z
  .object({
    dateOfBirth: z
      .string()
      .meta({
        description: 'If not authorized to view, value will be masked. Example: - XXXX-XX-XX',
        examples: ['1985-01-01'],
        readOnly: true,
      }),
    name: IndividualV3NameSchema,
    nationalIdentification: z
      .string()
      .min(6)
      .max(30)
      .meta({
        description: 'If not authorized to view, value will be masked. Example: XXXXX1234',
        examples: ['AB123456C'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        dateOfBirth: '1985-01-01',
        name: { firstName: 'Bob', lastName: 'Smith', otherNames: 'A', title: 'Mr' },
        nationalIdentification: 'AB123456C',
      },
    ],
  })

export type IndividualV4 = z.infer<typeof IndividualV4Schema>

export const InstructPayoutRequestV3Schema = z
  .object({
    fxRateDegredationThresholdPercentage: z
      .float32()
      .meta({
        description: 'Halt instruction if the FX rates have become worse since the last quote',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ fxRateDegredationThresholdPercentage: 0.8008282 }] })

export type InstructPayoutRequestV3 = z.infer<typeof InstructPayoutRequestV3Schema>

export const InvitationStatusV3Schema = z.string()

export type InvitationStatusV3 = z.infer<typeof InvitationStatusV3Schema>

export const InvitationStatusV4Schema = z.string()

export type InvitationStatusV4 = z.infer<typeof InvitationStatusV4Schema>

export const InvitePayeeRequestV3Schema = z
  .object({ payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }) })
  .meta({ examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] })

export type InvitePayeeRequestV3 = z.infer<typeof InvitePayeeRequestV3Schema>

export const InvitePayeeRequestV4Schema = z
  .object({ payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }) })
  .meta({ examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }] })

export type InvitePayeeRequestV4 = z.infer<typeof InvitePayeeRequestV4Schema>

export const InviteUserRequestSchema = z
  .object({
    email: z
      .email()
      .meta({
        description: 'the email address of the invited user',
        examples: ['foo@example.com'],
      }),
    entityId: z
      .uuid()
      .nullable()
      .meta({
        description: 'The payorId or payeeId or null if the user is a backoffice admin\n',
        examples: ['7fffa261-ac68-49e6-b605-d24a444d9206'],
      })
      .exactOptional(),
    firstName: z
      .string()
      .min(1)
      .max(128)
      .meta({ examples: ['John'] })
      .exactOptional(),
    lastName: z
      .string()
      .min(1)
      .max(128)
      .meta({ examples: ['Doe'] })
      .exactOptional(),
    mfaType: z
      .enum(['SMS', 'YUBIKEY', 'TOTP'])
      .meta({
        description:
          '<p>The MFA type that the user will use</p>\n<p>The type may be conditional on the role(s) the user has</p>\n',
        examples: ['TOTP'],
      }),
    primaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({ description: 'The main contact number for the user\n', examples: ['11235555555'] }),
    roles: z
      .array(z.string())
      .meta({
        description:
          'The role(s) for the user\nThe role must exist\nThe role can be a custom role or a system role but the invoker must have the permissions to assign the role\nSystem roles are: velo.backoffice.admin, velo.payor.master_admin, velo.payor.admin, velo.payor.support, velo.payee.admin, velo.payee.support\n',
        examples: [['velo.payor.admin']],
      }),
    secondaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({
        description: 'The secondary contact number for the user\n',
        examples: ['11235555550'],
      })
      .exactOptional(),
    smsNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({
        description: 'The phone number of a device that the user can receive sms messages on\n',
        examples: ['11235555555'],
      }),
    userType: z
      .enum(['BACKOFFICE', 'PAYOR', 'PAYEE'])
      .meta({
        description: 'Will default to PAYOR if not provided but entityId is provided',
        examples: ['PAYEE'],
      })
      .exactOptional(),
    verificationCode: z
      .string()
      .length(6)
      .nullable()
      .meta({
        description:
          "Optional property that MUST be suppied when manually verifying a user\nThe user's smsNumber is registered via a separate endpoint and an OTP sent to them\n",
        examples: ['123456'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type InviteUserRequest = z.infer<typeof InviteUserRequestSchema>

export const IsoCountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .length(2)
  .meta({
    description:
      'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
    examples: ['US'],
  })

export type IsoCountryCode = z.infer<typeof IsoCountryCodeSchema>

export const IsoCurrencySchema = z
  .string()
  .regex(/^[A-Z]{3}$/)
  .length(3)
  .meta({
    description:
      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
    examples: ['USD'],
  })

export type IsoCurrency = z.infer<typeof IsoCurrencySchema>

export const KycStateSchema = z
  .string()
  .meta({
    description:
      'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
    examples: ['PASSED_KYC'],
    readOnly: true,
  })

export type KycState = z.infer<typeof KycStateSchema>

export const LanguageV3Schema = z
  .string()
  .meta({
    description:
      'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
    examples: ['en-US'],
  })

export type LanguageV3 = z.infer<typeof LanguageV3Schema>

export const LanguageV4Schema = z
  .string()
  .meta({
    description:
      'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
    examples: ['en-US'],
  })

export type LanguageV4 = z.infer<typeof LanguageV4Schema>

export const LinkForResponseSchema = z
  .object({ href: z.string().exactOptional(), rel: z.string().exactOptional() })
  .meta({ examples: [{ href: 'href', rel: 'rel' }] })

export type LinkForResponse = z.infer<typeof LinkForResponseSchema>

export const ListFundingAccountsResponseV2LinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: [
          'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        ],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v1/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  })

export type ListFundingAccountsResponseV2Links = z.infer<
  typeof ListFundingAccountsResponseV2LinksSchema
>

export const ListFundingAccountsResponseV2PageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 1, page: 1, pageSize: 25, totalElements: 1, totalPages: 2 }],
  })

export type ListFundingAccountsResponseV2Page = z.infer<
  typeof ListFundingAccountsResponseV2PageSchema
>

export const ListFundingAccountsResponseV2Schema = z
  .object({
    content: z.array(FundingAccountResponseV2Schema).exactOptional(),
    links: z.array(ListFundingAccountsResponseV2LinksSchema).exactOptional(),
    page: ListFundingAccountsResponseV2PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type ListFundingAccountsResponseV2 = z.infer<typeof ListFundingAccountsResponseV2Schema>

export const ListPaymentsResponseV3PageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [12] })
      .exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 12, page: 1, pageSize: 25, totalElements: 12, totalPages: 12 }],
  })

export type ListPaymentsResponseV3Page = z.infer<typeof ListPaymentsResponseV3PageSchema>

export const ListPaymentsResponseV3Schema = z
  .object({
    content: z.array(PaymentResponseV3Schema).exactOptional(),
    links: z.array(GetPayoutsResponseV3LinksSchema).exactOptional(),
    page: ListPaymentsResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type ListPaymentsResponseV3 = z.infer<typeof ListPaymentsResponseV3Schema>

export const ListPaymentsResponseV4Schema = z
  .object({
    content: z.array(PaymentResponseV4Schema).exactOptional(),
    links: z.array(GetPayoutsResponseV3LinksSchema).exactOptional(),
    page: ListPaymentsResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type ListPaymentsResponseV4 = z.infer<typeof ListPaymentsResponseV4Schema>

export const NotificationsV2Schema = z
  .object({
    minimumBalance: z
      .int()
      .meta({ examples: [120000] })
      .exactOptional(),
  })
  .meta({ examples: [{ minimumBalance: 120000 }] })

export type NotificationsV2 = z.infer<typeof NotificationsV2Schema>

export const SourceAccountResponseV2Schema = z
  .object({
    accountType: z.string().meta({ examples: ['FBO'] }),
    autoTopUpConfig: AutoTopUpConfigV2Schema.exactOptional(),
    balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Decimal implied', examples: [1203489] })
      .exactOptional(),
    balanceVisible: z.boolean(),
    currency: z
      .string()
      .length(3)
      .meta({ examples: ['USD'] })
      .exactOptional(),
    customerId: z
      .string()
      .nullable()
      .meta({ examples: ['Joe Customer'] })
      .exactOptional(),
    fundingAccountId: z.uuid().nullable().exactOptional(),
    fundingRef: z.string().meta({ examples: ['a1b2c3d4'] }),
    id: z.uuid().meta({ description: 'Source Account Id' }),
    name: z
      .string()
      .meta({ examples: ['MyAccountName'] })
      .exactOptional(),
    notifications: NotificationsV2Schema.exactOptional(),
    payorId: z.uuid().exactOptional(),
    physicalAccountId: z.uuid().exactOptional(),
    physicalAccountName: z.string().meta({ examples: ['VELO_FBO_MYBANKA_USD'] }),
    pooled: z.boolean(),
    railsId: z.string().meta({ examples: ['BOA_RAIL'] }),
  })
  .meta({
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
  })

export type SourceAccountResponseV2 = z.infer<typeof SourceAccountResponseV2Schema>

export const ListSourceAccountResponseV2LinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: [
          'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        ],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v2/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  })

export type ListSourceAccountResponseV2Links = z.infer<
  typeof ListSourceAccountResponseV2LinksSchema
>

export const ListSourceAccountResponseV2Schema = z
  .object({
    content: z.array(SourceAccountResponseV2Schema).exactOptional(),
    links: z.array(ListSourceAccountResponseV2LinksSchema).exactOptional(),
    page: PagedUserResponsePageSchema.exactOptional(),
  })
  .meta({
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
  })

export type ListSourceAccountResponseV2 = z.infer<typeof ListSourceAccountResponseV2Schema>

export const NotificationsV3Schema = z
  .object({
    minimumBalance: z
      .int()
      .meta({ examples: [120000] })
      .exactOptional(),
  })
  .meta({ examples: [{ minimumBalance: 120000 }] })

export type NotificationsV3 = z.infer<typeof NotificationsV3Schema>

export const SourceAccountResponseV3Schema = z
  .object({
    autoTopUpConfig: AutoTopUpConfigV3Schema.exactOptional(),
    balance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Decimal implied', examples: [1203489] })
      .exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      })
      .exactOptional(),
    customerId: z
      .string()
      .nullable()
      .meta({ examples: ['Joe Customer'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'An optional flag for whether the source account has been deleted. Only present in the response if true.',
      })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'An optional timestamp when the source account has been deleted. Only present in the response if deleted.',
        examples: ['2021-01-27T10:08:25.701Z'],
      })
      .exactOptional(),
    fundingRef: z
      .string()
      .meta({
        description: 'The funding reference (will not be set for DECOUPLED accounts).',
        examples: ['a1b2c3d4'],
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Source Account Id' }),
    name: z
      .string()
      .meta({ examples: ['MyAccountName'] })
      .exactOptional(),
    notifications: NotificationsV3Schema.exactOptional(),
    payorId: z.uuid().exactOptional(),
    physicalAccountId: z
      .uuid()
      .meta({ description: 'The physical account id (will not be set for DECOUPLED accounts).' })
      .exactOptional(),
    physicalAccountName: z
      .string()
      .meta({
        description: 'The physical account name (will not be set for DECOUPLED accounts).',
        examples: ['VELO_FBO_MYBANKA_USD'],
      })
      .exactOptional(),
    pooled: z
      .boolean()
      .meta({ description: 'The pooled account flag (will not be set for DECOUPLED accounts).' })
      .exactOptional(),
    railsId: z.string().meta({ examples: ['BOA_RAIL'] }),
    type: z.string().meta({ examples: ['FBO'] }),
    userDeleted: z
      .boolean()
      .meta({
        description:
          'An optional flag for whether the source account has been deleted by a user. Only present in the response if true.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type SourceAccountResponseV3 = z.infer<typeof SourceAccountResponseV3Schema>

export const ListSourceAccountResponseV3LinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: [
          'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        ],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v3/sourceAccounts?payorId=a2967711-df07-41e5-b5ea-f563088911c6&page=1&pageSize=0&sort=fundingRef:asc',
        rel: 'first',
      },
    ],
  })

export type ListSourceAccountResponseV3Links = z.infer<
  typeof ListSourceAccountResponseV3LinksSchema
>

export const ListSourceAccountResponseV3Schema = z
  .object({
    content: z.array(SourceAccountResponseV3Schema).exactOptional(),
    links: z.array(ListSourceAccountResponseV3LinksSchema).exactOptional(),
    page: PagedUserResponsePageSchema.exactOptional(),
  })
  .meta({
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
  })

export type ListSourceAccountResponseV3 = z.infer<typeof ListSourceAccountResponseV3Schema>

export const PingSchema = SourceEventSchema.meta({
  description: 'Ping event for testing the webhook integration. Can be initiated via the Web UI.',
})

export type Ping = z.infer<typeof PingSchema>

export const PayoutPayorIdsSchema = z
  .object({
    payoutFromPayorId: z
      .uuid()
      .meta({
        description: 'The ID of the Payor providing the source account for the payout',
        examples: ['35198f08-1c7b-4a91-8921-cd760ed92bca'],
      }),
    payoutToPayorId: z
      .uuid()
      .meta({
        description: 'The ID of the Payor that owns the Payee (on behalf of)',
        examples: ['3eb99144-6ebf-4b02-9483-ad86b2ff1bca'],
      }),
    submittingPayorId: z
      .uuid()
      .meta({
        description: 'The ID of the Payor that is submitting the payout',
        examples: ['ac207f97-663c-4429-9d57-ba5b35d6672d'],
      }),
  })
  .meta({ description: 'Holder for all payor ids associated with a Payout' })

export type PayoutPayorIds = z.infer<typeof PayoutPayorIdsSchema>

export const PaymentEventAllOfSchema = z.object({
  paymentId: z
    .uuid()
    .meta({
      description: 'ID of this payment within the Velo platform',
      examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
    }),
  payorPaymentId: z
    .string()
    .meta({
      description: 'ID of this payment in the payors system',
      examples: ['ourpayment-id12345'],
    })
    .exactOptional(),
  payoutPayorIds: PayoutPayorIdsSchema.exactOptional(),
})

export type PaymentEventAllOf = z.infer<typeof PaymentEventAllOfSchema>

export const PaymentEventSchema = z
  .intersection(SourceEventSchema, PaymentEventAllOfSchema)
  .meta({ description: 'Base type for all Payment Events' })

export type PaymentEvent = z.infer<typeof PaymentEventSchema>

export const PaymentStatusChangedAllOfSchema = z.object({
  status: z
    .string()
    .meta({
      description:
        'The new status of the payment. One of "SUBMITTED" "ACCEPTED" "REJECTED" "ACCEPTED_BY_RAILS" "CONFIRMED" "RETURNED" "WITHDRAWN"',
      examples: ['ACCEPTED'],
    }),
})

export type PaymentStatusChangedAllOf = z.infer<typeof PaymentStatusChangedAllOfSchema>

export const PaymentStatusChangedSchema = z
  .intersection(PaymentEventSchema, PaymentStatusChangedAllOfSchema)
  .meta({ description: 'Base type for all payment status changed events' })

export type PaymentStatusChanged = z.infer<typeof PaymentStatusChangedSchema>

export const PaymentRejectedOrReturnedAllOfSchema = z.object({
  reasonCode: z
    .string()
    .meta({
      description: 'The Velo code that indicates why the payment was rejected or returned',
      examples: ['VE0001'],
    }),
  reasonMessage: z
    .string()
    .meta({
      description: 'The description of why the payment was rejected or returned',
      examples: ['VE0001'],
    }),
})

export type PaymentRejectedOrReturnedAllOf = z.infer<typeof PaymentRejectedOrReturnedAllOfSchema>

export const PaymentRejectedOrReturnedSchema = z
  .intersection(PaymentStatusChangedSchema, PaymentRejectedOrReturnedAllOfSchema)
  .meta({ description: 'Base type for all rejection or return payment events' })

export type PaymentRejectedOrReturned = z.infer<typeof PaymentRejectedOrReturnedSchema>

export const PayeeEventAllOfReasonsSchema = z.object({
  code: z.string().meta({ examples: ['00001'] }),
  message: z.string().meta({ examples: ['payment channel disabled'] }),
})

export type PayeeEventAllOfReasons = z.infer<typeof PayeeEventAllOfReasonsSchema>

export const PayeeEventAllOfSchema = z.object({
  payeeId: z
    .uuid()
    .meta({
      description: 'ID of this payee within the Velo platform',
      examples: ['cbd9280f-8fde-4190-b014-979d88f3ec54'],
    }),
  reasons: z
    .array(PayeeEventAllOfReasonsSchema)
    .meta({ description: 'The reasons for the event notification.' })
    .exactOptional(),
})

export type PayeeEventAllOf = z.infer<typeof PayeeEventAllOfSchema>

export const PayeeEventSchema = z
  .intersection(SourceEventSchema, PayeeEventAllOfSchema)
  .meta({ description: 'Base type for all Payee Events' })

export type PayeeEvent = z.infer<typeof PayeeEventSchema>

export const OnboardingStatusChangedSchema = z
  .intersection(PayeeEventSchema, z.object({}))
  .meta({ description: 'Base type for all onboarding status changed events' })

export type OnboardingStatusChanged = z.infer<typeof OnboardingStatusChangedSchema>

export const PayableStatusChangedSchema = z
  .intersection(PayeeEventSchema, z.object({}))
  .meta({ description: 'Base type for all payable status changed events' })

export type PayableStatusChanged = z.infer<typeof PayableStatusChangedSchema>

export const PayeeDetailsChangedSchema = z
  .intersection(PayeeEventSchema, z.object({}))
  .meta({ description: 'Base type for all payee details changed events' })

export type PayeeDetailsChanged = z.infer<typeof PayeeDetailsChangedSchema>

export const NotificationSchema = z.object({
  apiVersion: z
    .string()
    .meta({ description: 'The API version of the notification schema', examples: ['1'] }),
  category: z
    .string()
    .meta({
      description:
        'The category that the notification relates to. One of "payment", "payee", "debit" or "system"',
      examples: ['payment'],
    }),
  eventName: z
    .string()
    .meta({
      description: 'The name of event that led to this notification',
      examples: ['payment.accepted'],
    }),
  sequenceNumber: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'This is a payor specific sequence number starting at 1 for the first notification sent',
      examples: [1234],
    }),
  source: z
    .xor([
      z.intersection(PingSchema, z.object({ sourceType: z.literal('ping') })),
      z.intersection(
        PaymentStatusChangedSchema,
        z.object({ sourceType: z.literal('payment_status_changed') }),
      ),
      z.intersection(
        PaymentRejectedOrReturnedSchema,
        z.object({ sourceType: z.literal('payment_rejected_or_returned') }),
      ),
      z.intersection(
        OnboardingStatusChangedSchema,
        z.object({ sourceType: z.literal('onboarding_status_changed') }),
      ),
      z.intersection(
        PayableStatusChangedSchema,
        z.object({ sourceType: z.literal('payable_status_changed') }),
      ),
      z.intersection(
        PayeeDetailsChangedSchema,
        z.object({ sourceType: z.literal('payee_details_changed') }),
      ),
      z.intersection(
        DebitStatusChangedSchema,
        z.object({ sourceType: z.literal('debit_status_changed') }),
      ),
    ])
    .meta({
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
    })
    .exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const OfacStatusV4Schema = z
  .string()
  .meta({ description: 'OFAC status. One of the following values: PENDING, PASSED, FAILED' })

export type OfacStatusV4 = z.infer<typeof OfacStatusV4Schema>

export const OnboardedStatusV3Schema = z
  .string()
  .meta({
    description:
      'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
  })

export type OnboardedStatusV3 = z.infer<typeof OnboardedStatusV3Schema>

export const OnboardedStatusV32Schema = z
  .string()
  .meta({
    description:
      'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
  })

export type OnboardedStatusV32 = z.infer<typeof OnboardedStatusV32Schema>

export const OnboardedStatusV4Schema = z
  .string()
  .meta({
    description:
      'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
  })

export type OnboardedStatusV4 = z.infer<typeof OnboardedStatusV4Schema>

export const OnboardedStatusV42Schema = z
  .string()
  .meta({
    description:
      'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
  })

export type OnboardedStatusV42 = z.infer<typeof OnboardedStatusV42Schema>

export const PageForResponseSchema = z
  .object({
    numberOfElements: z.int32().exactOptional(),
    page: z.int32().exactOptional(),
    pageSize: z.int32().exactOptional(),
    totalElements: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    totalPages: z.int32().exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 0, page: 5, pageSize: 5, totalElements: 6, totalPages: 1 }],
  })

export type PageForResponse = z.infer<typeof PageForResponseSchema>

export const PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema = z
  .object({
    content: z.array(FundingPayorStatusAuditResponseSchema).exactOptional(),
    links: z.array(LinkForResponseSchema).exactOptional(),
    page: PageForResponseSchema.exactOptional(),
  })
  .meta({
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
  })

export type PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponse = z.infer<
  typeof PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema
>

export const PayeeInvitationStatusResponseV3Schema = z
  .object({
    gracePeriodEndDate: z.iso
      .date()
      .meta({ examples: ['2019-01-20'] })
      .exactOptional(),
    invitationStatus: z
      .string()
      .meta({
        description:
          'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
      }),
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  })
  .meta({
    examples: [
      {
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        invitationStatus: 'invitationStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
      },
    ],
  })

export type PayeeInvitationStatusResponseV3 = z.infer<typeof PayeeInvitationStatusResponseV3Schema>

export const PagedPayeeInvitationStatusResponseV3Schema = z
  .object({
    content: z.array(PayeeInvitationStatusResponseV3Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PagedPayeeInvitationStatusResponseV3 = z.infer<
  typeof PagedPayeeInvitationStatusResponseV3Schema
>

export const PayeeInvitationStatusResponseV4Schema = z
  .object({
    gracePeriodEndDate: z.iso
      .date()
      .meta({ examples: ['2019-01-20'] })
      .exactOptional(),
    invitationStatus: z
      .string()
      .meta({
        description:
          'Payee invitation status. One of the following values: ACCEPTED, PENDING, DECLINED',
      }),
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  })
  .meta({
    examples: [
      {
        gracePeriodEndDate: '2019-01-20T00:00:00.000+0000',
        invitationStatus: 'invitationStatus',
        payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
      },
    ],
  })

export type PayeeInvitationStatusResponseV4 = z.infer<typeof PayeeInvitationStatusResponseV4Schema>

export const PagedPayeeInvitationStatusResponseV4Schema = z
  .object({
    content: z.array(PayeeInvitationStatusResponseV4Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PagedPayeeInvitationStatusResponseV4 = z.infer<
  typeof PagedPayeeInvitationStatusResponseV4Schema
>

export const PagedPayeeResponseV3PageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 10, page: 10, pageSize: 10, totalElements: 10, totalPages: 10 }],
  })

export type PagedPayeeResponseV3Page = z.infer<typeof PagedPayeeResponseV3PageSchema>

export const PagedPayeeResponseV3SummarySchema = z
  .object({
    totalInvitedCount: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    totalOnboardedCount: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    totalPayeesCount: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    totalRegisteredCount: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
    totalWatchlistFailedCount: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        totalInvitedCount: 10,
        totalOnboardedCount: 10,
        totalPayeesCount: 10,
        totalRegisteredCount: 10,
        totalWatchlistFailedCount: 0,
      },
    ],
  })

export type PagedPayeeResponseV3Summary = z.infer<typeof PagedPayeeResponseV3SummarySchema>

export const PagedPayeeResponseV3Schema = z
  .object({
    content: z.array(GetPayeeListResponseV3Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeResponseV3PageSchema.exactOptional(),
    summary: PagedPayeeResponseV3SummarySchema.exactOptional(),
  })
  .meta({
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
  })

export type PagedPayeeResponseV3 = z.infer<typeof PagedPayeeResponseV3Schema>

export const PagedPayeeResponseV4Schema = z
  .object({
    content: z.array(GetPayeeListResponseV4Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeResponseV3PageSchema.exactOptional(),
    summary: PagedPayeeResponseV3SummarySchema.exactOptional(),
  })
  .meta({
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
  })

export type PagedPayeeResponseV4 = z.infer<typeof PagedPayeeResponseV4Schema>

export const PayoutCompanyV3Schema = z
  .object({ companyName: z.string().meta({ examples: ['ACME Anvils PLC'] }) })
  .meta({ examples: [{ companyName: 'ACME Anvils PLC' }] })

export type PayoutCompanyV3 = z.infer<typeof PayoutCompanyV3Schema>

export const PayoutNameV3Schema = z
  .object({
    firstName: z.string().meta({ examples: ['Fred'] }),
    lastName: z.string().meta({ examples: ['Flintstone'] }),
  })
  .meta({ examples: [{ firstName: 'Fred', lastName: 'Flintstone' }] })

export type PayoutNameV3 = z.infer<typeof PayoutNameV3Schema>

export const PayoutIndividualV3Schema = z
  .object({ name: PayoutNameV3Schema })
  .meta({ examples: [{ name: { firstName: 'Fred', lastName: 'Flintstone' } }] })

export type PayoutIndividualV3 = z.infer<typeof PayoutIndividualV3Schema>

export const PayoutPayeeV3Schema = z
  .object({
    company: PayoutCompanyV3Schema.exactOptional(),
    individual: PayoutIndividualV3Schema.exactOptional(),
    payeeId: z.uuid(),
  })
  .meta({
    description:
      'Payee data associated with a payment. Either individual or company must be populated',
    examples: [
      {
        company: { companyName: 'ACME Anvils PLC' },
        individual: { name: { firstName: 'Fred', lastName: 'Flintstone' } },
        payeeId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type PayoutPayeeV3 = z.infer<typeof PayoutPayeeV3Schema>

export const PaymentV3Schema = z
  .object({
    amount: z
      .int()
      .meta({ description: 'The amount of the payment in minor units', examples: [10000] })
      .exactOptional(),
    autoWithdrawnReasonCode: z
      .string()
      .meta({
        description:
          'Populated only if the payment was automatically withdrawn during instruction for being invalid',
        examples: ['VE0003'],
      })
      .exactOptional(),
    currency: z
      .string()
      .length(3)
      .meta({ description: 'The currency that the payment was made in', examples: ['USD'] })
      .exactOptional(),
    payee: PayoutPayeeV3Schema.exactOptional(),
    paymentId: z
      .uuid()
      .meta({
        description: 'The id of the payment',
        examples: ['859af785-223b-4d5b-a708-5fa57f006dbb'],
      }),
    paymentMemo: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description:
          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
        examples: ['INV00112'],
      })
      .exactOptional(),
    paymentMetadata: z
      .string()
      .min(0)
      .max(512)
      .meta({
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      })
      .exactOptional(),
    payorPaymentId: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description: 'A reference identifier for the payor for the given payee payment',
        examples: ['123211321ABSD'],
      })
      .exactOptional(),
    railsId: z
      .string()
      .meta({
        description: 'Indicates the 3rd party system involved in making this payment',
        examples: ['SVB'],
      })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({
        description: 'The remoteId supplied by the payor that identifies the payee',
        examples: ['remoteIdVal123'],
      })
      .exactOptional(),
    remoteSystemId: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
        examples: ['OB012'],
      })
      .exactOptional(),
    sourceAccountName: z
      .string()
      .meta({
        description: 'The identifier of the source account to debit the payment from',
        examples: ['Chase Bank Account'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Current status of payment. One of the following values: SUBMITTED, ACCEPTED, REJECTED, WITHDRAWN, RETURNED, AWAITING_FUNDS, FUNDED, UNFUNDED, CANCELLED, BANK_PAYMENT_REQUESTED',
        examples: ['AWAITING_FUNDS'],
      })
      .exactOptional(),
    transmissionType: z
      .string()
      .meta({
        description:
          'The transmission method of the payment. One of the following values: ACH, SAME_DAY_ACH, WIRE, LOCAL, SWIFT',
        examples: ['LOCAL'],
      })
      .exactOptional(),
    withdrawable: z
      .boolean()
      .meta({ description: 'Can this paynent be withdrawn', examples: [false] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PaymentV3 = z.infer<typeof PaymentV3Schema>

export const PagedPaymentsResponseV3Schema = z
  .object({
    content: z.array(PaymentV3Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PagedPaymentsResponseV3 = z.infer<typeof PagedPaymentsResponseV3Schema>

export const RoleSchema = z.object({
  name: z.string().meta({ description: 'the name of the role', examples: ['payor.admin'] }),
})

export type Role = z.infer<typeof RoleSchema>

export const UserResponseSchema = z
  .object({
    companyName: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The payor or payee company name or null if the user is not a payor or payee user\n',
        examples: ['Acme Corp'],
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'the email address of the user', examples: ['foo@example.com'] })
      .exactOptional(),
    entityId: z
      .uuid()
      .meta({
        description: 'The payorId or payeeId or null if the user is not a payor or payee user\n',
        examples: ['7fffa261-ac68-49e6-b605-d24a444d9206'],
      })
      .exactOptional(),
    firstName: z
      .string()
      .min(1)
      .max(128)
      .meta({ examples: ['John'] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'The id of the user',
        examples: ['8bbf301c-948f-4445-b411-357eec53e441'],
      })
      .exactOptional(),
    lastName: z
      .string()
      .min(1)
      .max(128)
      .meta({ examples: ['Doe'] })
      .exactOptional(),
    lockedOut: z
      .boolean()
      .meta({
        description: 'If true the user is currently locked out and unable to log in',
        examples: [true],
      })
      .exactOptional(),
    lockedOutTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'A timestamp showing when the user was locked out\nIf null then the user is not currently locked out\n',
      })
      .exactOptional(),
    mfaStatus: z
      .enum(['REGISTERED', 'UNREGISTERED'])
      .meta({ description: 'The status of the MFA device', examples: ['REGISTERED'] })
      .exactOptional(),
    mfaType: z
      .enum(['SMS', 'YUBIKEY', 'TOTP'])
      .meta({ description: 'The type of the MFA device', examples: ['TOTP'] })
      .exactOptional(),
    primaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({ description: 'The main contact number for the user\n', examples: ['11235555555'] })
      .exactOptional(),
    roles: z
      .array(RoleSchema)
      .min(1)
      .meta({ description: 'The role(s) for the user\n', examples: [['payor.admin']] })
      .exactOptional(),
    secondaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({
        description: 'The secondary contact number for the user\n',
        examples: ['11235555550'],
      })
      .exactOptional(),
    smsNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({
        description: 'The phone number of a device that the user can receive sms messages on\n',
        examples: ['11235555555'],
      })
      .exactOptional(),
    status: z
      .enum(['ENABLED', 'DISABLED', 'PENDING'])
      .meta({
        description:
          'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
        examples: ['ENABLED'],
      })
      .exactOptional(),
    userType: z
      .enum(['BACKOFFICE', 'PAYOR', 'PAYEE'])
      .meta({
        description: 'Indicates the type of user. Could be BACKOFFICE, PAYOR or PAYEE.',
        examples: ['PAYOR'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const PagedUserResponseLinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: ['https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10'],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'https://api.sandbox.velopayments.com/v2/users??type=PAYOR&page=1&pageSize=10',
        rel: 'first',
      },
    ],
  })

export type PagedUserResponseLinks = z.infer<typeof PagedUserResponseLinksSchema>

export const PagedUserResponseSchema = z
  .object({
    content: z.array(UserResponseSchema).exactOptional(),
    links: z.array(PagedUserResponseLinksSchema).exactOptional(),
    page: PagedUserResponsePageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PagedUserResponse = z.infer<typeof PagedUserResponseSchema>

export const PasswordRequestSchema = z
  .object({
    password: z
      .string()
      .min(8)
      .max(128)
      .meta({ description: 'a password that passes validation', examples: ['My_strong_password'] }),
  })
  .meta({ examples: [{ password: 'My_strong_password' }] })

export type PasswordRequest = z.infer<typeof PasswordRequestSchema>

export const PayeeAddressV3Schema = z
  .object({
    city: z
      .string()
      .min(2)
      .max(100)
      .meta({ examples: ['Key West'] }),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      }),
    countyOrProvince: z
      .string()
      .min(2)
      .max(100)
      .nullable()
      .meta({ examples: ['FL'] })
      .exactOptional(),
    line1: z
      .string()
      .min(2)
      .max(255)
      .meta({ examples: ['500 Duval St'] }),
    line2: z.string().min(0).max(255).nullable().exactOptional(),
    line3: z.string().min(0).max(255).nullable().exactOptional(),
    line4: z.string().min(0).max(255).nullable().exactOptional(),
    zipOrPostcode: z
      .string()
      .min(2)
      .max(30)
      .nullable()
      .meta({ examples: ['33945'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeeAddressV3 = z.infer<typeof PayeeAddressV3Schema>

export const PayeeAddressV4Schema = z
  .object({
    city: z
      .string()
      .min(2)
      .max(100)
      .meta({ examples: ['Key West'] }),
    country: z
      .string()
      .min(2)
      .max(50)
      .meta({ examples: ['US'] }),
    countyOrProvince: z
      .string()
      .min(2)
      .max(100)
      .nullable()
      .meta({ examples: ['FL'] })
      .exactOptional(),
    line1: z
      .string()
      .min(2)
      .max(255)
      .meta({ examples: ['500 Duval St'] }),
    line2: z.string().min(0).max(255).nullable().exactOptional(),
    line3: z.string().min(0).max(255).nullable().exactOptional(),
    line4: z.string().min(0).max(255).nullable().exactOptional(),
    zipOrPostcode: z
      .string()
      .min(2)
      .max(30)
      .nullable()
      .meta({ examples: ['33945'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeeAddressV4 = z.infer<typeof PayeeAddressV4Schema>

export const PayeeDeltaV3Schema = z
  .object({
    dbaName: z
      .string()
      .meta({ examples: ['Payee DBA Name'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Payee1'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['payee1@example.com'] })
      .exactOptional(),
    onboardedStatus: z
      .string()
      .meta({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      })
      .exactOptional(),
    payeeCountry: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    payeeId: z.uuid().meta({ readOnly: true }),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['payee_1'] }),
  })
  .meta({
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
  })

export type PayeeDeltaV3 = z.infer<typeof PayeeDeltaV3Schema>

export const PayeeDeltaResponseV3LinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: [
          'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        ],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'http://api.sandbox.velopayments.com/v3/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        rel: 'first',
      },
    ],
  })

export type PayeeDeltaResponseV3Links = z.infer<typeof PayeeDeltaResponseV3LinksSchema>

export const PayeeDeltaResponseV3PageSchema = z
  .object({
    numberOfElements: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
  })
  .meta({
    examples: [{ numberOfElements: 2, page: 1, pageSize: 25, totalElements: 2, totalPages: 1 }],
  })

export type PayeeDeltaResponseV3Page = z.infer<typeof PayeeDeltaResponseV3PageSchema>

export const PayeeDeltaResponseV3Schema = z
  .object({
    content: z.array(PayeeDeltaV3Schema).exactOptional(),
    links: z.array(PayeeDeltaResponseV3LinksSchema).exactOptional(),
    page: PayeeDeltaResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PayeeDeltaResponseV3 = z.infer<typeof PayeeDeltaResponseV3Schema>

export const PayeeDeltaV4Schema = z
  .object({
    dbaName: z
      .string()
      .meta({ examples: ['Payee DBA Name'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Payee1'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['payee1@example.com'] })
      .exactOptional(),
    onboardedStatus: z
      .string()
      .meta({
        description:
          'Payee onboarded status. One of the following value: CREATED, INVITED, REGISTERED, ONBOARDED',
      })
      .exactOptional(),
    payeeCountry: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
    payeeId: z.uuid().meta({ readOnly: true }),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['payee_1'] }),
  })
  .meta({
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
  })

export type PayeeDeltaV4 = z.infer<typeof PayeeDeltaV4Schema>

export const PayeeDeltaResponseV4LinksSchema = z
  .object({
    href: z
      .string()
      .meta({
        examples: [
          'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        ],
      })
      .exactOptional(),
    rel: z
      .string()
      .meta({ examples: ['first'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        href: 'http://api.sandbox.velopayments.com/v4/payees/deltas?payorId=0a818933-087d-47f2-ad83-2f986ed087eb&updatedSince=2019-01-20T09:00:00+00:00&page=1&pageSize=1000',
        rel: 'first',
      },
    ],
  })

export type PayeeDeltaResponseV4Links = z.infer<typeof PayeeDeltaResponseV4LinksSchema>

export const PayeeDeltaResponseV4Schema = z
  .object({
    content: z.array(PayeeDeltaV4Schema).exactOptional(),
    links: z.array(PayeeDeltaResponseV4LinksSchema).exactOptional(),
    page: PayeeDeltaResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PayeeDeltaResponseV4 = z.infer<typeof PayeeDeltaResponseV4Schema>

export const PayeeDetailResponseV3Schema = z
  .object({
    acceptTermsAndConditionsTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The timestamp when the payee last accepted T&Cs',
        examples: ['2019-01-20T09:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    address: PayeeAddressV3Schema.exactOptional(),
    cellphoneNumber: z
      .string()
      .meta({ examples: ['1234567890'] })
      .exactOptional(),
    challenge: ChallengeV3Schema.exactOptional(),
    company: CompanyV3Schema.exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    disabledComment: z
      .string()
      .meta({ examples: ['reason for disabled'] })
      .exactOptional(),
    disabledUpdatedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Bob'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    enhancedKycCompleted: z.boolean().exactOptional(),
    gracePeriodEndDate: z.iso
      .date()
      .nullable()
      .meta({ examples: ['2019-01-20'], readOnly: true })
      .exactOptional(),
    individual: IndividualV3Schema.exactOptional(),
    kycCompletedTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'] })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    marketingOptInDecision: z.boolean().exactOptional(),
    marketingOptInTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'] })
      .exactOptional(),
    onboardedStatus: z
      .string()
      .meta({
        description:
          'Onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      })
      .exactOptional(),
    pausePayment: z.boolean().exactOptional(),
    pausePaymentTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'] })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    payeeType: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })
      .exactOptional(),
    payorRefs: z.array(PayeePayorRefV3Schema).nullable().meta({ readOnly: true }).exactOptional(),
    watchlistOverrideComment: z
      .string()
      .meta({ examples: ['watchlist override comment'] })
      .exactOptional(),
    watchlistOverrideExpiresAtTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    watchlistStatus: z
      .string()
      .meta({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      })
      .exactOptional(),
    watchlistStatusUpdatedTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeeDetailResponseV3 = z.infer<typeof PayeeDetailResponseV3Schema>

export const PayeeDetailResponseV4Schema = z
  .object({
    acceptTermsAndConditionsTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The timestamp when the payee last accepted T&Cs',
        examples: ['2019-01-20T09:00:00Z'],
        readOnly: true,
      })
      .exactOptional(),
    address: PayeeAddressV4Schema.exactOptional(),
    cellphoneNumber: z
      .string()
      .meta({ examples: ['1234567890'] })
      .exactOptional(),
    challenge: ChallengeV4Schema.exactOptional(),
    company: CompanyV4Schema.exactOptional(),
    country: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    disabled: z.boolean().exactOptional(),
    disabledComment: z
      .string()
      .meta({ examples: ['reason for disabled'] })
      .exactOptional(),
    disabledUpdatedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Bob'] })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    enhancedKycCompleted: z.boolean().exactOptional(),
    gracePeriodEndDate: z.iso
      .date()
      .nullable()
      .meta({ examples: ['2019-01-20'], readOnly: true })
      .exactOptional(),
    individual: IndividualV4Schema.exactOptional(),
    kycCompletedTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'] })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    marketingOptInDecision: z.boolean().exactOptional(),
    marketingOptInTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'] })
      .exactOptional(),
    onboardedStatus: z
      .string()
      .meta({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      })
      .exactOptional(),
    pausePayment: z.boolean().exactOptional(),
    pausePaymentTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'] })
      .exactOptional(),
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'], readOnly: true })
      .exactOptional(),
    payeeType: z
      .string()
      .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })
      .exactOptional(),
    payorRefs: z.array(PayeePayorRefV4Schema).nullable().meta({ readOnly: true }).exactOptional(),
    watchlistOverrideComment: z
      .string()
      .meta({ examples: ['watchlist override comment'] })
      .exactOptional(),
    watchlistOverrideExpiresAtTimestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00Z'] })
      .exactOptional(),
    watchlistStatus: z
      .string()
      .meta({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      })
      .exactOptional(),
    watchlistStatusUpdatedTimestamp: z
      .string()
      .nullable()
      .meta({ examples: ['2019-01-20T09:00:00+00:00'], readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeeDetailResponseV4 = z.infer<typeof PayeeDetailResponseV4Schema>

export const PayeeTypeSchema = z.enum(['COMPANY', 'INDIVIDUAL']).meta({ examples: ['COMPANY'] })

export type PayeeType = z.infer<typeof PayeeTypeSchema>

export const PayeeType2Schema = z
  .string()
  .meta({ description: 'Type of Payee. One of the following values: Individual, Company' })

export type PayeeType2 = z.infer<typeof PayeeType2Schema>

export const PayeeUserSelfUpdateRequestSchema = z
  .object({
    email: z
      .email()
      .nullable()
      .meta({ description: 'the email address of the user', examples: ['foo@example.com'] })
      .exactOptional(),
    firstName: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ examples: ['John'] })
      .exactOptional(),
    lastName: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ examples: ['Doe'] })
      .exactOptional(),
    primaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({ description: 'The main contact number for the user\n', examples: ['11235555555'] })
      .exactOptional(),
    secondaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({
        description: 'The secondary contact number for the user\n',
        examples: ['11235555550'],
      })
      .exactOptional(),
    smsNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({
        description: 'The phone number of a device that the user can receive sms messages on\n',
        examples: ['11235555555'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayeeUserSelfUpdateRequest = z.infer<typeof PayeeUserSelfUpdateRequestSchema>

export const PaymentAuditCurrencySchema = z
  .string()
  .length(3)
  .meta({ description: 'ISO-4217 3 character currency code', examples: ['EUR'] })

export type PaymentAuditCurrency = z.infer<typeof PaymentAuditCurrencySchema>

export const PaymentAuditCurrencyV3Schema = z
  .string()
  .length(3)
  .meta({ description: 'ISO 3 character currency code' })

export type PaymentAuditCurrencyV3 = z.infer<typeof PaymentAuditCurrencyV3Schema>

export const PaymentChannelRuleSchema = z
  .object({
    displayName: z.string().meta({ description: 'User friendly name', examples: ['Account Name'] }),
    displayOrder: z.int().exactOptional(),
    element: z
      .string()
      .meta({
        description:
          '<p>the rule element</p>\n<p>will match a given element name for a payment channel configuration\n',
        examples: ['accountName'],
      }),
    maxLength: z
      .int()
      .meta({ description: 'maximum length of the element data', examples: [50] })
      .exactOptional(),
    minLength: z
      .int()
      .meta({ description: 'mininum length of the element data', examples: [5] })
      .exactOptional(),
    required: z.boolean().meta({ description: 'is this element required' }),
    validation: z
      .string()
      .meta({ description: 'a regex to validate the element data', examples: ['^[0-9]{6,11}$'] }),
  })
  .meta({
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
  })

export type PaymentChannelRule = z.infer<typeof PaymentChannelRuleSchema>

export const PaymentChannelCountrySchema = z
  .object({
    isoCountryCode: z
      .string()
      .meta({ description: 'The ISO code for the country', examples: ['US'] }),
    rules: z
      .array(PaymentChannelRuleSchema)
      .meta({ description: 'The rules for the given country' }),
  })
  .meta({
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
  })

export type PaymentChannelCountry = z.infer<typeof PaymentChannelCountrySchema>

export const PaymentChannelRulesResponseSchema = z
  .object({ bank: z.array(PaymentChannelCountrySchema).exactOptional() })
  .meta({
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
  })

export type PaymentChannelRulesResponse = z.infer<typeof PaymentChannelRulesResponseSchema>

export const PaymentDeltaSchema = z
  .object({
    paymentAmount: z.int().nullable().exactOptional(),
    paymentCurrency: z.string().nullable().exactOptional(),
    paymentId: z.uuid().meta({ readOnly: true }),
    payorPaymentId: z.string().nullable().exactOptional(),
    payoutId: z.uuid().meta({ readOnly: true }),
    sourceAmount: z.int().nullable().exactOptional(),
    sourceCurrency: z.string().nullable().exactOptional(),
    status: z.string().nullable().exactOptional(),
  })
  .meta({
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
  })

export type PaymentDelta = z.infer<typeof PaymentDeltaSchema>

export const PaymentDeltaResponseSchema = z
  .object({
    content: z.array(PaymentDeltaSchema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PaymentDeltaResponse = z.infer<typeof PaymentDeltaResponseSchema>

export const PaymentDeltaV1Schema = z
  .object({
    paymentAmount: z.int().nullable().exactOptional(),
    paymentCurrency: z.string().nullable().exactOptional(),
    paymentId: z.uuid().meta({ readOnly: true }),
    payorPaymentId: z.string().nullable().exactOptional(),
    payoutId: z.uuid().meta({ readOnly: true }),
    sourceAmount: z.int().nullable().exactOptional(),
    sourceCurrency: z.string().nullable().exactOptional(),
    status: z.string().nullable().exactOptional(),
  })
  .meta({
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
  })

export type PaymentDeltaV1 = z.infer<typeof PaymentDeltaV1Schema>

export const PaymentDeltaResponseV1Schema = z
  .object({
    content: z.array(PaymentDeltaV1Schema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type PaymentDeltaResponseV1 = z.infer<typeof PaymentDeltaResponseV1Schema>

export const PaymentRailsSchema = z.string().meta({ description: 'The id of the payment rails' })

export type PaymentRails = z.infer<typeof PaymentRailsSchema>

export const PayorAddressSchema = z
  .object({
    city: z
      .string()
      .min(2)
      .max(100)
      .meta({ examples: ['Key West'] }),
    country: z
      .string()
      .min(2)
      .max(50)
      .meta({ examples: ['US'] }),
    countyOrProvince: z
      .string()
      .min(2)
      .max(100)
      .nullable()
      .meta({ examples: ['FL'] })
      .exactOptional(),
    line1: z
      .string()
      .min(2)
      .max(255)
      .meta({ examples: ['500 Duval St'] }),
    line2: z.string().min(0).max(255).nullable().exactOptional(),
    line3: z.string().min(0).max(255).nullable().exactOptional(),
    line4: z.string().min(0).max(255).nullable().exactOptional(),
    zipOrPostcode: z
      .string()
      .min(2)
      .max(30)
      .nullable()
      .meta({ examples: ['33945'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayorAddress = z.infer<typeof PayorAddressSchema>

export const PayorAddressV2Schema = z
  .object({
    city: z
      .string()
      .min(2)
      .max(100)
      .meta({ examples: ['Key West'] }),
    country: z
      .string()
      .min(2)
      .max(50)
      .meta({ examples: ['US'] }),
    countyOrProvince: z
      .string()
      .min(2)
      .max(100)
      .nullable()
      .meta({ examples: ['FL'] })
      .exactOptional(),
    line1: z
      .string()
      .min(2)
      .max(255)
      .meta({ examples: ['500 Duval St'] }),
    line2: z.string().min(0).max(255).nullable().exactOptional(),
    line3: z.string().min(0).max(255).nullable().exactOptional(),
    line4: z.string().min(0).max(255).nullable().exactOptional(),
    zipOrPostcode: z
      .string()
      .min(2)
      .max(30)
      .nullable()
      .meta({ examples: ['33945'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayorAddressV2 = z.infer<typeof PayorAddressV2Schema>

export const PayorAmlTransactionSchema = z.object({
  credit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  creditCurrency: z
    .string()
    .meta({ description: 'ISO 4217 3 character currency code' })
    .exactOptional(),
  dateFundingRequested: z.string().exactOptional(),
  debit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  debitCurrency: z
    .string()
    .meta({ description: 'ISO 4217 3 character currency code' })
    .exactOptional(),
  fundingType: z.string().exactOptional(),
  fxApplied: z.number().exactOptional(),
  payeeEmail: z.email().exactOptional(),
  payeeName: z.string().exactOptional(),
  payeeType: z.string().exactOptional(),
  paymentAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  paymentCurrency: z
    .string()
    .meta({ description: 'ISO 4217 3 character currency code' })
    .exactOptional(),
  paymentMemo: z.string().exactOptional(),
  paymentRails: z.string().exactOptional(),
  paymentStatus: z.string().exactOptional(),
  payorPaymentId: z.string().exactOptional(),
  rejectReason: z.string().exactOptional(),
  remoteId: z
    .string()
    .meta({ description: 'Remote ID of the Payee, set by Payor' })
    .exactOptional(),
  reportTransactionType: z.string().exactOptional(),
  returnCode: z.string().exactOptional(),
  returnDescription: z.string().exactOptional(),
  returnFee: z.string().exactOptional(),
  returnFeeCurrency: z
    .string()
    .meta({ description: 'ISO 4217 3 character currency code' })
    .exactOptional(),
  returnFeeDescription: z.string().exactOptional(),
  sourceAccount: z.string().exactOptional(),
  transactionDate: z.iso.date().exactOptional(),
  transactionTime: z.string().exactOptional(),
})

export type PayorAmlTransaction = z.infer<typeof PayorAmlTransactionSchema>

export const PayorAmlTransactionV3Schema = z
  .object({
    credit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    creditCurrency: z
      .string()
      .meta({ description: 'ISO 4217 3 character currency code' })
      .exactOptional(),
    dateFundingRequested: z.string().exactOptional(),
    debit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    debitCurrency: z
      .string()
      .meta({ description: 'ISO 4217 3 character currency code' })
      .exactOptional(),
    fundingType: z.string().exactOptional(),
    fxApplied: z.number().exactOptional(),
    payeeType: z.string().exactOptional(),
    paymentAmount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    paymentCurrency: z
      .string()
      .meta({ description: 'ISO 4217 3 character currency code' })
      .exactOptional(),
    paymentMemo: z.string().exactOptional(),
    paymentRails: z.string().exactOptional(),
    paymentStatus: z.string().exactOptional(),
    payorPaymentId: z.string().exactOptional(),
    rejectReason: z.string().exactOptional(),
    remoteId: z
      .string()
      .meta({ description: 'Remote ID of the Payee, set by Payor' })
      .exactOptional(),
    reportTransactionType: z.string().exactOptional(),
    returnCode: z.string().exactOptional(),
    returnDescription: z.string().exactOptional(),
    returnFee: z.string().exactOptional(),
    returnFeeCurrency: z
      .string()
      .meta({ description: 'ISO 4217 3 character currency code' })
      .exactOptional(),
    returnFeeDescription: z.string().exactOptional(),
    sourceAccount: z.string().exactOptional(),
    transactionDate: z.iso.date().exactOptional(),
    transactionTime: z.string().exactOptional(),
  })
  .meta({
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
  })

export type PayorAmlTransactionV3 = z.infer<typeof PayorAmlTransactionV3Schema>

export const PayorBrandingResponseSchema = z
  .object({
    collectiveAlias: z
      .string()
      .nullable()
      .meta({
        description: 'How the payor has chosen to refer to payees',
        examples: ['Contractors'],
      })
      .exactOptional(),
    dbaName: z
      .string()
      .nullable()
      .meta({ description: "The payor’s 'Doing Business As' name", examples: ['Key West Imports'] })
      .exactOptional(),
    logoUrl: z
      .url()
      .meta({
        description:
          '<p>The URL to use for this payor’s logo</p>\n<p>This will be an immutable system-generated URL</p>\n',
        examples: ['https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png'],
      }),
    payorName: z
      .string()
      .meta({ description: 'The name of the payor', examples: ['Key West Imports, Inc'] }),
    supportContact: z
      .string()
      .nullable()
      .meta({
        description: 'The payor’s support contact address',
        examples: ['support@example.com'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        collectiveAlias: 'Contractors',
        dbaName: 'Key West Imports',
        logoUrl: 'https://images.example.com/450ecb66-df18-4d0c-b557-f718782775df/logo.png',
        payorName: 'Key West Imports, Inc',
        supportContact: 'support@example.com',
      },
    ],
  })

export type PayorBrandingResponse = z.infer<typeof PayorBrandingResponseSchema>

export const PayorCreateApiKeyRequestSchema = z
  .object({
    description: z
      .string()
      .min(2)
      .max(1024)
      .nullable()
      .meta({
        description: 'Description of the key.',
        examples: ['Key for iOS mobile application'],
      })
      .exactOptional(),
    name: z
      .string()
      .min(2)
      .max(100)
      .meta({ description: 'A name for the key.', examples: ['iOS Key'] }),
    roles: z
      .array(
        z.enum(['velo.payor.admin', 'velo.payor.support']).meta({ description: 'Name of role' }),
      )
      .length(1)
      .meta({
        description:
          '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
        examples: [['velo.payor.admin']],
      }),
  })
  .meta({
    examples: [
      {
        description: 'Key for iOS mobile application',
        name: 'iOS Key',
        roles: ['velo.payor.admin'],
      },
    ],
  })

export type PayorCreateApiKeyRequest = z.infer<typeof PayorCreateApiKeyRequestSchema>

export const PayorCreateApiKeyResponseSchema = z
  .object({
    apiKey: z
      .uuid()
      .meta({ description: 'API Key', examples: ['385d4506-e7dd-446e-a092-5f30b98e7b26'] })
      .exactOptional(),
    apiSecret: z
      .uuid()
      .meta({ description: 'API Secret', examples: ['f25767d9-342a-48ac-a788-0a7a38ae6fb3'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        apiKey: '385d4506-e7dd-446e-a092-5f30b98e7b26',
        apiSecret: 'f25767d9-342a-48ac-a788-0a7a38ae6fb3',
      },
    ],
  })

export type PayorCreateApiKeyResponse = z.infer<typeof PayorCreateApiKeyResponseSchema>

export const PayorCreateApplicationRequestSchema = z
  .object({
    description: z
      .string()
      .min(2)
      .max(1024)
      .nullable()
      .meta({
        description: 'Description of the application.',
        examples: ['SAP Application integration'],
      })
      .exactOptional(),
    name: z
      .string()
      .min(2)
      .max(100)
      .meta({ description: 'The name of the application.', examples: ['SAP'] }),
  })
  .meta({ examples: [{ description: 'SAP Application integration', name: 'SAP' }] })

export type PayorCreateApplicationRequest = z.infer<typeof PayorCreateApplicationRequestSchema>

export const PayorEmailOptOutRequestSchema = z
  .object({ reminderEmailsOptOut: z.boolean() })
  .meta({ examples: [{ reminderEmailsOptOut: true }] })

export type PayorEmailOptOutRequest = z.infer<typeof PayorEmailOptOutRequestSchema>

export const PayorLinksResponseLinksSchema = z
  .object({
    fromPayorId: z.uuid(),
    linkId: z.uuid(),
    linkType: z
      .string()
      .meta({ description: 'The type of the link. One of the following values: PARENT_OF' }),
    toPayorId: z.uuid(),
  })
  .meta({
    examples: [
      {
        fromPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        linkType: 'linkType',
        toPayorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type PayorLinksResponseLinks = z.infer<typeof PayorLinksResponseLinksSchema>

export const PayorLinksResponsePayorsSchema = z
  .object({
    kycState: z
      .string()
      .meta({
        description:
          'Current KYC state. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
      })
      .exactOptional(),
    payorId: z.uuid(),
    payorName: z.string(),
    primaryContactEmail: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        kycState: 'kycState',
        payorId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        payorName: 'payorName',
        primaryContactEmail: 'primaryContactEmail',
      },
    ],
  })

export type PayorLinksResponsePayors = z.infer<typeof PayorLinksResponsePayorsSchema>

export const PayorLinksResponseSchema = z
  .object({
    links: z.array(PayorLinksResponseLinksSchema).exactOptional(),
    payors: z.array(PayorLinksResponsePayorsSchema).exactOptional(),
  })
  .meta({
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
  })

export type PayorLinksResponse = z.infer<typeof PayorLinksResponseSchema>

export const PayorLogoRequestSchema = z.object({ logo: z.file().exactOptional() })

export type PayorLogoRequest = z.infer<typeof PayorLogoRequestSchema>

export const TransmissionTypesSchema = z
  .object({
    ACH: z
      .boolean()
      .meta({ description: 'Whether the Payor is allowed to pay via ACH', examples: [true] }),
    SAME_DAY_ACH: z
      .boolean()
      .meta({
        description: 'Whether the Payor is allowed to pay via same day ACH',
        examples: [true],
      }),
    WIRE: z
      .boolean()
      .meta({ description: 'Whether the Payor is allowed to pay via wire', examples: [true] }),
  })
  .meta({ examples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] })

export type TransmissionTypes = z.infer<typeof TransmissionTypesSchema>

export const PayorV1Schema = z
  .object({
    address: PayorAddressSchema.exactOptional(),
    allowsLanguageChoice: z
      .boolean()
      .meta({ description: 'Whether or not the payor allows language choice in the UI.' })
      .exactOptional(),
    collectiveAlias: z
      .string()
      .meta({ description: 'How the payor has chosen to refer to payees.', examples: ['Payee'] })
      .exactOptional(),
    dbaName: z
      .string()
      .meta({ description: "The payor’s 'Doing Business As' name.", examples: ['Some Biz'] })
      .exactOptional(),
    fundingAccountAccountName: z
      .string()
      .meta({
        description: 'The funding account name to be used for the payor.',
        examples: ['Example Corp BOA'],
      })
      .exactOptional(),
    fundingAccountAccountNumber: z
      .string()
      .meta({
        description: 'The funding account number to be used for the payor.',
        examples: ['1234567890123'],
      })
      .exactOptional(),
    fundingAccountRoutingNumber: z
      .string()
      .meta({
        description: 'The funding account routing number to be used for the payor.',
        examples: ['123456789'],
      })
      .exactOptional(),
    includesReports: z.boolean().exactOptional(),
    kycState: z
      .string()
      .meta({
        description:
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        examples: ['PASSED_KYC'],
        readOnly: true,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: 'The payor’s language preference. Must be one of [EN, FR].',
        examples: ['EN'],
      })
      .exactOptional(),
    manualLockout: z
      .boolean()
      .meta({ description: 'Whether or not the payor has been manually locked by the backoffice.' })
      .exactOptional(),
    maxMasterPayorAdmins: z.int().exactOptional(),
    payeeGracePeriodDays: z
      .int()
      .meta({ description: 'The grace period for paying payees in days.', readOnly: true })
      .exactOptional(),
    payeeGracePeriodProcessingEnabled: z
      .boolean()
      .meta({ description: 'Whether grace period processing is enabled.', readOnly: true })
      .exactOptional(),
    payorId: z.uuid().meta({ readOnly: true }).exactOptional(),
    payorName: z
      .string()
      .meta({ description: 'The name of the payor.', examples: ['Example, Corp'] }),
    primaryContactEmail: z
      .email()
      .meta({
        description: 'Primary contact email for the payor.',
        examples: ['joe.buck@example.com'],
      })
      .exactOptional(),
    primaryContactName: z
      .string()
      .meta({ description: 'Name of primary contact for the payor.', examples: ['Joe Buck'] })
      .exactOptional(),
    primaryContactPhone: z
      .string()
      .meta({
        description: 'Primary contact phone number for the payor.',
        examples: ['123-123-1234'],
      })
      .exactOptional(),
    reminderEmailsOptOut: z
      .boolean()
      .meta({
        description: 'Whether or not the payor has opted-out of reminder emails being sent.',
        readOnly: true,
      })
      .exactOptional(),
    supportContact: z
      .string()
      .meta({
        description: 'The payor’s support contact email address.',
        examples: ['support@example.com'],
      })
      .exactOptional(),
    transmissionTypes: TransmissionTypesSchema.exactOptional(),
  })
  .meta({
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
  })

export type PayorV1 = z.infer<typeof PayorV1Schema>

export const TransmissionTypes2Schema = z
  .object({
    ACH: z
      .boolean()
      .meta({ description: 'Whether the Payor is allowed to pay via ACH', examples: [true] }),
    SAME_DAY_ACH: z
      .boolean()
      .meta({
        description: 'Whether the Payor is allowed to pay via same day ACH',
        examples: [true],
      }),
    WIRE: z
      .boolean()
      .meta({ description: 'Whether the Payor is allowed to pay via wire', examples: [true] }),
  })
  .meta({ examples: [{ ACH: true, SAME_DAY_ACH: true, WIRE: true }] })

export type TransmissionTypes2 = z.infer<typeof TransmissionTypes2Schema>

export const PayorV2Schema = z
  .object({
    address: PayorAddressV2Schema.exactOptional(),
    allowsLanguageChoice: z
      .boolean()
      .meta({ description: 'Whether or not the payor allows language choice in the UI.' })
      .exactOptional(),
    collectiveAlias: z
      .string()
      .meta({ description: 'How the payor has chosen to refer to payees.', examples: ['Payee'] })
      .exactOptional(),
    dbaName: z
      .string()
      .meta({ description: "The payor’s 'Doing Business As' name.", examples: ['Some Biz'] })
      .exactOptional(),
    includesReports: z.boolean().exactOptional(),
    kycState: z
      .string()
      .meta({
        description:
          'The kyc state of the payor. One of the following values: FAILED_KYC, PASSED_KYC, REQUIRES_KYC',
        examples: ['PASSED_KYC'],
        readOnly: true,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description: 'The payor’s language preference. Must be one of [EN, FR]',
        examples: ['EN'],
      })
      .exactOptional(),
    managingPayees: z.boolean().exactOptional(),
    manualLockout: z
      .boolean()
      .meta({ description: 'Whether or not the payor has been manually locked by the backoffice.' })
      .exactOptional(),
    maxMasterPayorAdmins: z.int().exactOptional(),
    openBankingEnabled: z
      .boolean()
      .meta({ description: 'Is Open Banking supported for this payor' })
      .exactOptional(),
    payeeGracePeriodDays: z
      .int()
      .meta({ description: 'The grace period for paying payees in days.', readOnly: true })
      .exactOptional(),
    payeeGracePeriodProcessingEnabled: z
      .boolean()
      .meta({ description: 'Whether grace period processing is enabled.', readOnly: true })
      .exactOptional(),
    paymentRails: z.string().meta({ description: 'The id of the payment rails' }).exactOptional(),
    payorId: z.uuid().meta({ readOnly: true }),
    payorName: z
      .string()
      .meta({ description: 'The name of the payor.', examples: ['Example, Corp'] }),
    payorXid: z
      .string()
      .meta({
        description:
          'A unique identifier that an external system uses to reference the payor in their system',
        examples: ['ABC_201234'],
      })
      .exactOptional(),
    primaryContactEmail: z
      .email()
      .meta({
        description: 'Primary contact email for the payor.',
        examples: ['joe.buck@example.com'],
      })
      .exactOptional(),
    primaryContactName: z
      .string()
      .meta({ description: 'Name of primary contact for the payor.', examples: ['Joe Buck'] })
      .exactOptional(),
    primaryContactPhone: z
      .string()
      .meta({
        description: 'Primary contact phone number for the payor.',
        examples: ['123-123-1234'],
      })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'The source of the payorXid, default is null which means Velo' })
      .exactOptional(),
    reminderEmailsOptOut: z
      .boolean()
      .meta({
        description: 'Whether or not the payor has opted-out of reminder emails being sent.',
        readOnly: true,
      })
      .exactOptional(),
    remoteSystemIds: z
      .array(z.string().meta({ examples: ['REMOTE_SYSTEM_ID'] }))
      .meta({ description: 'The payor’s supported remote systems by id' })
      .exactOptional(),
    supportContact: z
      .string()
      .meta({
        description: 'The payor’s support contact email address.',
        examples: ['support@example.com'],
      })
      .exactOptional(),
    transmissionTypes: TransmissionTypes2Schema.exactOptional(),
    usdTxnValueReportingThreshold: z
      .int()
      .meta({ description: 'USD in minor units', examples: [1000000] })
      .exactOptional(),
    wuCustomerId: z.string().exactOptional(),
  })
  .meta({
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
  })

export type PayorV2 = z.infer<typeof PayorV2Schema>

export const PayoutScheduleV3Schema = z
  .object({
    notificationsEnabled: z.boolean(),
    scheduleStatus: z
      .string()
      .meta({
        description:
          'The current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
        examples: ['SCHEDULED'],
      }),
    scheduledAt: z.iso.datetime({ offset: true }),
    scheduledByPrincipalId: z
      .string()
      .meta({
        description: 'ID of the user or application that scheduled the payout',
        examples: ['8946953b-1e3b-49cf-9da4-b704cbb78f3e'],
      }),
    scheduledFor: z.iso.datetime({ offset: true }),
  })
  .meta({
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
  })

export type PayoutScheduleV3 = z.infer<typeof PayoutScheduleV3Schema>

export const PayoutStatusSchema = z
  .string()
  .meta({
    description:
      'Current status of the Payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
  })

export type PayoutStatus = z.infer<typeof PayoutStatusSchema>

export const PayoutStatusV3Schema = z
  .string()
  .meta({
    description:
      'Current status of the payout. One of the following values: ACCEPTED, REJECTED, SUBMITTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, CONFIRMED, WITHDRAWN',
  })

export type PayoutStatusV3 = z.infer<typeof PayoutStatusV3Schema>

export const SourceAccountV3Schema = z
  .object({
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    sourceAccountId: z
      .uuid()
      .meta({
        description: 'The id of the payout',
        examples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'],
      }),
    sourceAccountName: z
      .string()
      .meta({
        description: 'The name of the source account as referencec in the payout',
        examples: ['AccountName'],
      }),
    totalPayoutCost: z
      .int()
      .meta({
        description:
          'The total amount (in mnor units) that will be debited from the source account for the payout',
        examples: [1000000],
      }),
  })
  .meta({
    examples: [
      {
        currency: 'USD',
        sourceAccountId: 'cf81e490-4ab8-49c2-bd68-9d1e725480cb',
        sourceAccountName: 'AccountName',
        totalPayoutCost: 1000000,
      },
    ],
  })

export type SourceAccountV3 = z.infer<typeof SourceAccountV3Schema>

export const QuoteFxSummaryV3Schema = z
  .object({
    creationTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of when the quote was created',
        examples: ['2022-10-30T09:45:09Z'],
      }),
    expiryTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp for when the quote will expire',
        examples: ['2022-10-30T09:50:09Z'],
      })
      .exactOptional(),
    fundingStatus: z
      .string()
      .meta({
        description:
          'Current status of the funding associated with this quote. One of the following values: UNFUNDED, INSTRUCTED, FUNDED',
        examples: ['FUNDED'],
      }),
    invertedRate: z
      .float32()
      .meta({
        description: 'The inverse conversion rate (from paymnent currency to source currency)',
        examples: [1.12],
      })
      .exactOptional(),
    paymentCurrency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    quoteId: z
      .uuid()
      .meta({
        description: 'The id of the created quote',
        examples: ['af80d455-29dd-4e72-a000-495a9829a7d0'],
      }),
    rate: z
      .float32()
      .meta({
        description: 'The conversion rate (from the source currency to the payment currency)',
        examples: [0.89],
      }),
    sourceCurrency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    status: z
      .string()
      .meta({
        description:
          'Current status of the fx quote. One of the following values: UNQUOTED, QUOTED, EXPIRED, EXECUTED, REJECTED',
        examples: ['QUOTED'],
      }),
    totalPaymentAmount: z
      .int()
      .meta({
        description: 'The amount (in minor units) that the payee will receive',
        examples: [890000],
      }),
    totalSourceAmount: z
      .int()
      .meta({
        description: 'The amount (in minor units) that will be paid from the source account',
        examples: [1000000],
      }),
  })
  .meta({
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
  })

export type QuoteFxSummaryV3 = z.infer<typeof QuoteFxSummaryV3Schema>

export const RejectedPaymentV3Schema = z
  .object({
    amount: z
      .int()
      .meta({ description: 'The amount of the payment in minor units', examples: [10000] }),
    currencyType: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    lineNumber: z
      .int()
      .meta({
        description:
          'If the payment was submitted in a csv payout then this will be the line number of the payment in the file',
        examples: [34],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A more general rejection message than the reason property',
        examples: ["Payment cannot be processed because of the Payee's OFAC or Compliance Status"],
      })
      .exactOptional(),
    paymentMetadata: z
      .string()
      .min(0)
      .max(512)
      .meta({
        description:
          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
        examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
      })
      .exactOptional(),
    payorPaymentId: z
      .string()
      .min(0)
      .max(40)
      .meta({
        description: 'A reference identifier for the payor for the given payee payment',
        examples: ['123211321ABSD'],
      }),
    reason: z
      .string()
      .meta({
        description: 'The reason for the payment being rejected',
        examples: ['The payee has not been onboarded'],
      }),
    reasonCode: z
      .string()
      .meta({ description: 'The reason code as determined by Velo', examples: ['VE1012'] })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({
        description: 'The remoteId supplied by the payor that identifies the payee',
        examples: ['remoteIdVal123'],
      }),
    remoteSystemId: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: '<p>The identifier for the remote payments system if not Velo</p>\n',
        examples: ['OB012'],
      })
      .exactOptional(),
    sourceAccountName: z
      .string()
      .meta({
        description: 'The identifier of the source account to debit the payment from',
        examples: ['Chase Bank Account'],
      }),
  })
  .meta({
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
  })

export type RejectedPaymentV3 = z.infer<typeof RejectedPaymentV3Schema>

export const PayoutSummaryResponseV3Schema = z
  .object({
    acceptedPayments: z.array(AcceptedPaymentV3Schema),
    accounts: z.array(SourceAccountV3Schema),
    fxSummaries: z.array(QuoteFxSummaryV3Schema),
    paymentsAccepted: z
      .int()
      .meta({
        description: 'The number of payments that were accepted in the payout',
        examples: [9],
      })
      .exactOptional(),
    paymentsRejected: z
      .int()
      .meta({
        description: 'The number of payments that were rejected in the payout',
        examples: [1],
      })
      .exactOptional(),
    paymentsSubmitted: z
      .int()
      .meta({
        description: 'The number of payments that were submitted in the payout',
        examples: [10],
      })
      .exactOptional(),
    paymentsWithdrawn: z
      .int()
      .meta({
        description: 'The number of payments that were withdrawn in the payout',
        examples: [0],
      }),
    payoutId: z
      .uuid()
      .meta({
        description: 'The id of the payout',
        examples: ['cf81e490-4ab8-49c2-bd68-9d1e725480cb'],
      })
      .exactOptional(),
    rejectedPayments: z.array(RejectedPaymentV3Schema),
    schedule: PayoutScheduleV3Schema.exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the payout (one of SUBMITTED, ACCEPTED, REJECTED, QUOTED, INSTRUCTED, COMPLETED, INCOMPLETE, WITHDRAWN)',
        examples: ['COMPLETED'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PayoutSummaryResponseV3 = z.infer<typeof PayoutSummaryResponseV3Schema>

export const PayoutTypeSchema = z
  .string()
  .meta({
    description: 'The type of payout. One of the following values: STANDARD, AS, ON_BEHALF_OF',
  })

export type PayoutType = z.infer<typeof PayoutTypeSchema>

export const PingResponseSchema = z
  .object({ id: z.uuid().exactOptional(), webhookId: z.uuid().exactOptional() })
  .meta({
    examples: [
      {
        id: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
        webhookId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type PingResponse = z.infer<typeof PingResponseSchema>

export const PostInstructFxModeSchema = z
  .string()
  .meta({
    description: 'The mode by which the FX rate is to be determined (MANUAL or AUTO)',
    examples: ['MANUAL'],
  })

export type PostInstructFxMode = z.infer<typeof PostInstructFxModeSchema>

export const PostInstructFxStatusSchema = z
  .string()
  .meta({
    description:
      'The state to which the Post-Instruct FX process has reached (INITIATED or COMPLETED)',
    examples: ['INITIATED'],
  })

export type PostInstructFxStatus = z.infer<typeof PostInstructFxStatusSchema>

export const QueryBatchResponseV3Schema = z
  .object({
    failureCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [2] })
      .exactOptional(),
    failures: z.array(FailedSubmissionV3Schema).exactOptional(),
    pendingCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [2] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED' })
      .exactOptional(),
  })
  .meta({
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
  })

export type QueryBatchResponseV3 = z.infer<typeof QueryBatchResponseV3Schema>

export const QueryBatchResponseV4Schema = z
  .object({
    failureCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [2] })
      .exactOptional(),
    failures: z.array(FailedSubmissionV4Schema).exactOptional(),
    pendingCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [2] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Batch Status. One of the following values: SUBMITTED, ACCEPTED' })
      .exactOptional(),
  })
  .meta({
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
  })

export type QueryBatchResponseV4 = z.infer<typeof QueryBatchResponseV4Schema>

export const QuoteResponseV3Schema = z
  .object({ fxSummaries: z.array(QuoteFxSummaryV3Schema).exactOptional() })
  .meta({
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
  })

export type QuoteResponseV3 = z.infer<typeof QuoteResponseV3Schema>

export const RegionV2Schema = z
  .object({
    abbreviation: z
      .string()
      .meta({ examples: ['CA'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['California'] })
      .exactOptional(),
  })
  .meta({ examples: [{ abbreviation: 'CA', name: 'California' }] })

export type RegionV2 = z.infer<typeof RegionV2Schema>

export const RegisterSmsRequestSchema = z
  .object({
    smsNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({
        description: 'The phone number of a device that the user can receive sms messages on\n',
        examples: ['11235555555'],
      }),
  })
  .meta({ examples: [{ smsNumber: '11235555555' }] })

export type RegisterSmsRequest = z.infer<typeof RegisterSmsRequestSchema>

export const ResendTokenRequestSchema = z
  .object({
    tokenType: z
      .enum(['INVITE_MFA_USER', 'MFA_REGISTRATION'])
      .meta({ description: 'The type of the token to resend', examples: ['INVITE_MFA_USER'] }),
    verificationCode: z
      .string()
      .length(6)
      .nullable()
      .meta({
        description:
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        examples: ['123456'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ tokenType: 'INVITE_MFA_USER', verificationCode: '123456' }] })

export type ResendTokenRequest = z.infer<typeof ResendTokenRequestSchema>

export const ResetPasswordRequestSchema = z
  .object({
    email: z
      .email()
      .meta({
        description: 'the email address of the user requesting the reset password',
        examples: ['foo@example.com'],
      }),
  })
  .meta({ examples: [{ email: 'foo@example.com' }] })

export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>

export const RoleUpdateRequestSchema = z
  .object({
    roles: z
      .array(z.string())
      .meta({
        description:
          '<p>The role(s) for the user</p>\n<p>The role must exist</p>\n<p>The role can be a custom role or a system role but the invoker must have the permissions to assign the role</p>\n<p>System roles are: backoffice.admin, payor.master_admin, payor.admin, payor.support</p>\n',
        examples: [['payor.admin']],
      }),
    verificationCode: z
      .string()
      .length(6)
      .nullable()
      .meta({
        description:
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        examples: ['123456'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ roles: ['payor.admin'], verificationCode: '123456' }] })

export type RoleUpdateRequest = z.infer<typeof RoleUpdateRequestSchema>

export const SchedulePayoutRequestV3Schema = z
  .object({
    notificationsEnabled: z
      .boolean()
      .meta({
        description:
          'Flag to indicate whether to receive notifications when scheduled payout is processed',
      }),
    scheduledFor: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
        examples: ['2025-01-01T10:00:00Z'],
      }),
  })
  .meta({ examples: [{ notificationsEnabled: true, scheduledFor: '2025-01-01T10:00:00Z' }] })

export type SchedulePayoutRequestV3 = z.infer<typeof SchedulePayoutRequestV3Schema>

export const ScheduleStatusSchema = z
  .string()
  .meta({
    description:
      'Current status of the payout schedule. One of the following values: SCHEDULED, EXECUTED, FAILED',
    examples: ['SCHEDULED'],
  })

export type ScheduleStatus = z.infer<typeof ScheduleStatusSchema>

export const SelfMFATypeUnregisterRequestSchema = z
  .object({
    mfaType: z
      .enum(['SMS', 'YUBIKEY', 'TOTP'])
      .meta({ description: 'The type of the MFA device', examples: ['TOTP'] }),
  })
  .meta({ examples: [{ mfaType: 'TOTP' }] })

export type SelfMFATypeUnregisterRequest = z.infer<typeof SelfMFATypeUnregisterRequestSchema>

export const SelfUpdatePasswordRequestSchema = z
  .object({
    newPassword: z
      .string()
      .min(8)
      .max(128)
      .meta({ description: 'The new password', examples: ['My_new_password'] }),
    oldPassword: z
      .string()
      .min(8)
      .max(128)
      .meta({ description: "The user's current password", examples: ['My_current_password'] }),
  })
  .meta({ examples: [{ newPassword: 'My_new_password', oldPassword: 'My_current_password' }] })

export type SelfUpdatePasswordRequest = z.infer<typeof SelfUpdatePasswordRequestSchema>

export const SetNotificationsRequestSchema = z
  .object({
    minimumBalance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9999999999n))
      .meta({ description: 'Amount to set as minimum balance in minor units' }),
  })
  .meta({ examples: [{ minimumBalance: 800828190 }] })

export type SetNotificationsRequest = z.infer<typeof SetNotificationsRequestSchema>

export const SetNotificationsRequest2Schema = z.object({
  minimumBalance: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n).max(9999999999n))
    .meta({
      description: 'Amount to set as minimum balance for notifications in minor units',
      examples: [10000000],
    }),
})

export type SetNotificationsRequest2 = z.infer<typeof SetNotificationsRequest2Schema>

export const SourceAccountTypeV3Schema = z
  .string()
  .meta({
    description: 'Type of source account. One of the following values: FBO,PRIVATE,WUBS_DECOUPLED',
  })

export type SourceAccountTypeV3 = z.infer<typeof SourceAccountTypeV3Schema>

export const SupportedCountrySchema = z
  .object({
    currencies: z.array(IsoCurrencySchema).exactOptional(),
    isoCountryCode: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ currencies: ['USD', 'USD'], isoCountryCode: 'US' }] })

export type SupportedCountry = z.infer<typeof SupportedCountrySchema>

export const SupportedCountriesResponseSchema = z
  .object({ countries: z.array(SupportedCountrySchema).exactOptional() })
  .meta({
    examples: [
      {
        countries: [
          { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
          { currencies: ['USD', 'USD'], isoCountryCode: 'US' },
        ],
      },
    ],
  })

export type SupportedCountriesResponse = z.infer<typeof SupportedCountriesResponseSchema>

export const SupportedCountryV2Schema = z
  .object({
    currencies: z.array(IsoCurrencySchema).exactOptional(),
    isoCountryCode: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .length(2)
      .meta({
        description:
          'Valid ISO 3166 2 character country code. See the <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['US'],
      })
      .exactOptional(),
    regions: z.array(RegionV2Schema).exactOptional(),
  })
  .meta({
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
  })

export type SupportedCountryV2 = z.infer<typeof SupportedCountryV2Schema>

export const SupportedCountriesResponseV2Schema = z
  .object({ countries: z.array(SupportedCountryV2Schema).exactOptional() })
  .meta({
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
  })

export type SupportedCountriesResponseV2 = z.infer<typeof SupportedCountriesResponseV2Schema>

export const SupportedCurrencyV2Schema = z
  .object({
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      })
      .exactOptional(),
    maxPaymentAmount: z
      .int()
      .meta({ description: 'The max amount allowed in this currency', examples: [100000] })
      .exactOptional(),
  })
  .meta({ examples: [{ currency: 'USD', maxPaymentAmount: 100000 }] })

export type SupportedCurrencyV2 = z.infer<typeof SupportedCurrencyV2Schema>

export const SupportedCurrencyResponseV2Schema = z
  .object({ currencies: z.array(SupportedCurrencyV2Schema).exactOptional() })
  .meta({
    examples: [
      {
        currencies: [
          { currency: 'USD', maxPaymentAmount: 100000 },
          { currency: 'USD', maxPaymentAmount: 100000 },
        ],
      },
    ],
  })

export type SupportedCurrencyResponseV2 = z.infer<typeof SupportedCurrencyResponseV2Schema>

export const SupportedLanguageSchema = z
  .string()
  .meta({
    description:
      'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
    examples: ['en-US'],
  })

export type SupportedLanguage = z.infer<typeof SupportedLanguageSchema>

export const TransferRequestV2Schema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9999999999n))
      .meta({ description: 'Amount to transfer, in minor units' }),
    currency: z
      .string()
      .length(3)
      .meta({ examples: ['USD'] }),
    toSourceAccountId: z
      .uuid()
      .meta({ description: "The 'to' source account id, which will be credited" }),
  })
  .meta({
    examples: [
      {
        amount: 800828191,
        currency: 'USD',
        toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type TransferRequestV2 = z.infer<typeof TransferRequestV2Schema>

export const TransferRequestV3Schema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9999999999n))
      .meta({ description: 'Amount to transfer, in minor units' }),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .length(3)
      .meta({
        description:
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        examples: ['USD'],
      }),
    toSourceAccountId: z
      .uuid()
      .meta({ description: "The 'to' source account id, which will be credited" }),
  })
  .meta({
    examples: [
      {
        amount: 800828191,
        currency: 'USD',
        toSourceAccountId: '046b6c7f-0b8a-43b9-b35d-6489e6daee91',
      },
    ],
  })

export type TransferRequestV3 = z.infer<typeof TransferRequestV3Schema>

export const UnregisterMFARequestSchema = z
  .object({
    mfaType: z
      .enum(['YUBIKEY', 'TOTP'])
      .meta({ description: 'The type of the MFA device', examples: ['TOTP'] }),
    verificationCode: z
      .string()
      .length(6)
      .nullable()
      .meta({
        description:
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        examples: ['123456'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ mfaType: 'TOTP', verificationCode: '123456' }] })

export type UnregisterMFARequest = z.infer<typeof UnregisterMFARequestSchema>

export const UpdatePayeeDetailsRequestV3Schema = z
  .object({
    address: PayeeAddressV3Schema.exactOptional(),
    challenge: ChallengeV3Schema.exactOptional(),
    company: CompanyV3Schema.exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    individual: IndividualV3Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    payeeType: PayeeTypeEnumSchema.exactOptional(),
  })
  .meta({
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
  })

export type UpdatePayeeDetailsRequestV3 = z.infer<typeof UpdatePayeeDetailsRequestV3Schema>

export const UpdatePayeeDetailsRequestV4Schema = z
  .object({
    address: PayeeAddressV4Schema.exactOptional(),
    challenge: ChallengeV4Schema.exactOptional(),
    company: CompanyV4Schema.exactOptional(),
    contactSmsNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .meta({
        description:
          'The phone number of a device that the payee wishes to receive sms messages on\n',
        examples: ['11235555555'],
      })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    individual: IndividualV4Schema.exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        examples: ['en-US'],
      })
      .exactOptional(),
    payeeType: PayeeTypeEnumSchema.exactOptional(),
  })
  .meta({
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
  })

export type UpdatePayeeDetailsRequestV4 = z.infer<typeof UpdatePayeeDetailsRequestV4Schema>

export const UpdateRemoteIdRequestV3Schema = z
  .object({
    payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['remoteId123'] }),
  })
  .meta({
    examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' }],
  })

export type UpdateRemoteIdRequestV3 = z.infer<typeof UpdateRemoteIdRequestV3Schema>

export const UpdateRemoteIdRequestV4Schema = z
  .object({
    payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
    remoteId: z
      .string()
      .min(1)
      .max(100)
      .meta({ examples: ['remoteId123'] }),
  })
  .meta({
    examples: [{ payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e', remoteId: 'remoteId123' }],
  })

export type UpdateRemoteIdRequestV4 = z.infer<typeof UpdateRemoteIdRequestV4Schema>

export const UpdateWebhookRequestSchema = z
  .object({
    authorizationHeader: z
      .string()
      .regex(/.*/)
      .min(4)
      .max(1000)
      .nullable()
      .meta({ description: 'the authorization header to include with the notification.' })
      .exactOptional(),
    categories: z
      .array(CategorySchema)
      .nullable()
      .meta({ description: 'The notification categories to enable.' })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'whether the webhook is enabled.' }).exactOptional(),
    webhookUrl: z
      .string()
      .min(6)
      .max(2000)
      .meta({ description: 'the webhook URL to use.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        authorizationHeader: 'authorizationHeader',
        categories: [null, null],
        enabled: true,
        webhookUrl: 'webhookUrl',
      },
    ],
  })

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const UserDetailsUpdateRequestSchema = z
  .object({
    email: z
      .email()
      .nullable()
      .meta({ description: 'the email address of the user', examples: ['foo@example.com'] })
      .exactOptional(),
    firstName: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ examples: ['John'] })
      .exactOptional(),
    lastName: z
      .string()
      .min(1)
      .max(128)
      .nullable()
      .meta({ examples: ['Doe'] })
      .exactOptional(),
    mfaType: MFATypeSchema.exactOptional(),
    primaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({ description: 'The main contact number for the user\n', examples: ['11235555555'] })
      .exactOptional(),
    secondaryContactNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({
        description: 'The secondary contact number for the user\n',
        examples: ['11235555550'],
      })
      .exactOptional(),
    smsNumber: z
      .string()
      .regex(/^\+[1-9]\d{1,14}$/)
      .nullable()
      .meta({
        description: 'The phone number of a device that the user can receive sms messages on\n',
        examples: ['11235555555'],
      })
      .exactOptional(),
    verificationCode: z
      .string()
      .length(6)
      .nullable()
      .meta({
        description:
          "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
        examples: ['123456'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type UserDetailsUpdateRequest = z.infer<typeof UserDetailsUpdateRequestSchema>

export const UserStatusSchema = z
  .enum(['ENABLED', 'DISABLED', 'PENDING'])
  .meta({
    description:
      'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
    examples: ['ENABLED'],
  })

export type UserStatus = z.infer<typeof UserStatusSchema>

export const UserTypeSchema = z.enum(['BACKOFFICE', 'PAYOR', 'PAYEE']).meta({ examples: ['PAYOR'] })

export type UserType = z.infer<typeof UserTypeSchema>

export const ValidatePasswordResponseSchema = z
  .object({
    score: z
      .int32()
      .min(0)
      .max(4)
      .meta({
        description:
          'More secure passwords are given a higher score. <P>\nFor a password to be acceptable for use in Velo, it must score at least 3\n',
        examples: [2],
      })
      .exactOptional(),
    suggestions: z
      .array(
        z
          .string()
          .meta({
            description:
              'Any suggested changes to password text which would make the password more secure\n',
            examples: ['[password has been used before]'],
          }),
      )
      .exactOptional(),
    valid: z
      .boolean()
      .meta({ description: 'if true then the password can be accepted' })
      .exactOptional(),
    warning: z
      .string()
      .meta({
        description: 'Any warning message as a reason for the given score.',
        examples: ['Historic Password'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        score: 2,
        suggestions: ['[password has been used before]', '[password has been used before]'],
        valid: true,
        warning: 'Historic Password',
      },
    ],
  })

export type ValidatePasswordResponse = z.infer<typeof ValidatePasswordResponseSchema>

export const VerificationCodeSchema = z
  .string()
  .length(6)
  .nullable()
  .meta({
    description:
      "<p>Optional property that MUST be suppied when manually verifying a user</p>\n<p>The user's smsNumber is registered via a separate endpoint and an OTP sent to them</p>\n",
    examples: ['123456'],
  })

export type VerificationCode = z.infer<typeof VerificationCodeSchema>

export const WatchlistStatusV3Schema = z
  .string()
  .meta({
    description:
      'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
  })

export type WatchlistStatusV3 = z.infer<typeof WatchlistStatusV3Schema>

export const WatchlistStatusV4Schema = z
  .string()
  .meta({
    description:
      'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
  })

export type WatchlistStatusV4 = z.infer<typeof WatchlistStatusV4Schema>

export const WebhookResponseSchema = z
  .object({
    authorizationHeader: z.string().exactOptional(),
    categories: z.array(CategorySchema).exactOptional(),
    enabled: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    payorId: z.uuid().exactOptional(),
    webhookUrl: z.string().exactOptional(),
  })
  .meta({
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
  })

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = z
  .object({
    content: z.array(WebhookResponseSchema).exactOptional(),
    links: z.array(PagedPayeeResponseV3LinksSchema).exactOptional(),
    page: PagedPayeeInvitationStatusResponseV3PageSchema.exactOptional(),
  })
  .meta({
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
  })

export type WebhooksResponse = z.infer<typeof WebhooksResponseSchema>

export const WithdrawPaymentRequestSchema = z
  .object({
    reason: z
      .string()
      .min(2)
      .max(256)
      .meta({ description: 'Reason for withdrawal', examples: ['Payment submitted in error'] }),
  })
  .meta({ examples: [{ reason: 'Payment submitted in error' }] })

export type WithdrawPaymentRequest = z.infer<typeof WithdrawPaymentRequestSchema>

export const InlineResponse400Schema = z.object({
  correlationId: z
    .uuid()
    .nullable()
    .meta({
      description: 'a unique identifier to track a request or related sequence of requests',
      examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .min(1)
    .nullable()
    .meta({ description: 'one or more errors' })
    .exactOptional(),
  httpStatusCode: z
    .int()
    .meta({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      examples: [400],
    })
    .exactOptional(),
})

export type InlineResponse400 = z.infer<typeof InlineResponse400Schema>

export const InlineResponse401Schema = z.object({
  correlationId: z
    .uuid()
    .nullable()
    .meta({
      description: 'a unique identifier to track a request or related sequence of requests',
      examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .min(1)
    .nullable()
    .meta({ description: 'one or more errors' })
    .exactOptional(),
  httpStatusCode: z
    .int()
    .meta({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      examples: [401],
    })
    .exactOptional(),
})

export type InlineResponse401 = z.infer<typeof InlineResponse401Schema>

export const InlineResponse403Schema = z.object({
  correlationId: z
    .uuid()
    .nullable()
    .meta({
      description: 'a unique identifier to track a request or related sequence of requests',
      examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .min(1)
    .nullable()
    .meta({ description: 'one or more errors' })
    .exactOptional(),
  httpStatusCode: z
    .int()
    .meta({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      examples: [403],
    })
    .exactOptional(),
})

export type InlineResponse403 = z.infer<typeof InlineResponse403Schema>

export const InlineResponse404Schema = z.object({
  correlationId: z
    .uuid()
    .nullable()
    .meta({
      description: 'a unique identifier to track a request or related sequence of requests',
      examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .min(1)
    .nullable()
    .meta({ description: 'one or more errors' })
    .exactOptional(),
  httpStatusCode: z
    .int()
    .meta({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      examples: [404],
    })
    .exactOptional(),
})

export type InlineResponse404 = z.infer<typeof InlineResponse404Schema>

export const InlineResponse409Schema = z.object({
  correlationId: z
    .uuid()
    .nullable()
    .meta({
      description: 'a unique identifier to track a request or related sequence of requests',
      examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .min(1)
    .nullable()
    .meta({ description: 'one or more errors' })
    .exactOptional(),
  httpStatusCode: z
    .int()
    .meta({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      examples: [409],
    })
    .exactOptional(),
})

export type InlineResponse409 = z.infer<typeof InlineResponse409Schema>

export const InlineResponse412Schema = z.object({
  correlationId: z
    .uuid()
    .nullable()
    .meta({
      description: 'a unique identifier to track a request or related sequence of requests',
      examples: ['ee53e01d-c078-43fd-abd4-47e92f4a06cf'],
    })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .min(1)
    .nullable()
    .meta({ description: 'one or more errors' })
    .exactOptional(),
  httpStatusCode: z
    .int()
    .meta({
      description:
        'this will mirror the Status-Code part of the Status-Line http response header and is included for extra clarity',
      examples: [412],
    })
    .exactOptional(),
})

export type InlineResponse412 = z.infer<typeof InlineResponse412Schema>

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
  query: z.object({ grant_type: z.string().default('client_credentials').exactOptional() }),
  response: AuthResponseSchema,
})

export const getV1DeltasFundingsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    updatedSince: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
})

export const getV1DeltasPaymentsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    updatedSince: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PaymentDeltaResponseV1Schema,
})

export const getV1FundingsFundingIdHandler = defineHandler({
  param: z.object({ fundingId: z.uuid() }),
  response: FundingResponseSchema,
})

export const postV1LogoutHandler = defineHandler({})

export const postV1PasswordResetHandler = defineHandler({ json: ResetPasswordRequestSchema })

export const getV1PaymentChannelRulesHandler = defineHandler({
  response: PaymentChannelRulesResponseSchema,
})

export const getV1PaymentauditFundingsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: GetFundingsResponseSchema,
})

export const getV1PaymentauditPayoutStatisticsHandler = defineHandler({
  query: z.object({ payorId: z.uuid().exactOptional() }),
  response: GetPayoutStatisticsSchema,
})

export const postV1PaymentsPaymentIdWithdrawHandler = defineHandler({
  param: z.object({ paymentId: z.uuid() }),
  json: WithdrawPaymentRequestSchema,
})

export const getV1PayorLinksHandler = defineHandler({
  query: z.object({
    descendantsOfPayor: z.uuid().exactOptional(),
    parentOfPayor: z.uuid().exactOptional(),
    fields: z.string().exactOptional(),
  }),
  response: PayorLinksResponseSchema,
})

export const postV1PayorLinksHandler = defineHandler({ json: CreatePayorLinkRequestSchema })

export const getV1PayorsPayorIdHandler = defineHandler({
  param: z.object({ payorId: z.uuid() }),
  response: PayorV1Schema,
})

export const postV1PayorsPayorIdApplicationsHandler = defineHandler({
  param: z.object({ payorId: z.uuid() }),
  json: PayorCreateApplicationRequestSchema,
})

export const postV1PayorsPayorIdApplicationsApplicationIdKeysHandler = defineHandler({
  param: z.object({ payorId: z.uuid(), applicationId: z.uuid() }),
  json: PayorCreateApiKeyRequestSchema,
  response: PayorCreateApiKeyResponseSchema,
})

export const getV1PayorsPayorIdBrandingHandler = defineHandler({
  param: z.object({ payorId: z.uuid() }),
  response: PayorBrandingResponseSchema,
})

export const postV1PayorsPayorIdBrandingLogosHandler = defineHandler({
  param: z.object({ payorId: z.uuid() }),
  form: PayorLogoRequestSchema,
})

export const postV1PayorsPayorIdReminderEmailsUpdateHandler = defineHandler({
  param: z.object({ payorId: z.uuid() }),
  json: PayorEmailOptOutRequestSchema,
})

export const postV1SourceAccountsSourceAccountIdNotificationsHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  json: SetNotificationsRequestSchema,
})

export const getV1SupportedCountriesHandler = defineHandler({
  response: SupportedCountriesResponseSchema,
})

export const postV1ValidateHandler = defineHandler({
  header: z.object({ authorization: z.string().exactOptional() }),
  json: AccessTokenValidationRequestSchema,
  response: AccessTokenResponseSchema,
})

export const getV1WebhooksHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    payorId: z.uuid(),
  }),
  response: WebhooksResponseSchema,
})

export const postV1WebhooksHandler = defineHandler({ json: CreateWebhookRequestSchema })

export const getV1WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.uuid() }),
  response: WebhookResponseSchema,
})

export const postV1WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.uuid() }),
  json: UpdateWebhookRequestSchema,
})

export const postV1WebhooksWebhookIdPingHandler = defineHandler({
  param: z.object({ webhookId: z.uuid() }),
  response: PingResponseSchema,
})

export const getV2CurrenciesHandler = defineHandler({ response: SupportedCurrencyResponseV2Schema })

export const getV2FundingAccountsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    country: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['USD'] })
      .exactOptional(),
    type: FundingAccountTypeV2Schema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z
      .string()
      .regex(/[a-zA-Z]+[:desc|:asc]/)
      .default('accountName:asc')
      .exactOptional(),
    sensitive: z.stringbool().default(false).exactOptional(),
  }),
  response: ListFundingAccountsResponseV2Schema,
})

export const postV2FundingAccountsHandler = defineHandler({
  json: CreateFundingAccountRequestV2Schema,
})

export const getV2FundingAccountsFundingAccountIdHandler = defineHandler({
  param: z.object({ fundingAccountId: z.uuid() }),
  query: z.object({ sensitive: z.stringbool().default(false).exactOptional() }),
  response: FundingAccountResponseV2Schema,
})

export const getV2PayorsPayorIdHandler = defineHandler({
  param: z.object({ payorId: z.uuid() }),
  response: PayorV2Schema,
})

export const getV2SourceAccountsHandler = defineHandler({
  query: z.object({
    physicalAccountName: z.string().exactOptional(),
    physicalAccountId: z.uuid().exactOptional(),
    payorId: z.uuid().exactOptional(),
    fundingAccountId: z.uuid().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z
      .string()
      .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
      .default('fundingRef:asc')
      .exactOptional(),
  }),
  response: ListSourceAccountResponseV2Schema,
})

export const getV2SourceAccountsSourceAccountIdHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  response: SourceAccountResponseV2Schema,
})

export const postV2SourceAccountsSourceAccountIdFundingRequestHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  json: FundingRequestV2Schema,
})

export const postV2SourceAccountsSourceAccountIdTransfersHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  json: TransferRequestV2Schema,
})

export const getV2SupportedCountriesHandler = defineHandler({
  response: SupportedCountriesResponseV2Schema,
})

export const getV2UsersHandler = defineHandler({
  query: z.object({
    type: UserTypeSchema.exactOptional(),
    status: UserStatusSchema.exactOptional(),
    entityId: z.uuid().exactOptional(),
    payeeType: PayeeTypeSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z
      .string()
      .regex(/[a-zA-Z]+[:desc|:asc]/)
      .default('email:asc')
      .exactOptional(),
  }),
  response: PagedUserResponseSchema,
})

export const postV2UsersInviteHandler = defineHandler({ json: InviteUserRequestSchema })

export const postV2UsersRegistrationSmsHandler = defineHandler({ json: RegisterSmsRequestSchema })

export const getV2UsersSelfHandler = defineHandler({ response: UserResponseSchema })

export const postV2UsersSelfMfaUnregisterHandler = defineHandler({
  header: z.object({ authorization: z.string().exactOptional() }),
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
  param: z.object({ userId: z.uuid() }),
  response: UserResponseSchema,
})

export const deleteV2UsersUserIdHandler = defineHandler({ param: z.object({ userId: z.uuid() }) })

export const postV2UsersUserIdDisableHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
})

export const postV2UsersUserIdEnableHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
})

export const postV2UsersUserIdMfaUnregisterHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: UnregisterMFARequestSchema,
})

export const postV2UsersUserIdRoleUpdateHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: RoleUpdateRequestSchema,
})

export const postV2UsersUserIdTokensHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: ResendTokenRequestSchema,
})

export const postV2UsersUserIdUnlockHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
})

export const postV2UsersUserIdUserDetailsUpdateHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: UserDetailsUpdateRequestSchema,
})

export const getV3PayeesHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    watchlistStatus: WatchlistStatusV3Schema.exactOptional(),
    disabled: z.stringbool().exactOptional(),
    onboardedStatus: OnboardedStatusV4Schema.exactOptional(),
    email: z
      .email()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Bob Smith'] })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({ examples: ['remoteId123'] })
      .exactOptional(),
    payeeType: PayeeType2Schema.exactOptional(),
    payeeCountry: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .meta({ examples: [25] })
      .exactOptional(),
    sort: z
      .string()
      .regex(/[a-zA-Z]+[:desc|:asc]/)
      .default('displayName:asc')
      .meta({ examples: ['displayName:asc'] })
      .exactOptional(),
  }),
  response: PagedPayeeResponseV3Schema,
})

export const postV3PayeesHandler = defineHandler({
  form: z.object({
    file: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CreatePayeesCSVRequestV3Schema),
      )
      .meta({ description: 'CSV File of payee data' })
      .exactOptional(),
    payorId: z.uuid().exactOptional(),
  }),
  json: CreatePayeesRequestV3Schema,
  response: CreatePayeesCSVResponseV3Schema,
})

export const getV3PayeesBatchBatchIdHandler = defineHandler({
  param: z.object({ batchId: z.uuid() }),
  response: QueryBatchResponseV3Schema,
})

export const getV3PayeesDeltasHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    updatedSince: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  response: PayeeDeltaResponseV3Schema,
})

export const getV3PayeesPayorsPayorIdInvitationStatusHandler = defineHandler({
  param: z.object({
    payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
  }),
  query: z.object({
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] })
      .exactOptional(),
    invitationStatus: InvitationStatusV4Schema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .meta({ examples: [25] })
      .exactOptional(),
  }),
  response: PagedPayeeInvitationStatusResponseV3Schema,
})

export const getV3PayeesPayeeIdHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  query: z.object({ sensitive: z.stringbool().exactOptional() }),
  response: PayeeDetailResponseV3Schema,
})

export const deleteV3PayeesPayeeIdHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
})

export const postV3PayeesPayeeIdInviteHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  json: InvitePayeeRequestV3Schema,
})

export const postV3PayeesPayeeIdPayeeDetailsUpdateHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  json: UpdatePayeeDetailsRequestV3Schema,
})

export const postV3PayeesPayeeIdRemoteIdUpdateHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  json: UpdateRemoteIdRequestV3Schema,
})

export const getV3PaymentauditPaymentsHandler = defineHandler({
  query: z.object({
    payeeId: z.uuid().exactOptional(),
    payorId: z.uuid().exactOptional(),
    payorName: z.string().exactOptional(),
    remoteId: z.string().exactOptional(),
    status: z
      .enum([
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
      ])
      .exactOptional(),
    sourceAccountName: z.string().exactOptional(),
    sourceAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sourceAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sourceCurrency: z.string().exactOptional(),
    paymentAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentCurrency: z.string().exactOptional(),
    submittedDateFrom: z.iso.date().exactOptional(),
    submittedDateTo: z.iso.date().exactOptional(),
    paymentMemo: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
    sensitive: z.stringbool().exactOptional(),
  }),
  response: ListPaymentsResponseV3Schema,
})

export const getV3PaymentauditPaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: z.uuid() }),
  query: z.object({ sensitive: z.stringbool().exactOptional() }),
  response: PaymentResponseV3Schema,
})

export const getV3PaymentauditPayoutsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    payoutMemo: z.string().exactOptional(),
    status: z
      .enum([
        'ACCEPTED',
        'REJECTED',
        'SUBMITTED',
        'QUOTED',
        'INSTRUCTED',
        'COMPLETED',
        'INCOMPLETE',
        'CONFIRMED',
        'WITHDRAWN',
      ])
      .exactOptional(),
    submittedDateFrom: z.iso.date().exactOptional(),
    submittedDateTo: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: GetPayoutsResponseV3Schema,
})

export const getV3PaymentauditPayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  query: z.object({
    remoteId: z.string().exactOptional(),
    status: z
      .enum([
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
      ])
      .exactOptional(),
    sourceAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sourceAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    submittedDateFrom: z.iso.date().exactOptional(),
    submittedDateTo: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
    sensitive: z.stringbool().exactOptional(),
  }),
  response: GetPaymentsForPayoutResponseV3Schema,
})

export const getV3PaymentauditTransactionsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid().exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
  }),
})

export const postV3PayoutsHandler = defineHandler({
  form: z.object({
    file: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              amount: z.coerce
                .bigint()
                .pipe(z.int64().min(1n))
                .meta({
                  description:
                    '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                  examples: [1299],
                }),
              currency: z
                .string()
                .regex(/^[A-Z]{3}$/)
                .length(3)
                .meta({
                  description:
                    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                  examples: ['USD'],
                }),
              paymentMemo: z
                .string()
                .min(0)
                .max(40)
                .meta({
                  description:
                    '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                  examples: ['my memo'],
                })
                .exactOptional(),
              paymentMetadata: z
                .string()
                .min(0)
                .max(512)
                .meta({
                  description:
                    '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                  examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
                })
                .exactOptional(),
              payorPaymentId: z
                .string()
                .min(0)
                .max(40)
                .meta({
                  description: 'A reference identifier for the payor for the given payee payment',
                  examples: ['123211321ABSD'],
                })
                .exactOptional(),
              remoteId: z
                .string()
                .min(1)
                .max(100)
                .meta({ description: 'Your identifier for the payee', examples: ['remoteId1234'] }),
              remoteSystemId: z
                .string()
                .min(1)
                .max(100)
                .meta({
                  description:
                    '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                })
                .exactOptional(),
              sourceAccountName: z
                .string()
                .min(1)
                .max(64)
                .meta({
                  description: 'Must match a valid source account name belonging to the payor',
                  examples: ['MyAccountName'],
                }),
              transmissionType: z
                .enum(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT'])
                .meta({
                  description: 'Optionally choose a specific transmission method for the payment',
                  examples: ['ACH'],
                })
                .exactOptional(),
            })
            .meta({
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
            }),
        ),
      )
      .meta({
        description:
          'Create a new payout from a CSV source file and return a location header with a link to get the payout',
      })
      .exactOptional(),
    payorId: z
      .uuid()
      .meta({
        description: 'Deprecated in v2.16. Any value supplied here will be ignored.',
        deprecated: true,
      })
      .exactOptional(),
    payoutFromPayorId: z
      .uuid()
      .meta({
        description:
          'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
      })
      .exactOptional(),
    payoutToPayorId: z
      .uuid()
      .meta({
        description:
          'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
      })
      .exactOptional(),
  }),
  json: CreatePayoutRequestV3Schema,
})

export const getV3PayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  response: PayoutSummaryResponseV3Schema,
})

export const postV3PayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  json: InstructPayoutRequestV3Schema,
})

export const deleteV3PayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
})

export const getV3PayoutsPayoutIdPaymentsHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  query: z.object({
    status: z.enum(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']).exactOptional(),
    remoteId: z.string().exactOptional(),
    payorPaymentId: z.string().exactOptional(),
    sourceAccountName: z.string().exactOptional(),
    transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE']).exactOptional(),
    paymentMemo: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: PagedPaymentsResponseV3Schema,
})

export const postV3PayoutsPayoutIdQuoteHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  response: QuoteResponseV3Schema,
})

export const postV3PayoutsPayoutIdScheduleHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  json: SchedulePayoutRequestV3Schema,
})

export const deleteV3PayoutsPayoutIdScheduleHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
})

export const getV3SourceAccountsHandler = defineHandler({
  query: z.object({
    physicalAccountName: z.string().exactOptional(),
    physicalAccountId: z.uuid().exactOptional(),
    payorId: z.uuid().exactOptional(),
    fundingAccountId: z.uuid().exactOptional(),
    includeUserDeleted: z.string().exactOptional(),
    type: SourceAccountTypeV3Schema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z
      .string()
      .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
      .default('fundingRef:asc')
      .exactOptional(),
  }),
  response: ListSourceAccountResponseV3Schema,
})

export const getV3SourceAccountsSourceAccountIdHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  response: SourceAccountResponseV3Schema,
})

export const deleteV3SourceAccountsSourceAccountIdHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
})

export const postV3SourceAccountsSourceAccountIdFundingRequestHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  json: FundingRequestV3Schema,
})

export const postV3SourceAccountsSourceAccountIdNotificationsHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  json: SetNotificationsRequest2Schema,
})

export const postV3SourceAccountsSourceAccountIdTransfersHandler = defineHandler({
  param: z.object({ sourceAccountId: z.uuid() }),
  json: TransferRequestV3Schema,
})

export const getV4PayeesHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    watchlistStatus: WatchlistStatusV3Schema.exactOptional(),
    disabled: z.stringbool().exactOptional(),
    onboardedStatus: OnboardedStatusV4Schema.exactOptional(),
    email: z
      .email()
      .meta({ examples: ['bob@example.com'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Bob Smith'] })
      .exactOptional(),
    remoteId: z
      .string()
      .meta({ examples: ['remoteId123'] })
      .exactOptional(),
    payeeType: PayeeType2Schema.exactOptional(),
    payeeCountry: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    ofacStatus: OfacStatusV4Schema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .meta({ examples: [25] })
      .exactOptional(),
    sort: z
      .string()
      .regex(/[a-zA-Z]+[:desc|:asc]/)
      .default('displayName:asc')
      .meta({ examples: ['displayName:asc'] })
      .exactOptional(),
  }),
  response: PagedPayeeResponseV4Schema,
})

export const postV4PayeesHandler = defineHandler({
  form: z.object({
    file: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CreatePayeesCSVRequestV4Schema),
      )
      .meta({ description: 'CSV File of payee data' })
      .exactOptional(),
    payorId: z.uuid().exactOptional(),
  }),
  json: CreatePayeesRequestV4Schema,
  response: CreatePayeesCSVResponseV4Schema,
})

export const getV4PayeesBatchBatchIdHandler = defineHandler({
  param: z.object({ batchId: z.uuid() }),
  response: QueryBatchResponseV4Schema,
})

export const getV4PayeesDeltasHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    updatedSince: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  response: PayeeDeltaResponseV4Schema,
})

export const getV4PayeesPayorsPayorIdInvitationStatusHandler = defineHandler({
  param: z.object({
    payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
  }),
  query: z.object({
    payeeId: z
      .uuid()
      .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] })
      .exactOptional(),
    invitationStatus: InvitationStatusV4Schema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .meta({ examples: [25] })
      .exactOptional(),
  }),
  response: PagedPayeeInvitationStatusResponseV4Schema,
})

export const getV4PayeesPayeeIdHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  query: z.object({ sensitive: z.stringbool().exactOptional() }),
  response: PayeeDetailResponseV4Schema,
})

export const deleteV4PayeesPayeeIdHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
})

export const postV4PayeesPayeeIdInviteHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  json: InvitePayeeRequestV4Schema,
})

export const postV4PayeesPayeeIdPayeeDetailsUpdateHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  json: UpdatePayeeDetailsRequestV4Schema,
})

export const postV4PayeesPayeeIdRemoteIdUpdateHandler = defineHandler({
  param: z.object({
    payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
  }),
  json: UpdateRemoteIdRequestV4Schema,
})

export const getV4PaymentauditFundingsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    sourceAccountName: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: GetFundingsResponseSchema,
})

export const getV4PaymentauditPaymentsHandler = defineHandler({
  query: z.object({
    payeeId: z.uuid().exactOptional(),
    payorId: z.uuid().exactOptional(),
    payorName: z.string().exactOptional(),
    remoteId: z.string().exactOptional(),
    remoteSystemId: z.string().exactOptional(),
    status: z
      .enum([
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
      ])
      .exactOptional(),
    transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
    sourceAccountName: z.string().exactOptional(),
    sourceAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sourceAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sourceCurrency: z.string().exactOptional(),
    paymentAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentCurrency: z.string().exactOptional(),
    submittedDateFrom: z.iso.date().exactOptional(),
    submittedDateTo: z.iso.date().exactOptional(),
    paymentMemo: z.string().exactOptional(),
    railsId: z.string().exactOptional(),
    scheduledForDateFrom: z.iso.date().exactOptional(),
    scheduledForDateTo: z.iso.date().exactOptional(),
    scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
    postInstructFxStatus: z
      .enum([
        'ANY',
        'INITIATED',
        'CANCELLED',
        'EXECUTED',
        'COMPLETED',
        'RETURNED',
        'RESUBMITTED',
        'REFUNDED',
      ])
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
    sensitive: z.stringbool().exactOptional(),
  }),
  response: ListPaymentsResponseV4Schema,
})

export const getV4PaymentauditPaymentsPaymentIdHandler = defineHandler({
  param: z.object({ paymentId: z.uuid() }),
  query: z.object({ sensitive: z.stringbool().exactOptional() }),
  response: PaymentResponseV4Schema,
})

export const getV4PaymentauditPayoutStatisticsHandler = defineHandler({
  query: z.object({ payorId: z.uuid().exactOptional() }),
  response: GetPayoutStatisticsSchema,
})

export const getV4PaymentauditPayoutsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid().exactOptional(),
    payoutMemo: z.string().exactOptional(),
    status: z
      .enum([
        'ACCEPTED',
        'REJECTED',
        'SUBMITTED',
        'QUOTED',
        'INSTRUCTED',
        'COMPLETED',
        'INCOMPLETE',
        'CONFIRMED',
        'WITHDRAWN',
      ])
      .exactOptional(),
    submittedDateFrom: z.iso.date().exactOptional(),
    submittedDateTo: z.iso.date().exactOptional(),
    fromPayorName: z.string().exactOptional(),
    scheduledForDateFrom: z.iso.date().exactOptional(),
    scheduledForDateTo: z.iso.date().exactOptional(),
    scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: GetPayoutsResponseSchema,
})

export const getV4PaymentauditPayoutsPayoutIdHandler = defineHandler({
  param: z.object({ payoutId: z.uuid() }),
  query: z.object({
    remoteId: z.string().exactOptional(),
    remoteSystemId: z.string().exactOptional(),
    status: z
      .enum([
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
      ])
      .exactOptional(),
    sourceAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sourceAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentAmountFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    paymentAmountTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    submittedDateFrom: z.iso.date().exactOptional(),
    submittedDateTo: z.iso.date().exactOptional(),
    transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    sort: z.string().exactOptional(),
    sensitive: z.stringbool().exactOptional(),
  }),
  response: GetPaymentsForPayoutResponseV4Schema,
})

export const getV4PaymentauditTransactionsHandler = defineHandler({
  query: z.object({
    payorId: z.uuid().exactOptional(),
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    include: z.enum(['payorOnly', 'payorAndDescendants']).exactOptional(),
  }),
})

export const getV4PaymentsDeltasHandler = defineHandler({
  query: z.object({
    payorId: z.uuid(),
    updatedSince: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: PaymentDeltaResponseSchema,
})
