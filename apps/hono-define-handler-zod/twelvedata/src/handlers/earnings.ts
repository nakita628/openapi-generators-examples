import { Hono } from 'hono'
import { getEarningsHandler } from '../routes'

export const earningsHandler = new Hono().get(
  '/earnings',
  getEarningsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
