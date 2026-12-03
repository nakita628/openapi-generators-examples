import { t, type UnwrapSchema } from 'elysia'
import {
  S3WordsListSchema,
  StringSchema,
  StringMin1Max512PatternSSSchema,
} from '../../components/schemas'

export const AllowListsModel = {
  ListAllowListsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
  }),
  ListAllowListsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAllowListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAllowListBody: t.Object({
    clientToken: t.String({
      description:
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
    }),
    criteria: t.Object(
      {
        regex: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
        s3WordsList: t.Optional(t.Intersect([S3WordsListSchema, t.Unknown()])),
      },
      {
        description:
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      },
    ),
    description: t.Optional(
      t.String({
        pattern: '^[\\s\\S]+$',
        minLength: 1,
        maxLength: 512,
        description:
          'A custom description of the allow list. The description can contain as many as 512 characters.',
      }),
    ),
    name: t.String({
      pattern: '^.+$',
      minLength: 1,
      maxLength: 128,
      description:
        'A custom name for the allow list. The name can contain as many as 128 characters.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      }),
    ),
  }),
  GetAllowListParams: t.Object({ id: t.String() }),
  GetAllowListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAllowListParams: t.Object({ id: t.String() }),
  UpdateAllowListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAllowListBody: t.Object({
    criteria: t.Object(
      {
        regex: t.Optional(t.Intersect([StringMin1Max512PatternSSSchema, t.Unknown()])),
        s3WordsList: t.Optional(t.Intersect([S3WordsListSchema, t.Unknown()])),
      },
      {
        description:
          "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
      },
    ),
    description: t.Optional(
      t.String({
        pattern: '^[\\s\\S]+$',
        minLength: 1,
        maxLength: 512,
        description:
          'A custom description of the allow list. The description can contain as many as 512 characters.',
      }),
    ),
    name: t.String({
      pattern: '^.+$',
      minLength: 1,
      maxLength: 128,
      description:
        'A custom name for the allow list. The name can contain as many as 128 characters.',
    }),
  }),
  DeleteAllowListParams: t.Object({ id: t.String() }),
  DeleteAllowListQuery: t.Object({ ignoreJobChecks: t.Optional(t.String()) }),
  DeleteAllowListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AllowListsModel = {
  [k in keyof typeof AllowListsModel]: UnwrapSchema<(typeof AllowListsModel)[k]>
}
