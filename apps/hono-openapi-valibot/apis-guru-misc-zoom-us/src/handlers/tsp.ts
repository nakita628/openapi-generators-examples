import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    dial_in_number_unrestricted: v.pipe(
                      v.boolean(),
                      v.description(
                        "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                      ),
                    ),
                    dial_in_numbers: v.array(
                      v.partial(
                        v.object({
                          code: v.pipe(v.string(), v.description('Country Code')),
                          number: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(16)),
                            v.description('Dial-in number, length is less than 16'),
                          ),
                          type: v.pipe(v.string(), v.description('Dial-in number type.')),
                        }),
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Enable Telephony Service Provider for account users.'),
                    ),
                    master_account_setting_extended: v.pipe(
                      v.boolean(),
                      v.description(
                        'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
                      ),
                    ),
                    modify_credential_forbidden: v.pipe(
                      v.boolean(),
                      v.description(
                        'Control restriction on account users being able to modify their TSP credentials.',
                      ),
                    ),
                    tsp_bridge: v.pipe(
                      v.picklist(['US_TSP_TB', 'EU_TSP_TB']),
                      v.description('Telephony bridge zone'),
                    ),
                    tsp_enabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                      ),
                    ),
                    tsp_provider: v.pipe(v.string(), v.description('Telephony Service Provider.')),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    dial_in_number_unrestricted: v.pipe(
                      v.boolean(),
                      v.description(
                        "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
                      ),
                    ),
                    dial_in_numbers: v.array(
                      v.partial(
                        v.object({
                          code: v.pipe(v.string(), v.description('Country Code')),
                          number: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(16)),
                            v.description('Dial-in number, length is less than 16'),
                          ),
                          type: v.pipe(v.string(), v.description('Dial-in number type.')),
                        }),
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description('Enable Telephony Service Provider for account users.'),
                    ),
                    master_account_setting_extended: v.pipe(
                      v.boolean(),
                      v.description(
                        'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
                      ),
                    ),
                    modify_credential_forbidden: v.pipe(
                      v.boolean(),
                      v.description(
                        'Control restriction on account users being able to modify their TSP credentials.',
                      ),
                    ),
                    tsp_bridge: v.pipe(
                      v.picklist(['US_TSP_TB', 'EU_TSP_TB']),
                      v.description('Telephony bridge zone'),
                    ),
                    tsp_enabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
                      ),
                    ),
                    tsp_provider: v.pipe(v.string(), v.description('Telephony Service Provider.')),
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
      v.partial(
        v.object({
          dial_in_number_unrestricted: v.pipe(
            v.boolean(),
            v.description(
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            ),
          ),
          enable: v.pipe(
            v.boolean(),
            v.description('Enable 3rd party audio conferencing for account users'),
          ),
          master_account_setting_extended: v.pipe(
            v.boolean(),
            v.description(
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            ),
          ),
          modify_credential_forbidden: v.pipe(
            v.boolean(),
            v.description(
              'Control restriction on account users being able to modify their TSP credentials.',
            ),
          ),
          tsp_bridge: v.pipe(
            v.picklist(['US_TSP_TB', 'EU_TSP_TB']),
            v.description('Telephony bridge'),
          ),
          tsp_enabled: v.pipe(
            v.boolean(),
            v.description(
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            ),
          ),
          tsp_provider: v.pipe(v.string(), v.description('3rd party audio conferencing provider')),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          dial_in_number_unrestricted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
            ),
          ),
          enable: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable 3rd party audio conferencing for account users'),
          ),
          master_account_setting_extended: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
            ),
          ),
          modify_credential_forbidden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Control restriction on account users being able to modify their TSP credentials.',
            ),
          ),
          tsp_bridge: v.pipe(
            v.picklist(['US_TSP_TB', 'EU_TSP_TB']),
            v.description('Telephony bridge'),
          ),
          tsp_enabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
            ),
          ),
          tsp_provider: v.pipe(v.string(), v.description('3rd party audio conferencing provider')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
