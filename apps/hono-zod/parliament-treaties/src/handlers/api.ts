import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HouseSchema, ParliamentaryProcessSchema, SeriesMembershipTypeSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    sValidator(
      'param',
      z.object({
        id: z.string().nullable().meta({ description: 'Business item with the ID specified' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/GovernmentOrganisation', (c) => { throw new Error('Not implemented') })
  .get('/api/SeriesMembership', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Treaty',
    sValidator(
      'query',
      z.object({
        SearchText: z
          .string()
          .nullable()
          .meta({ description: 'Treaties which contains the search text specified' })
          .exactOptional(),
        GovernmentOrganisationId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Treaties with the government organisation id specified' }),
          )
          .exactOptional(),
        Series: SeriesMembershipTypeSchema.exactOptional(),
        ParliamentaryProcess: ParliamentaryProcessSchema.exactOptional(),
        DebateScheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which contain a scheduled debate' }),
          )
          .exactOptional(),
        MotionToNotRatify: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which contain a motion to not ratify' }),
          )
          .exactOptional(),
        RecommendedNotRatify: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which are recommended to not ratify' }),
          )
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({ description: 'The number of records to skip from the first, default is 0' })
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({ description: 'The number of records to return, default is 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'Treaty with ID specified' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'Business items belonging to treaty with the ID specified' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
