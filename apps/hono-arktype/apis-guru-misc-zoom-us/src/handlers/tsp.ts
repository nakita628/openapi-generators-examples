import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tspHandler = new Hono()
  .get('/tsp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tsp',
    sValidator(
      'json',
      type({
        'dial_in_number_unrestricted?': type('boolean').describe(
          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
        ),
        'enable?': type('boolean').describe(
          'Enable 3rd party audio conferencing for account users',
        ),
        'master_account_setting_extended?': type('boolean').describe(
          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
        ),
        'modify_credential_forbidden?': type('boolean').describe(
          'Control restriction on account users being able to modify their TSP credentials.',
        ),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
        'tsp_enabled?': type('boolean').describe(
          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
        ),
        'tsp_provider?': type('string').describe('3rd party audio conferencing provider'),
      }),
    ),
    sValidator(
      'form',
      type({
        'dial_in_number_unrestricted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
          ),
        'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable 3rd party audio conferencing for account users'),
        'master_account_setting_extended?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
          ),
        'modify_credential_forbidden?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Control restriction on account users being able to modify their TSP credentials.',
          ),
        'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
        'tsp_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
          ),
        'tsp_provider?': type('string').describe('3rd party audio conferencing provider'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
