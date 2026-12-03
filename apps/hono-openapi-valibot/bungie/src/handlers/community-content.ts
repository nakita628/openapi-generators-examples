import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ForumPostSearchResponseResponse } from '../components'

export const communityContentHandler = new Hono().get(
  '/CommunityContent/Get/:sort/:mediaFilter/:page/',
  describeRoute({
    tags: ['CommunityContent'],
    description: 'Returns community content.',
    operationId: 'CommunityContent.GetCommunityContent',
    responses: { '200': ForumPostSearchResponseResponse },
    deprecated: false,
  }),
  validator(
    'param',
    v.object({
      mediaFilter: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
