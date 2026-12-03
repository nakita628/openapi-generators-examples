import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PageTokenSchema } from '../components'

export const departmentsHandler = new Hono()
  .get(
    '/departments',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        page_token: PageTokenSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/departments',
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ name: z.string().max(100).meta({ description: 'The name of the department.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/departments/:department_id',
    sValidator(
      'param',
      z.object({
        department_id: z.uuid().meta({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/departments/:department_id',
    sValidator(
      'param',
      z.object({
        department_id: z.uuid().meta({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/departments/:department_id',
    sValidator(
      'param',
      z.object({
        department_id: z.uuid().meta({ examples: ['9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .meta({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        'revolut-api-timestamp': z
          .string()
          .meta({ examples: ['1783616701644'] })
          .exactOptional(),
        'revolut-api-signature': z
          .string()
          .meta({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().max(100).meta({ description: 'The new name for the department.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
