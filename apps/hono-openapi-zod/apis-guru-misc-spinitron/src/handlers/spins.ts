import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  BaseIndexResponseSchema,
                  z.object({ items: z.array(SpinSchema).exactOptional() }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  BaseIndexResponseSchema,
                  z.object({ items: z.array(SpinSchema).exactOptional() }),
                ),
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
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        playlist_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(ValidationErrorSchema)) },
            'application/xml': { schema: resolver(z.array(ValidationErrorSchema)) },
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
      z.object({
        artist: z.string(),
        composer: z.string().exactOptional(),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        genre: z.string().exactOptional(),
        isrc: z.string().exactOptional(),
        label: z.string().exactOptional(),
        live: z
          .stringbool()
          .meta({
            description:
              'Only when automation params are configured with the "Pass through" mode.\nEnables "live assist" mode. Default mode is "full automation".\n',
          })
          .exactOptional(),
        release: z.string().exactOptional(),
        song: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
