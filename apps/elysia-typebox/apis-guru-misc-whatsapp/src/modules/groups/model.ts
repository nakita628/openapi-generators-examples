import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  GetGroupInfoParams: t.Object({ GroupId: t.String() }),
  UpdateGroupInfoParams: t.Object({ GroupId: t.String() }),
  DemoteGroupAdminParams: t.Object({ GroupId: t.String() }),
  PromoteToGroupAdminParams: t.Object({ GroupId: t.String() }),
  GetGroupIconBinaryParams: t.Object({ GroupId: t.String() }),
  SetGroupIconParams: t.Object({ GroupId: t.String() }),
  SetGroupIconBody: t.Form({ File: t.File() }),
  DeleteGroupIconParams: t.Object({ GroupId: t.String() }),
  DeleteGroupIconBody: t.Form({ File: t.File() }),
  GetGroupInviteParams: t.Object({ GroupId: t.String() }),
  DeleteGroupInviteParams: t.Object({ GroupId: t.String() }),
  LeaveGroupParams: t.Object({ GroupId: t.String() }),
  RemoveGroupParticipantParams: t.Object({ GroupId: t.String() }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
