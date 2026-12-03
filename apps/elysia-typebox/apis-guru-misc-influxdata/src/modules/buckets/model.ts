import { t, type UnwrapSchema } from 'elysia'

export const BucketsModel = {
  GetBucketsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    after: t.Optional(t.String()),
    org: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    name: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  GetBucketsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDParams: t.Object({ bucketID: t.String() }),
  DeleteBucketsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchBucketsIDParams: t.Object({ bucketID: t.String() }),
  PatchBucketsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDLabelsParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsIDLabelsParams: t.Object({ bucketID: t.String() }),
  PostBucketsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDLabelsIDParams: t.Object({ bucketID: t.String(), labelID: t.String() }),
  DeleteBucketsIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDMembersParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsIDMembersParams: t.Object({ bucketID: t.String() }),
  PostBucketsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDMembersIDParams: t.Object({ userID: t.String(), bucketID: t.String() }),
  DeleteBucketsIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBucketsIDOwnersParams: t.Object({ bucketID: t.String() }),
  GetBucketsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostBucketsIDOwnersParams: t.Object({ bucketID: t.String() }),
  PostBucketsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteBucketsIDOwnersIDParams: t.Object({ userID: t.String(), bucketID: t.String() }),
  DeleteBucketsIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type BucketsModel = {
  [k in keyof typeof BucketsModel]: UnwrapSchema<(typeof BucketsModel)[k]>
}
