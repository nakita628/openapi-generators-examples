import { Hono } from 'hono'
import { getNumbersHandler, getNumbersAreacodesHandler } from '../routes'

export const numbersHandler = new Hono()
  .get(
    '/numbers',
    getNumbersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/numbers/areacodes',
    getNumbersAreacodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
