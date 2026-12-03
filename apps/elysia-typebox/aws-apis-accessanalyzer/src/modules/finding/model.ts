import { t, type UnwrapSchema } from 'elysia'
import {
  CriterionSchema,
  FindingIdSchema,
  OrderBySchema,
  StringSchema,
} from '../../components/schemas'

export const FindingModel = {
  UpdateFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFindingsBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description:
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> that generated the findings to update.',
    }),
    status: t.UnionEnum(['ACTIVE', 'ARCHIVED'], {
      description:
        'The state represents the action to take to update the finding Status. Use <code>ARCHIVE</code> to change an Active finding to an Archived finding. Use <code>ACTIVE</code> to change an Archived finding to an Active finding.',
      default: undefined,
    }),
    ids: t.Optional(
      t.Array(FindingIdSchema, { description: 'The IDs of the findings to update.' }),
    ),
    resourceArn: t.Optional(
      t.String({
        pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*',
        description: 'The ARN of the resource identified in the finding.',
      }),
    ),
    clientToken: t.Optional(t.String({ description: 'A client token.' })),
  }),
  ListFindingsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListFindingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFindingsBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description:
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to retrieve findings from.',
    }),
    filter: t.Optional(
      t.Record(t.String(), CriterionSchema, {
        description: 'A filter to match for the findings to return.',
      }),
    ),
    sort: t.Optional(
      t.Object(
        {
          attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          orderBy: t.Optional(t.Intersect([OrderBySchema, t.Unknown()])),
        },
        { description: 'The criteria used to sort.' },
      ),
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

export type FindingModel = {
  [k in keyof typeof FindingModel]: UnwrapSchema<(typeof FindingModel)[k]>
}
