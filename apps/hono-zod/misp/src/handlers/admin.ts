import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/admin/users/add', sValidator('json', UserNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/users/edit/:userId',
    sValidator('param', z.object({ userId: UserIdSchema })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/delete/:userId',
    sValidator('param', z.object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/view/:userId',
    sValidator('param', z.object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/organisations/add', sValidator('json', OrganisationNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/organisations/edit/:organisationId',
    sValidator('param', z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      z.object({
        name: OrganisationNameSchema.exactOptional(),
        type: OrganisationTypeSchema.exactOptional(),
        nationality: z.string().nullable().exactOptional(),
        sector: z.string().nullable().exactOptional(),
        contacts: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        local: z.boolean().nullable().exactOptional(),
        uuid: z.uuid().nullable().exactOptional(),
        restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    sValidator('param', z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/logs',
    sValidator(
      'json',
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: LogIdSchema.exactOptional(),
        title: LogTitleSchema.exactOptional(),
        created: z
          .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
          .exactOptional(),
        model: ModelNameSchema.exactOptional(),
        model_id: ModelIdSchema.exactOptional(),
        action: LogActionTypeSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        change: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%name () => (ORGNAME)%'],
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Text search for log organisation name property',
            examples: ['ORG_%'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%updated by User%'],
          })
          .exactOptional(),
        ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
