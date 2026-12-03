import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  DbaasEndpointElasticsearchInputCreateSchema,
  DbaasEndpointElasticsearchInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointElasticsearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator(
      'param',
      v.object({
        'endpoint-id': v.pipe(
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
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator(
      'param',
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', DbaasEndpointElasticsearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator(
      'param',
      v.object({
        'endpoint-id': v.pipe(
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
    '/dbaas-external-endpoint-elasticsearch/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', DbaasEndpointElasticsearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
