import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    sValidator(
      'query',
      v.partial(
        v.object({
          countryCode: v.string(),
          direction: v.picklist(['asc', 'desc']),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          idIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          labels: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          orderBy: v.picklist(['id', 'createdAt', 'updatedAt', 'sortOrder']),
          orgId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          providerRegion: v.string(),
          slug: v.string(),
          slugIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    sValidator(
      'query',
      v.partial(
        v.object({
          orgId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
