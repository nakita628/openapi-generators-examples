import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/SyncPlay/Buffering', sValidator('json', BufferRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Join', sValidator('json', JoinGroupRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    sValidator('json', MovePlaylistItemRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/New', sValidator('json', NewGroupRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/NextItem', sValidator('json', NextItemRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Ping', sValidator('json', PingRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/PreviousItem', sValidator('json', PreviousItemRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Queue', sValidator('json', QueueRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Ready', sValidator('json', ReadyRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    sValidator('json', RemoveFromPlaylistRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Seek', sValidator('json', SeekRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetIgnoreWait', sValidator('json', IgnoreWaitRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetNewQueue', sValidator('json', PlayRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetPlaylistItem', sValidator('json', SetPlaylistItemRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetRepeatMode', sValidator('json', SetRepeatModeRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/SetShuffleMode', sValidator('json', SetShuffleModeRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
