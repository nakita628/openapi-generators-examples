import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/device/approve',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client secret. This value will be required if client authentication is enabled.',
            }),
          ),
          user_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'The end-user verification code.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth2/device/user-code', (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth2/device/validate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_code: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device_authorize',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/introspect',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The login identifier of the user. The login identifier can be either the email or the username.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user’s password.' }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
            }),
          ),
          grant_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The grant type to be used. This value must be set to password',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
            }),
          ),
          user_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/userinfo', (c) => { throw new Error('Not implemented') })
