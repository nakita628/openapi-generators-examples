import { Hono } from 'hono'
import { getCatchementAreasHandler, getCatchementAreasIdHandler } from '../routes'

export const catchementAreasHandler = new Hono()
  .get(
    '/catchement_areas',
    getCatchementAreasHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catchement_areas/:id',
    getCatchementAreasIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
