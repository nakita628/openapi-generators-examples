import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CustomObjectRecordWithOnlyCustomFieldsSchema } from '../components'

export const objectsHandler = new Hono()
  .post(
    '/objects/batch/default/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/definitions/default',
    sValidator('query', z.object({ select: z.literal('type').exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/definitions/default',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/definitions/default/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/definitions/default/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/jobs',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/jobs',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/jobs/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/jobs/:id/errors',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/jobs/:id/files',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
        'content-type': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/migrations',
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/records/default/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/records/default/:object',
    sValidator('param', z.object({ object: z.string() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/records/default/:object/:id',
    sValidator('param', z.object({ object: z.string(), id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/objects/records/default/:object/:id',
    sValidator('param', z.object({ object: z.string(), id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'if-match': z.string().exactOptional(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/records/default/:object/:id',
    sValidator('param', z.object({ object: z.string(), id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/objects/records/default/:object/:id',
    sValidator('param', z.object({ object: z.string(), id: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'zuora-track-id': z.string().max(64).exactOptional(),
        'zuora-entity-ids': z.string().exactOptional(),
        authorization: z.string(),
        'zuora-version': z.iso.date().exactOptional(),
      }),
    ),
    sValidator('json', CustomObjectRecordWithOnlyCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
