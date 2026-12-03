import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  ResponseEnvelopeSchema,
                  v.partial(v.object({ results: v.array(BlobSchema) })),
                ]),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        hash: v.optional(v.string()),
        blob_key: v.optional(v.string()),
        content_type: v.optional(v.string()),
        filename: v.optional(v.string()),
        time_last_accessed: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blobs/:id/download/:filename',
    describeRoute({
      operationId: 'getBlobById',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(v.file()) } },
          description: 'The stored binary blob',
        },
      },
      summary: 'Download a binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', v.object({ id: v.string(), filename: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
