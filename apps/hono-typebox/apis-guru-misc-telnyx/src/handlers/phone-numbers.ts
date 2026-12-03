import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[tag]': Type.Optional(Type.String()),
        'filter[phone_number]': Type.Optional(Type.String()),
        'filter[status]': Type.Optional(
          Type.Union(
            [
              Type.Literal('purchase_pending'),
              Type.Literal('purchase_failed'),
              Type.Literal('port_pending'),
              Type.Literal('active'),
              Type.Literal('deleted'),
              Type.Literal('port_failed'),
              Type.Literal('emergency_only'),
              Type.Literal('ported_out'),
              Type.Literal('port_out_pending'),
            ],
            { examples: ['active'] },
          ),
        ),
        'filter[voice.connection_name][contains]': Type.Optional(
          Type.String({ examples: ['test'] }),
        ),
        'filter[voice.connection_name][starts_with]': Type.Optional(
          Type.String({ examples: ['test'] }),
        ),
        'filter[voice.connection_name][ends_with]': Type.Optional(
          Type.String({ examples: ['test'] }),
        ),
        'filter[voice.connection_name][eq]': Type.Optional(Type.String({ examples: ['test'] })),
        'filter[usage_payment_method]': Type.Optional(
          Type.Union([Type.Literal('pay-per-minute'), Type.Literal('channel')], {
            examples: ['channel'],
          }),
        ),
        'filter[billing_group_id]': Type.Optional(
          Type.String({ examples: ['62e4bf2e-c278-4282-b524-488d9c9c43b2'] }),
        ),
        'filter[emergency_address_id]': Type.Optional(
          Type.String({ examples: ['9102160989215728032'] }),
        ),
        'filter[customer_reference]': Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('purchased_at'),
              Type.Literal('phone_number'),
              Type.Literal('connection_name'),
              Type.Literal('usage_payment_method'),
            ],
            { examples: ['connection_name'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/csv_downloads',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/phone_numbers/csv_downloads', (c) => { throw new Error('Not implemented') })
  .get(
    '/phone_numbers/csv_downloads/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/inbound_channels', (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/inbound_channels',
    tbValidator(
      'json',
      Type.Object({
        channels: Type.Integer({
          description: 'The new number of concurrent channels for the account',
          examples: [7],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/jobs',
    tbValidator(
      'query',
      Type.Object({
        'filter[type]': Type.Optional(
          Type.Union(
            [
              Type.Literal('update_emergency_settings'),
              Type.Literal('delete_phone_numbers'),
              Type.Literal('update_phone_numbers'),
            ],
            {
              description: 'Identifies the type of the background job.',
              examples: ['update_emergency_settings'],
            },
          ),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('created_at', { examples: ['created_at'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/delete_phone_numbers',
    tbValidator('json', PhoneNumbersJobDeletePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_emergency_settings',
    tbValidator('json', PhoneNumbersJobUpdateEmergencySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_phone_numbers',
    tbValidator('json', PhoneNumbersJobUpdatePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/jobs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/messaging',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/voice',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[phone_number]': Type.Optional(Type.String()),
        'filter[connection_name][contains]': Type.Optional(Type.String({ examples: ['test'] })),
        'filter[customer_reference]': Type.Optional(Type.String()),
        'filter[usage_payment_method]': Type.Optional(
          Type.Union([Type.Literal('pay-per-minute'), Type.Literal('channel')], {
            examples: ['channel'],
          }),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('purchased_at'),
              Type.Literal('phone_number'),
              Type.Literal('connection_name'),
              Type.Literal('usage_payment_method'),
            ],
            { examples: ['connection_name'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone_numbers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    tbValidator('json', UpdatePhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:id/actions/enable_emergency',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    tbValidator('json', PhoneNumberEnableEmergencyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id/messaging',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id/messaging',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdatePhoneNumberMessagingSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/:id/voice',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone_numbers/:id/voice',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    tbValidator('json', UpdatePhoneNumberVoiceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
