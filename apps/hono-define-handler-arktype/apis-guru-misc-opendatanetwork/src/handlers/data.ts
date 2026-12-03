import { Hono } from 'hono'
import {
  getDataV1AvailabilityIndexHandler,
  getDataV1ConstraintVariableHandler,
  getDataV1MapNewHandler,
  getDataV1ValuesHandler,
} from '../routes'

export const dataHandler = new Hono()
  .get(
    '/data/v1/availability/',
    getDataV1AvailabilityIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/v1/constraint/:variable',
    getDataV1ConstraintVariableHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/v1/map/new',
    getDataV1MapNewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/v1/values',
    getDataV1ValuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
