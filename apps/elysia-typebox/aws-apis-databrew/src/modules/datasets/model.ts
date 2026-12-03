import { t, type UnwrapSchema } from 'elysia'
import {
  CsvOptionsSchema,
  DataCatalogInputDefinitionSchema,
  DatabaseInputDefinitionSchema,
  ExcelOptionsSchema,
  FilesLimitSchema,
  FilterExpressionSchema,
  JsonOptionsSchema,
  MetadataSchema,
  PathParametersMapSchema,
  S3LocationSchema,
  TagValueSchema,
} from '../../components/schemas'

export const DatasetsModel = {
  ListDatasetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ minLength: 1, maxLength: 2000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDatasetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDatasetBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    }),
    Format: t.Optional(
      t.UnionEnum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'], {
        description:
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        default: undefined,
      }),
    ),
    FormatOptions: t.Optional(
      t.Object(
        {
          Json: t.Optional(t.Intersect([JsonOptionsSchema, t.Unknown()])),
          Excel: t.Optional(t.Intersect([ExcelOptionsSchema, t.Unknown()])),
          Csv: t.Optional(t.Intersect([CsvOptionsSchema, t.Unknown()])),
        },
        {
          description:
            'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        },
      ),
    ),
    Input: t.Object(
      {
        S3InputDefinition: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
        DataCatalogInputDefinition: t.Optional(
          t.Intersect([DataCatalogInputDefinitionSchema, t.Unknown()]),
        ),
        DatabaseInputDefinition: t.Optional(
          t.Intersect([DatabaseInputDefinitionSchema, t.Unknown()]),
        ),
        Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
      },
      {
        description:
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
      },
    ),
    PathOptions: t.Optional(
      t.Object(
        {
          LastModifiedDateCondition: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
          FilesLimit: t.Optional(t.Intersect([FilesLimitSchema, t.Unknown()])),
          Parameters: t.Optional(t.Intersect([PathParametersMapSchema, t.Unknown()])),
        },
        {
          description:
            'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Metadata tags to apply to this dataset.',
      }),
    ),
  }),
  DescribeDatasetParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DescribeDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  UpdateDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDatasetBody: t.Object({
    Format: t.Optional(
      t.UnionEnum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'], {
        description:
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        default: undefined,
      }),
    ),
    FormatOptions: t.Optional(
      t.Object(
        {
          Json: t.Optional(t.Intersect([JsonOptionsSchema, t.Unknown()])),
          Excel: t.Optional(t.Intersect([ExcelOptionsSchema, t.Unknown()])),
          Csv: t.Optional(t.Intersect([CsvOptionsSchema, t.Unknown()])),
        },
        {
          description:
            'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        },
      ),
    ),
    Input: t.Object(
      {
        S3InputDefinition: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
        DataCatalogInputDefinition: t.Optional(
          t.Intersect([DataCatalogInputDefinitionSchema, t.Unknown()]),
        ),
        DatabaseInputDefinition: t.Optional(
          t.Intersect([DatabaseInputDefinitionSchema, t.Unknown()]),
        ),
        Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
      },
      {
        description:
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
      },
    ),
    PathOptions: t.Optional(
      t.Object(
        {
          LastModifiedDateCondition: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
          FilesLimit: t.Optional(t.Intersect([FilesLimitSchema, t.Unknown()])),
          Parameters: t.Optional(t.Intersect([PathParametersMapSchema, t.Unknown()])),
        },
        {
          description:
            'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        },
      ),
    ),
  }),
  DeleteDatasetParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DeleteDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DatasetsModel = {
  [k in keyof typeof DatasetsModel]: UnwrapSchema<(typeof DatasetsModel)[k]>
}
