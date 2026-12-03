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
  .get(
    '/SyncPlay/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Buffering',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BufferRequestDtoSchema.annotate({ description: 'Class BufferRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Join',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        JoinGroupRequestDtoSchema.annotate({ description: 'Class JoinGroupRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Leave', (c) => { throw new Error('Not implemented') })
  .get('/SyncPlay/List', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/MovePlaylistItem',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        MovePlaylistItemRequestDtoSchema.annotate({
          description: 'Class MovePlaylistItemRequestDto.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/New',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        NewGroupRequestDtoSchema.annotate({ description: 'Class NewGroupRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/NextItem',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        NextItemRequestDtoSchema.annotate({ description: 'Class NextItemRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Pause', (c) => { throw new Error('Not implemented') })
  .post(
    '/SyncPlay/Ping',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PingRequestDtoSchema.annotate({ description: 'Class PingRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/PreviousItem',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PreviousItemRequestDtoSchema.annotate({ description: 'Class PreviousItemRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Queue',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        QueueRequestDtoSchema.annotate({ description: 'Class QueueRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Ready',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ReadyRequestDtoSchema.annotate({ description: 'Class ReadyRequest.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        RemoveFromPlaylistRequestDtoSchema.annotate({
          description: 'Class RemoveFromPlaylistRequestDto.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/Seek',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        SeekRequestDtoSchema.annotate({ description: 'Class SeekRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        IgnoreWaitRequestDtoSchema.annotate({ description: 'Class IgnoreWaitRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetNewQueue',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PlayRequestDtoSchema.annotate({ description: 'Class PlayRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        SetPlaylistItemRequestDtoSchema.annotate({
          description: 'Class SetPlaylistItemRequestDto.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        SetRepeatModeRequestDtoSchema.annotate({ description: 'Class SetRepeatModeRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        SetShuffleModeRequestDtoSchema.annotate({ description: 'Class SetShuffleModeRequestDto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/SyncPlay/Stop', (c) => { throw new Error('Not implemented') })
  .post('/SyncPlay/Unpause', (c) => { throw new Error('Not implemented') })
