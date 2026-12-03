import { Hono } from 'hono'
import { postUpdateDataCellsFilterHandler } from '../routes'

export const updateDataCellsFilterHandler = new Hono().post(
  '/UpdateDataCellsFilter',
  postUpdateDataCellsFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
