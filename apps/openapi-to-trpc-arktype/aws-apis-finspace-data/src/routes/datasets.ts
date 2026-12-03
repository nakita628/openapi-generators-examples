import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateChangesetResponseSchema,
  CreateDataViewResponseSchema,
  DataViewDestinationTypeSchema,
  ExportFileFormatSchema,
  GetChangesetResponseSchema,
  GetDataViewResponseSchema,
  GetExternalDataViewAccessDetailsResponseSchema,
  ListChangesetsResponseSchema,
  ListDataViewsResponseSchema,
  S3DestinationFormatOptionsSchema,
  StringMapValueSchema,
  StringValueLength1to255Schema,
  UpdateChangesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListChangesetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        'clientToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Idempotence Token for API operations'),
        changeType: type("'REPLACE' | 'APPEND' | 'MODIFY'").describe(
          'Indicates how the given change will be applied to the dataset.',
        ),
        sourceParams: type({ '[string]': StringMapValueSchema }).describe(
          'Source Parameters of a Changeset',
        ),
        formatParams: type({ '[string]': StringMapValueSchema }).describe(
          'Format Parameters of a Changeset',
        ),
      }),
    )
    .output(CreateChangesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListDataViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        'clientToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Idempotence Token for API operations'),
        'autoUpdate?': type('boolean').describe('Common Boolean data type'),
        'sortColumns?': type(StringValueLength1to255Schema)
          .array()
          .describe('DataView Sort Column List'),
        'partitionColumns?': type(StringValueLength1to255Schema)
          .array()
          .describe('DataView Partition Column List'),
        'asOfTimestamp?': type('number.integer').describe('Milliseconds since UTC epoch'),
        destinationTypeParams: type({
          'destinationType?': type(DataViewDestinationTypeSchema).and(
            type('unknown').describe(
              '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
            ),
          ),
          's3DestinationExportFileFormat?': type(ExportFileFormatSchema).and(
            type('unknown').describe(
              '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
            ),
          ),
          's3DestinationExportFileFormatOptions?': type(S3DestinationFormatOptionsSchema).and(
            type('unknown').describe(
              '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
            ),
          ),
        }).describe('Structure for the Dataview destination type parameters.'),
      }),
    )
    .output(CreateDataViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        changesetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID used to identify a Changeset'),
      }),
    )
    .output(GetChangesetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      type({
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
        changesetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID used to identify a Changeset'),
        'clientToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Idempotence Token for API operations'),
        sourceParams: type({ '[string]': StringMapValueSchema }).describe(
          'Source Parameters of a Changeset',
        ),
        formatParams: type({ '[string]': StringMapValueSchema }).describe(
          'Format Parameters of a Changeset',
        ),
      }),
    )
    .output(UpdateChangesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2DataviewId: t.procedure
    .input(
      type({
        dataviewId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('DataView ID'),
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
      }),
    )
    .output(GetDataViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails: t.procedure
    .input(
      type({
        dataviewId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('DataView ID'),
        datasetId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
          .describe('ID for a given Dataset'),
      }),
    )
    .output(GetExternalDataViewAccessDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
