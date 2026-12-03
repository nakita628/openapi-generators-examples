import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
      StartupConfigurationDtoSchema.meta({ description: 'The startup configuration DTO.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Startup/FirstUser', (c) => { throw new Error('Not implemented') })
  .post(
    '/Startup/RemoteAccess',
    sValidator(
      'json',
      StartupRemoteAccessDtoSchema.meta({ description: 'Startup remote access dto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Startup/User', (c) => { throw new Error('Not implemented') })
  .post(
    '/Startup/User',
    sValidator('json', StartupUserDtoSchema.meta({ description: 'The startup user DTO.' })),
    (c) => { throw new Error('Not implemented') },
  )
