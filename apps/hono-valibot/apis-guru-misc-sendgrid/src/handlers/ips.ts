import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    sValidator(
      'query',
      v.object({
        ip: v.optional(v.string()),
        exclude_whitelabels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        subuser: v.optional(v.string()),
        sort_by_direction: v.optional(v.picklist(['desc', 'asc'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    sValidator(
      'json',
      v.pipe(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount of IPs to add to the account.'),
          ),
          subusers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Array of usernames to be assigned a send IP.'),
            ),
          ),
          warmup: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether or not to warmup the IPs being added.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              count: 90323478,
              subusers: ['subuser1', 'subuser2'],
              user_can_send: true,
              warmup: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/assigned', (c) => { throw new Error('Not implemented') })
  .get('/ips/pools', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/pools',
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('The name of your new IP pool.'),
          ),
        }),
        v.metadata({ examples: [{ name: 'marketing' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/pools/:pool_name', sValidator('param', v.object({ pool_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/ips/pools/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description('The new name for your IP pool.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ name: 'new_pool_name' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name',
    sValidator('param', v.object({ pool_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips/pools/:pool_name/ips',
    sValidator('param', v.object({ pool_name: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            ip: v.pipe(
              v.string(),
              v.description('The IP address that you want to add to the named pool.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ ip: '0.0.0.0' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    sValidator('param', v.object({ pool_name: v.string(), ip: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/remaining', (c) => { throw new Error('Not implemented') })
  .get('/ips/warmup', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/warmup',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            ip: v.pipe(
              v.string(),
              v.description('The IP address that you want to begin warming up.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ ip: '0.0.0.0' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/warmup/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/warmup/:ip_address',
    sValidator('param', v.object({ ip_address: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/:ip_address', sValidator('param', v.object({ ip_address: v.string() })), (c) => { throw new Error('Not implemented') })
