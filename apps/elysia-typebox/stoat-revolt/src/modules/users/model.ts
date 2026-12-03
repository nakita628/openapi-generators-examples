import { t, type UnwrapSchema } from 'elysia'
import { ChannelSchema } from '../../components/schemas'

export const UsersModel = {
  fetch_user_fetchParams: t.Object({ target: t.String() }),
  edit_user_editParams: t.Object({ target: t.String() }),
  fetch_user_flags_fetch_user_flagsParams: t.Object({ target: t.String() }),
  get_default_avatar_default_avatarParams: t.Object({ target: t.String() }),
  fetch_profile_profileParams: t.Object({ target: t.String() }),
  fetch_dms_direct_messagesResponse200: t.Array(ChannelSchema),
  open_dm_open_dmParams: t.Object({ target: t.String() }),
  find_mutual_mutualParams: t.Object({ target: t.String() }),
  add_friend_addParams: t.Object({ target: t.String() }),
  remove_friend_removeParams: t.Object({ target: t.String() }),
  block_user_blockParams: t.Object({ target: t.String() }),
  unblock_user_unblockParams: t.Object({ target: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
