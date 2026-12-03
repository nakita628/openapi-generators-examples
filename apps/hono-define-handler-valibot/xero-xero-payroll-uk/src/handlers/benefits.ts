import { Hono } from 'hono'
import { getBenefitsHandler, postBenefitsHandler, getBenefitsIdHandler } from '../routes'

export const benefitsHandler = new Hono()
  .get(
    '/Benefits',
    getBenefitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Benefits',
    postBenefitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Benefits/:id',
    getBenefitsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
