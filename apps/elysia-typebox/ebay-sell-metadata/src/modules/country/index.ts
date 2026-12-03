import { Elysia, t } from 'elysia'
import { SalesTaxJurisdictionSchema, SalesTaxJurisdictionsSchema } from '../../components/schemas'
import { CountryModel } from './model'

export const country = new Elysia()
  .model({
    SalesTaxJurisdiction: SalesTaxJurisdictionSchema,
    SalesTaxJurisdictions: SalesTaxJurisdictionsSchema,
  })
  .get('/country/:countryCode/sales_tax_jurisdiction', ({ params }) => { throw new Error('Not implemented') }, {
    params: CountryModel.getSalesTaxJurisdictionsParams,
    response: { 200: 'SalesTaxJurisdictions', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['country'],
      description:
        'This method retrieves all the sales tax jurisdictions for the country that you specify in the <b>countryCode</b> path parameter. Countries with valid sales tax jurisdictions are Canada and the US.  <br/><br/>The response from this call tells you the jurisdictions for which a seller can configure tax tables. Although setting up tax tables is optional, you can use the <b>createOrReplaceSalesTax</b> in the <b>Account API</b> call to configure the tax tables for the jurisdictions you sell to.',
      operationId: 'getSalesTaxJurisdictions',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })
