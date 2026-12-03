import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:datasetId/changesetsv2',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        changeType: z
          .enum(['REPLACE', 'APPEND', 'MODIFY'])
          .meta({ description: 'Indicates how the given change will be applied to the dataset.' }),
        sourceParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Source Parameters of a Changeset' }),
        formatParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Format Parameters of a Changeset' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/dataviewsv2',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:datasetId/dataviewsv2',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        autoUpdate: z.boolean().meta({ description: 'Common Boolean data type' }).exactOptional(),
        sortColumns: z
          .array(StringValueLength1to255Schema)
          .meta({ description: 'DataView Sort Column List' })
          .exactOptional(),
        partitionColumns: z
          .array(StringValueLength1to255Schema)
          .meta({ description: 'DataView Partition Column List' })
          .exactOptional(),
        asOfTimestamp: z
          .int()
          .meta({ description: 'Milliseconds since UTC epoch' })
          .exactOptional(),
        destinationTypeParams: z
          .object({
            destinationType: z
              .intersection(
                DataViewDestinationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            s3DestinationExportFileFormat: z
              .intersection(
                ExportFileFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            s3DestinationExportFileFormatOptions: z
              .intersection(
                S3DestinationFormatOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Structure for the Dataview destination type parameters.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        changesetId: z
          .string()
          .min(1)
          .max(26)
          .meta({ description: 'ID used to identify a Changeset' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    sValidator(
      'param',
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        changesetId: z
          .string()
          .min(1)
          .max(26)
          .meta({ description: 'ID used to identify a Changeset' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        sourceParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Source Parameters of a Changeset' }),
        formatParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Format Parameters of a Changeset' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/dataviewsv2/:dataviewId',
    sValidator(
      'param',
      z.object({
        dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:datasetId/dataviewsv2/:dataviewId/external-access-details',
    sValidator(
      'param',
      z.object({
        dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
