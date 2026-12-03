import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      z.object({
        response_type: z.string(),
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/code',
    sValidator(
      'json',
      z
        .object({ client_id: z.string().exactOptional() })
        .meta({
          examples: [
            { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device/token',
    sValidator(
      'json',
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          code: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    sValidator(
      'json',
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          token: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'json',
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          grant_type: z.string().exactOptional(),
          redirect_uri: z.string().exactOptional(),
          refresh_token: z.string().exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
