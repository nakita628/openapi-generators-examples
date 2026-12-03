import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema } from '../../components/schemas'

export const FindingsPublicationConfigurationModel = {
  GetFindingsPublicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFindingsPublicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFindingsPublicationConfigurationBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ),
    securityHubConfiguration: t.Optional(
      t.Object(
        {
          publishClassificationFindings: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          publishPolicyFindings: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
        },
      ),
    ),
  }),
} as const

export type FindingsPublicationConfigurationModel = {
  [k in keyof typeof FindingsPublicationConfigurationModel]: UnwrapSchema<
    (typeof FindingsPublicationConfigurationModel)[k]
  >
}
