import { t, type UnwrapSchema } from 'elysia'
import { IPListEntrySchema } from '../../components/schemas'

export const IplistsModel = {
  get_ip_list_entriesParams: t.Object({
    type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], {
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  get_ip_list_entriesQuery: t.Object({
    filter: t.Optional(t.String()),
    from: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_ip_list_entriesResponse200: t.Array(IPListEntrySchema),
  add_ip_list_entryParams: t.Object({
    type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], {
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  get_ip_list_by_ipornetParams: t.Object({
    type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], {
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ipornet: t.String(),
  }),
  update_ip_list_entryParams: t.Object({
    type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], {
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ipornet: t.String(),
  }),
  delete_ip_list_entryParams: t.Object({
    type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], {
            description:
              'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ipornet: t.String(),
  }),
} as const

export type IplistsModel = {
  [k in keyof typeof IplistsModel]: UnwrapSchema<(typeof IplistsModel)[k]>
}
