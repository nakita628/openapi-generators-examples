import { Hono } from 'hono'

export const earningsHandler = new Hono().get('/earnings', (c) => { throw new Error('Not implemented') })
