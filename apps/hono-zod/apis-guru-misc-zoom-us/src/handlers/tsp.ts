import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tspHandler = new Hono()
  .get('/tsp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tsp',
    sValidator(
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
    sValidator(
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
