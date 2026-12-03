import { Hono } from 'hono'
import {
  getWordJsonWordAudioHandler,
  getWordJsonWordDefinitionsHandler,
  getWordJsonWordEtymologiesHandler,
  getWordJsonWordExamplesHandler,
  getWordJsonWordFrequencyHandler,
  getWordJsonWordHyphenationHandler,
  getWordJsonWordPhrasesHandler,
  getWordJsonWordPronunciationsHandler,
  getWordJsonWordRelatedWordsHandler,
  getWordJsonWordScrabbleScoreHandler,
  getWordJsonWordTopExampleHandler,
} from '../routes'

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    getWordJsonWordAudioHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/definitions',
    getWordJsonWordDefinitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/etymologies',
    getWordJsonWordEtymologiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/examples',
    getWordJsonWordExamplesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/frequency',
    getWordJsonWordFrequencyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/hyphenation',
    getWordJsonWordHyphenationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/phrases',
    getWordJsonWordPhrasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/pronunciations',
    getWordJsonWordPronunciationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/relatedWords',
    getWordJsonWordRelatedWordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/scrabbleScore',
    getWordJsonWordScrabbleScoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/word.json/:word/topExample',
    getWordJsonWordTopExampleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
