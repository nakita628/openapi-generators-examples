import { t, type UnwrapSchema } from 'elysia'
import { CriterionSchema, StringSchema } from '../../components/schemas'

export const FindingsfiltersModel = {
  ListFindingsFiltersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
  }),
  ListFindingsFiltersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFindingsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFindingsFilterBody: t.Object({
    action: t.UnionEnum(['ARCHIVE', 'NOOP'], {
      description:
        'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
      default: undefined,
    }),
    clientToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    ),
    findingCriteria: t.Object(
      { criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
      {
        description:
          'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
      },
    ),
    name: t.String({
      description:
        "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    }),
    position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      }),
    ),
  }),
  GetFindingsFilterParams: t.Object({ id: t.String() }),
  GetFindingsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteFindingsFilterParams: t.Object({ id: t.String() }),
  DeleteFindingsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFindingsFilterParams: t.Object({ id: t.String() }),
  UpdateFindingsFilterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFindingsFilterBody: t.Object({
    action: t.Optional(
      t.UnionEnum(['ARCHIVE', 'NOOP'], {
        description:
          'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
        default: undefined,
      }),
    ),
    clientToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    ),
    findingCriteria: t.Optional(
      t.Object(
        { criterion: t.Optional(t.Intersect([CriterionSchema, t.Unknown()])) },
        {
          description:
            'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    ),
    position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
      }),
    ),
  }),
} as const

export type FindingsfiltersModel = {
  [k in keyof typeof FindingsfiltersModel]: UnwrapSchema<(typeof FindingsfiltersModel)[k]>
}
