import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ policy: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ilm/policy/:policy',
    sValidator('param', type({ policy: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator('json', type({ 'policy?': IlmTypesPolicySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ilm/policy/:policy',
    sValidator('param', type({ policy: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ilm/policy',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_ilm/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/_ilm/migrate_to_data_tiers',
    sValidator(
      'query',
      type({
        'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({ 'legacy_template_to_delete?': 'string', 'node_attribute?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/move/:index',
    sValidator('param', type({ index: TypesIndexNameSchema })),
    sValidator(
      'json',
      type({
        current_step: IlmMoveToStepStepKeySchema.describe(
          'The step that the index is expected to be in.',
        ),
        next_step: IlmMoveToStepStepKeySchema.describe('The step that you want to run.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/start',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ilm/stop',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
