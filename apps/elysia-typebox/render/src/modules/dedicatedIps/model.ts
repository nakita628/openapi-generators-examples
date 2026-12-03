import { t, type UnwrapSchema } from 'elysia'
import { DedicatedIPSchema } from '../../components/schemas'

export const DedicatedIpsModel = {
  listDedicatedIpsQuery: t.Object({ ownerId: t.String(), environmentId: t.Optional(t.String()) }),
  listDedicatedIpsResponse200: t.Array(DedicatedIPSchema),
  retrieveDedicatedIpParams: t.Object({ dedicatedIpId: t.String() }),
  deleteDedicatedIpParams: t.Object({ dedicatedIpId: t.String() }),
  updateDedicatedIpParams: t.Object({ dedicatedIpId: t.String() }),
} as const

export type DedicatedIpsModel = {
  [k in keyof typeof DedicatedIpsModel]: UnwrapSchema<(typeof DedicatedIpsModel)[k]>
}
