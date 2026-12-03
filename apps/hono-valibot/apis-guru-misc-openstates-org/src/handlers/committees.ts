import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  OrgClassificationSchema,
} from '../components'

export const committeesHandler = new Hono()
  .get(
    '/committees',
    sValidator(
      'query',
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        classification: v.optional(CommitteeClassificationSchema),
        parent: v.optional(
          v.pipe(v.string(), v.description('ocd-organization ID of parent committee.')),
        ),
        chamber: v.optional(
          v.pipe(
            OrgClassificationSchema,
            v.description('Chamber of committee, generally upper or lower.'),
          ),
        ),
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommitteeIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Committee response.'),
        ),
        apikey: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committees/:committee_id',
    sValidator('param', v.object({ committee_id: v.string() })),
    sValidator(
      'query',
      v.object({
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommitteeIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Committee response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
