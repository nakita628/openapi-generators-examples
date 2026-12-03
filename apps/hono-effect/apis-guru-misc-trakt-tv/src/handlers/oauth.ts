import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response_type: Schema.String,
          client_id: Schema.String,
          redirect_uri: Schema.String,
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/code',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ client_id: Schema.optionalKey(Schema.String) }).annotate({
          jsonSchemaExamples: [
            { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
          grant_type: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
          refresh_token: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              grant_type: 'refresh_token',
              redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
              refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
