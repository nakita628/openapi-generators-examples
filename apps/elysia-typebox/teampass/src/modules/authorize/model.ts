import { t, type UnwrapSchema } from 'elysia'

export const AuthorizeModel = {
  authorizeBody: t.Object({ login: t.String(), password: t.String(), apikey: t.String() }),
  authorizeResponse200: t.Object({
    token: t.String(),
    teampass_version: t.String({
      pattern: '^\\d+\\.\\d+\\.\\d+\\.\\d+$',
      example: '3.2.1.2',
      description:
        'Complete TeamPass server release version returned in the response body, outside the JWT.',
    }),
    teampass_version_major: t.String({
      pattern: '^\\d+\\.\\d+\\.\\d+$',
      example: '3.2.1',
      description:
        'Base TeamPass server version (major.minor.patch) returned in the response body.',
    }),
    teampass_version_minor: t.String({
      pattern: '^\\d+$',
      example: '2',
      description: 'Final TeamPass release revision component returned in the response body.',
    }),
  }),
} as const

export type AuthorizeModel = {
  [k in keyof typeof AuthorizeModel]: UnwrapSchema<(typeof AuthorizeModel)[k]>
}
