import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateCampaignDTOSchema,
  UpdateCampaignDTOSchema,
  CreateKnowledgeBaseV2DTOSchema,
  AttachKnowledgeBaseV2FileDTOSchema,
  UpdateKnowledgeBaseV2DTOSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/campaign',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        includeCounters: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/campaign', sValidator('json', CreateCampaignDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/campaign/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ includeCounters: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2/campaign/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/campaign/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateCampaignDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/campaign/:id/contacts',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'contact.pending',
                'contact.dispatched',
                'contact.completed',
                'contact.failed',
                'contact.skipped',
                'contact.predial-failed',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .exactOptional(),
        sortBy: z.enum(['position', 'status']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/phone-number',
    sValidator(
      'query',
      z.object({
        search: z.string().max(100).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/knowledge-base',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/knowledge-base', sValidator('json', CreateKnowledgeBaseV2DTOSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/knowledge-base/:id/file', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/knowledge-base/:id/file',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AttachKnowledgeBaseV2FileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/knowledge-base/:id/file/:fileId',
    sValidator('param', z.object({ id: z.uuid(), fileId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/knowledge-base/:id/file/:fileId/retry',
    sValidator('param', z.object({ id: z.uuid(), fileId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/knowledge-base/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/knowledge-base/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v2/knowledge-base/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateKnowledgeBaseV2DTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
