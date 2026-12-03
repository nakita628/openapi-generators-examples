import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  UserIdSchema,
  UUIDSchema,
  IsReadOnlySchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  AuthKeyIdSchema,
} from '../components'

export const authKeysHandler = new Hono()
  .get('/auth_keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth_keys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          id: Schema.optionalKey(AuthKeyIdSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          authkey_start: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term matching the first 4 characters of the authkey',
            }),
          ),
          authkey_end: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term matching the last 4 characters of the authkey',
            }),
          ),
          created: Schema.optionalKey(DateRestSearchFilterSchema),
          expiration: Schema.optionalKey(DateRestSearchFilterSchema),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          user_id: Schema.optionalKey(UserIdSchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stringified JSON array of the IP addresses.',
              jsonSchemaExamples: ['["127.0.0.1","127.0.0.2"]'],
            }),
          ),
          last_used: Schema.optionalKey(DateRestSearchFilterSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/add/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.optionalKey(UUIDSchema),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          user_id: Schema.optionalKey(UserIdSchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth_keys/view/:authKeyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          read_only: Schema.optionalKey(IsReadOnlySchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
