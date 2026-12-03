import { Hono } from 'hono'
import { getRequirementsHandler, getRequirementsIdHandler } from '../routes'

export const requirementsHandler = new Hono()
  .get(
    '/requirements',
    getRequirementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requirements/:id',
    getRequirementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
