import { t, type UnwrapSchema } from 'elysia'

export const EndpointsModel = {
  get_endpointsResponse200: t.Intersect([
    t.Object({
      endpoints: t.Optional(
        t.Object(
          {
            get: t.Optional(
              t.Array(
                t.Object({
                  uri: t.Optional(t.String({ description: 'URI' })),
                  parameters: t.Optional(t.String({ description: 'Parameters' })),
                }),
                {
                  example: [
                    { uri: '/api/dns/blocking', parameters: '' },
                    { uri: '/api/dns/cache', parameters: '' },
                    { uri: '/api/dns/port', parameters: '' },
                    { uri: '/api/domains', parameters: '' },
                    { uri: '/api/groups', parameters: '' },
                    { uri: '/api/lists', parameters: '' },
                  ],
                },
              ),
            ),
            post: t.Optional(
              t.Array(
                t.Object({
                  uri: t.Optional(t.String({ description: 'URI' })),
                  parameters: t.Optional(t.String({ description: 'Parameters' })),
                }),
                {
                  example: [
                    { uri: '/api/dns/blocking', parameters: '' },
                    { uri: '/api/dns/cache', parameters: '' },
                    { uri: '/api/dns/port', parameters: '' },
                    { uri: '/api/domains', parameters: '' },
                    { uri: '/api/groups', parameters: '' },
                    { uri: '/api/lists', parameters: '' },
                  ],
                },
              ),
            ),
            put: t.Optional(
              t.Array(
                t.Object({
                  uri: t.Optional(t.String({ description: 'URI' })),
                  parameters: t.Optional(t.String({ description: 'Parameters' })),
                }),
                {
                  example: [
                    { uri: '/api/dns/blocking', parameters: '' },
                    { uri: '/api/dns/cache', parameters: '' },
                    { uri: '/api/dns/port', parameters: '' },
                    { uri: '/api/domains', parameters: '' },
                    { uri: '/api/groups', parameters: '' },
                    { uri: '/api/lists', parameters: '' },
                  ],
                },
              ),
            ),
            patch: t.Optional(
              t.Array(
                t.Object({
                  uri: t.Optional(t.String({ description: 'URI' })),
                  parameters: t.Optional(t.String({ description: 'Parameters' })),
                }),
                {
                  example: [
                    { uri: '/api/dns/blocking', parameters: '' },
                    { uri: '/api/dns/cache', parameters: '' },
                    { uri: '/api/dns/port', parameters: '' },
                    { uri: '/api/domains', parameters: '' },
                    { uri: '/api/groups', parameters: '' },
                    { uri: '/api/lists', parameters: '' },
                  ],
                },
              ),
            ),
            delete: t.Optional(
              t.Array(
                t.Object({
                  uri: t.Optional(t.String({ description: 'URI' })),
                  parameters: t.Optional(t.String({ description: 'Parameters' })),
                }),
                {
                  example: [
                    { uri: '/api/dns/blocking', parameters: '' },
                    { uri: '/api/dns/cache', parameters: '' },
                    { uri: '/api/dns/port', parameters: '' },
                    { uri: '/api/domains', parameters: '' },
                    { uri: '/api/groups', parameters: '' },
                    { uri: '/api/lists', parameters: '' },
                  ],
                },
              ),
            ),
          },
          { description: 'Endpoints' },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_endpointsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type EndpointsModel = {
  [k in keyof typeof EndpointsModel]: UnwrapSchema<(typeof EndpointsModel)[k]>
}
