import { t, type UnwrapSchema } from 'elysia'
import {
  DataViewDestinationTypeSchema,
  ExportFileFormatSchema,
  S3DestinationFormatOptionsSchema,
  StringMapValueSchema,
  StringValueLength1to255Schema,
} from '../../components/schemas'

export const DatasetsModel = {
  ListChangesetsParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  ListChangesetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListChangesetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChangesetParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  CreateChangesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChangesetBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
    changeType: t.UnionEnum(['REPLACE', 'APPEND', 'MODIFY'], {
      description: 'Indicates how the given change will be applied to the dataset.',
      default: undefined,
    }),
    sourceParams: t.Record(t.String(), StringMapValueSchema, {
      description: 'Source Parameters of a Changeset',
    }),
    formatParams: t.Record(t.String(), StringMapValueSchema, {
      description: 'Format Parameters of a Changeset',
    }),
  }),
  ListDataViewsParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  ListDataViewsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListDataViewsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataViewParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  CreateDataViewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDataViewBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
    autoUpdate: t.Optional(t.Boolean({ description: 'Common Boolean data type' })),
    sortColumns: t.Optional(
      t.Array(StringValueLength1to255Schema, { description: 'DataView Sort Column List' }),
    ),
    partitionColumns: t.Optional(
      t.Array(StringValueLength1to255Schema, { description: 'DataView Partition Column List' }),
    ),
    asOfTimestamp: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Milliseconds since UTC epoch' }),
    ),
    destinationTypeParams: t.Object(
      {
        destinationType: t.Optional(t.Intersect([DataViewDestinationTypeSchema, t.Unknown()])),
        s3DestinationExportFileFormat: t.Optional(
          t.Intersect([ExportFileFormatSchema, t.Unknown()]),
        ),
        s3DestinationExportFileFormatOptions: t.Optional(
          t.Intersect([S3DestinationFormatOptionsSchema, t.Unknown()]),
        ),
      },
      { description: 'Structure for the Dataview destination type parameters.' },
    ),
  }),
  GetChangesetParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
    changesetId: t.String({
      minLength: 1,
      maxLength: 26,
      description: 'ID used to identify a Changeset',
    }),
  }),
  GetChangesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChangesetParams: t.Object({
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
    changesetId: t.String({
      minLength: 1,
      maxLength: 26,
      description: 'ID used to identify a Changeset',
    }),
  }),
  UpdateChangesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChangesetBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
    sourceParams: t.Record(t.String(), StringMapValueSchema, {
      description: 'Source Parameters of a Changeset',
    }),
    formatParams: t.Record(t.String(), StringMapValueSchema, {
      description: 'Format Parameters of a Changeset',
    }),
  }),
  GetDataViewParams: t.Object({
    dataviewId: t.String({ minLength: 1, maxLength: 26, description: 'DataView ID' }),
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  GetDataViewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetExternalDataViewAccessDetailsParams: t.Object({
    dataviewId: t.String({ minLength: 1, maxLength: 26, description: 'DataView ID' }),
    datasetId: t.String({ minLength: 1, maxLength: 26, description: 'ID for a given Dataset' }),
  }),
  GetExternalDataViewAccessDetailsHeaders: t.Object({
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
