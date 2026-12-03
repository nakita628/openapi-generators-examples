import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        taggable_type: Type.Optional(Type.Union([Type.Literal('user'), Type.Literal('company')])),
        taggable_id: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        company_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Union([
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
    tbValidator('param', Type.Object({ tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag_id',
    tbValidator('param', Type.Object({ tag_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
