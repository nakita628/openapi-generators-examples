import { t, type UnwrapSchema } from 'elysia'
import { FileNeedsVendorSchema } from '../../components/schemas'

export const InvitationModel = { getInvitationVendorsBody: t.Array(FileNeedsVendorSchema) } as const

export type InvitationModel = {
  [k in keyof typeof InvitationModel]: UnwrapSchema<(typeof InvitationModel)[k]>
}
