import { Hono } from 'hono'
import { getXSamplesLanguagesHandler, postXSamplesLanguagesHandler } from '../routes'

export const xSamplesLanguagesHandler = new Hono()
  .get(
    '/x-samples-languages',
    getXSamplesLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/x-samples-languages',
    postXSamplesLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
