import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ userId: UserIdSchema })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/delete/:userId',
    sValidator('param', v.object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/view/:userId',
    sValidator('param', v.object({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/organisations/add', sValidator('json', OrganisationNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/organisations/edit/:organisationId',
    sValidator('param', v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: OrganisationNameSchema,
          type: OrganisationTypeSchema,
          nationality: v.nullable(v.string()),
          sector: v.nullable(v.string()),
          contacts: v.nullable(v.string()),
          description: v.nullable(v.string()),
          local: v.nullable(v.boolean()),
          uuid: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          restricted_to_domain: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    sValidator('param', v.object({ organisationId: v.union([OrganisationIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/logs',
    sValidator(
      'json',
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: LogIdSchema,
          title: LogTitleSchema,
          created: v.union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          model: ModelNameSchema,
          model_id: ModelIdSchema,
          action: LogActionTypeSchema,
          user_id: UserIdSchema,
          change: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%name () => (ORGNAME)%'] }),
          ),
          email: v.pipe(v.string(), v.email()),
          org: v.pipe(
            v.string(),
            v.description('Text search for log organisation name property'),
            v.metadata({ examples: ['ORG_%'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Text search for log change property'),
            v.metadata({ examples: ['%updated by User%'] }),
          ),
          ip: v.pipe(v.string(), v.description('Text search for log ip property')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
