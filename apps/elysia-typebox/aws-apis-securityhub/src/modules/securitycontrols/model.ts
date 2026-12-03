import { t, type UnwrapSchema } from 'elysia'
import { NonEmptyStringSchema } from '../../components/schemas'

export const SecuritycontrolsModel = {
  BatchGetSecurityControlsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetSecurityControlsBody: t.Object({
    SecurityControlIds: t.Array(NonEmptyStringSchema, {
      description:
        ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
    }),
  }),
  ListSecurityControlDefinitionsQuery: t.Object({
    StandardsArn: t.Optional(t.String({ pattern: '.*\\S.*' })),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListSecurityControlDefinitionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SecuritycontrolsModel = {
  [k in keyof typeof SecuritycontrolsModel]: UnwrapSchema<(typeof SecuritycontrolsModel)[k]>
}
