import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const automationsHandler = new Hono()
  .get('/automations/email/receipt', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/email/receipt',
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          match_type: Type.Number({ description: 'Match Type. 0=All reports.' }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
          examples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/email/receipt/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/email/receipt/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Optional(Type.String({ description: 'Action.' })),
          action_address: Type.Optional(Type.String({ description: 'Action Address.' })),
          enabled: Type.Optional(Type.Number({ description: 'Enabled.' })),
          match_type: Type.Optional(Type.Number({ description: 'Match Type. 0=All reports.' })),
          rule_name: Type.Optional(Type.String({ description: 'Rule Name.' })),
        },
        {
          examples: [
            {
              action: 'URL',
              action_address: 'http://yourdomain.com',
              enabled: 1,
              match_type: 0,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/email/receipt/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/fax/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/inbound',
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action' }),
          action_address: Type.String({ description: 'Action Address' }),
          dedicated_number: Type.String({ description: 'Decicated Number' }),
          enabled: Type.Number({ description: 'Enable' }),
          rule_name: Type.String({ description: 'Rule Name' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/inbound/:inbound_rule_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/inbound/:inbound_rule_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action' }),
          action_address: Type.String({ description: 'Action Address' }),
          dedicated_number: Type.String({ description: 'Decicated Number' }),
          enabled: Type.Number({ description: 'Enable' }),
          rule_name: Type.String({ description: 'Rule Name' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/inbound/:inbound_rule_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/receipts',
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          match_type: Type.Number({ description: 'Match Type. 0=All reports.' }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 2,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/fax/receipts/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/receipts/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Optional(Type.String({ description: 'Action.' })),
          action_address: Type.Optional(Type.String({ description: 'Action Address.' })),
          enabled: Type.Optional(Type.Number({ description: 'Enabled.' })),
          match_type: Type.Optional(Type.Number({ description: 'Match Type. 0=All reports.' })),
          rule_name: Type.Optional(Type.String({ description: 'Rule Name.' })),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 1,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/fax/receipts/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/inbound/',
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          dedicated_number: Type.Number({ description: 'Dedicated Number.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          message_search_term: Type.String({ description: 'Message Search Term.' }),
          message_search_type: Type.Number({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/inbound/:inbound_rule_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/inbound/:inbound_rule_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          dedicated_number: Type.String({ description: 'Dedicated Number' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          message_search_term: Type.String({ description: 'Message Search Term.' }),
          message_search_type: Type.Number({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/inbound/:inbound_rule_id',
    tbValidator(
      'param',
      Type.Object({
        inbound_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/receipts',
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          match_type: Type.Number({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/sms/receipts/:receipt_rule_id',
    tbValidator(
      'param',
      Type.Object({
        receipt_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/receipts/:receipt_rule_id',
    tbValidator(
      'param',
      Type.Object({
        receipt_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          match_type: Type.Number({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/sms/receipts/:receipt_rule_id',
    tbValidator(
      'param',
      Type.Object({
        receipt_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/voice/receipts',
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          match_type: Type.Number({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/voice/receipts/:receipt_rule_id',
    tbValidator(
      'param',
      Type.Object({
        receipt_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/voice/receipts/:receipt_rule_id',
    tbValidator(
      'param',
      Type.Object({
        receipt_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.String({ description: 'Action.' }),
          action_address: Type.String({ description: 'Action Address.' }),
          enabled: Type.Number({ description: 'Enabled.' }),
          match_type: Type.Number({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Type.String({ description: 'Rule Name.' }),
        },
        {
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/voice/receipts/:receipt_rule_id',
    tbValidator(
      'param',
      Type.Object({
        receipt_rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
