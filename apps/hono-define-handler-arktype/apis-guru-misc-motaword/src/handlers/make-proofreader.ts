import { Hono } from 'hono'
import { postMakeProofreaderHandler } from '../routes'

export const makeProofreaderHandler = new Hono().post(
  '/make-proofreader',
  postMakeProofreaderHandler(async (c) => { throw new Error('Not implemented') }),
)
