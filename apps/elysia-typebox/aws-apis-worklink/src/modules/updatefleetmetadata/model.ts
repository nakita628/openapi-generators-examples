import { t, type UnwrapSchema } from 'elysia'

export const UpdatefleetmetadataModel = {
  UpdateFleetMetadataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFleetMetadataBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    DisplayName: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The fleet name to display. The existing DisplayName is unset if null is passed.',
      }),
    ),
    OptimizeForEndUserLocation: t.Optional(
      t.Boolean({
        description:
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      }),
    ),
  }),
} as const

export type UpdatefleetmetadataModel = {
  [k in keyof typeof UpdatefleetmetadataModel]: UnwrapSchema<(typeof UpdatefleetmetadataModel)[k]>
}
