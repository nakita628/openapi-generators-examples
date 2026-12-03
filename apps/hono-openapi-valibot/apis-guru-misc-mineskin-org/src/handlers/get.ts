import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PartialSkinInfoSchema, SkinInfoSchema, DelayInfoResponse } from '../components'

export const getHandler = new Hono()
  .get(
    '/get/delay',
    describeRoute({
      responses: { '200': DelayInfoResponse },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['get'],
    }),
    validator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/id/:id',
    describeRoute({
      description: 'Deprecated. Use /get/uuid instead.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SkinInfoSchema) } },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  filter: v.optional(v.string()),
                  page: v.partial(
                    v.object({
                      amount: v.pipe(v.number(), v.integer()),
                      index: v.pipe(v.number(), v.integer()),
                      total: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                  skins: v.array(PartialSkinInfoSchema),
                }),
              ),
            },
          },
          description: 'Skin Info List',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      v.object({
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SkinInfoSchema) } },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
