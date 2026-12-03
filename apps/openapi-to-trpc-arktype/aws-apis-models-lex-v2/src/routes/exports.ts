import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BotExportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  CreateExportResponseSchema,
  CustomVocabularyExportSpecificationSchema,
  DeleteExportResponseSchema,
  DescribeExportResponseSchema,
  ExportFilterSchema,
  ExportSortAttributeSchema,
  ListExportsResponseSchema,
  SortOrderSchema,
  UpdateExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  putExports: t.procedure
    .input(
      type({
        resourceSpecification: type({
          'botExportSpecification?': type(BotExportSpecificationSchema).and(
            type('unknown').describe('Parameters for exporting a bot.'),
          ),
          'botLocaleExportSpecification?': type(BotLocaleExportSpecificationSchema).and(
            type('unknown').describe('Parameters for exporting a bot locale.'),
          ),
          'customVocabularyExportSpecification?': type(
            CustomVocabularyExportSpecificationSchema,
          ).and(type('unknown').describe('The parameters required to export a custom vocabulary.')),
        }).describe(
          'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
        ),
        fileFormat: type("'LexJson' | 'TSV'").describe(
          'The file format of the bot or bot locale definition files.',
        ),
        'filePassword?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
          ),
      }),
    )
    .output(CreateExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExports: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'botId?': type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
          .describe('The unique identifier that Amazon Lex assigned to the bot.'),
        'botVersion?': type('string')
          .and(/^(DRAFT|[0-9]+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
          .describe('The version of the bot to list exports for. '),
        'sortBy?': type({
          'attribute?': type(ExportSortAttributeSchema).and(
            type('unknown').describe('The export field to use for sorting.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe('The order to sort the list.'),
          ),
        }).describe('Provides information about sorting a list of exports.'),
        'filters?': type(type(ExportFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        'localeId?': type('string').describe(
          "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
        ),
      }),
    )
    .output(ListExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(
      type({
        exportId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(DescribeExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExportsExportId: t.procedure
    .input(
      type({
        exportId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        'filePassword?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The new password to use to encrypt the export zip archive.'),
      }),
    )
    .output(UpdateExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExportsExportId: t.procedure
    .input(
      type({
        exportId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    )
    .output(DeleteExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
