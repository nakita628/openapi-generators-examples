import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  UserIdSchema,
  UserNoIdSchema,
  UserSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationTypeSchema,
  OrganisationNoIdSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogTitleSchema,
  UUIDSchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  DateIntervalRestSearchFilterSchema,
  ModelIdSchema,
  ModelNameSchema,
} from '../components'

export const adminHandler = new Hono()
  .post('/admin/users/add', tbValidator('json', UserNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/users/edit/:userId',
    tbValidator('param', Type.Object({ userId: UserIdSchema })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/delete/:userId',
    tbValidator('param', Type.Object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/view/:userId',
    tbValidator('param', Type.Object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/organisations/add', tbValidator('json', OrganisationNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/organisations/edit/:organisationId',
    tbValidator(
      'param',
      Type.Object({ organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(OrganisationNameSchema),
        type: Type.Optional(OrganisationTypeSchema),
        nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sector: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        contacts: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        local: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
        restricted_to_domain: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    tbValidator(
      'param',
      Type.Object({ organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/logs',
    tbValidator(
      'json',
      Type.Object({
        page: Type.Optional(PageSearchFilterSchema),
        limit: Type.Optional(LimitSearchFilterSchema),
        id: Type.Optional(LogIdSchema),
        title: Type.Optional(LogTitleSchema),
        created: Type.Optional(
          Type.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
        ),
        model: Type.Optional(ModelNameSchema),
        model_id: Type.Optional(ModelIdSchema),
        action: Type.Optional(LogActionTypeSchema),
        user_id: Type.Optional(UserIdSchema),
        change: Type.Optional(
          Type.String({
            description: 'Text search for log change property',
            examples: ['%name () => (ORGNAME)%'],
          }),
        ),
        email: Type.Optional(Type.String({ format: 'email' })),
        org: Type.Optional(
          Type.String({
            description: 'Text search for log organisation name property',
            examples: ['ORG_%'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Text search for log change property',
            examples: ['%updated by User%'],
          }),
        ),
        ip: Type.Optional(Type.String({ description: 'Text search for log ip property' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
