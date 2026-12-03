import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/conversion/:from/:to', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.RealTimeCurrencyConversionParams,
    query: V1Model.RealTimeCurrencyConversionQuery,
    response: { 200: V1Model.RealTimeCurrencyConversionResponse200, default: t.Void() },
    detail: {
      tags: ['fx:conversion'],
      summary: 'Real-time Currency Conversion',
      description:
        'Get currency conversions using the latest market conversion rates. Note than you can convert in both directions. For example USD to CAD or CAD to USD.',
      operationId: 'RealTimeCurrencyConversion',
    },
  })
  .get('/v1/historic/crypto/:from/:to/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeprecatedGetHistoricCryptoTradesParams,
    query: V1Model.DeprecatedGetHistoricCryptoTradesQuery,
    response: { 200: V1Model.DeprecatedGetHistoricCryptoTradesResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:trades'],
      summary: 'Historic Crypto Trades',
      description: 'Get historic trade ticks for a cryptocurrency pair.\n',
      operationId: 'DeprecatedGetHistoricCryptoTrades',
    },
  })
  .get('/v1/historic/forex/:from/:to/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeprecatedGetHistoricForexQuotesParams,
    query: V1Model.DeprecatedGetHistoricForexQuotesQuery,
    response: { 200: V1Model.DeprecatedGetHistoricForexQuotesResponse200, default: t.Void() },
    detail: {
      tags: ['fx:trades'],
      summary: 'Historic Forex Ticks',
      description: 'Get historic ticks for a forex currency pair.\n',
      operationId: 'DeprecatedGetHistoricForexQuotes',
    },
  })
  .get('/v1/indicators/ema/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.CryptoEMAParams,
    query: V1Model.CryptoEMAQuery,
    response: { 200: V1Model.CryptoEMAResponse200 },
    detail: {
      tags: ['crypto:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'CryptoEMA',
    },
  })
  .get('/v1/indicators/ema/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ForexEMAParams,
    query: V1Model.ForexEMAQuery,
    response: { 200: V1Model.ForexEMAResponse200 },
    detail: {
      tags: ['fx:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'ForexEMA',
    },
  })
  .get('/v1/indicators/ema/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.IndicesEMAParams,
    query: V1Model.IndicesEMAQuery,
    response: { 200: V1Model.IndicesEMAResponse200 },
    detail: {
      tags: ['indices:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'IndicesEMA',
    },
  })
  .get('/v1/indicators/ema/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.OptionsEMAParams,
    query: V1Model.OptionsEMAQuery,
    response: { 200: V1Model.OptionsEMAResponse200 },
    detail: {
      tags: ['options:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'OptionsEMA',
    },
  })
  .get('/v1/indicators/ema/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.EMAParams,
    query: V1Model.EMAQuery,
    response: { 200: V1Model.EMAResponse200 },
    detail: {
      tags: ['stocks:aggregates'],
      summary: 'Exponential Moving Average (EMA)',
      description:
        'Get the exponential moving average (EMA) for a ticker symbol over a given time range.',
      operationId: 'EMA',
    },
  })
  .get('/v1/indicators/macd/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.CryptoMACDParams,
    query: V1Model.CryptoMACDQuery,
    response: { 200: V1Model.CryptoMACDResponse200 },
    detail: {
      tags: ['crypto:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      operationId: 'CryptoMACD',
    },
  })
  .get('/v1/indicators/macd/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ForexMACDParams,
    query: V1Model.ForexMACDQuery,
    response: { 200: V1Model.ForexMACDResponse200 },
    detail: {
      tags: ['fx:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      operationId: 'ForexMACD',
    },
  })
  .get('/v1/indicators/macd/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.IndicesMACDParams,
    query: V1Model.IndicesMACDQuery,
    response: { 200: V1Model.IndicesMACDResponse200 },
    detail: {
      tags: ['indices:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
      operationId: 'IndicesMACD',
    },
  })
  .get('/v1/indicators/macd/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.OptionsMACDParams,
    query: V1Model.OptionsMACDQuery,
    response: { 200: V1Model.OptionsMACDResponse200 },
    detail: {
      tags: ['options:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) for a ticker symbol over a given time range.',
      operationId: 'OptionsMACD',
    },
  })
  .get('/v1/indicators/macd/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.MACDParams,
    query: V1Model.MACDQuery,
    response: { 200: V1Model.MACDResponse200 },
    detail: {
      tags: ['stocks:aggregates'],
      summary: 'Moving Average Convergence/Divergence (MACD)',
      description:
        'Get moving average convergence/divergence (MACD) data for a ticker symbol over a given time range.',
      operationId: 'MACD',
    },
  })
  .get('/v1/indicators/rsi/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.CryptoRSIParams,
    query: V1Model.CryptoRSIQuery,
    response: { 200: V1Model.CryptoRSIResponse200 },
    detail: {
      tags: ['crypto:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'CryptoRSI',
    },
  })
  .get('/v1/indicators/rsi/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ForexRSIParams,
    query: V1Model.ForexRSIQuery,
    response: { 200: V1Model.ForexRSIResponse200 },
    detail: {
      tags: ['fx:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'ForexRSI',
    },
  })
  .get('/v1/indicators/rsi/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.IndicesRSIParams,
    query: V1Model.IndicesRSIQuery,
    response: { 200: V1Model.IndicesRSIResponse200 },
    detail: {
      tags: ['indices:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'IndicesRSI',
    },
  })
  .get('/v1/indicators/rsi/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.OptionsRSIParams,
    query: V1Model.OptionsRSIQuery,
    response: { 200: V1Model.OptionsRSIResponse200 },
    detail: {
      tags: ['options:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'OptionsRSI',
    },
  })
  .get('/v1/indicators/rsi/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.RSIParams,
    query: V1Model.RSIQuery,
    response: { 200: V1Model.RSIResponse200 },
    detail: {
      tags: ['stocks:aggregates'],
      summary: 'Relative Strength Index (RSI)',
      description:
        'Get the relative strength index (RSI) for a ticker symbol over a given time range.',
      operationId: 'RSI',
    },
  })
  .get('/v1/indicators/sma/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.CryptoSMAParams,
    query: V1Model.CryptoSMAQuery,
    response: { 200: V1Model.CryptoSMAResponse200 },
    detail: {
      tags: ['crypto:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'CryptoSMA',
    },
  })
  .get('/v1/indicators/sma/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ForexSMAParams,
    query: V1Model.ForexSMAQuery,
    response: { 200: V1Model.ForexSMAResponse200 },
    detail: {
      tags: ['fx:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'ForexSMA',
    },
  })
  .get('/v1/indicators/sma/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.IndicesSMAParams,
    query: V1Model.IndicesSMAQuery,
    response: { 200: V1Model.IndicesSMAResponse200 },
    detail: {
      tags: ['indices:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'IndicesSMA',
    },
  })
  .get('/v1/indicators/sma/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.OptionsSMAParams,
    query: V1Model.OptionsSMAQuery,
    response: { 200: V1Model.OptionsSMAResponse200 },
    detail: {
      tags: ['options:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'OptionsSMA',
    },
  })
  .get('/v1/indicators/sma/:indicesTicker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.SMAParams,
    query: V1Model.SMAQuery,
    response: { 200: V1Model.SMAResponse200 },
    detail: {
      tags: ['stocks:aggregates'],
      summary: 'Simple Moving Average (SMA)',
      description:
        'Get the simple moving average (SMA) for a ticker symbol over a given time range.',
      operationId: 'SMA',
    },
  })
  .get('/v1/last/crypto/:from/:to', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.LastTradeCryptoParams,
    response: { 200: V1Model.LastTradeCryptoResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:last:trade'],
      summary: 'Last Trade for a Crypto Pair',
      description: 'Get the last trade tick for a cryptocurrency pair.',
      operationId: 'LastTradeCrypto',
    },
  })
  .get('/v1/last_quote/currencies/:from/:to', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.LastQuoteCurrenciesParams,
    response: { 200: V1Model.LastQuoteCurrenciesResponse200, default: t.Void() },
    detail: {
      tags: ['fx:last:quote'],
      summary: 'Last Quote for a Currency Pair',
      description: 'Get the last quote tick for a forex currency pair.',
      operationId: 'LastQuoteCurrencies',
    },
  })
  .get('/v1/marketstatus/now', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.GetMarketStatusResponse200 },
    detail: {
      tags: ['reference:stocks:market'],
      summary: 'Market Status',
      description: 'Get the current trading status of the exchanges and overall financial markets.',
      operationId: 'GetMarketStatus',
    },
  })
  .get('/v1/marketstatus/upcoming', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.GetMarketHolidaysResponse200 },
    detail: {
      tags: ['reference:stocks:market'],
      summary: 'Market Holidays',
      description: 'Get upcoming market holidays and their open/close times.',
      operationId: 'GetMarketHolidays',
    },
  })
  .get('/v1/open-close/crypto/:from/:to/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCryptoOpenCloseParams,
    query: V1Model.GetCryptoOpenCloseQuery,
    response: { 200: V1Model.GetCryptoOpenCloseResponse200, default: t.Void() },
    detail: {
      tags: ['crypto:open-close'],
      summary: 'Daily Open/Close',
      description: 'Get the open, close prices of a cryptocurrency symbol on a certain day.\n',
      operationId: 'GetCryptoOpenClose',
    },
  })
  .get('/v1/open-close/:indicesTicker/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIndicesOpenCloseParams,
    response: { 200: V1Model.GetIndicesOpenCloseResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:open-close'],
      summary: 'Daily Open/Close',
      description:
        'Get the open, close and afterhours values of a index symbol on a certain date.\n',
      operationId: 'GetIndicesOpenClose',
    },
  })
  .get('/v1/open-close/:indicesTicker/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetOptionsOpenCloseParams,
    query: V1Model.GetOptionsOpenCloseQuery,
    response: { 200: V1Model.GetOptionsOpenCloseResponse200, default: t.Void() },
    detail: {
      tags: ['options:open-close'],
      summary: 'Daily Open/Close',
      description:
        'Get the open, close and afterhours prices of an options contract on a certain date.\n',
      operationId: 'GetOptionsOpenClose',
    },
  })
  .get('/v1/open-close/:indicesTicker/:date', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetStocksOpenCloseParams,
    query: V1Model.GetStocksOpenCloseQuery,
    response: { 200: V1Model.GetStocksOpenCloseResponse200, default: t.Void() },
    detail: {
      tags: ['stocks:open-close'],
      summary: 'Daily Open/Close',
      description:
        'Get the open, close and afterhours prices of a stock symbol on a certain date.\n',
      operationId: 'GetStocksOpenClose',
    },
  })
  .get('/v1/reference/ipos', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.get_v1_reference_iposQuery,
    response: {
      200: V1Model.get_v1_reference_iposResponse200,
      400: V1Model.get_v1_reference_iposResponse400,
    },
    detail: {
      tags: ['us_stocks_reference'],
      description:
        'Contains comprehensive data about Initial Public Offerings (IPOs) and direct listings for US stocks, tracking both historical and pending offerings with detailed pricing, share, and timing information.',
      operationId: 'get_v1_reference_ipos',
    },
  })
  .get('/v1/reference/sec/filings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListFilingsQuery,
    response: { 200: V1Model.ListFilingsResponse200 },
    detail: {
      tags: ['reference:sec:filings'],
      summary: 'SEC Filings',
      description: 'List filings',
      operationId: 'ListFilings',
    },
  })
  .get('/v1/reference/sec/filings/:filing_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFilingParams,
    response: { 200: V1Model.GetFilingResponse200 },
    detail: {
      tags: ['reference:sec:filing'],
      summary: 'SEC Filing',
      description: 'Get filing',
      operationId: 'GetFiling',
    },
  })
  .get('/v1/reference/sec/filings/:filing_id/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ListFilingFilesParams,
    query: V1Model.ListFilingFilesQuery,
    response: { 200: V1Model.ListFilingFilesResponse200 },
    detail: {
      tags: ['reference:sec:filing:files'],
      summary: 'SEC Filing Files',
      description: 'List filing files',
      operationId: 'ListFilingFiles',
    },
  })
  .get('/v1/reference/sec/filings/:filing_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFilingFileParams,
    response: { 200: V1Model.GetFilingFileResponse200 },
    detail: {
      tags: ['reference:sec:filing:file'],
      summary: 'SEC Filing File',
      description: 'Get filing file',
      operationId: 'GetFilingFile',
    },
  })
  .get('/v1/related-companies/:ticker', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRelatedCompaniesParams,
    response: { 200: V1Model.GetRelatedCompaniesResponse200, 401: t.Void() },
    detail: {
      tags: ['reference:related:companies'],
      summary: 'Related Companies',
      description:
        'Get a list of tickers related to the queried ticker based on News and Returns data.',
      operationId: 'GetRelatedCompanies',
    },
  })
