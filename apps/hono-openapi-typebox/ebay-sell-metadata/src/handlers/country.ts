import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SalesTaxJurisdictionsSchema } from '../components'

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

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  describeRoute({
    description:
      'This method retrieves all the sales tax jurisdictions for the country that you specify in the <b>countryCode</b> path parameter. Countries with valid sales tax jurisdictions are Canada and the US.  <br/><br/>The response from this call tells you the jurisdictions for which a seller can configure tax tables. Although setting up tax tables is optional, you can use the <b>createOrReplaceSalesTax</b> in the <b>Account API</b> call to configure the tax tables for the jurisdictions you sell to.',
    operationId: 'getSalesTaxJurisdictions',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SalesTaxJurisdictionsSchema)) },
        },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '45400': {
              category: 'REQUEST',
              description: 'Invalid input. {additionalInfo}',
              domain: 'API_METADATA',
            },
            '45401': {
              category: 'REQUEST',
              description: 'Invalid {fieldName}.',
              domain: 'API_METADATA',
            },
            '45402': {
              category: 'REQUEST',
              description: 'Tax table not supported for {fieldName}.',
              domain: 'API_METADATA',
            },
          },
        },
      },
      '404': { description: 'Not Found' },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '45500': {
              category: 'APPLICATION',
              description: 'System error.',
              domain: 'API_METADATA',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    tags: ['country'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ countryCode: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
