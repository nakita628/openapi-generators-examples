import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ActionsSchema, ActionsTextSchema } from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:idAction',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display: Schema.optionalKey(Schema.String),
          entities: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/display',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/entities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction/text',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActionsTextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String, field: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
