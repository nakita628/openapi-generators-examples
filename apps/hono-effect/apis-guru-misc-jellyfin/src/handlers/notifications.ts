import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { NotificationLevelSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/Notifications/Admin',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The URL of the notification.' }),
          ),
          level: Schema.optionalKey(NotificationLevelSchema),
          name: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
            .annotate({ description: 'The name of the notification.' }),
          description: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
            .annotate({ description: 'The description of the notification.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Notifications/Services', (c) => { throw new Error('Not implemented') })
  .get('/Notifications/Types', (c) => { throw new Error('Not implemented') })
  .get(
    '/Notifications/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Read',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Notifications/:userId/Summary',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Notifications/:userId/Unread',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
