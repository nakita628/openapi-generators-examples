import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subaccountsHandler = new Hono()
  .get('/subaccounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/subaccounts',
    sValidator(
      'json',
      z
        .object({
          access_billing: z
            .number()
            .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
            .exactOptional(),
          access_contacts: z
            .number()
            .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
            .exactOptional(),
          access_reporting: z
            .number()
            .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
            .exactOptional(),
          access_settings: z
            .number()
            .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
            .exactOptional(),
          access_users: z
            .number()
            .meta({ description: 'Your access users flag value, must be 1 or 0.' })
            .exactOptional(),
          api_username: z.string().meta({ description: 'Your new api username.' }),
          email: z.string().meta({ description: 'Your new email.' }),
          first_name: z.string().meta({ description: 'Your firstname.' }),
          last_name: z.string().meta({ description: 'Your lastname.' }),
          password: z.string().meta({ description: 'Your new password.' }),
          phone_number: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          share_campaigns: z
            .number()
            .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subaccounts/:subaccount_id',
    sValidator('param', z.object({ subaccount_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      z.object({
        subaccount_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          access_billing: z
            .number()
            .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
            .exactOptional(),
          access_contacts: z
            .number()
            .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
            .exactOptional(),
          access_reporting: z
            .number()
            .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
            .exactOptional(),
          access_settings: z
            .number()
            .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
            .exactOptional(),
          access_users: z
            .number()
            .meta({ description: 'Your access users flag value, must be 1 or 0.' })
            .exactOptional(),
          email: z.string().meta({ description: 'Your new email.' }).exactOptional(),
          first_name: z.string().meta({ description: 'Your firstname.' }).exactOptional(),
          last_name: z.string().meta({ description: 'Your lastname.' }).exactOptional(),
          password: z.string().meta({ description: 'Your new password.' }).exactOptional(),
          phone_number: z
            .string()
            .meta({ description: 'Your phone number in E.164 format.' })
            .exactOptional(),
          share_campaigns: z
            .number()
            .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
            .exactOptional(),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      z.object({
        subaccount_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id/regen-api-key',
    sValidator(
      'param',
      z.object({
        subaccount_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
