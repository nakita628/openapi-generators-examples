import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const materialHandler = new Hono()
  .get(
    '/material',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/material/search',
    sValidator(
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
    '/material/search',
    sValidator(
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
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Material name' }).exactOptional(),
        chemicalCompound: z
          .stringbool()
          .meta({ description: 'Whether it should be a chemical compound' })
          .exactOptional(),
        biochemicalCompound: z
          .stringbool()
          .meta({ description: 'Whether it should be a biochemical compound' })
          .exactOptional(),
        drug: z.stringbool().meta({ description: 'Whether it should be a drug' }).exactOptional(),
        poisonousSubstance: z
          .stringbool()
          .meta({ description: 'Whether it should be a poisonous substance' })
          .exactOptional(),
        explosive: z
          .stringbool()
          .meta({ description: 'Whether it should be an explosive' })
          .exactOptional(),
        gemstone: z
          .stringbool()
          .meta({ description: 'Whether it should be a gemstone' })
          .exactOptional(),
        alloyOrComposite: z
          .stringbool()
          .meta({ description: 'Whether it should be an alloy or a composite' })
          .exactOptional(),
        fuel: z.stringbool().meta({ description: 'Whether it should be a fuel' }).exactOptional(),
        mineral: z
          .stringbool()
          .meta({ description: 'Whether it should be a mineral' })
          .exactOptional(),
        preciousMaterial: z
          .stringbool()
          .meta({ description: 'Whether it should be a precious material' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
