import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DbaasServiceNameSchema, EnumIntegrationTypesSchema } from '../components'

export const dbaasIntegrationHandler = new Hono()
  .get(
    '/dbaas-integration/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-integration/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ settings: v.pipe(v.object({}), v.description('Integration settings')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-integration/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-integration',
    sValidator(
      'json',
      v.object({
        'integration-type': v.pipe(EnumIntegrationTypesSchema, v.description('Integration type')),
        'source-service': v.pipe(DbaasServiceNameSchema, v.description('A source service')),
        'dest-service': v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
        settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
