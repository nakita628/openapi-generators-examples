import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponseHubDbTableRowV3Schema,
  BatchResponseHubDbTableRowV3WithErrorsSchema,
  CollectionResponseWithTotalHubDbTableV3Schema,
  ColumnRequestSchema,
  HubDbTableRowBatchCloneRequestSchema,
  HubDbTableRowV3BatchUpdateRequestSchema,
  HubDbTableRowV3RequestSchema,
  HubDbTableRowV3Schema,
  HubDbTableV3RequestSchema,
  HubDbTableV3Schema,
  ImportResultSchema,
  UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
  VariantSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsHubdb202609Tables: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'contentType?': 'string',
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'isGetLocalizedSchema?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609Tables: t.procedure
    .input(HubDbTableV3RequestSchema)
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesDraft: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'contentType?': 'string',
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'isGetLocalizedSchema?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(CollectionResponseWithTotalHubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        'archived?': 'boolean',
        'includeForeignIds?': 'boolean',
        'isGetLocalizedSchema?': 'boolean',
      }),
    )
    .output(HubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrName: t.procedure
    .input(type({ tableIdOrName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        'archived?': 'boolean',
        'includeForeignIds?': 'boolean',
        'isGetLocalizedSchema?': 'boolean',
      }),
    )
    .output(HubDbTableV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameDraft: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        'archived?': 'boolean',
        'includeForeignIds?': 'boolean',
        'isGetLocalizedSchema?': 'boolean',
        allowChildTables: type('boolean').describe('Specifies whether child tables can be created'),
        allowPublicApiAccess: type('boolean').describe(
          'Specifies whether the table can be read by public without authorization',
        ),
        columns: type(ColumnRequestSchema).array().describe('List of columns in the table'),
        dynamicMetaTags: type({
          '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }).describe(
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
        ),
        enableChildTablePages: type('boolean').describe(
          'Specifies creation of multi-level dynamic pages using child tables',
        ),
        label: type('string').describe('Label of the table'),
        name: type('string').describe('Name of the table'),
        useForPages: type('boolean').describe(
          'Specifies whether the table can be used for creation of dynamic pages',
        ),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftClone: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        copyRows: type('boolean').describe('Specifies whether to copy the rows during clone'),
        isHubspotDefined: type('boolean').describe(
          'Indicates whether the table is defined by HubSpot.',
        ),
        'newLabel?': type('string').describe('The new label for the cloned table'),
        'newName?': type('string').describe('The new name for the cloned table'),
      }),
    )
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameDraftExport: t.procedure
    .input(type({ tableIdOrName: 'string', 'format?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftImport: t.procedure
    .input(type({ tableIdOrName: 'string' }))
    .output(ImportResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftPublish: t.procedure
    .input(type({ tableIdOrName: 'string', 'includeForeignIds?': 'boolean' }))
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameDraftReset: t.procedure
    .input(type({ tableIdOrName: 'string', 'includeForeignIds?': 'boolean' }))
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameExport: t.procedure
    .input(type({ tableIdOrName: 'string', 'format?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        'after?': 'string',
        'archived?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
        'sort?': 'string[]',
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRows: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        childTableId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specifies the value for the column child table id'),
        displayIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The index position for displaying the row within the table.',
        ),
        'name?': type('string').describe(
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        ),
        'path?': type('string').describe(
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        ),
        values: type({ '[string]': VariantSchema }).describe(
          'List of key value pairs with the column name and column value',
        ),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsBatchRead: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type('string[]').describe(
          'An array of strings representing the batch input values. Each item in the array is a string.',
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsDraft: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        'after?': 'string',
        'archived?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
        'sort?': 'string[]',
      }),
    )
    .output(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchClone: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type(HubDbTableRowBatchCloneRequestSchema)
          .array()
          .describe(
            'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
          ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreate: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type(HubDbTableRowV3RequestSchema)
          .array()
          .describe(
            'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
          ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurge: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type('string[]').describe(
          'An array of strings representing the batch input values. Each item in the array is a string.',
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3WithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchRead: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type('string[]').describe(
          'An array of strings representing the batch input values. Each item in the array is a string.',
        ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplace: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type(HubDbTableRowV3BatchUpdateRequestSchema)
          .array()
          .describe(
            'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
          ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdate: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        inputs: type(HubDbTableRowV3BatchUpdateRequestSchema)
          .array()
          .describe(
            'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
          ),
      }),
    )
    .output(BatchResponseHubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowId: t.procedure
    .input(
      type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string', 'archived?': 'boolean' }),
    )
    .output(HubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string', 'archived?': 'boolean' }),
    )
    .output(HubDbTableRowV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      type({
        rowId: type('string').and(/\d+/),
        tableIdOrName: 'string',
        childTableId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specifies the value for the column child table id'),
        displayIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The index position for displaying the row within the table.',
        ),
        'name?': type('string').describe(
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        ),
        'path?': type('string').describe(
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        ),
        values: type({ '[string]': VariantSchema }).describe(
          'List of key value pairs with the column name and column value',
        ),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraft: t.procedure
    .input(
      type({
        rowId: type('string').and(/\d+/),
        tableIdOrName: 'string',
        childTableId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Specifies the value for the column child table id'),
        displayIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The index position for displaying the row within the table.',
        ),
        'name?': type('string').describe(
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        ),
        'path?': type('string').describe(
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        ),
        values: type({ '[string]': VariantSchema }).describe(
          'List of key value pairs with the column name and column value',
        ),
      }),
    )
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftClone: t.procedure
    .input(type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string', 'name?': 'string' }))
    .output(HubDbTableRowV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsHubdb202609TablesTableIdOrNameUnpublish: t.procedure
    .input(type({ tableIdOrName: 'string', 'includeForeignIds?': 'boolean' }))
    .output(HubDbTableV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionId: t.procedure
    .input(
      type({
        tableIdOrName: 'string',
        versionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
