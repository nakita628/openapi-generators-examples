import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .get(
    '/SyncPlay/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Buffering', tbValidator('json', BufferRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Join', tbValidator('json', JoinGroupRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    tbValidator('json', MovePlaylistItemRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/New', tbValidator('json', NewGroupRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/NextItem', tbValidator('json', NextItemRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Ping', tbValidator('json', PingRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/PreviousItem', tbValidator('json', PreviousItemRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Queue', tbValidator('json', QueueRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Ready', tbValidator('json', ReadyRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    tbValidator('json', RemoveFromPlaylistRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Seek', tbValidator('json', SeekRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetIgnoreWait', tbValidator('json', IgnoreWaitRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetNewQueue', tbValidator('json', PlayRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/SetPlaylistItem',
    tbValidator('json', SetPlaylistItemRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/SetRepeatMode', tbValidator('json', SetRepeatModeRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetShuffleMode', tbValidator('json', SetShuffleModeRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
