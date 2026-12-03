import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  FindCredentialsSchema,
  ProductCreateModifySchema,
  SubscriptionCreateModifySchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi',
    sValidator('json', v.nullable(v.union([ProductCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    sValidator('json', v.nullable(v.union([ProductCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ProductsApi/Count', sValidator('json', v.nullable(v.union([ApiKeySchema]))), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ProductsApi/Find',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.nullable(v.union([ApiKeySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    sValidator('json', v.nullable(v.union([ProductCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    sValidator('json', v.nullable(v.union([SubscriptionCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    sValidator('json', v.nullable(v.union([SubscriptionCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    sValidator('json', v.nullable(v.union([ApiCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    sValidator('json', v.nullable(v.union([SubscriptionCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        keep: v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    sValidator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        keep: v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
