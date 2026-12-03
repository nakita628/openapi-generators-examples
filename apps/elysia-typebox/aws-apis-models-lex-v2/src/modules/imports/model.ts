import { t, type UnwrapSchema } from 'elysia'
import {
  BotImportSpecificationSchema,
  BotLocaleImportSpecificationSchema,
  CustomVocabularyImportSpecificationSchema,
  ImportFilterSchema,
  ImportSortAttributeSchema,
  SortOrderSchema,
} from '../../components/schemas'

export const ImportsModel = {
  DescribeImportParams: t.Object({
    importId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DescribeImportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteImportParams: t.Object({
    importId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
  }),
  DeleteImportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartImportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartImportBody: t.Object({
    importId: t.String({
      pattern: '^[0-9a-zA-Z]+$',
      minLength: 10,
      maxLength: 10,
      description:
        'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
    }),
    resourceSpecification: t.Object(
      {
        botImportSpecification: t.Optional(
          t.Intersect([BotImportSpecificationSchema, t.Unknown()]),
        ),
        botLocaleImportSpecification: t.Optional(
          t.Intersect([BotLocaleImportSpecificationSchema, t.Unknown()]),
        ),
        customVocabularyImportSpecification: t.Optional(CustomVocabularyImportSpecificationSchema),
      },
      {
        description:
          'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
      },
    ),
    mergeStrategy: t.UnionEnum(['Overwrite', 'FailOnConflict', 'Append'], {
      description:
        'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
      default: undefined,
    }),
    filePassword: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
      }),
    ),
  }),
  ListImportsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListImportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImportsBody: t.Object({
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
        pattern: '^DRAFT$',
        minLength: 5,
        maxLength: 5,
        description: 'The version of the bot to list imports for.',
      }),
    ),
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([ImportSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Provides information for sorting a list of imports.' },
      ),
    ),
    filters: t.Optional(
      t.Array(ImportFilterSchema, {
        minItems: 1,
        maxItems: 1,
        description:
          'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
      }),
    ),
    localeId: t.Optional(
      t.String({
        description:
          "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
      }),
    ),
  }),
} as const

export type ImportsModel = {
  [k in keyof typeof ImportsModel]: UnwrapSchema<(typeof ImportsModel)[k]>
}
