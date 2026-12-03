import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ userId: UserIdSchema })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/delete/:userId',
    sValidator('param', type({ userId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .get('/admin/users/view/:userId', sValidator('param', type({ userId: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/admin/organisations/add', sValidator('json', OrganisationNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/organisations/edit/:organisationId',
    sValidator('param', type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })),
    sValidator(
      'json',
      type({
        'name?': OrganisationNameSchema,
        'type?': OrganisationTypeSchema,
        'nationality?': 'string | null',
        'sector?': 'string | null',
        'contacts?': 'string | null',
        'description?': 'string | null',
        'local?': 'boolean | null',
        'uuid?': 'string.uuid | null',
        'restricted_to_domain?': type(
          type(
            type(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).array(),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    sValidator('param', type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/logs',
    sValidator(
      'json',
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': LogIdSchema,
        'title?': LogTitleSchema,
        'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
        'model?': ModelNameSchema,
        'model_id?': ModelIdSchema,
        'action?': LogActionTypeSchema,
        'user_id?': UserIdSchema,
        'change?': type('string').describe('Text search for log change property'),
        'email?': 'string.email',
        'org?': type('string').describe('Text search for log organisation name property'),
        'description?': type('string').describe('Text search for log change property'),
        'ip?': type('string').describe('Text search for log ip property'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
