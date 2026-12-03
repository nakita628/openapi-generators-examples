import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NameSearchSchema,
  RowOutputSchema,
  RowSchema,
  SearchOutputSchema,
  TableOutputSchema,
  TableSchema,
  TableSearchSchema,
} from '../components'

const t = initTRPC.create()

export const tablesRouter = t.router({
  postTablesTableIdRows: t.procedure
    .input(type({ tableId: 'string', body: RowSchema }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableIdRowsRowId: t.procedure
    .input(type({ tableId: 'string', rowId: 'string' }))
    .output(RowOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableIdRowsRowId: t.procedure
    .input(type({ tableId: 'string', rowId: 'string', body: RowSchema }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableIdRowsRowId: t.procedure
    .input(type({ tableId: 'string', rowId: 'string' }))
    .output(RowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesTableIdRowsSearch: t.procedure
    .input(
      type({
        tableId: 'string',
        query: type({
          'allOr?': type('boolean').describe(
            'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
          ),
          'string?': type({
            '[string]': type('string').describe('The value to search for in the column.'),
          }).describe(
            'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
          ),
          'fuzzy?': type({}).describe(
            "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
          ),
          'range?': type({}).describe(
            'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
          ),
          'equal?': type({}).describe(
            'Searches for rows that have a column value that is exactly the value set.',
          ),
          'notEqual?': type({}).describe(
            'Searches for any row which does not contain the specified column value.',
          ),
          'empty?': type({}).describe(
            'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
          ),
          'notEmpty?': type({}).describe('Searches for rows which have the specified column.'),
          'oneOf?': type({}).describe(
            'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
          ),
          'contains?': type({}).describe(
            'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
          ),
          'notContains?': type({}).describe(
            'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
          ),
          'containsAny?': type({}).describe(
            'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
          ),
        }),
        'paginate?': type('boolean').describe('Enables pagination, by default this is disabled.'),
        'bookmark?': type('string | number.integer').describe(
          'If retrieving another page, the bookmark from the previous request must be supplied.',
        ),
        'limit?': type('number.integer').describe(
          'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
        ),
        'sort?': type({
          'order?': type("'ascending' | 'descending'").describe(
            'The order of the sort, by default this is ascending.',
          ),
          'column?': type('string').describe(
            'The name of the column by which the rows will be sorted.',
          ),
          'type?': type("'string' | 'number'").describe(
            'Defines whether the column should be treated as a string or as numbers when sorting.',
          ),
        }).describe('A set of parameters describing the sort behaviour of the search.'),
      }),
    )
    .output(SearchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTables: t.procedure
    .input(TableSchema)
    .output(TableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableId: t.procedure
    .input(type({ tableId: 'string' }))
    .output(TableOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableId: t.procedure
    .input(
      type({
        tableId: 'string',
        name: type('string').describe('The name of the table.'),
        'primaryDisplay?': type('string').describe(
          'The name of the column which should be used in relationship tags when relating to this table.',
        ),
        schema: type({
          '[string]': type(
            type(
              type({
                'type?': type("'link'").describe('A relationship column.'),
                'constraints?': type({
                  'type?': 'string',
                  'presence?': type(
                    type('boolean').describe('Defines whether the column is required or not.'),
                  ).or(
                    type({
                      'allowEmpty?': type('boolean').describe(
                        'Defines whether the value is allowed to be empty or not.',
                      ),
                    }).describe('Defines whether the column is required or not.'),
                  ),
                  'inclusion?': type('unknown[]').describe(
                    'Defines the valid values for this column.',
                  ),
                }).describe(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
                'name?': type('string').describe('The name of the column.'),
                'autocolumn?': type('boolean').describe(
                  'Defines whether the column is automatically generated.',
                ),
                'width?': type('number').describe(
                  'Defines the width of the column in the data UI.',
                ),
                'fieldName?': type('string').describe(
                  'The name of the column which a relationship column is related to in another table.',
                ),
                'tableId?': type('string').describe(
                  'The ID of the table which a relationship column is related to.',
                ),
                'relationshipType?': type(
                  "'one-to-many' | 'many-to-one' | 'many-to-many'",
                ).describe('Defines the type of relationship that this column will be used for.'),
                'through?': type('string').describe(
                  'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                ),
                'foreignKey?': type('string').describe(
                  'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                ),
                'throughFrom?': type('string').describe(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                ),
                'throughTo?': type('string').describe(
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                ),
              }),
            ).or(
              type({
                'type?': type("'formula'").describe('A formula column.'),
                'constraints?': type({
                  'type?': 'string',
                  'presence?': type(
                    type('boolean').describe('Defines whether the column is required or not.'),
                  ).or(
                    type({
                      'allowEmpty?': type('boolean').describe(
                        'Defines whether the value is allowed to be empty or not.',
                      ),
                    }).describe('Defines whether the column is required or not.'),
                  ),
                  'inclusion?': type('unknown[]').describe(
                    'Defines the valid values for this column.',
                  ),
                }).describe(
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
                ),
                'name?': type('string').describe('The name of the column.'),
                'autocolumn?': type('boolean').describe(
                  'Defines whether the column is automatically generated.',
                ),
                'width?': type('number').describe(
                  'Defines the width of the column in the data UI.',
                ),
                'formula?': type('string').describe(
                  'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                ),
                'formulaType?': type("'static' | 'dynamic'").describe(
                  'Defines whether this is a static or dynamic formula.',
                ),
              }),
            ),
          ).or(
            type({
              'type?': type
                .enumerated(
                  'string',
                  'longform',
                  'options',
                  'number',
                  'boolean',
                  'array',
                  'datetime',
                  'attachment',
                  'attachment_single',
                  'auto',
                  'ai',
                  'json',
                  'internal',
                  'barcodeqr',
                  'signature_single',
                  'bigint',
                  'bb_reference',
                  'bb_reference_single',
                )
                .describe(
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
                ),
              'constraints?': type({
                'type?': 'string',
                'presence?': type(
                  type('boolean').describe('Defines whether the column is required or not.'),
                ).or(
                  type({
                    'allowEmpty?': type('boolean').describe(
                      'Defines whether the value is allowed to be empty or not.',
                    ),
                  }).describe('Defines whether the column is required or not.'),
                ),
                'inclusion?': type('unknown[]').describe(
                  'Defines the valid values for this column.',
                ),
              }).describe(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
              'name?': type('string').describe('The name of the column.'),
              'autocolumn?': type('boolean').describe(
                'Defines whether the column is automatically generated.',
              ),
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
            }),
          ),
        }),
      }),
    )
    .output(TableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTablesTableId: t.procedure
    .input(type({ tableId: 'string' }))
    .output(TableOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTablesSearch: t.procedure
    .input(NameSearchSchema)
    .output(TableSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
