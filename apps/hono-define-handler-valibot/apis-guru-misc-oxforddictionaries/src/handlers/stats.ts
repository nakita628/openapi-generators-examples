import { Hono } from 'hono'
import {
  getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexHandler,
  getStatsFrequencyWordSourceLangIndexHandler,
  getStatsFrequencyWordsSourceLangIndexHandler,
} from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats/frequency/ngrams/:source_lang/:corpus/:ngram-size/',
    getStatsFrequencyNgramsSourceLangCorpusNgramSizeIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stats/frequency/word/:source_lang/',
    getStatsFrequencyWordSourceLangIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/frequency/words/:source_lang/',
    getStatsFrequencyWordsSourceLangIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
