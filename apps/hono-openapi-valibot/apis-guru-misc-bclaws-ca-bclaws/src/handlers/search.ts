import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const searchHandler = new Hono().get(
  '/search/:aspectId/fullsearch',
  describeRoute({
    responses: {
      '200': { description: 'List of metadata available for the specified aspect and search term' },
    },
    summary:
      'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
    tags: ['search'],
  }),
  validator(
    'param',
    v.object({
      aspectId: v.optional(
        v.picklist([
          'complete',
          'corpreg',
          'bcgaz1',
          'bcgaz2',
          'oic',
          'psl',
          'ecb',
          'hscr',
          'arch_oic',
        ]),
        'complete',
      ),
    }),
  ),
  validator(
    'query',
    v.object({
      q: v.optional(v.string(), 'water'),
      s: v.optional(v.string(), '0'),
      e: v.pipe(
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
      nFrag: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '5',
        ),
        v.metadata({ default: 5 }),
      ),
      lFrag: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
