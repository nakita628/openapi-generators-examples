import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    dial_in_number_unrestricted: Type.Optional(
                      Type.Boolean({
                        description:
                          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                      }),
                    ),
                    dial_in_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(Type.String({ description: 'Country Code' })),
                          number: Type.Optional(
                            Type.String({
                              maxLength: 16,
                              description: 'Dial-in number, length is less than 16',
                            }),
                          ),
                          type: Type.Optional(Type.String({ description: 'Dial-in number type.' })),
                        }),
                      ),
                    ),
                    enable: Type.Optional(
                      Type.Boolean({
                        description: 'Enable Telephony Service Provider for account users.',
                      }),
                    ),
                    master_account_setting_extended: Type.Optional(
                      Type.Boolean({
                        description:
                          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
                      }),
                    ),
                    modify_credential_forbidden: Type.Optional(
                      Type.Boolean({
                        description:
                          'Control restriction on account users being able to modify their TSP credentials.',
                      }),
                    ),
                    tsp_bridge: Type.Optional(
                      Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
                        description: 'Telephony bridge zone',
                      }),
                    ),
                    tsp_enabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                      }),
                    ),
                    tsp_provider: Type.Optional(
                      Type.String({ description: 'Telephony Service Provider.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    dial_in_number_unrestricted: Type.Optional(
                      Type.Boolean({
                        description:
                          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                      }),
                    ),
                    dial_in_numbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(Type.String({ description: 'Country Code' })),
                          number: Type.Optional(
                            Type.String({
                              maxLength: 16,
                              description: 'Dial-in number, length is less than 16',
                            }),
                          ),
                          type: Type.Optional(Type.String({ description: 'Dial-in number type.' })),
                        }),
                      ),
                    ),
                    enable: Type.Optional(
                      Type.Boolean({
                        description: 'Enable Telephony Service Provider for account users.',
                      }),
                    ),
                    master_account_setting_extended: Type.Optional(
                      Type.Boolean({
                        description:
                          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
                      }),
                    ),
                    modify_credential_forbidden: Type.Optional(
                      Type.Boolean({
                        description:
                          'Control restriction on account users being able to modify their TSP credentials.',
                      }),
                    ),
                    tsp_bridge: Type.Optional(
                      Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
                        description: 'Telephony bridge zone',
                      }),
                    ),
                    tsp_enabled: Type.Optional(
                      Type.Boolean({
                        description:
                          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                      }),
                    ),
                    tsp_provider: Type.Optional(
                      Type.String({ description: 'Telephony Service Provider.' }),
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
      toStandardSchemaV1(
        Type.Object({
          dial_in_number_unrestricted: Type.Optional(
            Type.Boolean({
              description:
                "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            }),
          ),
          enable: Type.Optional(
            Type.Boolean({ description: 'Enable 3rd party audio conferencing for account users' }),
          ),
          master_account_setting_extended: Type.Optional(
            Type.Boolean({
              description:
                'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            }),
          ),
          modify_credential_forbidden: Type.Optional(
            Type.Boolean({
              description:
                'Control restriction on account users being able to modify their TSP credentials.',
            }),
          ),
          tsp_bridge: Type.Optional(
            Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
              description: 'Telephony bridge',
            }),
          ),
          tsp_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            }),
          ),
          tsp_provider: Type.Optional(
            Type.String({ description: '3rd party audio conferencing provider' }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          dial_in_number_unrestricted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          master_account_setting_extended: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          modify_credential_forbidden: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tsp_bridge: Type.Optional(
            Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
              description: 'Telephony bridge',
            }),
          ),
          tsp_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tsp_provider: Type.Optional(
            Type.String({ description: '3rd party audio conferencing provider' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
