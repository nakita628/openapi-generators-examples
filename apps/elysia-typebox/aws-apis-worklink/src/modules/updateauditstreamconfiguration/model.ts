import { t, type UnwrapSchema } from 'elysia'

export const UpdateauditstreamconfigurationModel = {
  UpdateAuditStreamConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuditStreamConfigurationBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    AuditStreamArn: t.Optional(
      t.String({
        pattern: '^arn:aws:kinesis:.+:[0-9]{12}:stream/AmazonWorkLink-.*$',
        description: 'The ARN of the Amazon Kinesis data stream that receives the audit events.',
      }),
    ),
  }),
} as const

export type UpdateauditstreamconfigurationModel = {
  [k in keyof typeof UpdateauditstreamconfigurationModel]: UnwrapSchema<
    (typeof UpdateauditstreamconfigurationModel)[k]
  >
}
