import { t, type UnwrapSchema } from 'elysia'
import {
  MetadataSchema,
  PortoutCommentSchema,
  PortoutDetailsSchema,
} from '../../components/schemas'

export const PortoutsModel = {
  listPortoutRequestQuery: t.Object({
    'filter[carrier_name]': t.Optional(t.String()),
    'filter[spid]': t.Optional(t.String()),
    'filter[status]': t.Optional(
      t.UnionEnum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'], {
        default: undefined,
      }),
    ),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listPortoutRequestResponse200: t.Object({
    data: t.Optional(t.Array(PortoutDetailsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  findPortoutRequestParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findPortoutRequestResponse200: t.Object({ data: t.Optional(PortoutDetailsSchema) }),
  findPortoutCommentsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findPortoutCommentsResponse200: t.Object({
    data: t.Optional(t.Array(PortoutCommentSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  postPortRequestCommentParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  postPortRequestCommentBody: t.Object({
    body: t.Optional(t.String({ description: 'Comment to post on this portout request' })),
  }),
  postPortRequestCommentResponse201: t.Object({ data: t.Optional(PortoutCommentSchema) }),
  updatePortoutRequestParams: t.Object({
    id: t.String({ format: 'uuid' }),
    status: t.UnionEnum(['authorized', 'rejected'], { default: undefined }),
  }),
  updatePortoutRequestResponse200: t.Object({ data: t.Optional(PortoutDetailsSchema) }),
} as const

export type PortoutsModel = {
  [k in keyof typeof PortoutsModel]: UnwrapSchema<(typeof PortoutsModel)[k]>
}
