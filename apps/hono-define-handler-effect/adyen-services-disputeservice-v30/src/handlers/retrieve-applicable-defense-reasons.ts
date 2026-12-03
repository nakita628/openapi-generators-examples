import { Hono } from 'hono'
import { postRetrieveApplicableDefenseReasonsHandler } from '../routes'

export const retrieveApplicableDefenseReasonsHandler = new Hono().post(
  '/retrieveApplicableDefenseReasons',
  postRetrieveApplicableDefenseReasonsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
