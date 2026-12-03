import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/account',
    sValidator(
      'json',
      z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Your country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          private_uploads: z
            .number()
            .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
            .exactOptional(),
          setting_sms_hide_business_name: z
            .number()
            .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
            .exactOptional(),
          setting_sms_hide_your_number: z
            .number()
            .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
            .exactOptional(),
          timezone: z.string().meta({ description: 'Timezone.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'AU',
              password: 'pass',
              private_uploads: 1,
              setting_sms_hide_business_name: 1,
              setting_sms_hide_your_number: 0,
              timezone: 'Australia/Melbourne',
              user_email: 'johndoe@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    sValidator(
      'json',
      z
        .object({
          account_name: z.string().meta({ description: 'Your delivery to value.' }),
          country: z.string().meta({ description: 'Your country.' }),
          password: z.string().meta({ description: 'Your password.' }),
          user_email: z.string().meta({ description: 'Your email.' }),
          user_first_name: z.string().meta({ description: 'Your first name.' }),
          user_last_name: z.string().meta({ description: 'Your last name.' }),
          user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
          username: z.string().meta({ description: 'Your username.' }),
        })
        .meta({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe1@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1001',
              username: 'johndoe1',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/usage/:year/:month/:type',
    sValidator(
      'param',
      z.object({
        year: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        month: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        type: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
