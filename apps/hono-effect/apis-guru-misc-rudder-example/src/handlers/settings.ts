import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/allowed_networks/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'New value of the allowed networks',
              jsonSchemaExamples: ['enforce'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowed_networks: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'List of networks to add to existing allowed networks for that server',
                  jsonSchemaExamples: [['192.168.2.0/24', '192.168.0.0/16']],
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description:
                    'List of networks to remove from existing allowed networks for that server',
                  jsonSchemaExamples: [['162.168.1.0/24']],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/:settingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingId: Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'New value of the setting',
              jsonSchemaExamples: ['enforce'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
