import { t, type UnwrapSchema } from 'elysia'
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
} from '../../components/schemas'

export const SyncplayModel = {
  SyncPlayGetGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  SyncPlayBufferingBody: BufferRequestDtoSchema,
  SyncPlayJoinGroupBody: JoinGroupRequestDtoSchema,
  SyncPlayGetGroupsResponse200: t.Array(GroupInfoDtoSchema),
  SyncPlayMovePlaylistItemBody: MovePlaylistItemRequestDtoSchema,
  SyncPlayCreateGroupBody: NewGroupRequestDtoSchema,
  SyncPlayNextItemBody: NextItemRequestDtoSchema,
  SyncPlayPingBody: PingRequestDtoSchema,
  SyncPlayPreviousItemBody: PreviousItemRequestDtoSchema,
  SyncPlayQueueBody: QueueRequestDtoSchema,
  SyncPlayReadyBody: ReadyRequestDtoSchema,
  SyncPlayRemoveFromPlaylistBody: RemoveFromPlaylistRequestDtoSchema,
  SyncPlaySeekBody: SeekRequestDtoSchema,
  SyncPlaySetIgnoreWaitBody: IgnoreWaitRequestDtoSchema,
  SyncPlaySetNewQueueBody: PlayRequestDtoSchema,
  SyncPlaySetPlaylistItemBody: SetPlaylistItemRequestDtoSchema,
  SyncPlaySetRepeatModeBody: SetRepeatModeRequestDtoSchema,
  SyncPlaySetShuffleModeBody: SetShuffleModeRequestDtoSchema,
} as const

export type SyncplayModel = {
  [k in keyof typeof SyncplayModel]: UnwrapSchema<(typeof SyncplayModel)[k]>
}
