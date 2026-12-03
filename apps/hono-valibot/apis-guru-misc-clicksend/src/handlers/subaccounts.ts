import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const subaccountsHandler = new Hono()
  .get('/subaccounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/subaccounts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          access_billing: v.optional(
            v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
          ),
          access_contacts: v.optional(
            v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
          ),
          access_reporting: v.optional(
            v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
          ),
          access_settings: v.optional(
            v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
          ),
          access_users: v.optional(
            v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
          ),
          api_username: v.pipe(v.string(), v.description('Your new api username.')),
          email: v.pipe(v.string(), v.description('Your new email.')),
          first_name: v.pipe(v.string(), v.description('Your firstname.')),
          last_name: v.pipe(v.string(), v.description('Your lastname.')),
          password: v.pipe(v.string(), v.description('Your new password.')),
          phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          share_campaigns: v.optional(
            v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
          ),
        }),
        v.metadata({
          examples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subaccounts/:subaccount_id',
    sValidator('param', v.object({ subaccount_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      v.object({
        subaccount_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            access_billing: v.pipe(
              v.number(),
              v.description('Your access billing flag value, must be 1 or 0.'),
            ),
            access_contacts: v.pipe(
              v.number(),
              v.description('Your access contacts flag value, must be 1 or 0.'),
            ),
            access_reporting: v.pipe(
              v.number(),
              v.description('Your access reporting flag value, must be 1 or 0.'),
            ),
            access_settings: v.pipe(
              v.number(),
              v.description('Your access settings flag value, must be 1 or 0.'),
            ),
            access_users: v.pipe(
              v.number(),
              v.description('Your access users flag value, must be 1 or 0.'),
            ),
            email: v.pipe(v.string(), v.description('Your new email.')),
            first_name: v.pipe(v.string(), v.description('Your firstname.')),
            last_name: v.pipe(v.string(), v.description('Your lastname.')),
            password: v.pipe(v.string(), v.description('Your new password.')),
            phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
            share_campaigns: v.pipe(
              v.number(),
              v.description('Your share campaigns flag value, must be 1 or 0.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              access_billing: 1,
              access_contacts: 1,
              access_email: 1,
              access_fax: 1,
              access_mms: 1,
              access_post: 1,
              access_reporting: 1,
              access_reseller: 1,
              access_settings: 1,
              access_sms: 1,
              access_users: 1,
              access_voice: 1,
              email: 'testfP0.updated@gmail.com',
              first_name: 'FirstnameKvdRZUpdated',
              last_name: 'LastnameHUPYGUpdated',
              notes: null,
              password: 'pass',
              phone_number: '+19417519130',
              share_campaigns: 0,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      v.object({
        subaccount_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id/regen-api-key',
    sValidator(
      'param',
      v.object({
        subaccount_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
