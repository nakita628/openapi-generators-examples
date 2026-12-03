import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  JsonSchemaGrafanaSchema,
  DbaasUserPasswordSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasGrafanaHandler = new Hono()
  .put(
    '/dbaas-grafana/:name/maintenance/start',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator('json', type({ 'password?': DbaasUserPasswordSchema.describe('New password') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:name',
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
        'grafana-settings?': JsonSchemaGrafanaSchema.describe('Grafana specific settings'),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-grafana/:name',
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
        'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
        'grafana-settings?': JsonSchemaGrafanaSchema.describe('Grafana specific settings'),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-grafana/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
