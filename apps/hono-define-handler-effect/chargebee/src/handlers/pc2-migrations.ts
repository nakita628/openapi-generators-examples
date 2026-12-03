import { Hono } from 'hono'
import {
  postPc2MigrationsPc2MigrationIdContactSupportHandler,
  getPc2MigrationsPc2MigrationIdHandler,
  postPc2MigrationsHandler,
  postPc2MigrationsPc2MigrationIdInitiateHandler,
} from '../routes'

export const pc2MigrationsHandler = new Hono()
  .post(
    '/pc2_migrations/:pc2-migration-id/contact_support',
    postPc2MigrationsPc2MigrationIdContactSupportHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pc2_migrations/:pc2-migration-id',
    getPc2MigrationsPc2MigrationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migrations',
    postPc2MigrationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pc2_migrations/:pc2-migration-id/initiate',
    postPc2MigrationsPc2MigrationIdInitiateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
