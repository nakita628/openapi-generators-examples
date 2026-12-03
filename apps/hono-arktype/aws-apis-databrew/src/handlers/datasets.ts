import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  JsonOptionsSchema,
  ExcelOptionsSchema,
  CsvOptionsSchema,
  S3LocationSchema,
  DataCatalogInputDefinitionSchema,
  DatabaseInputDefinitionSchema,
  MetadataSchema,
  FilterExpressionSchema,
  FilesLimitSchema,
  PathParametersMapSchema,
  TagValueSchema,
} from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        'Format?': type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").describe(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
        'FormatOptions?': type({
          'Json?': type(JsonOptionsSchema).and(
            type('unknown').describe(
              'Options that define how JSON input is to be interpreted by DataBrew.',
            ),
          ),
          'Excel?': type(ExcelOptionsSchema).and(
            type('unknown').describe(
              'Options that define how Excel input is to be interpreted by DataBrew.',
            ),
          ),
          'Csv?': type(CsvOptionsSchema).and(
            type('unknown').describe(
              'Options that define how CSV input is to be interpreted by DataBrew.',
            ),
          ),
        }).describe(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
        Input: type({
          'S3InputDefinition?': type(S3LocationSchema).and(
            type('unknown').describe('The Amazon S3 location where the data is stored.'),
          ),
          'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
            type('unknown').describe('The Glue Data Catalog parameters for the data.'),
          ),
          'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
            type('unknown').describe(
              'Connection information for dataset input files stored in a database.',
            ),
          ),
          'Metadata?': type(MetadataSchema).and(
            type('unknown').describe(
              'Contains additional resource information needed for specific datasets.',
            ),
          ),
        }).describe(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
        'PathOptions?': type({
          'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
            type('unknown').describe(
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
            ),
          ),
          'FilesLimit?': type(FilesLimitSchema).and(
            type('unknown').describe(
              'If provided, this structure imposes a limit on a number of files that should be selected.',
            ),
          ),
          'Parameters?': type(PathParametersMapSchema).and(
            type('unknown').describe(
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
            ),
          ),
        }).describe(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata tags to apply to this dataset.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:name',
    sValidator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasets/:name',
    sValidator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'Format?': type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").describe(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
        'FormatOptions?': type({
          'Json?': type(JsonOptionsSchema).and(
            type('unknown').describe(
              'Options that define how JSON input is to be interpreted by DataBrew.',
            ),
          ),
          'Excel?': type(ExcelOptionsSchema).and(
            type('unknown').describe(
              'Options that define how Excel input is to be interpreted by DataBrew.',
            ),
          ),
          'Csv?': type(CsvOptionsSchema).and(
            type('unknown').describe(
              'Options that define how CSV input is to be interpreted by DataBrew.',
            ),
          ),
        }).describe(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
        Input: type({
          'S3InputDefinition?': type(S3LocationSchema).and(
            type('unknown').describe('The Amazon S3 location where the data is stored.'),
          ),
          'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
            type('unknown').describe('The Glue Data Catalog parameters for the data.'),
          ),
          'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
            type('unknown').describe(
              'Connection information for dataset input files stored in a database.',
            ),
          ),
          'Metadata?': type(MetadataSchema).and(
            type('unknown').describe(
              'Contains additional resource information needed for specific datasets.',
            ),
          ),
        }).describe(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
        'PathOptions?': type({
          'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
            type('unknown').describe(
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
            ),
          ),
          'FilesLimit?': type(FilesLimitSchema).and(
            type('unknown').describe(
              'If provided, this structure imposes a limit on a number of files that should be selected.',
            ),
          ),
          'Parameters?': type(PathParametersMapSchema).and(
            type('unknown').describe(
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
            ),
          ),
        }).describe(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:name',
    sValidator(
      'param',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
