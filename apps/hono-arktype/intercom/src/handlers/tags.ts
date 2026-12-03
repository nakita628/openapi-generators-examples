import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOrUpdateTagRequestSchema,
  IntercomVersionSchema,
  TagCompanyRequestSchema,
  TagMultipleUsersRequestSchema,
  UntagCompanyRequestSchema,
} from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      type({
        'id?': 'string',
        'taggable_type?': "'user' | 'company'",
        'taggable_id?': 'string',
        'user_id?': 'string',
        'email?': 'string',
        'company_id?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type(
        type(type(CreateOrUpdateTagRequestSchema).or(TagCompanyRequestSchema)).or(
          UntagCompanyRequestSchema,
        ),
      ).or(TagMultipleUsersRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag_id',
    sValidator('param', type({ tag_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag_id',
    sValidator('param', type({ tag_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
