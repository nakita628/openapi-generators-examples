import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApproveAssociationRequestSchema,
  RemoveAssociationRequestSchema,
  ScaEntityTypeSchema,
} from '../components'

export const scaAssociationsHandler = new Hono()
  .get(
    '/scaAssociations',
    sValidator(
      'query',
      z.object({
        entityType: ScaEntityTypeSchema,
        entityId: z.string().min(1).max(100),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(10),
        ),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaAssociations',
    sValidator('header', z.object({ 'www-authenticate': z.string().min(1).max(20000) })),
    sValidator('json', RemoveAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaAssociations',
    sValidator('header', z.object({ 'www-authenticate': z.string().min(1).max(20000) })),
    sValidator('json', ApproveAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
