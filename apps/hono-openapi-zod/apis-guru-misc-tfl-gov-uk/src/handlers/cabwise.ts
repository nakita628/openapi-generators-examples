import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SystemObjectSchema } from '../components'

export const cabwiseHandler = new Hono().get(
  '/Cabwise/search',
  describeRoute({
    deprecated: false,
    operationId: 'Cabwise_Get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(SystemObjectSchema) },
          'application/xml': { schema: resolver(SystemObjectSchema) },
          'text/json': { schema: resolver(SystemObjectSchema) },
          'text/xml': { schema: resolver(SystemObjectSchema) },
        },
        description: 'OK',
      },
    },
    summary: 'Gets taxis and minicabs contact information',
    tags: ['Cabwise'],
  }),
  validator(
    'query',
    z.object({
      lat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      lon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      optype: z.string().exactOptional(),
      wc: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      legacyFormat: z.stringbool().exactOptional(),
      forceXml: z.stringbool().exactOptional(),
      twentyFourSevenOnly: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
