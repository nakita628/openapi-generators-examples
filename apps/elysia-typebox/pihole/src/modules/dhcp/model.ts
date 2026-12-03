import { t, type UnwrapSchema } from 'elysia'

export const DhcpModel = {
  get_dhcpResponse200: t.Intersect([
    t.Object({
      leases: t.Optional(
        t.Array(
          t.Object({
            expires: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1675671991,
                description: 'Expiration time (0 = infinite lease, never expires)',
              }),
            ),
            name: t.Optional(t.String({ example: 'raspberrypi', description: 'Hostname' })),
            hwaddr: t.Optional(
              t.String({ example: '00:00:00:00:00:00', description: 'Hardware (MAC) address' }),
            ),
            ip: t.Optional(t.String({ example: '192.168.2.111', description: 'IP address' })),
            clientid: t.Optional(
              t.String({ example: '00:00:00:00:00:00', description: 'Client ID' }),
            ),
          }),
          { description: 'DHCP leases' },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_dhcpResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_dhcpParams: t.Object({ ip: t.String() }),
  delete_dhcpResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_dhcpResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_dhcpResponse404: t.Unknown(),
  delete_dhcpResponse503: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(
              t.String({
                example: 'service_unavailable',
                description: 'Machine-readable error type',
              }),
            ),
            message: t.Optional(
              t.String({
                example: 'Failed to delete DHCP lease',
                description: 'Human-readable error message',
              }),
            ),
            hint: t.Optional(t.Union([t.String({ description: 'Further details' }), t.Null()])),
          }),
        ),
      },
      { description: 'Service unavailable (temporarily, try again)' },
    ),
    t.Unknown(),
  ]),
} as const

export type DhcpModel = { [k in keyof typeof DhcpModel]: UnwrapSchema<(typeof DhcpModel)[k]> }
