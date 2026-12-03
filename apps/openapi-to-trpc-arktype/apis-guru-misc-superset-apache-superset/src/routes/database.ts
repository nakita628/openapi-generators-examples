import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatabaseFunctionNamesResponseSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiGetSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const databaseRouter = t.router({
  getDatabase: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(DatabaseRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabase: t.procedure
    .input(DatabaseRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': DatabaseRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseAvailable: t.procedure
    .output(
      type(
        type({
          'available_drivers?': type('string[]').describe('Installed drivers for the engine'),
          'default_driver?': type('string').describe('Default driver for the engine'),
          'engine?': type('string').describe('Name of the SQLAlchemy engine'),
          'name?': type('string').describe('Name of the database'),
          'parameters?': type({}).describe('JSON schema defining the needed parameters'),
          'preferred?': type('boolean').describe('Is the database preferred?'),
          'sqlalchemy_uri_placeholder?': type('string').describe(
            'Example placeholder for the SQLAlchemy URI',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabaseExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDatabaseImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDatabaseTestConnection: t.procedure
    .input(DatabaseTestConnectionSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatabaseValidateParameters: t.procedure
    .input(DatabaseValidateParametersSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': DatabaseRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatabasePk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'allow_csv_upload?': type('boolean').describe(
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
        ),
        'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
        'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
        'allow_dml?': type('boolean').describe(
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
        ),
        'allow_multi_schema_metadata_fetch?': type('boolean').describe(
          'Allow SQL Lab to fetch a list of all tables and all views across all database schemas. For large data warehouse with thousands of tables, this can be expensive and put strain on the system.',
        ),
        'allow_run_async?': type('boolean').describe(
          'Operate the database in asynchronous mode, meaning  that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
        ),
        'cache_timeout?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires. Note this defaults to the global timeout if undefined.',
        ),
        'configuration_method?': type('unknown').describe(
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        ),
        'database_name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('A database name to identify this connection.'),
        'encrypted_extra?': type('string | null').describe(
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        ),
        'engine?': type('string | null').describe('SQLAlchemy engine to use'),
        'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
        'extra?': type('string').describe(
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_csv_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_csv_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. the <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.</p>',
        ),
        'force_ctas_schema?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe(
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
          ),
        'impersonate_user?': type('boolean').describe(
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
        ),
        'parameters?': type({ '[string]': 'unknown' }).describe(
          'DB-specific parameters for configuration',
        ),
        'server_cert?': type('string | null').describe(
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        ),
        'sqlalchemy_uri?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
          ),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': DatabaseRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDatabasePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkFunctionNames: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(DatabaseFunctionNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkRelatedObjects: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(DatabaseRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSchemas: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(SchemasResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSelectStarTableName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatabasePkTableTableNameSchemaName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(TableMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
