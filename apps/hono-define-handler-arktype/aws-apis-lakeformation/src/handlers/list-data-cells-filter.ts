import { Hono } from 'hono'
import { postListDataCellsFilterHandler } from '../routes'

export const listDataCellsFilterHandler = new Hono().post(
  '/ListDataCellsFilter',
  postListDataCellsFilterHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
