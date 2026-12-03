import { Hono } from 'hono'
import { getStatutoryDeductionsHandler, getStatutoryDeductionsIdHandler } from '../routes'

export const statutoryDeductionsHandler = new Hono()
  .get(
    '/StatutoryDeductions',
    getStatutoryDeductionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/StatutoryDeductions/:id',
    getStatutoryDeductionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
