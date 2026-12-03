import { Hono } from 'hono'
import { getTrainerTypesHandler, getTrainerTypesTrainerTypeHandler } from '../routes'

export const trainerTypesHandler = new Hono()
  .get(
    '/trainer-types',
    getTrainerTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trainer-types/:trainer-type',
    getTrainerTypesTrainerTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
