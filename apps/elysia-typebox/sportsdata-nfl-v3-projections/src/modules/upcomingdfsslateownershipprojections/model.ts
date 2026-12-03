import { t, type UnwrapSchema } from 'elysia'
import { DfsSlateWithOwnershipProjectionSchema } from '../../components/schemas'

export const UpcomingdfsslateownershipprojectionsModel = {
  UpcomingDfsSlateOwnershipProjectionsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
  }),
  UpcomingDfsSlateOwnershipProjectionsResponse200: t.Array(DfsSlateWithOwnershipProjectionSchema),
} as const

export type UpcomingdfsslateownershipprojectionsModel = {
  [k in keyof typeof UpcomingdfsslateownershipprojectionsModel]: UnwrapSchema<
    (typeof UpcomingdfsslateownershipprojectionsModel)[k]
  >
}
