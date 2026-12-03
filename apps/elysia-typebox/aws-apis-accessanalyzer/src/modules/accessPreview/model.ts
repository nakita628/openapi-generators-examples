import { t, type UnwrapSchema } from 'elysia'
import { ConfigurationSchema, CriterionSchema } from '../../components/schemas'

export const AccessPreviewModel = {
  CreateAccessPreviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccessPreviewBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description:
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the account analyzer</a> used to generate the access preview. You can only create an access preview for analyzers with an <code>Account</code> type and <code>Active</code> status.',
    }),
    configurations: t.Record(t.String(), ConfigurationSchema, {
      description:
        'Access control configuration for your resource that is used to generate the access preview. The access preview includes findings for external access allowed to the resource with the proposed access control configuration. The configuration must contain exactly one element.',
    }),
    clientToken: t.Optional(t.String({ description: 'A client token.' })),
  }),
  ListAccessPreviewFindingsParams: t.Object({
    accessPreviewId: t.String({
      pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
    }),
  }),
  ListAccessPreviewFindingsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListAccessPreviewFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAccessPreviewFindingsBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description:
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> used to generate the access.',
    }),
    filter: t.Optional(
      t.Record(t.String(), CriterionSchema, {
        description: 'Criteria to filter the returned findings.',
      }),
    ),
    nextToken: t.Optional(
      t.String({ description: 'A token used for pagination of results returned.' }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of results to return in the response.',
      }),
    ),
  }),
} as const

export type AccessPreviewModel = {
  [k in keyof typeof AccessPreviewModel]: UnwrapSchema<(typeof AccessPreviewModel)[k]>
}
