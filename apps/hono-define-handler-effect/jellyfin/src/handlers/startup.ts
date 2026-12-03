import { Hono } from 'hono'
import {
  postStartupCompleteHandler,
  getStartupConfigurationHandler,
  postStartupConfigurationHandler,
  getStartupFirstUserHandler,
  postStartupRemoteAccessHandler,
  getStartupUserHandler,
  postStartupUserHandler,
} from '../routes'

export const startupHandler = new Hono()
  .post(
    '/Startup/Complete',
    postStartupCompleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Startup/Configuration',
    getStartupConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Startup/Configuration',
    postStartupConfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Startup/FirstUser',
    getStartupFirstUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Startup/RemoteAccess',
    postStartupRemoteAccessHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Startup/User',
    getStartupUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Startup/User',
    postStartupUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
