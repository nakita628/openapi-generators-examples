import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, RolesSchema } from '../../components/schemas'

export const RolesModel = {
  getRolesQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getRolesResponse200: t.Object({
    data: t.Optional(t.Array(RolesSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getRolesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRolesResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createRoleQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createRoleBody: t.Object({
    description: t.Optional(t.String({ description: 'Description of the role.' })),
    enforce_tfa: t.Optional(
      t.Boolean({ description: 'Whether or not this role enforces the use of 2FA.' }),
    ),
    external_id: t.Optional(t.String({ description: 'ID used with external services in SCIM.' })),
    ip_access: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      }),
    ),
    module_listing: t.Optional(
      t.String({ description: 'Custom override for the admin app module bar navigation.' }),
    ),
    name: t.Optional(t.String({ example: 'Interns', description: 'Name of the role.' })),
  }),
  createRoleResponse200: t.Object({ data: t.Optional(RolesSchema) }),
  createRoleResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createRoleResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteRolesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateRolesQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateRolesBody: t.Object({
    keys: t.Optional(t.Array(t.String())),
    data: t.Optional(
      t.Object({
        description: t.Optional(t.String({ description: 'Description of the role.' })),
        enforce_tfa: t.Optional(
          t.Boolean({ description: 'Whether or not this role enforces the use of 2FA.' }),
        ),
        external_id: t.Optional(
          t.String({ description: 'ID used with external services in SCIM.' }),
        ),
        ip_access: t.Optional(
          t.Array(t.String(), {
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          }),
        ),
        module_listing: t.Optional(
          t.String({ description: 'Custom override for the admin app module bar navigation.' }),
        ),
        name: t.Optional(t.String({ example: 'Interns', description: 'Name of the role.' })),
      }),
    ),
  }),
  updateRolesResponse200: t.Object({ data: t.Optional(t.Array(RolesSchema)) }),
  updateRolesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRoleParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  getRoleQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getRoleResponse200: t.Object({ data: t.Optional(RolesSchema) }),
  getRoleResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getRoleResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteRoleParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  deleteRoleResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteRoleResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateRoleParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  updateRoleQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateRoleBody: t.Object({
    description: t.Optional(t.String({ description: 'Description of the role.' })),
    enforce_tfa: t.Optional(
      t.Boolean({ description: 'Whether or not this role enforces the use of 2FA.' }),
    ),
    external_id: t.Optional(t.String({ description: 'ID used with external services in SCIM.' })),
    ip_access: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
      }),
    ),
    module_listing: t.Optional(
      t.String({ description: 'Custom override for the admin app module bar navigation.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the role.' })),
  }),
  updateRoleResponse200: t.Object({ data: t.Optional(RolesSchema) }),
  updateRoleResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateRoleResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
