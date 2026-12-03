import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesNameSchema,
  IlmTypesPolicySchema,
  IlmMoveToStepStepKeySchema,
} from '../components'

export const ilmHandler = new Hono()
  .get(
    '/_ilm/policy/:policy',
    sValidator('param', v.object({ policy: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ilm/policy/:policy',
    sValidator('param', v.object({ policy: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator('json', v.partial(v.object({ policy: IlmTypesPolicySchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ilm/policy/:policy',
    sValidator('param', v.object({ policy: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ilm/policy',
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ilm/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/_ilm/migrate_to_data_tiers',
    sValidator(
      'query',
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ legacy_template_to_delete: v.string(), node_attribute: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/move/:index',
    sValidator('param', v.object({ index: TypesIndexNameSchema })),
    sValidator(
      'json',
      v.object({
        current_step: v.pipe(
          IlmMoveToStepStepKeySchema,
          v.description('The step that the index is expected to be in.'),
        ),
        next_step: v.pipe(
          IlmMoveToStepStepKeySchema,
          v.description('The step that you want to run.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/start',
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/stop',
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
