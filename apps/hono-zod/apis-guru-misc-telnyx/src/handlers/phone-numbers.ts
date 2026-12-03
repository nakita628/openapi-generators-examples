import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PhoneNumberEnableEmergencyRequestSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
  UpdatePhoneNumberMessagingSettingsRequestSchema,
  UpdatePhoneNumberRequestSchema,
  UpdatePhoneNumberVoiceSettingsRequestSchema,
} from '../components'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone_numbers',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[tag]': z.string().exactOptional(),
        'filter[phone_number]': z.string().exactOptional(),
        'filter[status]': z
          .enum([
            'purchase_pending',
            'purchase_failed',
            'port_pending',
            'active',
            'deleted',
            'port_failed',
            'emergency_only',
            'ported_out',
            'port_out_pending',
          ])
          .meta({ examples: ['active'] })
          .exactOptional(),
        'filter[voice.connection_name][contains]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[voice.connection_name][starts_with]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[voice.connection_name][ends_with]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[voice.connection_name][eq]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[usage_payment_method]': z
          .enum(['pay-per-minute', 'channel'])
          .meta({ examples: ['channel'] })
          .exactOptional(),
        'filter[billing_group_id]': z
          .string()
          .meta({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] })
          .exactOptional(),
        'filter[emergency_address_id]': z
          .string()
          .meta({ examples: ['9102160989215728032'] })
          .exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        sort: z
          .enum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'])
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/csv_downloads',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/phone_numbers/csv_downloads', (c) => { throw new Error('Not implemented') })
  .get(
    '/phone_numbers/csv_downloads/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/inbound_channels', (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/inbound_channels',
    sValidator(
      'json',
      z.object({
        channels: z
          .int()
          .meta({
            description: 'The new number of concurrent channels for the account',
            examples: [7],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/jobs',
    sValidator(
      'query',
      z.object({
        'filter[type]': z
          .enum(['update_emergency_settings', 'delete_phone_numbers', 'update_phone_numbers'])
          .meta({
            description: 'Identifies the type of the background job.',
            examples: ['update_emergency_settings'],
          })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .literal('created_at')
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/delete_phone_numbers',
    sValidator('json', PhoneNumbersJobDeletePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_emergency_settings',
    sValidator('json', PhoneNumbersJobUpdateEmergencySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_phone_numbers',
    sValidator('json', PhoneNumbersJobUpdatePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/jobs/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/phone_numbers/messaging',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/voice',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[phone_number]': z.string().exactOptional(),
        'filter[connection_name][contains]': z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[usage_payment_method]': z
          .enum(['pay-per-minute', 'channel'])
          .meta({ examples: ['channel'] })
          .exactOptional(),
        sort: z
          .enum(['purchased_at', 'phone_number', 'connection_name', 'usage_payment_method'])
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    sValidator('json', UpdatePhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:id/actions/enable_emergency',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    sValidator('json', PhoneNumberEnableEmergencyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/:id/messaging', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/:id/messaging',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdatePhoneNumberMessagingSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id/voice',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id/voice',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    sValidator('json', UpdatePhoneNumberVoiceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
