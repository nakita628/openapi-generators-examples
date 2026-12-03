import { Hono } from 'hono'
import { postDeleteDataCellsFilterHandler } from '../routes'

export const deleteDataCellsFilterHandler = new Hono().post(
  '/DeleteDataCellsFilter',
  postDeleteDataCellsFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
