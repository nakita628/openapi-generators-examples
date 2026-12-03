import { Hono } from 'hono'
import {
  getPirateGenerateInsultHandler,
  getPirateGenerateLoremIpsumHandler,
  getPirateGenerateNameHandler,
  getPirateTranslateHandler,
} from '../routes'

export const pirateHandler = new Hono()
  .get(
    '/pirate/generate/insult',
    getPirateGenerateInsultHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pirate/generate/lorem-ipsum',
    getPirateGenerateLoremIpsumHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pirate/generate/name',
    getPirateGenerateNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pirate/translate',
    getPirateTranslateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
