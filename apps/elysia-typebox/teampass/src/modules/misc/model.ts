import { t, type UnwrapSchema } from 'elysia'

export const MiscModel = {
  miscRefreshExtensionSettingsResponse200: t.Object({
    extension_fqdn: t.String(),
    extension_key: t.String(),
    extension_url: t.String(),
    teampass_version: t.String({
      pattern: '^\\d+\\.\\d+\\.\\d+\\.\\d+$',
      example: '3.2.1.2',
      description:
        'Complete TeamPass server release version, refreshed independently of authentication.',
    }),
    teampass_version_major: t.String({
      pattern: '^\\d+\\.\\d+\\.\\d+$',
      example: '3.2.1',
      description: 'Base TeamPass server version (major.minor.patch).',
    }),
    teampass_version_minor: t.String({
      pattern: '^\\d+$',
      example: '2',
      description: 'Final TeamPass release revision component.',
    }),
  }),
  miscRefreshExtensionSettingsPostResponse200: t.Object({
    extension_fqdn: t.String(),
    extension_key: t.String(),
    extension_url: t.String(),
    teampass_version: t.String({
      pattern: '^\\d+\\.\\d+\\.\\d+\\.\\d+$',
      example: '3.2.1.2',
      description:
        'Complete TeamPass server release version, refreshed independently of authentication.',
    }),
    teampass_version_major: t.String({
      pattern: '^\\d+\\.\\d+\\.\\d+$',
      example: '3.2.1',
      description: 'Base TeamPass server version (major.minor.patch).',
    }),
    teampass_version_minor: t.String({
      pattern: '^\\d+$',
      example: '2',
      description: 'Final TeamPass release revision component.',
    }),
  }),
} as const

export type MiscModel = { [k in keyof typeof MiscModel]: UnwrapSchema<(typeof MiscModel)[k]> }
