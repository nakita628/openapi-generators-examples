import { t, type UnwrapSchema } from 'elysia'

export const FleetModel = {
  getFleetByFleetnameParams: t.Object({ fleetname: t.String() }),
  getFleetByFleetnameResponse200: t.Object({
    '@id': t.Optional(t.String({ description: "URL of the Fleet's JSON representation." })),
    logo: t.Optional(
      t.String({
        description:
          'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
      }),
    ),
    logo_email: t.Optional(
      t.String({
        description:
          'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
      }),
    ),
    members: t.Optional(
      t.Array(t.Unknown(), { description: 'The client objects included in a fleet.' }),
    ),
    name: t.Optional(t.String({ description: 'The displayed fleet name.' })),
    profile: t.Optional(t.String({ description: 'The URL of the Fleet profile.' })),
    sub: t.String({
      description:
        'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
    }),
  }),
} as const

export type FleetModel = { [k in keyof typeof FleetModel]: UnwrapSchema<(typeof FleetModel)[k]> }
