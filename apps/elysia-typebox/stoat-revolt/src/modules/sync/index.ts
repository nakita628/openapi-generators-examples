import { Elysia, t } from 'elysia'
import {
  ChannelCompositeKeySchema,
  ChannelUnreadSchema,
  ErrorSchema,
  OptionsFetchSettingsSchema,
} from '../../components/schemas'
import { SyncModel } from './model'

export const sync = new Elysia()
  .model({
    ChannelCompositeKey: ChannelCompositeKeySchema,
    ChannelUnread: ChannelUnreadSchema,
    Error: ErrorSchema,
    OptionsFetchSettings: OptionsFetchSettingsSchema,
  })
  .post('/sync/settings/fetch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OptionsFetchSettings',
    response: { 200: SyncModel.get_settings_fetchResponse200, default: 'Error' },
    detail: {
      tags: ['Sync'],
      summary: 'Fetch Settings',
      description:
        'Fetch settings from server filtered by keys.\n\nThis will return an object with the requested keys, each value is a tuple of `(timestamp, value)`, the value is the previously uploaded data.',
      operationId: 'get_settings_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/sync/settings/set', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SyncModel.set_settings_setQuery,
    body: SyncModel.set_settings_setBody,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Sync'],
      summary: 'Set Settings',
      description: 'Upload data to save to settings.',
      operationId: 'set_settings_set',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/sync/unreads', () => { throw new Error('Not implemented') }, {
    response: { 200: SyncModel.get_unreads_unreadsResponse200, default: 'Error' },
    detail: {
      tags: ['Sync'],
      summary: 'Fetch Unreads',
      description: 'Fetch information about unread state on channels.',
      operationId: 'get_unreads_unreads',
      security: [{ 'Session Token': [] }],
    },
  })
