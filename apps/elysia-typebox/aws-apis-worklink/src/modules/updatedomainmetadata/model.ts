import { t, type UnwrapSchema } from 'elysia'

export const UpdatedomainmetadataModel = {
  UpdateDomainMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainMetadataBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    DomainName: t.String({
      pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
      minLength: 1,
      maxLength: 253,
      description: 'The name of the domain.',
    }),
    DisplayName: t.Optional(t.String({ maxLength: 100, description: 'The name to display.' })),
  }),
} as const

export type UpdatedomainmetadataModel = {
  [k in keyof typeof UpdatedomainmetadataModel]: UnwrapSchema<(typeof UpdatedomainmetadataModel)[k]>
}
