import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, PermissionsSchema } from '../../components/schemas'

export const PermissionsModel = {
  getPermissionsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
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
  getPermissionsResponse200: t.Object({
    data: t.Optional(t.Array(PermissionsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getPermissionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getPermissionsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createPermissionBody: t.Object({
    collection: t.Optional(
      t.String({
        example: 'customers',
        description: 'What collection this permission applies to.',
      }),
    ),
    comment: t.Optional(
      t.UnionEnum(['none', 'create', 'update', 'full'], {
        description: 'If the user can post comments.',
        default: undefined,
      }),
    ),
    create: t.Optional(
      t.UnionEnum(['none', 'full'], {
        description: 'If the user can create items.',
        default: undefined,
      }),
    ),
    delete: t.Optional(
      t.UnionEnum(['none', 'mine', 'role', 'full'], {
        description: 'If the user can update items.',
        default: undefined,
      }),
    ),
    explain: t.Optional(
      t.UnionEnum(['none', 'create', 'update', 'always'], {
        description: 'If the user is required to leave a comment explaining what was changed.',
        default: undefined,
      }),
    ),
    read: t.Optional(
      t.UnionEnum(['none', 'mine', 'role', 'full'], {
        description: 'If the user can read items.',
        default: undefined,
      }),
    ),
    role: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Unique identifier of the role this permission applies to.',
      }),
    ),
    read_field_blacklist: t.Optional(
      t.Array(t.String(), {
        example: ['featured_image'],
        description: 'Explicitly denies read access for specific fields.',
      }),
    ),
    status: t.Optional(t.String({ description: 'What status this permission applies to.' })),
    status_blacklist: t.Optional(
      t.Array(t.String(), { description: 'Explicitly denies specific statuses to be used.' }),
    ),
    update: t.Optional(
      t.UnionEnum(['none', 'mine', 'role', 'full'], {
        description: 'If the user can update items.',
        default: undefined,
      }),
    ),
    write_field_blacklist: t.Optional(
      t.Array(t.String(), { description: 'Explicitly denies write access for specific fields.' }),
    ),
  }),
  createPermissionResponse200: t.Object({ data: t.Optional(PermissionsSchema) }),
  createPermissionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createPermissionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deletePermissionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updatePermissionsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updatePermissionsBody: t.Object({
    keys: t.Optional(t.Array(t.String())),
    data: t.Optional(
      t.Object({
        collection: t.Optional(
          t.String({
            example: 'customers',
            description: 'What collection this permission applies to.',
          }),
        ),
        comment: t.Optional(
          t.UnionEnum(['none', 'create', 'update', 'full'], {
            description: 'If the user can post comments.',
            default: undefined,
          }),
        ),
        create: t.Optional(
          t.UnionEnum(['none', 'full'], {
            description: 'If the user can create items.',
            default: undefined,
          }),
        ),
        delete: t.Optional(
          t.UnionEnum(['none', 'mine', 'role', 'full'], {
            description: 'If the user can update items.',
            default: undefined,
          }),
        ),
        explain: t.Optional(
          t.UnionEnum(['none', 'create', 'update', 'always'], {
            description: 'If the user is required to leave a comment explaining what was changed.',
            default: undefined,
          }),
        ),
        read: t.Optional(
          t.UnionEnum(['none', 'mine', 'role', 'full'], {
            description: 'If the user can read items.',
            default: undefined,
          }),
        ),
        role: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Unique identifier of the role this permission applies to.',
          }),
        ),
        read_field_blacklist: t.Optional(
          t.Array(t.String(), {
            example: ['featured_image'],
            description: 'Explicitly denies read access for specific fields.',
          }),
        ),
        status: t.Optional(t.String({ description: 'What status this permission applies to.' })),
        status_blacklist: t.Optional(
          t.Array(t.String(), { description: 'Explicitly denies specific statuses to be used.' }),
        ),
        update: t.Optional(
          t.UnionEnum(['none', 'mine', 'role', 'full'], {
            description: 'If the user can update items.',
            default: undefined,
          }),
        ),
        write_field_blacklist: t.Optional(
          t.Array(t.String(), {
            description: 'Explicitly denies write access for specific fields.',
          }),
        ),
      }),
    ),
  }),
  updatePermissionsResponse200: t.Object({ data: t.Optional(t.Array(PermissionsSchema)) }),
  updatePermissionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getMyPermissionsResponse200: t.Object({ data: t.Optional(t.Array(PermissionsSchema)) }),
  getMyPermissionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getMyPermissionsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getPermissionParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPermissionQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getPermissionResponse200: t.Object({ data: t.Optional(PermissionsSchema) }),
  getPermissionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getPermissionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deletePermissionParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deletePermissionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deletePermissionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updatePermissionParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updatePermissionQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updatePermissionBody: t.Object({
    collection: t.Optional(
      t.Object({}, { description: 'What collection this permission applies to.' }),
    ),
    comment: t.Optional(
      t.UnionEnum(['none', 'create', 'update'], {
        description: 'If the user can post comments. `full`.',
        default: undefined,
      }),
    ),
    create: t.Optional(
      t.UnionEnum(['none', 'full'], {
        description: 'If the user can create items.',
        default: undefined,
      }),
    ),
    delete: t.Optional(
      t.UnionEnum(['none', 'mine', 'role', 'full'], {
        description: 'If the user can update items.',
        default: undefined,
      }),
    ),
    explain: t.Optional(
      t.UnionEnum(['none', 'create', 'update', 'always'], {
        description: 'If the user is required to leave a comment explaining what was changed.',
        default: undefined,
      }),
    ),
    read: t.Optional(
      t.UnionEnum(['none', 'mine', 'role', 'full'], {
        description: 'If the user can read items.',
        default: undefined,
      }),
    ),
    read_field_blacklist: t.Optional(
      t.Object({}, { description: 'Explicitly denies read access for specific fields.' }),
    ),
    role: t.Optional(
      t.Object({}, { description: 'Unique identifier of the role this permission applies to.' }),
    ),
    status: t.Optional(t.Object({}, { description: 'What status this permission applies to.' })),
    status_blacklist: t.Optional(
      t.Object({}, { description: 'Explicitly denies specific statuses to be used.' }),
    ),
    update: t.Optional(
      t.UnionEnum(['none', 'mine', 'role', 'full'], {
        description: 'If the user can update items.',
        default: undefined,
      }),
    ),
    write_field_blacklist: t.Optional(
      t.Object({}, { description: 'Explicitly denies write access for specific fields.' }),
    ),
  }),
  updatePermissionResponse200: t.Object({ data: t.Optional(PermissionsSchema) }),
  updatePermissionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updatePermissionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type PermissionsModel = {
  [k in keyof typeof PermissionsModel]: UnwrapSchema<(typeof PermissionsModel)[k]>
}
