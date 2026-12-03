import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/SyncPlay/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Buffering',
    sValidator('json', BufferRequestDtoSchema.describe('Class BufferRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    sValidator('json', JoinGroupRequestDtoSchema.describe('Class JoinGroupRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    sValidator(
      'json',
      MovePlaylistItemRequestDtoSchema.describe('Class MovePlaylistItemRequestDto.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    sValidator('json', NewGroupRequestDtoSchema.describe('Class NewGroupRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    sValidator('json', NextItemRequestDtoSchema.describe('Class NextItemRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Ping',
    sValidator('json', PingRequestDtoSchema.describe('Class PingRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    sValidator('json', PreviousItemRequestDtoSchema.describe('Class PreviousItemRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    sValidator('json', QueueRequestDtoSchema.describe('Class QueueRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    sValidator('json', ReadyRequestDtoSchema.describe('Class ReadyRequest.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    sValidator(
      'json',
      RemoveFromPlaylistRequestDtoSchema.describe('Class RemoveFromPlaylistRequestDto.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    sValidator('json', SeekRequestDtoSchema.describe('Class SeekRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    sValidator('json', IgnoreWaitRequestDtoSchema.describe('Class IgnoreWaitRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    sValidator('json', PlayRequestDtoSchema.describe('Class PlayRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    sValidator(
      'json',
      SetPlaylistItemRequestDtoSchema.describe('Class SetPlaylistItemRequestDto.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    sValidator('json', SetRepeatModeRequestDtoSchema.describe('Class SetRepeatModeRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    sValidator('json', SetShuffleModeRequestDtoSchema.describe('Class SetShuffleModeRequestDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
