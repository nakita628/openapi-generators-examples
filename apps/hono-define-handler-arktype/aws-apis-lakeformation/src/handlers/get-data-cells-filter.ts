import { Hono } from 'hono'
import { postGetDataCellsFilterHandler } from '../routes'

export const getDataCellsFilterHandler = new Hono().post(
  '/GetDataCellsFilter',
  postGetDataCellsFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
