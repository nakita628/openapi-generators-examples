import { Hono } from 'hono'
import {
  getPersonsNameImagesImageTypeHandler,
  headPersonsNameImagesImageTypeHandler,
  getPersonsNameImagesImageTypeImageIndexHandler,
  headPersonsNameImagesImageTypeImageIndexHandler,
  getPersonsHandler,
  getPersonsNameHandler,
} from '../routes'

export const personsHandler = new Hono()
  .get(
    '/Persons/:name/Images/:imageType',
    getPersonsNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Persons/:name/Images/:imageType',
    headPersonsNameImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Persons/:name/Images/:imageType/:imageIndex',
    getPersonsNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Persons/:name/Images/:imageType/:imageIndex',
    headPersonsNameImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Persons',
    getPersonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Persons/:name',
    getPersonsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
