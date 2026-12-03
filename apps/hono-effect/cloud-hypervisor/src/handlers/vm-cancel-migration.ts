import { Hono } from 'hono'

export const vmCancelMigrationHandler = new Hono().put('/vm.cancel-migration', (c) => { throw new Error('Not implemented') })
