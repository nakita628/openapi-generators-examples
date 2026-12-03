import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const automationsHandler = new Hono()
  .get('/automations/email/receipt', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/email/receipt',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/email/receipt/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
          action_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action Address.' }),
          ),
          enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
          match_type: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          ),
          rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/fax/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/inbound',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action' }),
          action_address: Schema.String.annotate({ description: 'Action Address' }),
          dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enable' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/inbound/:inbound_rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action' }),
          action_address: Schema.String.annotate({ description: 'Action Address' }),
          dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enable' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/fax/receipts',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/fax/receipts/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
          action_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action Address.' }),
          ),
          enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
          match_type: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
          ),
          rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/inbound/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          dedicated_number: Schema.Number.annotate({ description: 'Dedicated Number.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
          message_search_type: Schema.Number.annotate({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/inbound/:inbound_rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          dedicated_number: Schema.String.annotate({ description: 'Dedicated Number' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
          message_search_type: Schema.Number.annotate({
            description:
              'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbound_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/sms/receipts',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/sms/receipts/:receipt_rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/automations/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/automations/voice/receipts',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automations/voice/receipts/:receipt_rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({ description: 'Action.' }),
          action_address: Schema.String.annotate({ description: 'Action Address.' }),
          enabled: Schema.Number.annotate({ description: 'Enabled.' }),
          match_type: Schema.Number.annotate({
            description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
          }),
          rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          receipt_rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
