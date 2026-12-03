import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    ),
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
          nextToken: v.string(),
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
    '/datasets/:datasetId/changesetsv2',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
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
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        changeType: v.pipe(
          v.picklist(['REPLACE', 'APPEND', 'MODIFY']),
          v.description('Indicates how the given change will be applied to the dataset.'),
        ),
        sourceParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Source Parameters of a Changeset'),
        ),
        formatParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Format Parameters of a Changeset'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/dataviewsv2',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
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
    '/datasets/:datasetId/dataviewsv2',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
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
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        autoUpdate: v.optional(v.pipe(v.boolean(), v.description('Common Boolean data type'))),
        sortColumns: v.optional(
          v.pipe(
            v.array(StringValueLength1to255Schema),
            v.description('DataView Sort Column List'),
          ),
        ),
        partitionColumns: v.optional(
          v.pipe(
            v.array(StringValueLength1to255Schema),
            v.description('DataView Partition Column List'),
          ),
        ),
        asOfTimestamp: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Milliseconds since UTC epoch')),
        ),
        destinationTypeParams: v.pipe(
          v.partial(
            v.object({
              destinationType: v.intersect([
                DataViewDestinationTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                  ),
                ),
              ]),
              s3DestinationExportFileFormat: v.intersect([
                ExportFileFormatSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                  ),
                ),
              ]),
              s3DestinationExportFileFormatOptions: v.intersect([
                S3DestinationFormatOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Structure for the Dataview destination type parameters.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        changesetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID used to identify a Changeset'),
        ),
      }),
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
    '/datasets/:datasetId/changesetsv2/:changesetId',
    sValidator(
      'param',
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        changesetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID used to identify a Changeset'),
        ),
      }),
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
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        sourceParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Source Parameters of a Changeset'),
        ),
        formatParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Format Parameters of a Changeset'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:datasetId/dataviewsv2/:dataviewId',
    sValidator(
      'param',
      v.object({
        dataviewId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('DataView ID'),
        ),
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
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
    '/datasets/:datasetId/dataviewsv2/:dataviewId/external-access-details',
    sValidator(
      'param',
      v.object({
        dataviewId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('DataView ID'),
        ),
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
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
