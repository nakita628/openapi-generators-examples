import { Hono } from 'hono'
import { postListTableStorageOptimizersHandler } from '../routes'

export const listTableStorageOptimizersHandler = new Hono().post(
  '/ListTableStorageOptimizers',
  postListTableStorageOptimizersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
