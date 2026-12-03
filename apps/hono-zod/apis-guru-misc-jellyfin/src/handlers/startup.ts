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
  .post('/Startup/Configuration', sValidator('json', StartupConfigurationDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/Startup/FirstUser', (c) => { throw new Error('Not implemented') })
  .post('/Startup/RemoteAccess', sValidator('json', StartupRemoteAccessDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/Startup/User', (c) => { throw new Error('Not implemented') })
  .post('/Startup/User', sValidator('json', StartupUserDtoSchema), (c) => { throw new Error('Not implemented') })
