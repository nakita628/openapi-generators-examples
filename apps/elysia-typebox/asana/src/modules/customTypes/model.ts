import { t, type UnwrapSchema } from 'elysia'
import { CustomTypeResponseSchema, NextPageSchema } from '../../components/schemas'

export const CustomTypesModel = {
  getCustomTypesQuery: t.Object({
    project: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'asana_created_type_identifier',
            'name',
            'offset',
            'path',
            'status_options',
            'status_options.color',
            'status_options.completion_state',
            'status_options.enabled',
            'status_options.name',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getCustomTypesResponse200: t.Object({
    data: t.Optional(t.Array(CustomTypeResponseSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  getCustomTypeParams: t.Object({ custom_type_gid: t.String() }),
  getCustomTypeQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'asana_created_type_identifier',
            'name',
            'status_options',
            'status_options.color',
            'status_options.completion_state',
            'status_options.enabled',
            'status_options.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getCustomTypeResponse200: t.Object({ data: t.Optional(CustomTypeResponseSchema) }),
} as const

export type CustomTypesModel = {
  [k in keyof typeof CustomTypesModel]: UnwrapSchema<(typeof CustomTypesModel)[k]>
}
