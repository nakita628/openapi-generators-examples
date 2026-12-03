import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400Response,
  _402Response,
  _403Response,
  _429Response,
  _500Response,
  _502Response,
  _504Response,
} from '../components'

export const selectedHandler = new Hono().get(
  '/selected',
  describeRoute({
    description: 'Returns just HTML on success, JSON on error',
    operationId: 'getSelected',
    responses: {
      '200': {
        content: {
          'text/html': {
            example: '<a href="https://www.iana.org/domains/example">More information...</a>',
            schema: resolver(z.string()),
          },
        },
        description: 'Success',
      },
      '400': _400Response,
      '402': _402Response,
      '403': _403Response,
      '429': _429Response,
      '500': _500Response,
      '502': _502Response,
      '504': _504Response,
    },
    summary: 'HTML of a selected page area by URL and CSS selector',
    tags: ['Selected HTML'],
  }),
  validator(
    'query',
    z.object({
      selector: z.string().exactOptional(),
      url: z.string(),
      headers: z.record(z.string(), z.string()).exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30000),
        )
        .default(10000)
        .exactOptional(),
      js: z.stringbool().default(true).exactOptional(),
      js_timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20000),
        )
        .default(2000)
        .exactOptional(),
      proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
      country: z
        .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
        .default('us')
        .exactOptional(),
      device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
      error_on_404: z.stringbool().default(false).exactOptional(),
      error_on_redirect: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
