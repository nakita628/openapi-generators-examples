import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          taggable_type: Schema.optionalKey(Schema.Literals(['user', 'company'])),
          taggable_id: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          company_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          CreateOrUpdateTagRequestSchema,
          TagCompanyRequestSchema,
          UntagCompanyRequestSchema,
          TagMultipleUsersRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
