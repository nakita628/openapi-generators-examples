import { Hono } from 'hono'
import { getDagWarningsHandler } from '../routes'

export const dagWarningsHandler = new Hono().get(
  '/dagWarnings',
  getDagWarningsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
