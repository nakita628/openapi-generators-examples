import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UpdateVerificationRequestSchema,
  VerificationRequestSchema,
  VerificationResponseSchema,
  VerificationStatusResponseSchema,
  YodleeErrorSchema,
} from '../components'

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

export const verificationHandler = new Hono()
  .get(
    '/verification',
    describeRoute({
      deprecated: false,
      description:
        'The get verification status service is used to retrieve the verification status of all accounts for which the MS or CDV process has been initiated.<br>For the MS process, the account details object returns the aggregated information of the verified accounts. For the CDV process, the account details object returns the user provided account information.<br>',
      operationId: 'getVerificationStatus',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(VerificationStatusResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y901 : Service not supported<br>Y813 : Either of accountId or providerAccountId should be provided<br>Y800 : Invalid value for accountId<br>Y800 : Invalid value for verification.verificationType<br>Y800 : Invalid value for providerAccountId<br>Y835 : Account(s) not eligible for Matching verification<br>Y836 : No verification initiated',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Verification Status',
      tags: ['Verification'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountId: Type.Optional(Type.String()),
          providerAccountId: Type.Optional(Type.String()),
          verificationType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/verification',
    describeRoute({
      deprecated: false,
      description:
        "The put verification service is used to complete the challenge deposit verification (CDV) process.<br>This service is used only by the customer of CDV flow.<br>In the CDV process, the user-provided microtransaction details (i.e., credit and debit) is matched against the microtransactions posted by Yodlee. For a successful verification of the account's ownership both the microtransaction details should match.<br>The CDV process is currently supported only in the United States.<br><br><b>Notes:</b><ul><li>This endpoint cannot be used to test the CDV functionality in the developer sandbox or test environment. You will need a money transmitter license to implement the CDV functionality and also require the Yodlee Professional Services team's assistance to set up a dedicated environment.</li></ul>",
      operationId: 'verifyChallengeDeposit',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(VerificationResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y901 : Service not supported<br>Y812 : Required field/value - verification.verificationType missing in the verificationParam<br>Y812 : Required field/value - amount.amount missing in the verificationParam<br>Y812 : Required field/value - baseType missing in the verificationParam<br>Y812 : Required field/value - currency missing in the verificationParam<br>Y812 : Required field/value - providerAccountId missing in the verificationParam<br>Y812 : Required field/value - accountId missing in the verificationParam<br>Y800 : Invalid value for verificationParam<br>Y800 : Invalid value for verification.verificationType<br>Y800 : Invalid value for baseType<br>Y800 : Invalid value for providerAccountId<br>Y800 : Invalid value for accountId<br>Y813 : Transaction should be provided<br>Y801 : Invalid length for accountNumber<br>Y801 : Invalid length for amount<br>Y835 : Account(s) not eligible for Challenge Deposit verification<br>Y806 : Invalid Input<br>Y840 : Verification has been initiated already<br>Y837 : Account has been verified already<br>Y838 : The currency code provided does not match with the currency of the transaction executed on the target account<br>Y846 : The number of financial transactions made on the target account does not match with the number of transactions entered by the user.<br>Y842 : Number of retries exceeded the maximum Challenge Deposit verification limit<br>Y844 : Financial Instructions were not executed successfully on the target account<br>Y845 : Verification time expired. Please try initiating challenge deposit again<br>Y868 : No action is allowed, as the data is being migrated to the Open Banking provider<br>',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Verify Challenge Deposit',
      tags: ['Verification'],
    }),
    validator('json', toStandardSchemaV1(UpdateVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verification',
    describeRoute({
      deprecated: false,
      description:
        "The post verification service is used to initiate the matching service (MS) and the challenge deposit account verification (CDV) process to verify account ownership.<br>The MS and CDV process can verify ownership of only bank accounts (i.e., checking and savings).<br>The MS verification can be initiated only for an already aggregated account or a providerAccount.<br>The prerequisite for the MS verification process is to request the ACCT_PROFILE dataset with the HOLDER_NAME attribute.<br>In the MS verification process, a string-match of the account holder name with the registered user name is performed instantaneously. You can contact the Yodlee CustomerCare to configure the full name or only the last name match.<br>Once the CDV process is initiated Yodlee will post the microtransaction (i.e., credit and debit) in the user's account. The CDV process takes 2 to 3 days to complete as it requires the user to provide the microtransaction details.<br>The CDV process is currently supported only in the United States.<br>The verificationId in the response can be used to track the verification request.<br><br><b>Notes:</b><li>This endpoint cannot be used to test the CDV functionality in the developer sandbox or test environment. You will need a money transmitter license to implement the CDV functionality and also require the Yodlee Professional Services team's assistance to set up a dedicated environment.",
      operationId: 'initiateMatchingOrChallengeDepositeVerification',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(VerificationResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y901 : Service not supported<br>Y812 : Required field/value - verification.verificationType missing in the verificationParam<br>Y812 : Required field/value - accountNumber missing in the verificationParam<br>Y812 : Required field/value - accountType missing in the verificationParam<br>Y812 : Required field/value - bankTransferCode missing in the verificationParam<br>Y812 : Required field/value - bankTransferCode.id missing in the verificationParam<br>Y812 : Required field/value - bankTransferCode.type missing in the verificationParam<br>Y800 : Invalid value for verification.verificationType<br>Y800 : Invalid value for verificationParam<br>Y800 : Invalid value for bankTransferCode.type<br>Y800 : Invalid value for bankTransferCode.id<br>Y800 : Invalid value for accountType<br>Y800 : Invalid value for accountId<br>Y813 : Account details should be provided<br>Y801 : Invalid length for accountNumber<br>Y835 : Account(s) not eligible for Challenge Deposit verification<br>Y806 : Invalid Input<br>Y840 : Verification has been initiated already<br>Y837 : Account has been verified already',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Initiaite Matching Service and Challenge Deposit',
      tags: ['Verification'],
    }),
    validator('json', toStandardSchemaV1(VerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
