import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  HouseSchema,
  LaidPaperTypeSchema,
  ParliamentaryProcessSchema,
  StatutoryInstrumentTypeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/BusinessItem/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ LaidPaper: LaidPaperTypeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/LayingBody', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/Procedure', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/Procedure/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument',
    sValidator(
      'query',
      z.object({
        Name: z.string().exactOptional(),
        RecommendedForProcedureChange: z.stringbool().exactOptional(),
        DepartmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .exactOptional(),
        LayingBodyId: z
          .string()
          .regex(/^[a-zA-Z0-9]{8}$/)
          .exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id/BusinessItems',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument',
    sValidator(
      'query',
      z.object({
        Name: z.string().exactOptional(),
        StatutoryInstrumentType: StatutoryInstrumentTypeSchema.exactOptional(),
        ScheduledDebate: z.stringbool().exactOptional(),
        MotionToStop: z.stringbool().exactOptional(),
        ConcernsRaisedByCommittee: z.stringbool().exactOptional(),
        ParliamentaryProcessConcluded: ParliamentaryProcessSchema.exactOptional(),
        DepartmentId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .exactOptional(),
        LayingBodyId: z
          .string()
          .regex(/^[a-zA-Z0-9]{8}$/)
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument/:id/BusinessItems',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
