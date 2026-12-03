import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BanRequestSchema,
  FlagRequestSchema,
  MuteChannelRequestSchema,
  MuteUserRequestSchema,
  UnmuteChannelRequestSchema,
  UnmuteUserRequestSchema,
} from '../components'

export const moderationHandler = new Hono()
  .post(
    '/moderation/ban',
    sValidator('json', Schema.toStandardSchemaV1(BanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/moderation/ban', (c) => { throw new Error('Not implemented') })
  .post(
    '/moderation/flag',
    sValidator('json', Schema.toStandardSchemaV1(FlagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/moderation/flags/message', (c) => { throw new Error('Not implemented') })
  .post(
    '/moderation/mute',
    sValidator('json', Schema.toStandardSchemaV1(MuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/mute/channel',
    sValidator('json', Schema.toStandardSchemaV1(MuteChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/unflag',
    sValidator('json', Schema.toStandardSchemaV1(FlagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/unmute',
    sValidator('json', Schema.toStandardSchemaV1(UnmuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/unmute/channel',
    sValidator('json', Schema.toStandardSchemaV1(UnmuteChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
