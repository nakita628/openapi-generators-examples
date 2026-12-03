import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        entityType: ScaEntityTypeSchema,
        entityId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        pageNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaAssociations',
    sValidator(
      'header',
      v.object({
        'www-authenticate': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20000)),
      }),
    ),
    sValidator('json', RemoveAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaAssociations',
    sValidator(
      'header',
      v.object({
        'www-authenticate': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20000)),
      }),
    ),
    sValidator('json', ApproveAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
