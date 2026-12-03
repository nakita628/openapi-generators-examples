import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerArticles',
    describeRoute({
      operationId: 'RotoballerArticles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ArticleSchema)) } },
          description: '',
        },
      },
      summary: 'RotoBaller Articles',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerArticlesByDate/:date',
    describeRoute({
      operationId: 'RotoballerArticlesByDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ArticleSchema)) } },
          description: '',
        },
      },
      summary: 'RotoBaller Articles by Date',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerArticlesByPlayerID/:playerid',
    describeRoute({
      operationId: 'RotoballerArticlesByPlayer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ArticleSchema)) } },
          description: '',
        },
      },
      summary: 'RotoBaller Articles by Player',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
