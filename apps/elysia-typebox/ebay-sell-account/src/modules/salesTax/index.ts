import { Elysia, t } from 'elysia'
import { SalesTaxSchema, SalesTaxBaseSchema, SalesTaxesSchema } from '../../components/schemas'
import { SalesTaxModel } from './model'

export const salesTax = new Elysia()
  .model({
    SalesTax: SalesTaxSchema,
    SalesTaxBase: SalesTaxBaseSchema,
    SalesTaxes: SalesTaxesSchema,
  })
  .get('/sales_tax', ({ query }) => { throw new Error('Not implemented') }, {
    query: SalesTaxModel.getSalesTaxesQuery,
    response: { 200: 'SalesTaxes', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['sales_tax'],
      description:
        'Use this call to retrieve all sales tax table entries that the seller has defined for a specific country. All four response fields will be returned for each tax jurisdiction that matches the search criteria. <br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
      operationId: 'getSalesTaxes',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
  .get('/sales_tax/:countryCode/:jurisdictionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SalesTaxModel.getSalesTaxParams,
    response: { 200: 'SalesTax', 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['sales_tax'],
      description:
        'This call gets the current sales tax table entry for a specific tax jurisdiction. Specify the jurisdiction to retrieve using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters. All four response fields will be returned if a sales tax entry exists for the tax jurisdiction. Otherwise, the response will be returned as empty.<br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
      operationId: 'getSalesTax',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
  .put('/sales_tax/:countryCode/:jurisdictionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SalesTaxModel.createOrReplaceSalesTaxParams,
    body: 'SalesTaxBase',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['sales_tax'],
      description:
        "This method creates or updates a sales tax table entry for a jurisdiction. Specify the tax table entry you want to configure using the two path parameters: <b>countryCode</b> and <b>jurisdictionId</b>.  <br/><br/>A tax table entry for a jurisdiction is comprised of two fields: one for the jurisdiction's sales-tax rate and another that's a boolean value indicating whether or not shipping and handling are taxed in the jurisdiction.  <br/><br/>You can set up <i>tax tables</i> for countries that support different <i>tax jurisdictions</i>. Currently, only Canada, India, and the US support separate tax jurisdictions. If you sell into any of these countries, you can set up tax tables for any of the country's jurisdictions. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.  <br/><br/>For details on using this call, see <a href=\"/api-docs/sell/static/seller-accounts/tax-tables.html\">Establishing sales-tax tables</a>. <br/><br/><span class=\"tablenote\"><b>Important!</b> In the US, eBay now 'collects and remits' sales tax for every US state except for Missouri (and a few US territories), so sellers can no longer configure sales tax rates for any states except Missouri. With eBay 'collect and remit', eBay calculates the sales tax, collects the sales tax from the buyer, and remits the sales tax to the tax authorities at the buyer's location.</span>",
      operationId: 'createOrReplaceSalesTax',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
  .delete('/sales_tax/:countryCode/:jurisdictionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SalesTaxModel.deleteSalesTaxParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['sales_tax'],
      description:
        'This call deletes a sales tax table entry for a jurisdiction. Specify the jurisdiction to delete using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters.',
      operationId: 'deleteSalesTax',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
