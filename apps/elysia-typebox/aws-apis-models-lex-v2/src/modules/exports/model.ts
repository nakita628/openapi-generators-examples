import { t, type UnwrapSchema } from 'elysia'
import {
  BotExportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  CustomVocabularyExportSpecificationSchema,
  ExportFilterSchema,
  ExportSortAttributeSchema,
  SortOrderSchema,
} from '../../components/schemas'

export const ExportsModel = {
  CreateExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateExportBody: t.Object({
    resourceSpecification: t.Object(
      {
        botExportSpecification: t.Optional(
          t.Intersect([BotExportSpecificationSchema, t.Unknown()]),
        ),
        botLocaleExportSpecification: t.Optional(
          t.Intersect([BotLocaleExportSpecificationSchema, t.Unknown()]),
        ),
        customVocabularyExportSpecification: t.Optional(
          t.Intersect([CustomVocabularyExportSpecificationSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
      },
    ),
    fileFormat: t.UnionEnum(['LexJson', 'TSV'], {
      description: 'The file format of the bot or bot locale definition files.',
      default: undefined,
    }),
    filePassword: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
      }),
    ),
  }),
  ListExportsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListExportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListExportsBody: t.Object({
    botId: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z]+$',
        minLength: 10,
        maxLength: 10,
        description: 'The unique identifier that Amazon Lex assigned to the bot.',
      }),
    ),
    botVersion: t.Optional(
      t.String({
        pattern: '^(DRAFT|[0-9]+)$',
        minLength: 1,
        maxLength: 5,
        description: 'The version of the bot to list exports for. ',
      }),
    ),
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([ExportSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Provides information about sorting a list of exports.' },
      ),
    ),
    filters: t.Optional(
      t.Array(ExportFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      }),
    ),
    localeId: t.Optional(
      t.String({
        description:
          "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
      }),
    ),
  }),
  DescribeExportParams: t.Object({
    exportId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DescribeExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExportParams: t.Object({
    exportId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  UpdateExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExportBody: t.Object({
    filePassword: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description: 'The new password to use to encrypt the export zip archive.',
      }),
    ),
  }),
  DeleteExportParams: t.Object({
    exportId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DeleteExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
