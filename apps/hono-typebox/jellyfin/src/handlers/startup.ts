import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../components'

export const startupHandler = new Hono()
  .post('/Startup/Complete', (c) => { throw new Error('Not implemented') })
  .get('/Startup/Configuration', (c) => { throw new Error('Not implemented') })
  .post('/Startup/Configuration', tbValidator('json', StartupConfigurationDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/Startup/FirstUser', (c) => { throw new Error('Not implemented') })
  .post('/Startup/RemoteAccess', tbValidator('json', StartupRemoteAccessDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/Startup/User', (c) => { throw new Error('Not implemented') })
  .post('/Startup/User', tbValidator('json', StartupUserDtoSchema), (c) => { throw new Error('Not implemented') })
