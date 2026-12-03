import { Hono } from 'hono'
import {
  postIntegrationsChatSystemHandler,
  optionsIntegrationsChatSystemHandler,
  postIntegrationsChatSystemClientClientIdHandler,
  optionsIntegrationsChatSystemClientClientIdHandler,
  postIntegrationsChatUserHandler,
  optionsIntegrationsChatUserHandler,
  postIntegrationsChatSendHandler,
  optionsIntegrationsChatSendHandler,
  postIntegrationsChatActionHandler,
  optionsIntegrationsChatActionHandler,
  postIntegrationsChatMessagevisibilityHandler,
  optionsIntegrationsChatMessagevisibilityHandler,
  getIntegrationsStatusHandler,
  postIntegrationsStreamtitleHandler,
  optionsIntegrationsStreamtitleHandler,
  getIntegrationsChatHandler,
  optionsIntegrationsChatHandler,
  getIntegrationsClientsHandler,
  optionsIntegrationsClientsHandler,
  getIntegrationsModerationChatUserUserIdHandler,
} from '../routes'

export const integrationsHandler = new Hono()
  .post(
    '/integrations/chat/system',
    postIntegrationsChatSystemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat/system',
    optionsIntegrationsChatSystemHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/chat/system/client/:clientId',
    postIntegrationsChatSystemClientClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat/system/client/:clientId',
    optionsIntegrationsChatSystemClientClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/chat/user',
    postIntegrationsChatUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat/user',
    optionsIntegrationsChatUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/chat/send',
    postIntegrationsChatSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat/send',
    optionsIntegrationsChatSendHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/chat/action',
    postIntegrationsChatActionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat/action',
    optionsIntegrationsChatActionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/chat/messagevisibility',
    postIntegrationsChatMessagevisibilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat/messagevisibility',
    optionsIntegrationsChatMessagevisibilityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/status',
    getIntegrationsStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/integrations/streamtitle',
    postIntegrationsStreamtitleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/streamtitle',
    optionsIntegrationsStreamtitleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/chat',
    getIntegrationsChatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/chat',
    optionsIntegrationsChatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/clients',
    getIntegrationsClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/integrations/clients',
    optionsIntegrationsClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/moderation/chat/user/:userId',
    getIntegrationsModerationChatUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
