import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateRegisteredModelSchema,
  UpdateRegisteredModelSchema,
  CreateModelVersionSchema,
  UpdateModelVersionSchema,
  FinalizeModelVersionSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      v.object({
        catalog_name: v.optional(v.string()),
        schema_name: v.optional(v.string()),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/models', sValidator('json', CreateRegisteredModelSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:full_name',
    sValidator('param', v.object({ full_name: v.string() })),
    sValidator(
      'query',
      v.object({
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:full_name',
    sValidator('param', v.object({ full_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name',
    sValidator('param', v.object({ full_name: v.string() })),
    sValidator('json', UpdateRegisteredModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/models/versions', sValidator('json', CreateModelVersionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:full_name/versions',
    sValidator('param', v.object({ full_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:full_name/versions/:version',
    sValidator(
      'param',
      v.object({
        full_name: v.string(),
        version: v.pipe(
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
    '/models/:full_name/versions/:version',
    sValidator(
      'param',
      v.object({
        full_name: v.string(),
        version: v.pipe(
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
  .patch(
    '/models/:full_name/versions/:version',
    sValidator(
      'param',
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:full_name/versions/:version/finalize',
    sValidator(
      'param',
      v.object({
        full_name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', FinalizeModelVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
