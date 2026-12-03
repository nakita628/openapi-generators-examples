import { Hono } from 'hono'
import { postPinsChangeHandler, postPinsRevealHandler } from '../routes'

export const pinsHandler = new Hono()
  .post(
    '/pins/change',
    postPinsChangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pins/reveal',
    postPinsRevealHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
