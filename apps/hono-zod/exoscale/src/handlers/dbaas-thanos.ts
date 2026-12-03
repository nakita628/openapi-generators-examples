import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  JsonSchemaThanosSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-thanos/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
        'thanos-settings': JsonSchemaThanosSchema.meta({
          description: 'Thanos specific settings',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-thanos/:name',
    sValidator('param', z.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      z.object({
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
        'thanos-settings': JsonSchemaThanosSchema.meta({
          description: 'Thanos specific settings',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-thanos/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
