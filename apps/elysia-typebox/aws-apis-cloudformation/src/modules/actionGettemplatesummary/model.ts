import { t, type UnwrapSchema } from 'elysia'
import { TreatUnrecognizedResourceTypesAsWarningsSchema } from '../../components/schemas'

export const ActionGettemplatesummaryModel = {
  GET_GetTemplateSummaryQuery: t.Object({
    TemplateBody: t.Optional(t.String({ minLength: 1 })),
    TemplateURL: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    StackName: t.Optional(
      t.String({
        pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
        minLength: 1,
      }),
    ),
    StackSetName: t.Optional(
      t.String({
        pattern:
          '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
      }),
    ),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    TemplateSummaryConfig: t.Optional(
      t.ObjectString(
        {
          TreatUnrecognizedResourceTypesAsWarnings: t.Optional(
            t.Intersect([TreatUnrecognizedResourceTypesAsWarningsSchema, t.Unknown()]),
          ),
        },
        { description: 'Options for the <code>GetTemplateSummary</code> API action.' },
      ),
    ),
    Action: t.Literal('GetTemplateSummary'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_GetTemplateSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetTemplateSummaryQuery: t.Object({
    Action: t.Literal('GetTemplateSummary'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_GetTemplateSummaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGettemplatesummaryModel = {
  [k in keyof typeof ActionGettemplatesummaryModel]: UnwrapSchema<
    (typeof ActionGettemplatesummaryModel)[k]
  >
}
