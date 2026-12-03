import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  BanRequestSchema,
  FlagRequestSchema,
  MuteChannelRequestSchema,
  MuteUserRequestSchema,
  UnmuteChannelRequestSchema,
  UnmuteUserRequestSchema,
} from '../components'

export const moderationHandler = new Hono()
  .post('/moderation/ban', sValidator('json', BanRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/moderation/ban', (c) => { throw new Error('Not implemented') })
  .post('/moderation/flag', sValidator('json', FlagRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/moderation/flags/message', (c) => { throw new Error('Not implemented') })
  .post('/moderation/mute', sValidator('json', MuteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/mute/channel', sValidator('json', MuteChannelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/unflag', sValidator('json', FlagRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/unmute', sValidator('json', UnmuteUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/moderation/unmute/channel', sValidator('json', UnmuteChannelRequestSchema), (c) => { throw new Error('Not implemented') })
