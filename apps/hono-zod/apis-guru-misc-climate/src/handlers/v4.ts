import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BoundariesQuerySchema,
  BoundaryUploadSchema,
  ExportSchema,
  UploadSchema,
  UploadStatusQuerySchema,
} from '../components'

export const v4Handler = new Hono()
  .post('/v4/boundaries', sValidator('json', BoundaryUploadSchema), (c) => { throw new Error('Not implemented') })
  .post('/v4/boundaries/query', sValidator('json', BoundariesQuerySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/boundaries/:boundaryId',
    sValidator('param', z.object({ boundaryId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v4/exports', sValidator('json', ExportSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/exports/:exportId/contents',
    sValidator('param', z.object({ exportId: z.uuid() })),
    sValidator('header', z.object({ accept: z.string(), range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/exports/:exportId/status',
    sValidator('param', z.object({ exportId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/farmOrganizations/:farmOrganizationType/:farmOrganizationId',
    sValidator(
      'param',
      z.object({ farmOrganizationType: z.literal('farm'), farmOrganizationId: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields',
    sValidator('query', z.object({ fieldName: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields/all',
    sValidator('query', z.object({ fieldName: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v4/fields/:fieldId', sValidator('param', z.object({ fieldId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v4/layers/asApplied',
    sValidator(
      'query',
      z.object({
        resourceOwnerId: z.uuid().exactOptional(),
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string(),
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asApplied/:activityId/contents',
    sValidator('param', z.object({ activityId: z.uuid() })),
    sValidator('header', z.object({ accept: z.string(), range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested',
    sValidator(
      'query',
      z.object({
        resourceOwnerId: z.uuid().exactOptional(),
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string(),
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested/:activityId/contents',
    sValidator('param', z.object({ activityId: z.uuid() })),
    sValidator('header', z.object({ accept: z.string(), range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted',
    sValidator(
      'query',
      z.object({
        resourceOwnerId: z.uuid().exactOptional(),
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string(),
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted/:activityId/contents',
    sValidator('param', z.object({ activityId: z.uuid() })),
    sValidator('header', z.object({ accept: z.string(), range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations',
    sValidator(
      'query',
      z.object({
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId',
    sValidator('param', z.object({ scoutingObservationId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments',
    sValidator('param', z.object({ scoutingObservationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        'x-next-token': z.string().exactOptional(),
        'x-limit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments/:attachmentId/contents',
    sValidator('param', z.object({ scoutingObservationId: z.uuid(), attachmentId: z.uuid() })),
    sValidator('header', z.object({ accept: z.string(), range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/operations/all',
    sValidator('query', z.object({ resourceOwnerId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/resourceOwners/:resourceOwnerId',
    sValidator('param', z.object({ resourceOwnerId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads',
    sValidator('header', z.object({ 'x-recipient-email': z.string().exactOptional() })),
    sValidator('json', UploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v4/uploads/status/query', sValidator('json', UploadStatusQuerySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v4/uploads/:uploadId',
    sValidator('param', z.object({ uploadId: z.uuid() })),
    sValidator('header', z.object({ 'content-range': z.string(), 'content-type': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/uploads/:uploadId/status',
    sValidator('param', z.object({ uploadId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
