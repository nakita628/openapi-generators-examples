import { Hono } from 'hono'
import { getIndividualPedigreeIdHandler, getIndividualIdHandler } from '../routes'

export const individualHandler = new Hono()
  .get(
    '/individual/pedigree/:id',
    getIndividualPedigreeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/individual/:id',
    getIndividualIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
