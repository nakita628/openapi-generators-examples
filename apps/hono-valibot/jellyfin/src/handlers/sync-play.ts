import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Buffering',
    sValidator('json', v.pipe(BufferRequestDtoSchema, v.description('Class BufferRequestDto.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    sValidator(
      'json',
      v.pipe(JoinGroupRequestDtoSchema, v.description('Class JoinGroupRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    sValidator(
      'json',
      v.pipe(MovePlaylistItemRequestDtoSchema, v.description('Class MovePlaylistItemRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    sValidator(
      'json',
      v.pipe(NewGroupRequestDtoSchema, v.description('Class NewGroupRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    sValidator(
      'json',
      v.pipe(NextItemRequestDtoSchema, v.description('Class NextItemRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Ping',
    sValidator('json', v.pipe(PingRequestDtoSchema, v.description('Class PingRequestDto.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    sValidator(
      'json',
      v.pipe(PreviousItemRequestDtoSchema, v.description('Class PreviousItemRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    sValidator('json', v.pipe(QueueRequestDtoSchema, v.description('Class QueueRequestDto.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    sValidator('json', v.pipe(ReadyRequestDtoSchema, v.description('Class ReadyRequest.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    sValidator(
      'json',
      v.pipe(
        RemoveFromPlaylistRequestDtoSchema,
        v.description('Class RemoveFromPlaylistRequestDto.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    sValidator('json', v.pipe(SeekRequestDtoSchema, v.description('Class SeekRequestDto.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    sValidator(
      'json',
      v.pipe(IgnoreWaitRequestDtoSchema, v.description('Class IgnoreWaitRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    sValidator('json', v.pipe(PlayRequestDtoSchema, v.description('Class PlayRequestDto.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    sValidator(
      'json',
      v.pipe(SetPlaylistItemRequestDtoSchema, v.description('Class SetPlaylistItemRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    sValidator(
      'json',
      v.pipe(SetRepeatModeRequestDtoSchema, v.description('Class SetRepeatModeRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    sValidator(
      'json',
      v.pipe(SetShuffleModeRequestDtoSchema, v.description('Class SetShuffleModeRequestDto.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
