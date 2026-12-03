import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const Schema1Schema = z
  .object({
    location: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    model: z.string().exactOptional(),
    protocol: z.string().exactOptional(),
    public: z.boolean().exactOptional(),
  })
  .meta({ ref: 'schema1' })

export type Schema1 = z.infer<typeof Schema1Schema>

export const IncludeChargestation1ParamsSchema = resolver(z.stringbool())
export const IncludeConnector1ParamsSchema = resolver(z.stringbool())
export const IncludeDriver1ParamsSchema = resolver(z.stringbool())
export const IncludeEvse1ParamsSchema = resolver(z.stringbool())
export const IncludeOrganization1ParamsSchema = resolver(z.stringbool())
export const IncludeRate1ParamsSchema = resolver(z.stringbool())
export const IncludeReservation1ParamsSchema = resolver(z.stringbool())
export const IncludeToken1ParamsSchema = resolver(z.stringbool())
export const PaginateEnabled1ParamsSchema = resolver(z.stringbool().default(true))
export const PaginateLimit1ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    )
    .default(20),
)
export const PaginatePage1ParamsSchema = resolver(z.string())
export const Parameter1ParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const Parameter2ParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const Parameter3ParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const Parameter4ParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const SortBy1ParamsSchema = resolver(z.string().default('createdAt'))
export const SortOrder1ParamsSchema = resolver(z.enum(['desc', 'asc']).default('desc'))

export const Oauth2SecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://auth.edrv.io/authorize',
      scopes: {
        'read:chargestations': 'Read chargestations',
        'read:chargestations/:id': 'Read a chargestation',
        'read:chargestations/:id/connectors': 'Read connectors for a chargestation',
        'read:connectors': 'Read connectors',
        'read:connectors/:id': 'Read a connector',
        'read:drivers': 'Read drivers',
        'read:drivers/:id': 'Read a driver',
        'read:locations': 'Read locations',
        'read:locations/:id': 'Read a location',
        'read:organizations': 'Read organizations',
        'read:organizations/:id': 'Read an organization',
        'read:realtime': 'Read realtime',
        'read:reservations': 'Read reservations',
        'read:reservations/:id': 'Read a reservations',
        'read:stats/:asset/:statistic': 'Read a statistic',
        'read:tokens': 'Read tokens',
        'read:tokens/:id': 'Read a token',
        'read:transactions': 'Read transactions',
        'read:transactions/:id': 'Read a transaction',
        'write:chargestations': 'Write chargestations',
        'write:chargestations/:id': 'Write a chargestation',
        'write:commands/remotestart': 'Write remotestart for commands',
        'write:commands/remotestop': 'Write remotestop for commands',
        'write:commands/reserve': 'Write reserve for commands',
        'write:commands/reset': 'Write reset for commands',
        'write:commands/unlockconnector': 'Write unlockconnector for commands',
        'write:connectors': 'Write connectors',
        'write:connectors/:id': 'Write a connector',
        'write:drivers': 'Write drivers',
        'write:drivers/:id': 'Write a driver',
        'write:locations': 'Write locations',
        'write:locations/:id': 'Write a location',
        'write:organizations': 'Write organizations',
        'write:organizations/:id': 'Writen an organization',
        'write:reservations': 'Write reservations',
        'write:reservations/:id': 'Write a reservation',
        'write:tokens': 'Write tokens',
        'write:tokens/:id': 'Write a token',
        'write:transactions': 'Write transactions',
        'write:transactions/:id': 'Write a transactions',
      },
    },
  },
  type: 'oauth2',
}
