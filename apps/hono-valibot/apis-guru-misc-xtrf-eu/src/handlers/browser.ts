import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  FilterPropertyDTOSchema,
  LocalSettingsDTOSchema,
  PermissionsDTOSchema,
  SettingsDTOSchema,
} from '../components'

export const browserHandler = new Hono()
  .get(
    '/browser',
    sValidator(
      'query',
      v.object({
        viewId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page: v.pipe(
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        additionalOrder: v.optional(v.string()),
        useDeferredColumns: v.optional(v.string()),
        maxRows: v.pipe(
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/csv',
    sValidator(
      'query',
      v.partial(
        v.object({
          viewId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          separator: v.string(),
          secondarySeparator: v.string(),
          additionalOrder: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className',
    sValidator('param', v.object({ className: v.string() })),
    sValidator('query', v.object({ placeName: v.optional(v.string(), 'default') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className/:viewId',
    sValidator(
      'param',
      v.object({
        className: v.string(),
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ placeName: v.optional(v.string(), 'default') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/details/for/:className/:viewId',
    sValidator(
      'param',
      v.object({
        className: v.string(),
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        'place name (denotes specific place in system with the table)': v.optional(
          v.string(),
          'default',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/for/:className',
    sValidator('param', v.object({ className: v.string() })),
    sValidator('query', v.object({ placeName: v.optional(v.string(), 'default') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/for/:className',
    sValidator('param', v.object({ className: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/browser/views/:viewId',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/browser/views/:viewId/columns/:columnName',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns/:columnName/settings',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns/:columnName/settings',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/filter',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/filter',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/filter/:filterProperty',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filterProperty: v.string(),
      }),
    ),
    sValidator('json', FilterPropertyDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/order',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/order',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/permissions',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/permissions',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PermissionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/settings',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SettingsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings/local',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/settings/local',
    sValidator(
      'param',
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', LocalSettingsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
