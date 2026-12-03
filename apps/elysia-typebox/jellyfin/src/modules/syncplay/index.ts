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
  ProblemDetailsSchema,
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
    ProblemDetails: ProblemDetailsSchema,
    QueueRequestDto: QueueRequestDtoSchema,
    ReadyRequestDto: ReadyRequestDtoSchema,
    RemoveFromPlaylistRequestDto: RemoveFromPlaylistRequestDtoSchema,
    SeekRequestDto: SeekRequestDtoSchema,
    SetPlaylistItemRequestDto: SetPlaylistItemRequestDtoSchema,
    SetRepeatModeRequestDto: SetRepeatModeRequestDtoSchema,
    SetShuffleModeRequestDto: SetShuffleModeRequestDtoSchema,
  })
  .get('/SyncPlay/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SyncplayModel.SyncPlayGetGroupParams,
    response: {
      200: 'GroupInfoDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Gets a SyncPlay group by id.',
      operationId: 'SyncPlayGetGroup',
      security: [
        {
          CustomAuthentication: ['SyncPlayJoinGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Buffering', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayBufferingBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is buffering.',
      operationId: 'SyncPlayBuffering',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Join', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayJoinGroupBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Join an existing SyncPlay group.',
      operationId: 'SyncPlayJoinGroup',
      security: [
        {
          CustomAuthentication: ['SyncPlayJoinGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Leave', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Leave the joined SyncPlay group.',
      operationId: 'SyncPlayLeaveGroup',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .get('/SyncPlay/List', () => { throw new Error('Not implemented') }, {
    response: {
      200: SyncplayModel.SyncPlayGetGroupsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Gets all SyncPlay groups.',
      operationId: 'SyncPlayGetGroups',
      security: [
        {
          CustomAuthentication: ['SyncPlayJoinGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/MovePlaylistItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayMovePlaylistItemBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to move an item in the playlist in SyncPlay group.',
      operationId: 'SyncPlayMovePlaylistItem',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/New', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayCreateGroupBody,
    response: { 200: 'GroupInfoDto', 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Create a new SyncPlay group.',
      operationId: 'SyncPlayCreateGroup',
      security: [
        {
          CustomAuthentication: [
            'SyncPlayCreateGroup',
            'SyncPlayHasAccess',
            'DefaultAuthorization',
          ],
        },
      ],
    },
  })
  .post('/SyncPlay/NextItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayNextItemBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request next item in SyncPlay group.',
      operationId: 'SyncPlayNextItem',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Pause', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request pause in SyncPlay group.',
      operationId: 'SyncPlayPause',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Ping', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayPingBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Update session ping.',
      operationId: 'SyncPlayPing',
      security: [{ CustomAuthentication: ['SyncPlayHasAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/SyncPlay/PreviousItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayPreviousItemBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request previous item in SyncPlay group.',
      operationId: 'SyncPlayPreviousItem',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Queue', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayQueueBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to queue items to the playlist of a SyncPlay group.',
      operationId: 'SyncPlayQueue',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Ready', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayReadyBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Notify SyncPlay group that member is ready for playback.',
      operationId: 'SyncPlayReady',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/RemoveFromPlaylist', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlayRemoveFromPlaylistBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to remove items from the playlist in SyncPlay group.',
      operationId: 'SyncPlayRemoveFromPlaylist',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Seek', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlaySeekBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request seek in SyncPlay group.',
      operationId: 'SyncPlaySeek',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/SetIgnoreWait', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlaySetIgnoreWaitBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request SyncPlay group to ignore member during group-wait.',
      operationId: 'SyncPlaySetIgnoreWait',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/SetNewQueue', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlaySetNewQueueBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to set new playlist in SyncPlay group.',
      operationId: 'SyncPlaySetNewQueue',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/SetPlaylistItem', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlaySetPlaylistItemBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to change playlist item in SyncPlay group.',
      operationId: 'SyncPlaySetPlaylistItem',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/SetRepeatMode', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlaySetRepeatModeBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to set repeat mode in SyncPlay group.',
      operationId: 'SyncPlaySetRepeatMode',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/SetShuffleMode', ({ body }) => { throw new Error('Not implemented') }, {
    body: SyncplayModel.SyncPlaySetShuffleModeBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request to set shuffle mode in SyncPlay group.',
      operationId: 'SyncPlaySetShuffleMode',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Stop', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request stop in SyncPlay group.',
      operationId: 'SyncPlayStop',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
  .post('/SyncPlay/Unpause', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['SyncPlay'],
      summary: 'Request unpause in SyncPlay group.',
      operationId: 'SyncPlayUnpause',
      security: [
        {
          CustomAuthentication: ['SyncPlayIsInGroup', 'SyncPlayHasAccess', 'DefaultAuthorization'],
        },
      ],
    },
  })
