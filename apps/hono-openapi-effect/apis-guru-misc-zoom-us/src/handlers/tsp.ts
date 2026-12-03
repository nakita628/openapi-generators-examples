import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const tspHandler = new Hono()
  .get(
    '/tsp',
    describeRoute({
      description:
        'Get information on Telephony Service Provider on an account level.<br><br>\n**Scopes:** `tsp:read:admin` <br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n**Prerequisites:**<br>\n* A Pro or a higher plan.',
      operationId: 'tsp',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    dial_in_number_unrestricted: false,
                    dial_in_numbers: [{ code: '111', number: '000000000', type: 'toll' }],
                    enable: true,
                    master_account_setting_extended: false,
                    modify_credential_forbidden: true,
                    tsp_bridge: 'string',
                    tsp_enabled: true,
                    tsp_provider: 'someprovidername',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dial_in_number_unrestricted: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                      }),
                    ),
                    dial_in_numbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country Code' }),
                          ),
                          number: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 16, {
                                expected: 'a string of at most 16 characters',
                              }),
                            ).annotate({ description: 'Dial-in number, length is less than 16' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Dial-in number type.' }),
                          ),
                        }),
                      ),
                    ),
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Enable Telephony Service Provider for account users.',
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
                        description: 'Telephony bridge zone',
                      }),
                    ),
                    tsp_enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                      }),
                    ),
                    tsp_provider: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Telephony Service Provider.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dial_in_number_unrestricted: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                      }),
                    ),
                    dial_in_numbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country Code' }),
                          ),
                          number: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 16, {
                                expected: 'a string of at most 16 characters',
                              }),
                            ).annotate({ description: 'Dial-in number, length is less than 16' }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Dial-in number type.' }),
                          ),
                        }),
                      ),
                    ),
                    enable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Enable Telephony Service Provider for account users.',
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
                        description: 'Telephony bridge zone',
                      }),
                    ),
                    tsp_enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                      }),
                    ),
                    tsp_provider: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Telephony Service Provider.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nTSP account detail returned successfully.',
        },
      },
      summary: "Get account's TSP information",
      tags: ['TSP'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tsp',
    describeRoute({
      description:
        'Update information of the Telephony Service Provider set up on an account.<br>\n**Prerequisites**:<br>\nTSP account option should be enabled.<br>\n**Scopes:** `tsp:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'tspUpdate',
      responses: {
        '204': {
          description: '**HTTP Status Code:** `204` **No Content**<br>\nTSP Account updated.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request.<br>\n\n**Error Code:** `300`<br>\nInvalid parameter: tsp_bridge.',
        },
      },
      summary: "Update account's TSP information",
      tags: ['TSP'],
    }),
    validator(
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
    validator(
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
