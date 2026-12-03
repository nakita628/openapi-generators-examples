import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PartialSkinInfoSchema, SkinInfoSchema, DelayInfoResponse } from '../components'

export const getHandler = new Hono()
  .get(
    '/get/delay',
    describeRoute({
      responses: { '200': DelayInfoResponse },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['get'],
    }),
    validator('header', z.object({ 'user-agent': z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'user-agent': z.string() })),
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
                z.object({
                  filter: z.string().exactOptional(),
                  page: z.object({
                    amount: z.int().exactOptional(),
                    index: z.int().exactOptional(),
                    total: z.int().exactOptional(),
                  }),
                  skins: z.array(PartialSkinInfoSchema),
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
      z.object({
        page: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'user-agent': z.string() })),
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
    validator('param', z.object({ uuid: z.uuid() })),
    validator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
