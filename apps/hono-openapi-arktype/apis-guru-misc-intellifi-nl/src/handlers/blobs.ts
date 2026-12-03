import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(ResponseEnvelopeSchema).and(type({ 'results?': type(BlobSchema).array() })),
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': 'string',
        'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'hash?': 'string',
        'blob_key?': 'string',
        'content_type?': 'string',
        'filename?': 'string',
        'time_last_accessed?': 'string',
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blobs/:id/download/:filename',
    describeRoute({
      operationId: 'getBlobById',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(type('File')) } },
          description: 'The stored binary blob',
        },
      },
      summary: 'Download a binary large object (blob)',
      tags: ['blobs'],
    }),
    validator('param', type({ id: 'string', filename: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
