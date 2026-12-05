import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const associationsHandler = new Hono()
  .get(
    '/Associations/:ObjectId',
    sValidator(
      'param',
      v.object({
        ObjectId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pagesize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100, examples: [50] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, examples: [2] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc']),
            'CreatedDateUtc',
          ),
          v.metadata({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] }),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['ASC', 'DESC']),
            v.metadata({
              examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'],
            }),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Associations/Count',
    sValidator(
      'query',
      v.object({
        ObjectIds: v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: {
              type: 'string',
              format: 'uuid',
              examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'],
            },
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] }),
            ),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
