import { Elysia } from 'elysia'
import { StocksModel } from './model'

export const stocks = new Elysia()
  .get('/stocks/dev/trades/:ticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StocksModel.get_stocks_dev_trades_tickerParams,
    query: StocksModel.get_stocks_dev_trades_tickerQuery,
    response: {
      200: StocksModel.get_stocks_dev_trades_tickerResponse200,
      400: StocksModel.get_stocks_dev_trades_tickerResponse400,
    },
    detail: {
      tags: ['us_stocks_all'],
      description:
        'Contains individual trade transactions for US stocks, capturing trade execution details including pricing, timing, and exchange information.',
      operationId: 'get_stocks_dev_trades_ticker',
    },
  })
  .get('/stocks/filings/10-K/vX/sections', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilings10KVXSectionsQuery,
    response: {
      200: StocksModel.getStocksFilings10KVXSectionsResponse200,
      400: StocksModel.getStocksFilings10KVXSectionsResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
      operationId: 'get_stocks_filings_10-K_vX_sections',
    },
  })
  .get('/stocks/filings/10-K/vX_0/sections', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilings10KVX0SectionsQuery,
    response: {
      200: StocksModel.getStocksFilings10KVX0SectionsResponse200,
      400: StocksModel.getStocksFilings10KVX0SectionsResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC document text sections providing raw text content from specific sections of SEC filings (10-K, 10-Q, etc.).',
      operationId: 'get_stocks_filings_10-K_vX_0_sections',
    },
  })
  .get('/stocks/filings/8-K/vX/disclosures', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilings8KVXDisclosuresQuery,
    response: {
      200: StocksModel.getStocksFilings8KVXDisclosuresResponse200,
      400: StocksModel.getStocksFilings8KVXDisclosuresResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC 8-K filing disclosure categorization. A single 8-K filing can produce multiple rows when it covers multiple disclosure types — each row represents one tagged disclosure within the filing, classified into primary, secondary, and tertiary categories with a supporting text excerpt. The full classification list is available at /stocks/taxonomies/vX/disclosures.',
      operationId: 'get_stocks_filings_8-K_vX_disclosures',
    },
  })
  .get('/stocks/filings/8-K/vX/text', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilings8KVXTextQuery,
    response: {
      200: StocksModel.getStocksFilings8KVXTextResponse200,
      400: StocksModel.getStocksFilings8KVXTextResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC 8-K filings text providing parsed content from current report filings. 8-K forms report material events such as earnings, acquisitions, executive changes, and other significant corporate events.',
      operationId: 'get_stocks_filings_8-K_vX_text',
    },
  })
  .get('/stocks/filings/vX/13-F', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilingsVX13FQuery,
    response: {
      200: StocksModel.getStocksFilingsVX13FResponse200,
      400: StocksModel.getStocksFilingsVX13FResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC Form 13F filings data showing institutional investment manager holdings. Form 13F is required to be filed quarterly by institutional investment managers with at least $100 million in qualifying assets under management.',
      operationId: 'get_stocks_filings_vX_13-F',
    },
  })
  .get('/stocks/filings/vX/form-3', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilingsVXForm3Query,
    response: {
      200: StocksModel.getStocksFilingsVXForm3Response200,
      400: StocksModel.getStocksFilingsVXForm3Response400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC Form 3 filings reporting initial statements of beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) when they first acquire a position.',
      operationId: 'get_stocks_filings_vX_form-3',
    },
  })
  .get('/stocks/filings/vX/form-4', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilingsVXForm4Query,
    response: {
      200: StocksModel.getStocksFilingsVXForm4Response200,
      400: StocksModel.getStocksFilingsVXForm4Response400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC Form 4 filings reporting changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within two business days of a transaction.',
      operationId: 'get_stocks_filings_vX_form-4',
    },
  })
  .get('/stocks/filings/vX/form-5', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilingsVXForm5Query,
    response: {
      200: StocksModel.getStocksFilingsVXForm5Response200,
      400: StocksModel.getStocksFilingsVXForm5Response400,
    },
    detail: {
      tags: ['reference'],
      description:
        "SEC Form 5 filings: annual statements of changes in beneficial ownership of securities. Filed by corporate insiders (directors, officers, and 10%+ shareholders) within 45 days of the issuer's fiscal year end to report transactions that were exempt from or deferred from Form 4, and any Form 4 transactions that were not reported on time. A filing with several reporting owners has one row per owner for each transaction or holding.",
      operationId: 'get_stocks_filings_vX_form-5',
    },
  })
  .get('/stocks/filings/vX/index', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_filings_vX_indexQuery,
    response: {
      200: StocksModel.get_stocks_filings_vX_indexResponse200,
      400: StocksModel.get_stocks_filings_vX_indexResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'SEC EDGAR master index providing metadata for all SEC filings including form types, filing dates, and direct links to source documents.',
      operationId: 'get_stocks_filings_vX_index',
    },
  })
  .get('/stocks/filings/vX/risk-factors', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFilingsVXRiskFactorsQuery,
    response: {
      200: StocksModel.getStocksFilingsVXRiskFactorsResponse200,
      400: StocksModel.getStocksFilingsVXRiskFactorsResponse400,
    },
    detail: {
      tags: ['reference'],
      description: "The risk factors identified in companies' 10K filings.",
      operationId: 'get_stocks_filings_vX_risk-factors',
    },
  })
  .get('/stocks/financials/v1/balance-sheets', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFinancialsV1BalanceSheetsQuery,
    response: {
      200: StocksModel.getStocksFinancialsV1BalanceSheetsResponse200,
      400: StocksModel.getStocksFinancialsV1BalanceSheetsResponse400,
    },
    detail: {
      tags: ['financials'],
      description:
        "A comprehensive financial dataset containing quarterly and annual balance sheet data for public companies. Includes detailed asset, liability, and equity positions representing the company's financial position at specific points in time. Balance sheet data represents point-in-time snapshots rather than cumulative flows, showing what the company owns, owes, and shareholders' equity as of each period end date.",
      operationId: 'get_stocks_financials_v1_balance-sheets',
    },
  })
  .get('/stocks/financials/v1/cash-flow-statements', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFinancialsV1CashFlowStatementsQuery,
    response: {
      200: StocksModel.getStocksFinancialsV1CashFlowStatementsResponse200,
      400: StocksModel.getStocksFinancialsV1CashFlowStatementsResponse400,
    },
    detail: {
      tags: ['financials'],
      description:
        'A comprehensive financial dataset containing quarterly, annual, and trailing twelve-month cash flow statement data for public companies. Includes detailed operating, investing, and financing cash flows with proper TTM calculations that sum all cash flow components over four quarters. TTM records are validated to ensure exactly four distinct quarters spanning 250-400 days for accurate trailing twelve-month cash flow analysis.',
      operationId: 'get_stocks_financials_v1_cash-flow-statements',
    },
  })
  .get('/stocks/financials/v1/income-statements', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksFinancialsV1IncomeStatementsQuery,
    response: {
      200: StocksModel.getStocksFinancialsV1IncomeStatementsResponse200,
      400: StocksModel.getStocksFinancialsV1IncomeStatementsResponse400,
    },
    detail: {
      tags: ['financials'],
      description:
        'A comprehensive database of income statement financial data for public companies, including key metrics such as revenue, expenses, and net income for various reporting periods.',
      operationId: 'get_stocks_financials_v1_income-statements',
    },
  })
  .get('/stocks/financials/v1/ratios', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_financials_v1_ratiosQuery,
    response: {
      200: StocksModel.get_stocks_financials_v1_ratiosResponse200,
      400: StocksModel.get_stocks_financials_v1_ratiosResponse400,
    },
    detail: {
      tags: ['financials'],
      description:
        "A comprehensive financial ratios dataset providing key valuation, profitability, liquidity, and leverage metrics for public companies. Combines data from income statements, balance sheets, and cash flow statements with daily stock prices to calculate ratios on a daily basis. Uses trailing twelve months (TTM) data for income/cash flow metrics and quarterly data for balance sheet items. Fundamental data updates are applied starting from each filing's period end date. Market cap calculations use point-in-time shares outstanding for historical accuracy.",
      operationId: 'get_stocks_financials_v1_ratios',
    },
  })
  .get('/stocks/insiders/vX/activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_insiders_vX_activityQuery,
    response: {
      200: StocksModel.get_stocks_insiders_vX_activityResponse200,
      400: StocksModel.get_stocks_insiders_vX_activityResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        "Daily insider trading activity per issuer: open-market purchases and sales by directors, officers, and 10%+ shareholders, summed per issuer and transaction date from SEC Forms 4 and 5. Sum rows over a date range to build a rolling window of net insider buying or selling. Only purchases and sales of non-derivative securities count; grants, exercises, tax withholding, and gifts do not. Each transaction is counted once even when several reporting owners filed it jointly. Transactions replaced by a later amendment are excluded, and only transactions that could have been executed in the market are counted: the filed price is within 10% of the issuer's common-stock range on the transaction date, the size is at most 25% of the issuer's shares outstanding, and purchases are at most 10 times (sales 100 times) that day's consolidated volume. That excludes filer errors and bogus filings (an aggregate price entered as per-share, impossible share counts) and limits coverage to issuers with a listed common stock and a market price that day. A transaction reported by several affiliated entities, in one filing or several, is counted once. The underlying filings are available from the Form 4 and Form 5 endpoints.",
      operationId: 'get_stocks_insiders_vX_activity',
    },
  })
  .get('/stocks/insiders/vX/holdings', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_insiders_vX_holdingsQuery,
    response: {
      200: StocksModel.get_stocks_insiders_vX_holdingsResponse200,
      400: StocksModel.get_stocks_insiders_vX_holdingsResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        "Insiders of each issuer: one row per reporting owner per issuer, from every SEC Form 3, 4, and 5 filing, with the shares they hold. Use it to see who the insiders of a company are and how much each owns, or to find the CIK of a director, officer, or 10%+ shareholder and then query the Form 4 endpoint by owner_cik for their filings across issuers. Name, roles, and title reflect the owner's most recent filing for that issuer. Share totals sum the latest reported balance of each of the owner's non-derivative positions (direct holdings and each trust, LLC, or family vehicle); see position_count and oldest_position_date for how fresh the sum is.",
      operationId: 'get_stocks_insiders_vX_holdings',
    },
  })
  .get('/stocks/taxonomies/vX/disclosures', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_taxonomies_vX_disclosuresQuery,
    response: {
      200: StocksModel.get_stocks_taxonomies_vX_disclosuresResponse200,
      400: StocksModel.get_stocks_taxonomies_vX_disclosuresResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'The complete list of 8-K disclosure classifications used in the 8-K disclosures endpoint.',
      operationId: 'get_stocks_taxonomies_vX_disclosures',
    },
  })
  .get('/stocks/taxonomies/vX/risk-factors', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksTaxonomiesVXRiskFactorsQuery,
    response: {
      200: StocksModel.getStocksTaxonomiesVXRiskFactorsResponse200,
      400: StocksModel.getStocksTaxonomiesVXRiskFactorsResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'The complete list of risk factor classifications used in the risk factors endpoint.',
      operationId: 'get_stocks_taxonomies_vX_risk-factors',
    },
  })
  .get('/stocks/v1/dividends', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_v1_dividendsQuery,
    response: {
      200: StocksModel.get_stocks_v1_dividendsResponse200,
      400: StocksModel.get_stocks_v1_dividendsResponse400,
    },
    detail: {
      tags: ['us_stocks_reference'],
      description:
        'Contains historical dividend payment records for US stocks with split-adjusted amounts and historical adjustment factors for price normalization.',
      operationId: 'get_stocks_v1_dividends',
    },
  })
  .get('/stocks/v1/exchanges', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_v1_exchangesQuery,
    response: {
      200: StocksModel.get_stocks_v1_exchangesResponse200,
      400: StocksModel.get_stocks_v1_exchangesResponse400,
    },
    detail: {
      tags: ['us_stocks_all'],
      description:
        'US stock exchanges, trading venues, and reporting facilities including exchanges (NYSE, Nasdaq), Trade Reporting Facilities (TRF), Securities Information Processors (SIP), and OTC Reporting Facilities (ORF) for equity trading.',
      operationId: 'get_stocks_v1_exchanges',
    },
  })
  .get('/stocks/v1/short-interest', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksV1ShortInterestQuery,
    response: {
      200: StocksModel.getStocksV1ShortInterestResponse200,
      400: StocksModel.getStocksV1ShortInterestResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'Comprehensive FINRA short interest data that tracks the short selling metrics for securities on a specific settlement date.',
      operationId: 'get_stocks_v1_short-interest',
    },
  })
  .get('/stocks/v1/short-volume', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.getStocksV1ShortVolumeQuery,
    response: {
      200: StocksModel.getStocksV1ShortVolumeResponse200,
      400: StocksModel.getStocksV1ShortVolumeResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'Contains short selling volume for different stock tickers, capturing total trading volume, short sale details, and breakdown by different trading platforms.',
      operationId: 'get_stocks_v1_short-volume',
    },
  })
  .get('/stocks/v1/splits', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_v1_splitsQuery,
    response: {
      200: StocksModel.get_stocks_v1_splitsResponse200,
      400: StocksModel.get_stocks_v1_splitsResponse400,
    },
    detail: {
      tags: ['us_stocks_reference'],
      description:
        'Contains historical stock split and reverse split events for US equities with historical adjustment factors for price normalization.',
      operationId: 'get_stocks_v1_splits',
    },
  })
  .get('/stocks/vX/float', ({ query }) => { throw new Error('Not implemented') }, {
    query: StocksModel.get_stocks_vX_floatQuery,
    response: {
      200: StocksModel.get_stocks_vX_floatResponse200,
      400: StocksModel.get_stocks_vX_floatResponse400,
    },
    detail: {
      tags: ['reference'],
      description:
        'Contains free float data for US-listed securities, showing the most recent available number of shares available for public trading and the percentage of total shares outstanding.',
      operationId: 'get_stocks_vX_float',
    },
  })
