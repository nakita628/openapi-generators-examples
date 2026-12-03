import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tspHandler = new Hono()
  .get('/tsp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tsp',
    sValidator(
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
    sValidator(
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
