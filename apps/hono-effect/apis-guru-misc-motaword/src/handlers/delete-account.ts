import { Hono } from 'hono'

export const deleteAccountHandler = new Hono().delete('/delete-account', (c) => { throw new Error('Not implemented') })
