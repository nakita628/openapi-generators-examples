import { t, type UnwrapSchema } from 'elysia'

export const UdprnModel = {
  UDPRNParams: t.Object({ udprn: t.String() }),
  UDPRNQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
    filter: t.Optional(
      t.String({
        example: 'line_1,line_2,line_3',
        title: 'Filter',
        description:
          'Comma separated whitelist of address elements to return. \n\nE.g. `filter=line_1,line_2,line_3` returns only `line_1`, `line_2` and `line_3` address elements in your response\n',
      }),
    ),
  }),
} as const

export type UdprnModel = { [k in keyof typeof UdprnModel]: UnwrapSchema<(typeof UdprnModel)[k]> }
