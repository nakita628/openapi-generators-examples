import { Hono } from 'hono'
import { postFactorsResidualizationHandler } from '../routes'

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  postFactorsResidualizationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
