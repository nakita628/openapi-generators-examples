import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CompanyBaseResponseSchema, CompanyFullResponseSchema, ErrorSchema } from '../components'

export const companyHandler = new Hono()
  .get(
    '/company',
    describeRoute({
      tags: ['Company'],
      description: 'Retrival of a single company',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CompanyFullResponseSchema) } },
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
    '/company/search',
    describeRoute({
      tags: ['Company'],
      description: 'Pagination over companies',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CompanyBaseResponseSchema) } },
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
    '/company/search',
    describeRoute({
      tags: ['Company'],
      description: 'Searching companies',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CompanyBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Company name' }).exactOptional(),
        broadcaster: z
          .stringbool()
          .meta({ description: 'Whether it should be a broadcaster' })
          .exactOptional(),
        collectibleCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a collectible company' })
          .exactOptional(),
        conglomerate: z
          .stringbool()
          .meta({ description: 'Whether it should be a conglomerate' })
          .exactOptional(),
        digitalVisualEffectsCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a digital visual effects company' })
          .exactOptional(),
        distributor: z
          .stringbool()
          .meta({ description: 'Whether it should be a distributor' })
          .exactOptional(),
        gameCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a game company' })
          .exactOptional(),
        filmEquipmentCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a film equipment company' })
          .exactOptional(),
        makeUpEffectsStudio: z
          .stringbool()
          .meta({ description: 'Whether it should be a make-up effects studio' })
          .exactOptional(),
        mattePaintingCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a matte painting company' })
          .exactOptional(),
        modelAndMiniatureEffectsCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a model and miniature effects company' })
          .exactOptional(),
        postProductionCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a post-production company' })
          .exactOptional(),
        productionCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a production company' })
          .exactOptional(),
        propCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a prop company' })
          .exactOptional(),
        recordLabel: z
          .stringbool()
          .meta({ description: 'Whether it should be a record label' })
          .exactOptional(),
        specialEffectsCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a special effects company' })
          .exactOptional(),
        tvAndFilmProductionCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a TV and film production company' })
          .exactOptional(),
        videoGameCompany: z
          .stringbool()
          .meta({ description: 'Whether it should be a video game company' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
