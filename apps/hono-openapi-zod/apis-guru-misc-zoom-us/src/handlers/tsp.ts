import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  dial_in_number_unrestricted: z
                    .boolean()
                    .meta({
                      description:
                        "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                    })
                    .exactOptional(),
                  dial_in_numbers: z
                    .array(
                      z.object({
                        code: z.string().meta({ description: 'Country Code' }).exactOptional(),
                        number: z
                          .string()
                          .max(16)
                          .meta({ description: 'Dial-in number, length is less than 16' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'Dial-in number type.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({ description: 'Enable Telephony Service Provider for account users.' })
                    .exactOptional(),
                  master_account_setting_extended: z
                    .boolean()
                    .meta({
                      description:
                        'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
                    })
                    .exactOptional(),
                  modify_credential_forbidden: z
                    .boolean()
                    .meta({
                      description:
                        'Control restriction on account users being able to modify their TSP credentials.',
                    })
                    .exactOptional(),
                  tsp_bridge: z
                    .enum(['US_TSP_TB', 'EU_TSP_TB'])
                    .meta({ description: 'Telephony bridge zone' })
                    .exactOptional(),
                  tsp_enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                    })
                    .exactOptional(),
                  tsp_provider: z
                    .string()
                    .meta({ description: 'Telephony Service Provider.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  dial_in_number_unrestricted: z
                    .boolean()
                    .meta({
                      description:
                        "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                    })
                    .exactOptional(),
                  dial_in_numbers: z
                    .array(
                      z.object({
                        code: z.string().meta({ description: 'Country Code' }).exactOptional(),
                        number: z
                          .string()
                          .max(16)
                          .meta({ description: 'Dial-in number, length is less than 16' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'Dial-in number type.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  enable: z
                    .boolean()
                    .meta({ description: 'Enable Telephony Service Provider for account users.' })
                    .exactOptional(),
                  master_account_setting_extended: z
                    .boolean()
                    .meta({
                      description:
                        'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
                    })
                    .exactOptional(),
                  modify_credential_forbidden: z
                    .boolean()
                    .meta({
                      description:
                        'Control restriction on account users being able to modify their TSP credentials.',
                    })
                    .exactOptional(),
                  tsp_bridge: z
                    .enum(['US_TSP_TB', 'EU_TSP_TB'])
                    .meta({ description: 'Telephony bridge zone' })
                    .exactOptional(),
                  tsp_enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                    })
                    .exactOptional(),
                  tsp_provider: z
                    .string()
                    .meta({ description: 'Telephony Service Provider.' })
                    .exactOptional(),
                }),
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
      z.object({
        dial_in_number_unrestricted: z
          .boolean()
          .meta({
            description:
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
          })
          .exactOptional(),
        enable: z
          .boolean()
          .meta({ description: 'Enable 3rd party audio conferencing for account users' })
          .exactOptional(),
        master_account_setting_extended: z
          .boolean()
          .meta({
            description:
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
          })
          .exactOptional(),
        modify_credential_forbidden: z
          .boolean()
          .meta({
            description:
              'Control restriction on account users being able to modify their TSP credentials.',
          })
          .exactOptional(),
        tsp_bridge: z
          .enum(['US_TSP_TB', 'EU_TSP_TB'])
          .meta({ description: 'Telephony bridge' })
          .exactOptional(),
        tsp_enabled: z
          .boolean()
          .meta({
            description:
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
          })
          .exactOptional(),
        tsp_provider: z
          .string()
          .meta({ description: '3rd party audio conferencing provider' })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        dial_in_number_unrestricted: z
          .stringbool()
          .meta({
            description:
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
          })
          .exactOptional(),
        enable: z
          .stringbool()
          .meta({ description: 'Enable 3rd party audio conferencing for account users' })
          .exactOptional(),
        master_account_setting_extended: z
          .stringbool()
          .meta({
            description:
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
          })
          .exactOptional(),
        modify_credential_forbidden: z
          .stringbool()
          .meta({
            description:
              'Control restriction on account users being able to modify their TSP credentials.',
          })
          .exactOptional(),
        tsp_bridge: z
          .enum(['US_TSP_TB', 'EU_TSP_TB'])
          .meta({ description: 'Telephony bridge' })
          .exactOptional(),
        tsp_enabled: z
          .stringbool()
          .meta({
            description:
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
          })
          .exactOptional(),
        tsp_provider: z
          .string()
          .meta({ description: '3rd party audio conferencing provider' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
