import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAccountingCategoryRequestSchema,
  PageTokenSchema,
  UpdateAccountingCategoryRequestSchema,
} from '../components'

export const accountingCategoriesHandler = new Hono()
  .get(
    '/accounting-categories',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
        page_token: v.optional(PageTokenSchema),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting-categories',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator('json', CreateAccountingCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting-categories/:accounting_category_id',
    sValidator(
      'param',
      v.object({
        accounting_category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting-categories/:accounting_category_id',
    sValidator(
      'param',
      v.object({
        accounting_category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting-categories/:accounting_category_id',
    sValidator(
      'param',
      v.object({
        accounting_category_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['64a2d310-e2a0-43c2-872f-969098141ebb'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator('json', UpdateAccountingCategoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
