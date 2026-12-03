import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MonitorSchema } from '../components'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers',
    sValidator(
      'json',
      v.pipe(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address of the subuser.'),
          ),
          ips: v.pipe(
            v.array(v.pipe(v.string(), v.ipv4())),
            v.description('The IP addresses that should be assigned to this subuser.'),
          ),
          password: v.pipe(
            v.string(),
            v.description('The password this subuser will use when logging into SendGrid.'),
          ),
          username: v.pipe(v.string(), v.description('The username for this subuser.')),
        }),
        v.metadata({
          examples: [
            {
              email: 'John@example.com',
              ips: ['1.1.1.1', '2.2.2.2'],
              password: 'johns_password',
              username: 'John@example.com',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/reputations',
    sValidator('query', v.partial(v.object({ usernames: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
        subusers: v.string(),
        start_date: v.string(),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/monthly',
    sValidator(
      'query',
      v.object({
        date: v.string(),
        subuser: v.optional(v.string()),
        sort_by_metric: v.optional(
          v.picklist([
            'blocks',
            'bounces',
            'clicks',
            'delivered',
            'opens',
            'requests',
            'unique_clicks',
            'unique_opens',
            'unsubscribes',
          ]),
          'delivered',
        ),
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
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
            '5',
          ),
          v.metadata({ default: 5 }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/sums',
    sValidator(
      'query',
      v.object({
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
        start_date: v.string(),
        end_date: v.optional(v.string()),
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
            '5',
          ),
          v.metadata({ default: 5 }),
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
        aggregated_by: v.optional(v.string()),
        sort_by_metric: v.optional(v.string(), 'delivered'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name',
    sValidator('param', v.object({ subuser_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subusers/:subuser_name',
    sValidator('param', v.object({ subuser_name: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this subuser is disabled. True means disabled, False means enabled.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ disabled: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/ips',
    sValidator('param', v.object({ subuser_name: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.string(), v.ipv4())),
        v.description('The IP addresses you would like to assign to the subuser.'),
        v.metadata({ examples: [['127.0.0.1']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/monitor',
    sValidator('param', v.object({ subuser_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/monitor',
    sValidator('param', v.object({ subuser_name: v.string() })),
    sValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers/:subuser_name/monitor',
    sValidator('param', v.object({ subuser_name: v.string() })),
    sValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    sValidator('param', v.object({ subuser_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    sValidator('param', v.object({ subuser_name: v.string() })),
    sValidator(
      'query',
      v.object({
        date: v.string(),
        sort_by_metric: v.optional(v.string(), 'delivered'),
        sort_by_direction: v.optional(v.picklist(['desc', 'asc']), 'desc'),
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
            '5',
          ),
          v.metadata({ default: 5 }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
