import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MacAddressRequestSchema } from '../components'

export const macsHandler = new Hono()
  .get(
    '/macs',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          network_service_config: v.string(),
          address: v.string(),
          assigned_at: v.string(),
          valid_not_before: v.string(),
          valid_not_after: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/macs', sValidator('json', MacAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/macs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/macs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
