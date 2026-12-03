import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const automationsHandler = new Hono()
  .get('/automations/email/receipt', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/email/receipt',
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe('Match Type. 0=All reports.'),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'action?': type('string').describe('Action.'),
        'action_address?': type('string').describe('Action Address.'),
        'enabled?': type('number').describe('Enabled.'),
        'match_type?': type('number').describe('Match Type. 0=All reports.'),
        'rule_name?': type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/fax/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/inbound',
    sValidator(
      'json',
      type({
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/receipts',
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe('Match Type. 0=All reports.'),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'action?': type('string').describe('Action.'),
        'action_address?': type('string').describe('Action Address.'),
        'enabled?': type('number').describe('Enabled.'),
        'match_type?': type('number').describe('Match Type. 0=All reports.'),
        'rule_name?': type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/inbound/',
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        dedicated_number: type('number').describe('Dedicated Number.'),
        enabled: type('number').describe('Enabled.'),
        message_search_term: type('string').describe('Message Search Term.'),
        message_search_type: type('number').describe(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        dedicated_number: type('string').describe('Dedicated Number'),
        enabled: type('number').describe('Enabled.'),
        message_search_term: type('string').describe('Message Search Term.'),
        message_search_type: type('number').describe(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      type({
        inbound_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/receipts',
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/voice/receipts',
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      type({
        receipt_rule_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
