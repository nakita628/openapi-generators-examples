import { Hono } from 'hono'
import { getStyleguideHandler, postStyleguideHandler } from '../routes'

export const styleguideHandler = new Hono()
  .get(
    '/styleguide',
    getStyleguideHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/styleguide',
    postStyleguideHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
