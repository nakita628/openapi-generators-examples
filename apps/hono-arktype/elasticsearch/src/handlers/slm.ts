import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesDurationSchema,
  TypesNameSchema,
  SlmTypesConfigurationSchema,
  SlmTypesRetentionSchema,
  WatcherTypesCronExpressionSchema,
} from '../components'

export const slmHandler = new Hono()
  .get(
    '/_slm/policy/:policy_id',
    sValidator(
      'param',
      type({
        policy_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_slm/policy/:policy_id',
    sValidator('param', type({ policy_id: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator(
      'json',
      type({
        'config?': SlmTypesConfigurationSchema.describe(
          'Configuration for each snapshot created by the policy.',
        ),
        'name?': TypesNameSchema.describe(
          'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
        ),
        'repository?': type('string').describe(
          'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
        ),
        'retention?': SlmTypesRetentionSchema.describe(
          'Retention rules used to retain and delete snapshots created by the policy.',
        ),
        'schedule?': WatcherTypesCronExpressionSchema.describe(
          'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_slm/policy/:policy_id',
    sValidator('param', type({ policy_id: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_slm/policy/:policy_id/_execute',
    sValidator('param', type({ policy_id: TypesNameSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_slm/_execute_retention',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_slm/policy',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_slm/stats',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_slm/status',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_slm/start',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_slm/stop',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
