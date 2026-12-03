import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JurisdictionClassificationSchema, JurisdictionIncludeSchema } from '../components'

export const jurisdictionsHandler = new Hono()
  .get(
    '/jurisdictions',
    sValidator(
      'query',
      v.object({
        classification: v.optional(
          v.pipe(
            JurisdictionClassificationSchema,
            v.description('Filter returned jurisdictions by type.'),
          ),
        ),
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(JurisdictionIncludeSchema),
            ),
            [],
          ),
          v.description('Additional information to include in response.'),
        ),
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
            '52',
          ),
          v.metadata({ default: 52 }),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jurisdictions/:jurisdiction_id',
    sValidator('param', v.object({ jurisdiction_id: v.string() })),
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
              v.array(JurisdictionIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Jurisdiction response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
