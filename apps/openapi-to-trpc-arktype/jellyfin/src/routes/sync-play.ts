import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BufferRequestDtoSchema,
  GroupInfoDtoSchema,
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

const t = initTRPC.create()

export const SyncPlayRouter = t.router({
  getSyncPlayId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GroupInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayBuffering: t.procedure
    .input(BufferRequestDtoSchema.describe('Class BufferRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayJoin: t.procedure
    .input(JoinGroupRequestDtoSchema.describe('Class JoinGroupRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayLeave: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncPlayList: t.procedure.output(type(GroupInfoDtoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayMovePlaylistItem: t.procedure
    .input(MovePlaylistItemRequestDtoSchema.describe('Class MovePlaylistItemRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNew: t.procedure
    .input(NewGroupRequestDtoSchema.describe('Class NewGroupRequestDto.'))
    .output(GroupInfoDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayNextItem: t.procedure
    .input(NextItemRequestDtoSchema.describe('Class NextItemRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayPing: t.procedure
    .input(PingRequestDtoSchema.describe('Class PingRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayPreviousItem: t.procedure
    .input(PreviousItemRequestDtoSchema.describe('Class PreviousItemRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayQueue: t.procedure
    .input(QueueRequestDtoSchema.describe('Class QueueRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayReady: t.procedure
    .input(ReadyRequestDtoSchema.describe('Class ReadyRequest.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayRemoveFromPlaylist: t.procedure
    .input(RemoveFromPlaylistRequestDtoSchema.describe('Class RemoveFromPlaylistRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySeek: t.procedure
    .input(SeekRequestDtoSchema.describe('Class SeekRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetIgnoreWait: t.procedure
    .input(IgnoreWaitRequestDtoSchema.describe('Class IgnoreWaitRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetNewQueue: t.procedure
    .input(PlayRequestDtoSchema.describe('Class PlayRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetPlaylistItem: t.procedure
    .input(SetPlaylistItemRequestDtoSchema.describe('Class SetPlaylistItemRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetRepeatMode: t.procedure
    .input(SetRepeatModeRequestDtoSchema.describe('Class SetRepeatModeRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlaySetShuffleMode: t.procedure
    .input(SetShuffleModeRequestDtoSchema.describe('Class SetShuffleModeRequestDto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncPlayStop: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncPlayUnpause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
