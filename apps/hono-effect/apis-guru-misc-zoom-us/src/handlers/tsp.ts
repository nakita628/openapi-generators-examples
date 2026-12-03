import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const tspHandler = new Hono()
  .get('/tsp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tsp',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dial_in_number_unrestricted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            }),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable 3rd party audio conferencing for account users',
            }),
          ),
          master_account_setting_extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            }),
          ),
          modify_credential_forbidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Control restriction on account users being able to modify their TSP credentials.',
            }),
          ),
          tsp_bridge: Schema.optionalKey(
            Schema.Literals(['US_TSP_TB', 'EU_TSP_TB']).annotate({
              description: 'Telephony bridge',
            }),
          ),
          tsp_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            }),
          ),
          tsp_provider: Schema.optionalKey(
            Schema.String.annotate({ description: '3rd party audio conferencing provider' }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dial_in_number_unrestricted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
              }),
          ),
          enable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Enable 3rd party audio conferencing for account users' }),
          ),
          master_account_setting_extended: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
              }),
          ),
          modify_credential_forbidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Control restriction on account users being able to modify their TSP credentials.',
              }),
          ),
          tsp_bridge: Schema.optionalKey(
            Schema.Literals(['US_TSP_TB', 'EU_TSP_TB']).annotate({
              description: 'Telephony bridge',
            }),
          ),
          tsp_enabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
              }),
          ),
          tsp_provider: Schema.optionalKey(
            Schema.String.annotate({ description: '3rd party audio conferencing provider' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
