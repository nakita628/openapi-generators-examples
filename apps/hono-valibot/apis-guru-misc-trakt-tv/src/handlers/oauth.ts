import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      v.object({
        response_type: v.string(),
        client_id: v.string(),
        redirect_uri: v.string(),
        state: v.optional(v.string()),
      }),
    ),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/code',
    sValidator(
      'json',
      v.pipe(
        v.partial(v.object({ client_id: v.string() })),
        v.metadata({
          examples: [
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
      v.pipe(
        v.partial(v.object({ client_id: v.string(), client_secret: v.string(), code: v.string() })),
        v.metadata({
          examples: [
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
      v.pipe(
        v.partial(
          v.object({ client_id: v.string(), client_secret: v.string(), token: v.string() }),
        ),
        v.metadata({
          examples: [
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
      v.pipe(
        v.partial(
          v.object({
            client_id: v.string(),
            client_secret: v.string(),
            grant_type: v.string(),
            redirect_uri: v.string(),
            refresh_token: v.string(),
          }),
        ),
        v.metadata({
          examples: [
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
