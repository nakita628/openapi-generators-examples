import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateWebhookRequestSchema,
  UpdateWebhookRequestSchema,
  WebhookSigningSecretRotateRequestSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', CreateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', UpdateWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhook_id/rotate-signing-secret',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator('json', WebhookSigningSecretRotateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhook_id/failed-events',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_before: Type.Optional(
          Type.String({ default: 'the date-time at which the request is made' }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
