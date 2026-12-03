import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  BanRequestSchema,
  FlagRequestSchema,
  MuteChannelRequestSchema,
  MuteUserRequestSchema,
  UnmuteChannelRequestSchema,
  UnmuteUserRequestSchema,
} from '../components'

export const moderationHandler = new Hono()
  .post('/moderation/ban', tbValidator('json', BanRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/moderation/ban', (c) => { throw new Error('Not implemented') })
  .post('/moderation/flag', tbValidator('json', FlagRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/moderation/flags/message', (c) => { throw new Error('Not implemented') })
  .post('/moderation/mute', tbValidator('json', MuteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/mute/channel', tbValidator('json', MuteChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/unflag', tbValidator('json', FlagRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/unmute', tbValidator('json', UnmuteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/unmute/channel', tbValidator('json', UnmuteChannelRequestSchema), (c) => { throw new Error('Not implemented') })
