import { Hono } from 'hono'
import { postUpdateTableStorageOptimizerHandler } from '../routes'

export const updateTableStorageOptimizerHandler = new Hono().post(
  '/UpdateTableStorageOptimizer',
  postUpdateTableStorageOptimizerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
