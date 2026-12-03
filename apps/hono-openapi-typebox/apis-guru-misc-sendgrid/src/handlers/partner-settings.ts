import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PartnerSettingsNewRelicSchema } from '../components'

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

export const partnerSettingsHandler = new Hono()
  .get(
    '/partner_settings',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all partner settings that you can enable.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).',
      operationId: 'GET_partner_settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        description: 'A description of a partner.',
                        enabled: true,
                        name: 'partner_name',
                        title: 'Partner title',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(
                      Type.Array(
                        Type.Object({
                          description: Type.String({
                            description: 'A description of this partner setting.',
                          }),
                          enabled: Type.Boolean({
                            description: 'Indicates if this partner setting has been enabled.',
                          }),
                          name: Type.String({ description: 'The name of the partner setting.' }),
                          title: Type.String({ description: 'The title of the partner.' }),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Returns a list of all partner settings.',
      tags: ['Settings - Partner'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner_settings/new_relic',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
      operationId: 'GET_partner_settings-new_relic',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { enable_subuser_statistics: false, enabled: true, license_key: '' },
                },
              },
              schema: resolver(toStandardSchemaV1(PartnerSettingsNewRelicSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Returns all New Relic partner settings.',
      tags: ['Settings - Partner'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/partner_settings/new_relic',
    describeRoute({
      description:
        '**This endpoint allows you to update or change your New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
      operationId: 'PATCH_partner_settings-new_relic',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { enable_subuser_statistics: true, enabled: true, license_key: '' },
                },
              },
              schema: resolver(toStandardSchemaV1(PartnerSettingsNewRelicSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Updates New Relic partner settings.',
      tags: ['Settings - Partner'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            enable_subuser_statistics: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
              }),
            ),
            enabled: Type.Optional(
              Type.Boolean({ description: 'Indicates if this partner setting is enabled.' }),
            ),
            license_key: Type.Optional(
              Type.String({ description: 'The license key for your New Relic account.' }),
            ),
          },
          { examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
