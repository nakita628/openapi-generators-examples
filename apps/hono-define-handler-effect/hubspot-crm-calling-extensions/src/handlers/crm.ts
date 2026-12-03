import { Hono } from 'hono'
import {
  postCrmExtensionsCalling202609InboundCallHandler,
  postCrmExtensionsCalling202609RecordingsReadyHandler,
  getCrmExtensionsCalling202609AppIdSettingsHandler,
  postCrmExtensionsCalling202609AppIdSettingsHandler,
  deleteCrmExtensionsCalling202609AppIdSettingsHandler,
  patchCrmExtensionsCalling202609AppIdSettingsHandler,
  getCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler,
  postCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler,
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler,
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler,
  getCrmExtensionsCalling202609AppIdSettingsRecordingHandler,
  postCrmExtensionsCalling202609AppIdSettingsRecordingHandler,
  patchCrmExtensionsCalling202609AppIdSettingsRecordingHandler,
} from '../routes'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    postCrmExtensionsCalling202609InboundCallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/calling/2026-09/recordings/ready',
    postCrmExtensionsCalling202609RecordingsReadyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings',
    getCrmExtensionsCalling202609AppIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings',
    postCrmExtensionsCalling202609AppIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings',
    deleteCrmExtensionsCalling202609AppIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings',
    patchCrmExtensionsCalling202609AppIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    getCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    postCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    deleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    patchCrmExtensionsCalling202609AppIdSettingsChannelConnectionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    getCrmExtensionsCalling202609AppIdSettingsRecordingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    postCrmExtensionsCalling202609AppIdSettingsRecordingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    patchCrmExtensionsCalling202609AppIdSettingsRecordingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
