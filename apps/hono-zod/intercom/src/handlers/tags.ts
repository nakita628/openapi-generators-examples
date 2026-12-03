import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        id: z.string().exactOptional(),
        taggable_type: z.enum(['user', 'company']).exactOptional(),
        taggable_id: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        company_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.union([
        CreateOrUpdateTagRequestSchema,
        TagCompanyRequestSchema,
        UntagCompanyRequestSchema,
        TagMultipleUsersRequestSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag_id',
    sValidator('param', z.object({ tag_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag_id',
    sValidator('param', z.object({ tag_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
