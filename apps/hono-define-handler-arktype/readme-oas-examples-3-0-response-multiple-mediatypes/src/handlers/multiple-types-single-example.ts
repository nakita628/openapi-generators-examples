import { Hono } from 'hono'
import { postMultipleTypesSingleExampleHandler } from '../routes'

export const multipleTypesSingleExampleHandler = new Hono().post(
  '/multiple-types-single-example',
  postMultipleTypesSingleExampleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
