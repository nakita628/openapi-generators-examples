import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../components'

export const startupHandler = new Hono()
  .post('/Startup/Complete', (c) => { throw new Error('Not implemented') })
  .get('/Startup/Configuration', (c) => { throw new Error('Not implemented') })
  .post(
    '/Startup/Configuration',
    sValidator(
      'json',
      v.pipe(StartupConfigurationDtoSchema, v.description('The startup configuration DTO.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Startup/FirstUser', (c) => { throw new Error('Not implemented') })
  .post(
    '/Startup/RemoteAccess',
    sValidator(
      'json',
      v.pipe(StartupRemoteAccessDtoSchema, v.description('Startup remote access dto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Startup/User', (c) => { throw new Error('Not implemented') })
  .post(
    '/Startup/User',
    sValidator('json', v.pipe(StartupUserDtoSchema, v.description('The startup user DTO.'))),
    (c) => { throw new Error('Not implemented') },
  )
