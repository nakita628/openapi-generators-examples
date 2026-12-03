import { t, type UnwrapSchema } from 'elysia'
import {
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  LimitSearchFilterSchema,
  LogSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogTitleSchema,
  ModelIdSchema,
  ModelNameSchema,
  OrganisationNameSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  UserIdSchema,
} from '../../components/schemas'

export const AdminModel = {
  editUserParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteUserParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteUserResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'User deleted.' })),
    message: t.Optional(t.String({ example: 'User deleted.' })),
    url: t.Optional(t.String({ example: '/admin/users/delete/1' })),
  }),
  getUserByIdParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  editOrganisationParams: t.Object({
    organisationId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editOrganisationBody: t.Object({
    name: t.Optional(OrganisationNameSchema),
    type: t.Optional(OrganisationTypeSchema),
    nationality: t.Optional(t.Union([t.String(), t.Null()])),
    sector: t.Optional(t.Union([t.String(), t.Null()])),
    contacts: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    local: t.Optional(t.Union([t.Boolean(), t.Null()])),
    uuid: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    restricted_to_domain: t.Optional(
      t.Union([t.Array(t.String({ format: 'hostname' })), t.Null()]),
    ),
  }),
  deleteOrganisationParams: t.Object({
    organisationId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteOrganisationResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Organisation deleted' })),
    message: t.Optional(t.String({ example: 'Organisation deleted' })),
    url: t.Optional(t.String({ example: '/admin/organisations/delete/1' })),
  }),
  getLogsBody: t.Object({
    page: t.Optional(PageSearchFilterSchema),
    limit: t.Optional(LimitSearchFilterSchema),
    id: t.Optional(LogIdSchema),
    title: t.Optional(LogTitleSchema),
    created: t.Optional(t.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])),
    model: t.Optional(ModelNameSchema),
    model_id: t.Optional(ModelIdSchema),
    action: t.Optional(LogActionTypeSchema),
    user_id: t.Optional(UserIdSchema),
    change: t.Optional(
      t.String({
        example: '%name () => (ORGNAME)%',
        description: 'Text search for log change property',
      }),
    ),
    email: t.Optional(t.String({ format: 'email' })),
    org: t.Optional(
      t.String({ example: 'ORG_%', description: 'Text search for log organisation name property' }),
    ),
    description: t.Optional(
      t.String({
        example: '%updated by User%',
        description: 'Text search for log change property',
      }),
    ),
    ip: t.Optional(t.String({ description: 'Text search for log ip property' })),
  }),
  getLogsResponse200: t.Array(t.Object({ Log: t.Optional(LogSchema) })),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
