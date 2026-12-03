import { t, type UnwrapSchema } from 'elysia'
import { ListOfStringSchema } from '../../components/schemas'

export const TemplatesModel = {
  GetSensitivityInspectionTemplateParams: t.Object({ id: t.String() }),
  GetSensitivityInspectionTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSensitivityInspectionTemplateParams: t.Object({ id: t.String() }),
  UpdateSensitivityInspectionTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSensitivityInspectionTemplateBody: t.Object({
    description: t.Optional(
      t.String({
        description:
          'A custom description of the template. The description can contain as many as 200 characters.',
      }),
    ),
    excludes: t.Optional(
      t.Object(
        { managedDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])) },
        {
          description:
            'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        },
      ),
    ),
    includes: t.Optional(
      t.Object(
        {
          allowListIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          customDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          managedDataIdentifierIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        },
      ),
    ),
  }),
  ListSensitivityInspectionTemplatesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
  }),
  ListSensitivityInspectionTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
