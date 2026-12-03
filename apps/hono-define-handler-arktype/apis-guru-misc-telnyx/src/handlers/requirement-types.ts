import { Hono } from 'hono'
import { getRequirementTypesHandler, getRequirementTypesIdHandler } from '../routes'

export const requirementTypesHandler = new Hono()
  .get(
    '/requirement_types',
    getRequirementTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requirement_types/:id',
    getRequirementTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
