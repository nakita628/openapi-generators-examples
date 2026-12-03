import { Hono } from 'hono'
import { getFieldCapsHandler, postFieldCapsHandler } from '../routes'

export const fieldCapsHandler = new Hono()
  .get(
    '/_field_caps',
    getFieldCapsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_field_caps',
    postFieldCapsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
