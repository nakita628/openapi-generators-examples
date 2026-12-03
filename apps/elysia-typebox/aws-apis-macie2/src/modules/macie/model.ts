import { t, type UnwrapSchema } from 'elysia'

export const MacieModel = {
  GetMacieSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableMacieHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableMacieBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ),
    findingPublishingFrequency: t.Optional(
      t.UnionEnum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'], {
        description:
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['PAUSED', 'ENABLED'], {
        description: 'The status of an Amazon Macie account. Valid values are:',
        default: undefined,
      }),
    ),
  }),
  DisableMacieHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMacieSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMacieSessionBody: t.Object({
    findingPublishingFrequency: t.Optional(
      t.UnionEnum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'], {
        description:
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['PAUSED', 'ENABLED'], {
        description: 'The status of an Amazon Macie account. Valid values are:',
        default: undefined,
      }),
    ),
  }),
  UpdateMemberSessionParams: t.Object({ id: t.String() }),
  UpdateMemberSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMemberSessionBody: t.Object({
    status: t.UnionEnum(['PAUSED', 'ENABLED'], {
      description: 'The status of an Amazon Macie account. Valid values are:',
      default: undefined,
    }),
  }),
} as const

export type MacieModel = { [k in keyof typeof MacieModel]: UnwrapSchema<(typeof MacieModel)[k]> }
