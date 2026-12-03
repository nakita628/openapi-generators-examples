import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BaseIndexResponseSchema,
  ErrorSchema,
  SpinSchema,
  ValidationErrorSchema,
} from '../components'

export const spinsHandler = new Hono()
  .get(
    '/spins',
    describeRoute({
      description:
        'Get Spins optionally filtered by a datetime range. Only past Spins will be returned.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  BaseIndexResponseSchema,
                  v.partial(v.object({ items: v.array(SpinSchema) })),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  BaseIndexResponseSchema,
                  v.partial(v.object({ items: v.array(SpinSchema) })),
                ]),
              ),
            },
          },
          description: 'The spins',
        },
      },
      summary: 'Returns spins optionally filtered by {start} and/or {end} datetimes',
      tags: ['Spin'],
    }),
    validator(
      'query',
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        playlist_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        show_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spins',
    describeRoute({
      description: 'An endpoint for automation systems to log spins into the spin table.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(SpinSchema) },
            'application/xml': { schema: resolver(SpinSchema) },
          },
          description: 'The new created Spin.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(v.array(ValidationErrorSchema)) },
            'application/xml': { schema: resolver(v.array(ValidationErrorSchema)) },
          },
          description: 'Validation failed.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Failed to create the object for unknown reason.',
        },
      },
      summary: 'Log a Spin',
      tags: ['Spin'],
    }),
    validator(
      'form',
      v.object({
        artist: v.string(),
        composer: v.optional(v.string()),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        genre: v.optional(v.string()),
        isrc: v.optional(v.string()),
        label: v.optional(v.string()),
        live: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Only when automation params are configured with the "Pass through" mode.\nEnables "live assist" mode. Default mode is "full automation".\n',
            ),
          ),
        ),
        release: v.optional(v.string()),
        song: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spins/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SpinSchema) },
            'application/xml': { schema: resolver(SpinSchema) },
          },
          description: 'The spin',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Spin not found',
        },
      },
      summary: 'Get a Spin by id',
      tags: ['Spin'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
