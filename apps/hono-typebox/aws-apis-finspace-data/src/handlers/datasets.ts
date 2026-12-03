import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringMapValueSchema,
  StringValueLength1to255Schema,
  DataViewDestinationTypeSchema,
  ExportFileFormatSchema,
  S3DestinationFormatOptionsSchema,
} from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:datasetId/changesetsv2',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:datasetId/changesetsv2',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
        changeType: Type.Union(
          [Type.Literal('REPLACE'), Type.Literal('APPEND'), Type.Literal('MODIFY')],
          { description: 'Indicates how the given change will be applied to the dataset.' },
        ),
        sourceParams: Type.Record(Type.String(), StringMapValueSchema, {
          description: 'Source Parameters of a Changeset',
        }),
        formatParams: Type.Record(Type.String(), StringMapValueSchema, {
          description: 'Format Parameters of a Changeset',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/dataviewsv2',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:datasetId/dataviewsv2',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
        autoUpdate: Type.Optional(Type.Boolean({ description: 'Common Boolean data type' })),
        sortColumns: Type.Optional(
          Type.Array(StringValueLength1to255Schema, { description: 'DataView Sort Column List' }),
        ),
        partitionColumns: Type.Optional(
          Type.Array(StringValueLength1to255Schema, {
            description: 'DataView Partition Column List',
          }),
        ),
        asOfTimestamp: Type.Optional(Type.Integer({ description: 'Milliseconds since UTC epoch' })),
        destinationTypeParams: Type.Object(
          {
            destinationType: Type.Optional(
              Type.Intersect([
                DataViewDestinationTypeSchema,
                Type.Any({
                  description:
                    '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                }),
              ]),
            ),
            s3DestinationExportFileFormat: Type.Optional(
              Type.Intersect([
                ExportFileFormatSchema,
                Type.Any({
                  description:
                    '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                }),
              ]),
            ),
            s3DestinationExportFileFormatOptions: Type.Optional(
              Type.Intersect([
                S3DestinationFormatOptionsSchema,
                Type.Any({
                  description:
                    '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                }),
              ]),
            ),
          },
          { description: 'Structure for the Dataview destination type parameters.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
        changesetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID used to identify a Changeset',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    tbValidator(
      'param',
      Type.Object({
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
        changesetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID used to identify a Changeset',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
        sourceParams: Type.Record(Type.String(), StringMapValueSchema, {
          description: 'Source Parameters of a Changeset',
        }),
        formatParams: Type.Record(Type.String(), StringMapValueSchema, {
          description: 'Format Parameters of a Changeset',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/dataviewsv2/:dataviewId',
    tbValidator(
      'param',
      Type.Object({
        dataviewId: Type.String({ minLength: 1, maxLength: 26, description: 'DataView ID' }),
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:datasetId/dataviewsv2/:dataviewId/external-access-details',
    tbValidator(
      'param',
      Type.Object({
        dataviewId: Type.String({ minLength: 1, maxLength: 26, description: 'DataView ID' }),
        datasetId: Type.String({
          minLength: 1,
          maxLength: 26,
          description: 'ID for a given Dataset',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
