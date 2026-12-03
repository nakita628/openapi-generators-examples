import { t, type UnwrapSchema } from 'elysia'

export const DomainModel = {
  getDomainByDomainnameParams: t.Object({ domainname: t.String() }),
  getDomainByDomainnameResponse200: t.Object({
    '@id': t.Optional(t.String({ description: "The URL of the domain's JSON representation." })),
    logo: t.Optional(
      t.String({
        description:
          'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
      }),
    ),
    members: t.Optional(t.Array(t.Unknown(), { description: 'The tenants included in a domain.' })),
    name: t.Optional(t.String({ description: 'The displayed domain name.' })),
    profile: t.Optional(t.String({ description: "The URL of the domain's webpage." })),
    sub: t.Optional(
      t.String({ description: 'The fully qualified DNS name of the domain (e.g. phantauth.net).' }),
    ),
  }),
} as const

export type DomainModel = { [k in keyof typeof DomainModel]: UnwrapSchema<(typeof DomainModel)[k]> }
