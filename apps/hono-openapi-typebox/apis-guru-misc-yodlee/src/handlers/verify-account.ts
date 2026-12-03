import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  VerifyAccountRequestSchema,
  VerifyAccountResponseSchema,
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

export const verifyAccountHandler = new Hono().post(
  '/verifyAccount/:providerAccountId',
  describeRoute({
    deprecated: false,
    description:
      "The verify account service is used to verify the account's ownership by  matching the transaction details with the accounts aggregated for the user.<br><ul><li>If a match is identified, the service returns details of all the accounts along with the matched transaction's details.<li>If no transaction match is found, an empty response will be returned.<li>A maximum of 5 transactionCriteria can be passed in a request.<li>The baseType, date, and amount parameters should mandatorily be passed.<li>The optional dateVariance parameter cannot be more than 7 days. For example, +7, -4, or +/-2.<li>Pass the container or accountId parameters for better performance.<li>This service supports the localization feature and accepts locale as a header parameter.</li></ul>",
    operationId: 'initiateAccountVerification',
    responses: {
      '200': {
        content: {
          'application/json;charset=UTF-8': {
            schema: resolver(toStandardSchemaV1(VerifyAccountResponseSchema)),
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
          'Y800 : Invalid value for container<br>Y800 : Invalid value for accountId<br>Y800 : Invalid value for amount<br>Y800 : Invalid value for dateVariance<br>Y801 : Invalid length for keyword<br>Y804 : Permitted values of dateVariance between 1 - 7<br>Y806 : Invalid input<br>Y807 : Resource not found<br>Y809 : Invalid date range<br>Y812 : Required field/value - transactionCriteria missing in the input<br>Y812 : Required field/value - amount missing in the transactionCriteria<br>Y812 : Required field/value - amount date in the transactionCriteria<br>Y812 : Required field/value - baseType missing in the transactionCriteria<br>Y823 : Transaction not applicable for container <br>Y824 : The maximum number of transactionCriteria permitted is 5<br>Y857 : Transactions are not refreshed in the past 24 hours<br>Y858 : Only active accounts can be verified<br>Y901 : Service not supported<br>',
      },
      '401': { content: {}, description: 'Unauthorized' },
      '404': { content: {}, description: 'Not Found' },
    },
    summary: 'Verify Accounts Using Transactions',
    tags: ['Verify Account'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ providerAccountId: Type.String() }))),
  validator('json', toStandardSchemaV1(VerifyAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
