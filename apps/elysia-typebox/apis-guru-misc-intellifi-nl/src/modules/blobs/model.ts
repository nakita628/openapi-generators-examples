import { t, type UnwrapSchema } from 'elysia'
import { BlobSchema, ResponseEnvelopeSchema } from '../../components/schemas'

export const BlobsModel = {
  getBlobsQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    id: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_created: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
        readOnly: true,
      }),
    ),
    time_updated: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
        readOnly: true,
      }),
    ),
    hash: t.Optional(t.String()),
    blob_key: t.Optional(t.String()),
    content_type: t.Optional(t.String()),
    filename: t.Optional(t.String()),
    time_last_accessed: t.Optional(t.String()),
  }),
  getBlobsResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(BlobSchema)) }),
  ]),
  getBlobMetadataByIdParams: t.Object({ id: t.String() }),
  deleteBlobParams: t.Object({ id: t.String() }),
  getBlobByIdParams: t.Object({ id: t.String(), filename: t.String() }),
  uploadBlobByIdParams: t.Object({ id: t.String() }),
  uploadBlobByIdBody: t.Form({ file: t.Optional(t.File()) }),
} as const

export type BlobsModel = { [k in keyof typeof BlobsModel]: UnwrapSchema<(typeof BlobsModel)[k]> }
