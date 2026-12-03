import { Hono } from 'hono'
import { postMultipleTypesMultipleExamplesHandler } from '../routes'

export const multipleTypesMultipleExamplesHandler = new Hono().post(
  '/multiple-types-multiple-examples',
  postMultipleTypesMultipleExamplesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
