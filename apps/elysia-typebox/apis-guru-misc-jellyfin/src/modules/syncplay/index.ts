import { Elysia, t } from 'elysia'
import {
  BufferRequestDtoSchema,
  GroupInfoDtoSchema,
  GroupQueueModeSchema,
  GroupRepeatModeSchema,
  GroupShuffleModeSchema,
  GroupStateTypeSchema,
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
} from '../../components/schemas'
import { SyncplayModel } from './model'

export const syncplay = new Elysia()
  .model({
    BufferRequestDto: BufferRequestDtoSchema,
    GroupInfoDto: GroupInfoDtoSchema,
    GroupQueueMode: GroupQueueModeSchema,
    GroupRepeatMode: GroupRepeatModeSchema,
    GroupShuffleMode: GroupShuffleModeSchema,
    GroupStateType: GroupStateTypeSchema,
    IgnoreWaitRequestDto: IgnoreWaitRequestDtoSchema,
    JoinGroupRequestDto: JoinGroupRequestDtoSchema,
    MovePlaylistItemRequestDto: MovePlaylistItemRequestDtoSchema,
    NewGroupRequestDto: NewGroupRequestDtoSchema,
    NextItemRequestDto: NextItemRequestDtoSchema,
    PingRequestDto: PingRequestDtoSchema,
    PlayRequestDto: PlayRequestDtoSchema,
    PreviousItemRequestDto: PreviousItemRequestDtoSchema,
    QueueRequestDto: QueueRequestDtoSchema,
    ReadyRequestDto: ReadyRequestDtoSchema,
    RemoveFromPlaylistRequestDto: RemoveFromPlaylistRequestDtoSchema,
    SeekRequestDto: SeekRequestDtoSchema,
    SetPlaylistItemRequestDto: SetPlaylistItemRequestDtoSchema,
    SetRepeatModeRequestDto: SetRepeatModeRequestDtoSchema,
    SetShuffleModeRequestDto: SetShuffleModeRequestDtoSchema,
  })
  .post('/SyncPlay/Buffering', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BufferRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is buffering.',
      operationId: 'SyncPlayBuffering',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Join', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JoinGroupRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Join an existing SyncPlay group.',
      operationId: 'SyncPlayJoinGroup',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Leave', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Leave the joined SyncPlay group.',
      operationId: 'SyncPlayLeaveGroup',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/SyncPlay/List', () => { throw new Error('Not implemented') }, {
    response: { 200: SyncplayModel.SyncPlayGetGroupsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Gets all SyncPlay groups.',
      operationId: 'SyncPlayGetGroups',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/MovePlaylistItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MovePlaylistItemRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to move an item in the playlist in SyncPlay group.',
      operationId: 'SyncPlayMovePlaylistItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/New', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewGroupRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Create a new SyncPlay group.',
      operationId: 'SyncPlayCreateGroup',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/NextItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NextItemRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request next item in SyncPlay group.',
      operationId: 'SyncPlayNextItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Pause', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request pause in SyncPlay group.',
      operationId: 'SyncPlayPause',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Ping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PingRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Update session ping.',
      operationId: 'SyncPlayPing',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/PreviousItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PreviousItemRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request previous item in SyncPlay group.',
      operationId: 'SyncPlayPreviousItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Queue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueueRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      operationId: 'SyncPlayQueue',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Ready', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReadyRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      operationId: 'SyncPlayReady',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/RemoveFromPlaylist', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RemoveFromPlaylistRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      operationId: 'SyncPlayRemoveFromPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Seek', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeekRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request seek in SyncPlay group.',
      operationId: 'SyncPlaySeek',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/SetIgnoreWait', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IgnoreWaitRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      operationId: 'SyncPlaySetIgnoreWait',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/SetNewQueue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlayRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to set new playlist in SyncPlay group.',
      operationId: 'SyncPlaySetNewQueue',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/SetPlaylistItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetPlaylistItemRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to change playlist item in SyncPlay group.',
      operationId: 'SyncPlaySetPlaylistItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/SetRepeatMode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetRepeatModeRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to set repeat mode in SyncPlay group.',
      operationId: 'SyncPlaySetRepeatMode',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/SetShuffleMode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetShuffleModeRequestDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      operationId: 'SyncPlaySetShuffleMode',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Stop', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request stop in SyncPlay group.',
      operationId: 'SyncPlayStop',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/SyncPlay/Unpause', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request unpause in SyncPlay group.',
      operationId: 'SyncPlayUnpause',
      security: [{ CustomAuthentication: [] }],
    },
  })
