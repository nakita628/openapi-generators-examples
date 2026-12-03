import { Hono } from 'hono'
import { getPeopleGeoHandler } from '../routes'

export const peopleGeoHandler = new Hono().get(
  '/people.geo',
  getPeopleGeoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
