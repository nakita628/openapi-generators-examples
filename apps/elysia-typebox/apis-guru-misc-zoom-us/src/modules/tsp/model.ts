import { t, type UnwrapSchema } from 'elysia'

export const TspModel = {
  tspResponse200: t.Object({
    dial_in_number_unrestricted: t.Optional(
      t.Boolean({
        description:
          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
      }),
    ),
    dial_in_numbers: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ description: 'Country Code' })),
          number: t.Optional(
            t.String({ maxLength: 16, description: 'Dial-in number, length is less than 16' }),
          ),
          type: t.Optional(t.String({ description: 'Dial-in number type.' })),
        }),
      ),
    ),
    enable: t.Optional(
      t.Boolean({ description: 'Enable Telephony Service Provider for account users.' }),
    ),
    master_account_setting_extended: t.Optional(
      t.Boolean({
        description:
          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
      }),
    ),
    modify_credential_forbidden: t.Optional(
      t.Boolean({
        description:
          'Control restriction on account users being able to modify their TSP credentials.',
      }),
    ),
    tsp_bridge: t.Optional(
      t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
        description: 'Telephony bridge zone',
        default: undefined,
      }),
    ),
    tsp_enabled: t.Optional(
      t.Boolean({
        description:
          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
      }),
    ),
    tsp_provider: t.Optional(t.String({ description: 'Telephony Service Provider.' })),
  }),
  tspUpdateBody: t.Object({
    dial_in_number_unrestricted: t.Optional(
      t.Boolean({
        description:
          "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
      }),
    ),
    enable: t.Optional(
      t.Boolean({ description: 'Enable 3rd party audio conferencing for account users' }),
    ),
    master_account_setting_extended: t.Optional(
      t.Boolean({
        description:
          'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
      }),
    ),
    modify_credential_forbidden: t.Optional(
      t.Boolean({
        description:
          'Control restriction on account users being able to modify their TSP credentials.',
      }),
    ),
    tsp_bridge: t.Optional(
      t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
        description: 'Telephony bridge',
        default: undefined,
      }),
    ),
    tsp_enabled: t.Optional(
      t.Boolean({
        description:
          'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
      }),
    ),
    tsp_provider: t.Optional(t.String({ description: '3rd party audio conferencing provider' })),
  }),
} as const

export type TspModel = { [k in keyof typeof TspModel]: UnwrapSchema<(typeof TspModel)[k]> }
