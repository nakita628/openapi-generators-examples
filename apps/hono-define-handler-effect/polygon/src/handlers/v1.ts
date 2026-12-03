import { Hono } from 'hono'
import {
  getV1ConversionFromToHandler,
  getV1HistoricCryptoFromToDateHandler,
  getV1HistoricForexFromToDateHandler,
  getV1IndicatorsEmaCryptoTickerHandler,
  getV1IndicatorsEmaFxTickerHandler,
  getV1IndicatorsEmaIndicesTickerHandler,
  getV1IndicatorsEmaOptionsTickerHandler,
  getV1IndicatorsEmaStockTickerHandler,
  getV1IndicatorsMacdCryptoTickerHandler,
  getV1IndicatorsMacdFxTickerHandler,
  getV1IndicatorsMacdIndicesTickerHandler,
  getV1IndicatorsMacdOptionsTickerHandler,
  getV1IndicatorsMacdStockTickerHandler,
  getV1IndicatorsRsiCryptoTickerHandler,
  getV1IndicatorsRsiFxTickerHandler,
  getV1IndicatorsRsiIndicesTickerHandler,
  getV1IndicatorsRsiOptionsTickerHandler,
  getV1IndicatorsRsiStockTickerHandler,
  getV1IndicatorsSmaCryptoTickerHandler,
  getV1IndicatorsSmaFxTickerHandler,
  getV1IndicatorsSmaIndicesTickerHandler,
  getV1IndicatorsSmaOptionsTickerHandler,
  getV1IndicatorsSmaStockTickerHandler,
  getV1LastCryptoFromToHandler,
  getV1LastQuoteCurrenciesFromToHandler,
  getV1MarketstatusNowHandler,
  getV1MarketstatusUpcomingHandler,
  getV1OpenCloseCryptoFromToDateHandler,
  getV1OpenCloseIndicesTickerDateHandler,
  getV1OpenCloseOptionsTickerDateHandler,
  getV1OpenCloseStocksTickerDateHandler,
  getV1ReferenceIposHandler,
  getV1ReferenceSecFilingsHandler,
  getV1ReferenceSecFilingsFilingIdHandler,
  getV1ReferenceSecFilingsFilingIdFilesHandler,
  getV1ReferenceSecFilingsFilingIdFilesFileIdHandler,
  getV1RelatedCompaniesTickerHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/conversion/:from/:to',
    getV1ConversionFromToHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/historic/crypto/:from/:to/:date',
    getV1HistoricCryptoFromToDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/historic/forex/:from/:to/:date',
    getV1HistoricForexFromToDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/ema/:cryptoTicker',
    getV1IndicatorsEmaCryptoTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/ema/:fxTicker',
    getV1IndicatorsEmaFxTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/ema/:indicesTicker',
    getV1IndicatorsEmaIndicesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/ema/:optionsTicker',
    getV1IndicatorsEmaOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/ema/:stockTicker',
    getV1IndicatorsEmaStockTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/macd/:cryptoTicker',
    getV1IndicatorsMacdCryptoTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/macd/:fxTicker',
    getV1IndicatorsMacdFxTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/macd/:indicesTicker',
    getV1IndicatorsMacdIndicesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/macd/:optionsTicker',
    getV1IndicatorsMacdOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/macd/:stockTicker',
    getV1IndicatorsMacdStockTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/rsi/:cryptoTicker',
    getV1IndicatorsRsiCryptoTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/rsi/:fxTicker',
    getV1IndicatorsRsiFxTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/rsi/:indicesTicker',
    getV1IndicatorsRsiIndicesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/rsi/:optionsTicker',
    getV1IndicatorsRsiOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/rsi/:stockTicker',
    getV1IndicatorsRsiStockTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/sma/:cryptoTicker',
    getV1IndicatorsSmaCryptoTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/sma/:fxTicker',
    getV1IndicatorsSmaFxTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/sma/:indicesTicker',
    getV1IndicatorsSmaIndicesTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/sma/:optionsTicker',
    getV1IndicatorsSmaOptionsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indicators/sma/:stockTicker',
    getV1IndicatorsSmaStockTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/last/crypto/:from/:to',
    getV1LastCryptoFromToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/last_quote/currencies/:from/:to',
    getV1LastQuoteCurrenciesFromToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/marketstatus/now',
    getV1MarketstatusNowHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/marketstatus/upcoming',
    getV1MarketstatusUpcomingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/open-close/crypto/:from/:to/:date',
    getV1OpenCloseCryptoFromToDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/open-close/:indicesTicker/:date',
    getV1OpenCloseIndicesTickerDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/open-close/:optionsTicker/:date',
    getV1OpenCloseOptionsTickerDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/open-close/:stocksTicker/:date',
    getV1OpenCloseStocksTickerDateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reference/ipos',
    getV1ReferenceIposHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reference/sec/filings',
    getV1ReferenceSecFilingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reference/sec/filings/:filing_id',
    getV1ReferenceSecFilingsFilingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files',
    getV1ReferenceSecFilingsFilingIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reference/sec/filings/:filing_id/files/:file_id',
    getV1ReferenceSecFilingsFilingIdFilesFileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/related-companies/:ticker',
    getV1RelatedCompaniesTickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
