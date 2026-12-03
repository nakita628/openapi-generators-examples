import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SelectedAreasSchema,
  _400Response,
  _402Response,
  _403Response,
  _429Response,
  _500Response,
  _502Response,
  _504Response,
} from '../components'

export const selectedMultipleHandler = new Hono().get(
  '/selected-multiple',
  describeRoute({
    description: 'Always returns JSON',
    operationId: 'getSelectedMultiple',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: ["<a href='/test'>some link</a>", 'Hello'],
            schema: resolver(SelectedAreasSchema),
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
    summary: 'HTML of multiple page areas by URL and CSS selectors',
    tags: ['Selected HTML'],
  }),
  validator(
    'query',
    v.object({
      selectors: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
