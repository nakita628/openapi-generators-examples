import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EpisodeBaseResponseSchema, EpisodeFullResponseSchema, ErrorSchema } from '../components'

export const episodeHandler = new Hono()
  .get(
    '/episode',
    describeRoute({
      tags: ['Episode'],
      description: 'Retrival of a single episode',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeFullResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episode/search',
    describeRoute({
      tags: ['Episode'],
      description: 'Pagination over episodes',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeBaseResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/episode/search',
    describeRoute({
      tags: ['Episode'],
      description: 'Searching episodes',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeBaseResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        title: z.string().meta({ description: 'Episode title' }).exactOptional(),
        seasonNumberFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal season number' })
          .exactOptional(),
        seasonNumberTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal season number' })
          .exactOptional(),
        episodeNumberFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Minimal episode number in season' })
          .exactOptional(),
        episodeNumberTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximal episode number in season' })
          .exactOptional(),
        productionSerialNumber: z
          .string()
          .meta({ description: 'Production serial number' })
          .exactOptional(),
        featureLength: z
          .stringbool()
          .meta({ description: 'Whether it should be a feature length episode' })
          .exactOptional(),
        stardateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Starting stardate of episode story' })
          .exactOptional(),
        stardateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'Ending stardate of episode story' })
          .exactOptional(),
        yearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Starting year of episode story' })
          .exactOptional(),
        yearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Ending year of episode story' })
          .exactOptional(),
        usAirDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the episode was first aired in the United States' })
          .exactOptional(),
        usAirDateTo: z.iso
          .date()
          .meta({ description: 'Maximal date the episode was first aired in the United States' })
          .exactOptional(),
        finalScriptDateFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the episode script was completed' })
          .exactOptional(),
        finalScriptDateTo: z.iso
          .date()
          .meta({ description: 'Maximal date the episode script was completed' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
