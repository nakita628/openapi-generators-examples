import { t } from 'elysia'

export const JwtTokenResponseSchema = t.Object({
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
    description: 'Base TeamPass server version (major.minor.patch) returned in the response body.',
  }),
  teampass_version_minor: t.String({
    pattern: '^\\d+$',
    example: '2',
    description: 'Final TeamPass release revision component returned in the response body.',
  }),
})

export const ExtensionSettingsResponseSchema = t.Object({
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
})

export const BadRequestResponseSchema = t.Void()

export const UnauthorizedResponseSchema = t.Void()

export const ForbiddenResponseSchema = t.Void()

export const NotFoundResponseSchema = t.Void()

export const MethodNotAllowedResponseSchema = t.Void()

export const ConflictResponseSchema = t.Void()

export const UnprocessableEntityResponseSchema = t.Void()

export const InternalErrorResponseSchema = t.Void()

export const ApiDisabledResponseSchema = t.Void()

export const RateLimitedResponseSchema = t.Void()

export const HttpsRequiredResponseSchema = t.Void()
