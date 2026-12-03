import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SalesTaxSchema, SalesTaxBaseSchema, SalesTaxesSchema } from '../components'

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

export const salesTaxHandler = new Hono()
  .get(
    '/sales_tax',
    describeRoute({
      description:
        'Use this call to retrieve all sales tax table entries that the seller has defined for a specific country. All four response fields will be returned for each tax jurisdiction that matches the search criteria. <br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
      operationId: 'getSalesTaxes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SalesTaxesSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20400': {
                category: 'REQUEST',
                description: 'Invalid request. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['sales_tax'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ country_code: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    describeRoute({
      description:
        'This call gets the current sales tax table entry for a specific tax jurisdiction. Specify the jurisdiction to retrieve using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters. All four response fields will be returned if a sales tax entry exists for the tax jurisdiction. Otherwise, the response will be returned as empty.<br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
      operationId: 'getSalesTax',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SalesTaxSchema)) } },
          description: 'Success',
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20400': {
                category: 'REQUEST',
                description: 'Invalid request. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20407': {
                category: 'REQUEST',
                description: 'Tax table not supported for {fieldName}.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['sales_tax'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ countryCode: Type.String(), jurisdictionId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    describeRoute({
      description:
        "This method creates or updates a sales tax table entry for a jurisdiction. Specify the tax table entry you want to configure using the two path parameters: <b>countryCode</b> and <b>jurisdictionId</b>.  <br/><br/>A tax table entry for a jurisdiction is comprised of two fields: one for the jurisdiction's sales-tax rate and another that's a boolean value indicating whether or not shipping and handling are taxed in the jurisdiction.  <br/><br/>You can set up <i>tax tables</i> for countries that support different <i>tax jurisdictions</i>. Currently, only Canada, India, and the US support separate tax jurisdictions. If you sell into any of these countries, you can set up tax tables for any of the country's jurisdictions. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.  <br/><br/>For details on using this call, see <a href=\"/api-docs/sell/static/seller-accounts/tax-tables.html\">Establishing sales-tax tables</a>. <br/><br/><span class=\"tablenote\"><b>Important!</b> In the US, eBay now 'collects and remits' sales tax for every US state except for Missouri (and a few US territories), so sellers can no longer configure sales tax rates for any states except Missouri. With eBay 'collect and remit', eBay calculates the sales tax, collects the sales tax from the buyer, and remits the sales tax to the tax authorities at the buyer's location.</span>",
      operationId: 'createOrReplaceSalesTax',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20400': {
                category: 'REQUEST',
                description: 'Invalid request. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
              '20407': {
                category: 'REQUEST',
                description: 'Tax table not supported for {fieldName}.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['sales_tax'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ countryCode: Type.String(), jurisdictionId: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(SalesTaxBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    describeRoute({
      description:
        'This call deletes a sales tax table entry for a jurisdiction. Specify the jurisdiction to delete using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters.',
      operationId: 'deleteSalesTax',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20400': {
                category: 'REQUEST',
                description: 'Invalid request. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20407': {
                category: 'REQUEST',
                description: 'Tax table not supported for {fieldName}.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['sales_tax'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ countryCode: Type.String(), jurisdictionId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
