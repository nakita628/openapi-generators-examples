import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/SyncPlay/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Buffering',
    sValidator('json', BufferRequestDtoSchema.meta({ description: 'Class BufferRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    sValidator(
      'json',
      JoinGroupRequestDtoSchema.meta({ description: 'Class JoinGroupRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    sValidator(
      'json',
      MovePlaylistItemRequestDtoSchema.meta({ description: 'Class MovePlaylistItemRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    sValidator('json', NewGroupRequestDtoSchema.meta({ description: 'Class NewGroupRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    sValidator('json', NextItemRequestDtoSchema.meta({ description: 'Class NextItemRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Ping',
    sValidator('json', PingRequestDtoSchema.meta({ description: 'Class PingRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    sValidator(
      'json',
      PreviousItemRequestDtoSchema.meta({ description: 'Class PreviousItemRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    sValidator('json', QueueRequestDtoSchema.meta({ description: 'Class QueueRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    sValidator('json', ReadyRequestDtoSchema.meta({ description: 'Class ReadyRequest.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    sValidator(
      'json',
      RemoveFromPlaylistRequestDtoSchema.meta({
        description: 'Class RemoveFromPlaylistRequestDto.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    sValidator('json', SeekRequestDtoSchema.meta({ description: 'Class SeekRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    sValidator(
      'json',
      IgnoreWaitRequestDtoSchema.meta({ description: 'Class IgnoreWaitRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    sValidator('json', PlayRequestDtoSchema.meta({ description: 'Class PlayRequestDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    sValidator(
      'json',
      SetPlaylistItemRequestDtoSchema.meta({ description: 'Class SetPlaylistItemRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    sValidator(
      'json',
      SetRepeatModeRequestDtoSchema.meta({ description: 'Class SetRepeatModeRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    sValidator(
      'json',
      SetShuffleModeRequestDtoSchema.meta({ description: 'Class SetShuffleModeRequestDto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
