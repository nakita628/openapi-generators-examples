import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  JsonSchemaThanosSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-thanos/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-thanos/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-thanos/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
