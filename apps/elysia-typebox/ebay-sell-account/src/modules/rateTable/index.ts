import { Elysia, t } from 'elysia'
import { RateTableSchema, RateTableResponseSchema } from '../../components/schemas'
import { RateTableModel } from './model'

export const rateTable = new Elysia()
  .model({ RateTable: RateTableSchema, RateTableResponse: RateTableResponseSchema })
  .get('/rate_table', ({ query }) => { throw new Error('Not implemented') }, {
    query: RateTableModel.getRateTablesQuery,
    response: { 200: 'RateTableResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['rate_table'],
      description:
        'This method retrieves a seller\'s <i>shipping rate tables</i> for the country specified in the <b>country_code</b> query parameter. If you call this method without specifying a country code, the call returns all of the seller\'s shipping rate tables.  <br/><br/>The method\'s response includes a <b>rateTableId</b> for each table defined by the seller. This <b>rateTableId</b> value is used in add/revise item call or in create/update fulfillment business policy call to specify the shipping rate table to use for that policy\'s domestic or international shipping options. <br/><br/>This call currently supports getting rate tables related to the following marketplaces:<ul><li><code>EBAY_AU</code></li> <li><code>EBAY_CA</code></li> <li><code>EBAY_DE</code></li> <li><code>EBAY_ES</code></li> <li><code>EBAY_FR</code></li> <li><code>EBAY_GB</code></li> <li><code>EBAY_IT</code></li> <li><code>EBAY_US</code></li></ul>  <span class="tablenote"><b>Note:</b> Rate tables created with the Trading API might not have been assigned a <b>rateTableId</b> at the time of their creation. This method can assign and return <b>rateTableId</b> values for rate tables with missing IDs if you make a request using the <b>country_code</b> where the seller has defined rate tables.</span>  <br/><br/>Sellers can define up to 40 shipping rate tables for their account, which lets them set up different rate tables for each of the marketplaces they sell into. Go to <a href="https://www.ebay.com/ship/rt ">Shipping rate tables</a> in  <b>My eBay</b> to create and update rate tables.',
      operationId: 'getRateTables',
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
