import { Hono } from 'hono'
import {
  getShakespeareGenerateInsultHandler,
  getShakespeareGenerateLoremIpsumHandler,
  getShakespeareGenerateNameHandler,
  getShakespeareQuoteHandler,
  getShakespeareTranslateHandler,
} from '../routes'

export const shakespeareHandler = new Hono()
  .get(
    '/shakespeare/generate/insult',
    getShakespeareGenerateInsultHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shakespeare/generate/lorem-ipsum',
    getShakespeareGenerateLoremIpsumHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shakespeare/generate/name',
    getShakespeareGenerateNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shakespeare/quote',
    getShakespeareQuoteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shakespeare/translate',
    getShakespeareTranslateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
