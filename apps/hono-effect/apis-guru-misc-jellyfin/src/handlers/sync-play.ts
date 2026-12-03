import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BufferRequestDtoSchema,
  IgnoreWaitRequestDtoSchema,
  JoinGroupRequestDtoSchema,
  MovePlaylistItemRequestDtoSchema,
  NewGroupRequestDtoSchema,
  NextItemRequestDtoSchema,
  PingRequestDtoSchema,
  PlayRequestDtoSchema,
  PreviousItemRequestDtoSchema,
  QueueRequestDtoSchema,
  ReadyRequestDtoSchema,
  RemoveFromPlaylistRequestDtoSchema,
  SeekRequestDtoSchema,
  SetPlaylistItemRequestDtoSchema,
  SetRepeatModeRequestDtoSchema,
  SetShuffleModeRequestDtoSchema,
} from '../components'

export const syncPlayHandler = new Hono()
  .post(
    '/SyncPlay/Buffering',
    sValidator('json', Schema.toStandardSchemaV1(BufferRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    sValidator('json', Schema.toStandardSchemaV1(JoinGroupRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    sValidator('json', Schema.toStandardSchemaV1(MovePlaylistItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    sValidator('json', Schema.toStandardSchemaV1(NewGroupRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    sValidator('json', Schema.toStandardSchemaV1(NextItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Ping',
    sValidator('json', Schema.toStandardSchemaV1(PingRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    sValidator('json', Schema.toStandardSchemaV1(PreviousItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    sValidator('json', Schema.toStandardSchemaV1(QueueRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    sValidator('json', Schema.toStandardSchemaV1(ReadyRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    sValidator('json', Schema.toStandardSchemaV1(RemoveFromPlaylistRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    sValidator('json', Schema.toStandardSchemaV1(SeekRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    sValidator('json', Schema.toStandardSchemaV1(IgnoreWaitRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    sValidator('json', Schema.toStandardSchemaV1(PlayRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    sValidator('json', Schema.toStandardSchemaV1(SetPlaylistItemRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    sValidator('json', Schema.toStandardSchemaV1(SetRepeatModeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    sValidator('json', Schema.toStandardSchemaV1(SetShuffleModeRequestDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
