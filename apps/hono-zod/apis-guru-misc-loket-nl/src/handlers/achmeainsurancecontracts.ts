import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const achmeainsurancecontractsHandler = new Hono()
  .get(
    '/achmeainsurancecontracts',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/achmeainsurancecontracts/:achmeaInsuranceContractId/insuredwagecalculationpercentages',
    sValidator('param', z.object({ achmeaInsuranceContractId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
