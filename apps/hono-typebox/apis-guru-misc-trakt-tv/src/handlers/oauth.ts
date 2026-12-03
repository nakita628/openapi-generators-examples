import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        response_type: Type.String(),
        client_id: Type.String(),
        redirect_uri: Type.String(),
        state: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/code',
    tbValidator(
      'json',
      Type.Object(
        { client_id: Type.Optional(Type.String()) },
        {
          examples: [
            { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/token',
    tbValidator(
      'json',
      Type.Object(
        {
          client_id: Type.Optional(Type.String()),
          client_secret: Type.Optional(Type.String()),
          code: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    tbValidator(
      'json',
      Type.Object(
        {
          client_id: Type.Optional(Type.String()),
          client_secret: Type.Optional(Type.String()),
          token: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    tbValidator(
      'json',
      Type.Object(
        {
          client_id: Type.Optional(Type.String()),
          client_secret: Type.Optional(Type.String()),
          grant_type: Type.Optional(Type.String()),
          redirect_uri: Type.Optional(Type.String()),
          refresh_token: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              grant_type: 'refresh_token',
              redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
              refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
