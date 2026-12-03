import { Hono } from 'hono'
import {
  getExtensionsTransactionsHandler,
  getExtensionsConfigurationsHandler,
  putExtensionsConfigurationsHandler,
  putExtensionsRequiredConfigurationHandler,
  postExtensionsPubsubHandler,
  getExtensionsLiveHandler,
  getExtensionsJwtSecretsHandler,
  postExtensionsJwtSecretsHandler,
  postExtensionsChatHandler,
  getExtensionsHandler,
  getExtensionsReleasedHandler,
} from '../routes'

export const extensionsHandler = new Hono()
  .get(
    '/extensions/transactions',
    getExtensionsTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions/configurations',
    getExtensionsConfigurationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extensions/configurations',
    putExtensionsConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extensions/required_configuration',
    putExtensionsRequiredConfigurationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensions/pubsub',
    postExtensionsPubsubHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions/live',
    getExtensionsLiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions/jwt/secrets',
    getExtensionsJwtSecretsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensions/jwt/secrets',
    postExtensionsJwtSecretsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensions/chat',
    postExtensionsChatHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions',
    getExtensionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions/released',
    getExtensionsReleasedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
