import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  NextPageSchema,
  OooEntryBaseSchema,
  OooEntryCreateRequestSchema,
  OooEntryResponseSchema,
} from '../../components/schemas'

export const OooEntriesModel = {
  getOooEntryParams: t.Object({ ooo_entry_gid: t.String() }),
  getOooEntryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['created_by', 'created_by.name', 'end_date', 'start_date', 'user', 'user.name'],
          { default: undefined },
        ),
      ),
    ),
  }),
  getOooEntryResponse200: t.Object({ data: t.Optional(OooEntryResponseSchema) }),
  updateOooEntryParams: t.Object({ ooo_entry_gid: t.String() }),
  updateOooEntryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['created_by', 'created_by.name', 'end_date', 'start_date', 'user', 'user.name'],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateOooEntryBody: t.Object({ data: t.Optional(OooEntryBaseSchema) }),
  updateOooEntryResponse200: t.Object({ data: t.Optional(OooEntryResponseSchema) }),
  deleteOooEntryParams: t.Object({ ooo_entry_gid: t.String() }),
  deleteOooEntryQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteOooEntryResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getOooEntriesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    user: t.String(),
    workspace: t.String(),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_by',
            'created_by.name',
            'end_date',
            'offset',
            'path',
            'start_date',
            'uri',
            'user',
            'user.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getOooEntriesResponse200: t.Object({
    data: t.Optional(t.Array(OooEntryResponseSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createOooEntryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['created_by', 'created_by.name', 'end_date', 'start_date', 'user', 'user.name'],
          { default: undefined },
        ),
      ),
    ),
  }),
  createOooEntryBody: t.Object({
    data: t.Optional(t.Intersect([OooEntryCreateRequestSchema, t.Object({})])),
  }),
  createOooEntryResponse201: t.Object({ data: t.Optional(OooEntryResponseSchema) }),
} as const

export type OooEntriesModel = {
  [k in keyof typeof OooEntriesModel]: UnwrapSchema<(typeof OooEntriesModel)[k]>
}
