import { Hono } from 'hono'
import { postPotentiallyUndefinedFormDataHandler } from '../routes'

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  postPotentiallyUndefinedFormDataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
