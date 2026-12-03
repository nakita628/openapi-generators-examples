import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const automationsHandler = new Hono()
  .get('/automations/email/receipt', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/email/receipt',
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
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
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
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
            action: v.pipe(v.string(), v.description('Action.')),
            action_address: v.pipe(v.string(), v.description('Action Address.')),
            enabled: v.pipe(v.number(), v.description('Enabled.')),
            match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
            rule_name: v.pipe(v.string(), v.description('Rule Name.')),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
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
  .get('/automations/fax/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/inbound',
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action')),
          action_address: v.pipe(v.string(), v.description('Action Address')),
          dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
          enabled: v.pipe(v.number(), v.description('Enable')),
          rule_name: v.pipe(v.string(), v.description('Rule Name')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      v.object({
        inbound_rule_id: v.pipe(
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
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      v.object({
        inbound_rule_id: v.pipe(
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
        v.object({
          action: v.pipe(v.string(), v.description('Action')),
          action_address: v.pipe(v.string(), v.description('Action Address')),
          dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
          enabled: v.pipe(v.number(), v.description('Enable')),
          rule_name: v.pipe(v.string(), v.description('Rule Name')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      v.object({
        inbound_rule_id: v.pipe(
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
  .get('/automations/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/receipts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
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
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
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
            action: v.pipe(v.string(), v.description('Action.')),
            action_address: v.pipe(v.string(), v.description('Action Address.')),
            enabled: v.pipe(v.number(), v.description('Enabled.')),
            match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
            rule_name: v.pipe(v.string(), v.description('Rule Name.')),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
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
  .get('/automations/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/inbound/',
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          dedicated_number: v.pipe(v.number(), v.description('Dedicated Number.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          message_search_term: v.pipe(v.string(), v.description('Message Search Term.')),
          message_search_type: v.pipe(
            v.number(),
            v.description(
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
            ),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      v.object({
        inbound_rule_id: v.pipe(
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
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      v.object({
        inbound_rule_id: v.pipe(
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
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          dedicated_number: v.pipe(v.string(), v.description('Dedicated Number')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          message_search_term: v.pipe(v.string(), v.description('Message Search Term.')),
          message_search_type: v.pipe(
            v.number(),
            v.description(
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      v.object({
        inbound_rule_id: v.pipe(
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
  .get('/automations/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/receipts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      v.object({
        receipt_rule_id: v.pipe(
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
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      v.object({
        receipt_rule_id: v.pipe(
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
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      v.object({
        receipt_rule_id: v.pipe(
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
  .get('/automations/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/voice/receipts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      v.object({
        receipt_rule_id: v.pipe(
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
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      v.object({
        receipt_rule_id: v.pipe(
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
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      v.object({
        receipt_rule_id: v.pipe(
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
