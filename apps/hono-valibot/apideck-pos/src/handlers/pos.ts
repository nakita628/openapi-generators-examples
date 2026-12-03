import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ItemSchema,
  LocationSchema,
  MerchantSchema,
  ModifierSchema,
  ModifierGroupSchema,
  ModifierGroupFilterSchema,
  OrderSchema,
  OrderTypeSchema,
  PosPaymentSchema,
  TenderSchema,
} from '../components'

export const posHandler = new Hono()
  .get(
    '/pos/items',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/items',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/items/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/items/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/items/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/locations',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/locations',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', LocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/locations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', LocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/merchants',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/merchants',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', MerchantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/merchants/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/merchants/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/merchants/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', MerchantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifier-groups',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/modifier-groups',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ModifierGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifier-groups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/modifier-groups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/modifier-groups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ModifierGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifiers',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/modifiers',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ModifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/modifiers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        filter: v.optional(ModifierGroupFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/modifiers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        filter: v.optional(ModifierGroupFilterSchema),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/modifiers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', ModifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/order-types',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/order-types',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', OrderTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/order-types/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/order-types/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/order-types/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', OrderTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/orders',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        location_id: v.optional(v.string()),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/orders',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', OrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', OrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/orders/:id/pay',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', OrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/payments',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/payments',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', PosPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/payments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/payments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/payments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', PosPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/tenders',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pos/tenders',
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', TenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pos/tenders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pos/tenders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pos/tenders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', TenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
