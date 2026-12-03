import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlobSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  OkPostResponse,
} from '../components'

export const blobsHandler = new Hono()
  .get(
    '/blobs',
    describeRoute({
      operationId: 'getBlobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(BlobSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of blobs',
        },
      },
      summary: 'Get all binary large objects (blob)',
      tags: ['blobs'],
    }),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        hash: z.string().exactOptional(),
        blob_key: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        time_last_accessed: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blobs',
    describeRoute({
      operationId: 'addBlob',
      responses: { '201': OkPostResponse },
      summary: 'Create binary large object (blob) metadata',
      tags: ['blobs'],
    }),
    validator('json', BlobSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blobs/:id',
    describeRoute({
      operationId: 'getBlobMetadataById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlobSchema) } },
          description: 'A JSON object containing the blob',
        },
      },
      summary: 'Get binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blobs/:id',
    describeRoute({
      operationId: 'deleteBlob',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blobs/:id/download/:filename',
    describeRoute({
      operationId: 'getBlobById',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'The stored binary blob',
        },
      },
      summary: 'Download a binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', z.object({ id: z.string(), filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blobs/:id/upload',
    describeRoute({
      operationId: 'uploadBlobById',
      responses: { '200': { description: 'Upload was successful' } },
      summary: 'Create binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
