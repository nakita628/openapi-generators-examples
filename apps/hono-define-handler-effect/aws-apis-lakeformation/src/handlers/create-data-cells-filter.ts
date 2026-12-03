import { Hono } from 'hono'
import { postCreateDataCellsFilterHandler } from '../routes'

export const createDataCellsFilterHandler = new Hono().post(
  '/CreateDataCellsFilter',
  postCreateDataCellsFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
