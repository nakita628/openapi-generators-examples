import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const automationsHandler = new Hono()
  .get('/automations/email/receipt', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/email/receipt',
    sValidator(
      'json',
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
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
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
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
          action: z.string().meta({ description: 'Action.' }).exactOptional(),
          action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
          enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports.' })
            .exactOptional(),
          rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
        })
        .meta({
          examples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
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
  .get('/automations/fax/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/inbound',
    sValidator(
      'json',
      z
        .object({
          action: z.string().meta({ description: 'Action' }),
          action_address: z.string().meta({ description: 'Action Address' }),
          dedicated_number: z.string().meta({ description: 'Decicated Number' }),
          enabled: z.number().meta({ description: 'Enable' }),
          rule_name: z.string().meta({ description: 'Rule Name' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      z.object({
        inbound_rule_id: z.preprocess(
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
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      z.object({
        inbound_rule_id: z.preprocess(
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
          action: z.string().meta({ description: 'Action' }),
          action_address: z.string().meta({ description: 'Action Address' }),
          dedicated_number: z.string().meta({ description: 'Decicated Number' }),
          enabled: z.number().meta({ description: 'Enable' }),
          rule_name: z.string().meta({ description: 'Rule Name' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      z.object({
        inbound_rule_id: z.preprocess(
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
  .get('/automations/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/receipts',
    sValidator(
      'json',
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z.number().meta({ description: 'Match Type. 0=All reports.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 2,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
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
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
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
          action: z.string().meta({ description: 'Action.' }).exactOptional(),
          action_address: z.string().meta({ description: 'Action Address.' }).exactOptional(),
          enabled: z.number().meta({ description: 'Enabled.' }).exactOptional(),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports.' })
            .exactOptional(),
          rule_name: z.string().meta({ description: 'Rule Name.' }).exactOptional(),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 1,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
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
  .get('/automations/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/inbound/',
    sValidator(
      'json',
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          dedicated_number: z.number().meta({ description: 'Dedicated Number.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          message_search_term: z.string().meta({ description: 'Message Search Term.' }),
          message_search_type: z
            .number()
            .meta({
              description:
                'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
            }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              message_search_term: 'My Search Term',
              message_search_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      z.object({
        inbound_rule_id: z.preprocess(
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
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      z.object({
        inbound_rule_id: z.preprocess(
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
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          dedicated_number: z.string().meta({ description: 'Dedicated Number' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          message_search_term: z.string().meta({ description: 'Message Search Term.' }),
          message_search_type: z
            .number()
            .meta({
              description:
                'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
            }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              message_search_term: 'My Search Term',
              message_search_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      z.object({
        inbound_rule_id: z.preprocess(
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
  .get('/automations/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/receipts',
    sValidator(
      'json',
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      z.object({
        receipt_rule_id: z.preprocess(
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
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      z.object({
        receipt_rule_id: z.preprocess(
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
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      z.object({
        receipt_rule_id: z.preprocess(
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
  .get('/automations/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/voice/receipts',
    sValidator(
      'json',
      z
        .object({
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      z.object({
        receipt_rule_id: z.preprocess(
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
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      z.object({
        receipt_rule_id: z.preprocess(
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
          action: z.string().meta({ description: 'Action.' }),
          action_address: z.string().meta({ description: 'Action Address.' }),
          enabled: z.number().meta({ description: 'Enabled.' }),
          match_type: z
            .number()
            .meta({ description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.' }),
          rule_name: z.string().meta({ description: 'Rule Name.' }),
        })
        .meta({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      z.object({
        receipt_rule_id: z.preprocess(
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
