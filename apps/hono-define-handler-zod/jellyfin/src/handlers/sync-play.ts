import { Hono } from 'hono'
import {
  getSyncPlayIdHandler,
  postSyncPlayBufferingHandler,
  postSyncPlayJoinHandler,
  postSyncPlayLeaveHandler,
  getSyncPlayListHandler,
  postSyncPlayMovePlaylistItemHandler,
  postSyncPlayNewHandler,
  postSyncPlayNextItemHandler,
  postSyncPlayPauseHandler,
  postSyncPlayPingHandler,
  postSyncPlayPreviousItemHandler,
  postSyncPlayQueueHandler,
  postSyncPlayReadyHandler,
  postSyncPlayRemoveFromPlaylistHandler,
  postSyncPlaySeekHandler,
  postSyncPlaySetIgnoreWaitHandler,
  postSyncPlaySetNewQueueHandler,
  postSyncPlaySetPlaylistItemHandler,
  postSyncPlaySetRepeatModeHandler,
  postSyncPlaySetShuffleModeHandler,
  postSyncPlayStopHandler,
  postSyncPlayUnpauseHandler,
} from '../routes'

export const syncPlayHandler = new Hono()
  .get(
    '/SyncPlay/:id',
    getSyncPlayIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Buffering',
    postSyncPlayBufferingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Join',
    postSyncPlayJoinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Leave',
    postSyncPlayLeaveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/SyncPlay/List',
    getSyncPlayListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/MovePlaylistItem',
    postSyncPlayMovePlaylistItemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/New',
    postSyncPlayNewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/NextItem',
    postSyncPlayNextItemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Pause',
    postSyncPlayPauseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Ping',
    postSyncPlayPingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/PreviousItem',
    postSyncPlayPreviousItemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Queue',
    postSyncPlayQueueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Ready',
    postSyncPlayReadyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/RemoveFromPlaylist',
    postSyncPlayRemoveFromPlaylistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Seek',
    postSyncPlaySeekHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/SetIgnoreWait',
    postSyncPlaySetIgnoreWaitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/SetNewQueue',
    postSyncPlaySetNewQueueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/SetPlaylistItem',
    postSyncPlaySetPlaylistItemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/SetRepeatMode',
    postSyncPlaySetRepeatModeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/SetShuffleMode',
    postSyncPlaySetShuffleModeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Stop',
    postSyncPlayStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/SyncPlay/Unpause',
    postSyncPlayUnpauseHandler(async (c) => { throw new Error('Not implemented') }),
  )
