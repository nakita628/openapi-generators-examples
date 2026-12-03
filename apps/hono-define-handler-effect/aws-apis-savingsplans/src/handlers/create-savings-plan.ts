import { Hono } from 'hono'
import { postCreateSavingsPlanHandler } from '../routes'

export const createSavingsPlanHandler = new Hono().post(
  '/CreateSavingsPlan',
  postCreateSavingsPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
