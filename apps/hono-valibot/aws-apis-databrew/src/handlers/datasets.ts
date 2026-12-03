import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        Format: v.optional(
          v.pipe(
            v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
            v.description(
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
            ),
          ),
        ),
        FormatOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Json: v.intersect([
                  JsonOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Excel: v.intersect([
                  ExcelOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Csv: v.intersect([
                  CsvOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
            ),
          ),
        ),
        Input: v.pipe(
          v.partial(
            v.object({
              S3InputDefinition: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
              ]),
              DataCatalogInputDefinition: v.intersect([
                DataCatalogInputDefinitionSchema,
                v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
              ]),
              DatabaseInputDefinition: v.intersect([
                DatabaseInputDefinitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection information for dataset input files stored in a database.',
                  ),
                ),
              ]),
              Metadata: v.intersect([
                MetadataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains additional resource information needed for specific datasets.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          ),
        ),
        PathOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LastModifiedDateCondition: v.intersect([
                  FilterExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    ),
                  ),
                ]),
                FilesLimit: v.intersect([
                  FilesLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  PathParametersMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this dataset.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasets/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Format: v.optional(
          v.pipe(
            v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
            v.description(
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
            ),
          ),
        ),
        FormatOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Json: v.intersect([
                  JsonOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how JSON input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Excel: v.intersect([
                  ExcelOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how Excel input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
                Csv: v.intersect([
                  CsvOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Options that define how CSV input is to be interpreted by DataBrew.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
            ),
          ),
        ),
        Input: v.pipe(
          v.partial(
            v.object({
              S3InputDefinition: v.intersect([
                S3LocationSchema,
                v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
              ]),
              DataCatalogInputDefinition: v.intersect([
                DataCatalogInputDefinitionSchema,
                v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
              ]),
              DatabaseInputDefinition: v.intersect([
                DatabaseInputDefinitionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Connection information for dataset input files stored in a database.',
                  ),
                ),
              ]),
              Metadata: v.intersect([
                MetadataSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains additional resource information needed for specific datasets.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
          ),
        ),
        PathOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LastModifiedDateCondition: v.intersect([
                  FilterExpressionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                    ),
                  ),
                ]),
                FilesLimit: v.intersect([
                  FilesLimitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If provided, this structure imposes a limit on a number of files that should be selected.',
                    ),
                  ),
                ]),
                Parameters: v.intersect([
                  PathParametersMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:name',
    sValidator(
      'param',
      v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
