import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  JsonSchemaThanosSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:name',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-thanos/:name',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          maintenance: v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
          plan: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
          'termination-protection': v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
          'ip-filter': v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
          'thanos-settings': v.pipe(
            JsonSchemaThanosSchema,
            v.description('Thanos specific settings'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-thanos/:name',
    sValidator('param', v.object({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      v.object({
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
        'thanos-settings': v.optional(
          v.pipe(JsonSchemaThanosSchema, v.description('Thanos specific settings')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-thanos/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
