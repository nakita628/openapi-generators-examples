import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.string()),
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
    v.object({
      selector: v.optional(v.string()),
      url: v.string(),
      headers: v.optional(v.record(v.string(), v.string())),
      timeout: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 30000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(30000),
          ),
          '10000',
        ),
        v.metadata({ default: 10000 }),
      ),
      js: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      js_timeout: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 20000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(20000),
          ),
          '2000',
        ),
        v.metadata({ default: 2000 }),
      ),
      proxy: v.optional(v.picklist(['datacenter', 'residential']), 'datacenter'),
      country: v.optional(
        v.picklist(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']),
        'us',
      ),
      device: v.optional(v.picklist(['desktop', 'mobile', 'tablet']), 'desktop'),
      error_on_404: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      error_on_redirect: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
