import { Hono } from 'hono'

export const eeLicenseHandler = new Hono().get('/ee_license', (c) => { throw new Error('Not implemented') })
