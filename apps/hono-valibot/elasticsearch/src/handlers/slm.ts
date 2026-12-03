import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        policy_id: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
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
    '/_slm/policy/:policy_id',
    sValidator('param', v.object({ policy_id: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          config: v.pipe(
            SlmTypesConfigurationSchema,
            v.description('Configuration for each snapshot created by the policy.'),
          ),
          name: v.pipe(
            TypesNameSchema,
            v.description(
              'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
            ),
          ),
          repository: v.pipe(
            v.string(),
            v.description(
              'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
            ),
          ),
          retention: v.pipe(
            SlmTypesRetentionSchema,
            v.description(
              'Retention rules used to retain and delete snapshots created by the policy.',
            ),
          ),
          schedule: v.pipe(
            WatcherTypesCronExpressionSchema,
            v.description(
              'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_slm/policy/:policy_id',
    sValidator('param', v.object({ policy_id: TypesNameSchema })),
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
    '/_slm/policy/:policy_id/_execute',
    sValidator('param', v.object({ policy_id: TypesNameSchema })),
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
    '/_slm/_execute_retention',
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
    '/_slm/policy',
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
    '/_slm/stats',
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
    '/_slm/status',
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
    '/_slm/start',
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
    '/_slm/stop',
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
