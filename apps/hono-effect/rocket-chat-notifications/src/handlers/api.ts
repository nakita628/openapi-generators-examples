import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/banners',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/banners.dismiss',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bannerId: Schema.String.annotate({
            description: 'The banner ID that you want to dismiss.',
            jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.get',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional existing push token document ID to update.',
            }),
          ),
          type: Schema.String.annotate({ description: 'The possible values are `apn` or `gcm`.' }),
          value: Schema.String.annotate({ description: 'The token value.' }),
          appName: Schema.String.annotate({
            description: 'The name of the application to associate the token with.',
          }),
          voipToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push.token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.info',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.test',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
