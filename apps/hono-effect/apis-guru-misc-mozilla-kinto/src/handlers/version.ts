import { Hono } from 'hono'

export const versionHandler = new Hono().get('/__version__', (c) => { throw new Error('Not implemented') })
