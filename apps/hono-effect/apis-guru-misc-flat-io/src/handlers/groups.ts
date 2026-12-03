import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const groupsHandler = new Hono()
  .get(
    '/groups/:group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/scores',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(
            Schema.Literals(['googleClassroom', 'microsoftGraph', 'clever']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
