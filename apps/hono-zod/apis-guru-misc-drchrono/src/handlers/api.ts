import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/allergies',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/allergies',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/allergies/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/allergies/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/allergies/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/amendments',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/amendments',
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/amendments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/amendments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/amendments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/amendments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_profiles',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointment_profiles',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointment_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointment_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointment_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_templates',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        profile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointment_templates',
    sValidator(
      'query',
      z.object({
        profile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointment_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        profile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointment_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        profile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointment_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        profile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointment_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        profile: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointments',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/appointments',
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/appointments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/appointments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/appointments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/appointments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing_profiles',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_plans',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        plan_type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_plans/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        plan_type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_team_members',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/care_team_members/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/claim_billing_notes',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/claim_billing_notes',
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/claim_billing_notes/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_types',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_types/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_values',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        clinical_note_field: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/clinical_note_field_values',
    sValidator(
      'query',
      z.object({
        clinical_note_field: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_field_values/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        clinical_note_field: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/clinical_note_field_values/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        clinical_note_field: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/clinical_note_field_values/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        clinical_note_field: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        clinical_note_template: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_templates',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_note_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_notes',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/clinical_notes/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comm_logs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comm_logs',
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comm_logs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/comm_logs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/comm_logs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent_forms',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent_forms/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent_forms/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent_forms/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms/:id/apply_to_appointment',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent_forms/:id/unapply_from_appointment',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_appointment_fields',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/custom_appointment_fields',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_appointment_fields/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/custom_appointment_fields/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/custom_appointment_fields/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_demographics',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/custom_demographics',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_demographics/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/custom_demographics/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/custom_demographics/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_insurance_plan_names',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_insurance_plan_names/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_vitals',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/custom_vitals/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doctors',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doctors/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/documents',
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eligibility_checks',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        appointment_date: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        query_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
        query_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eligibility_checks/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        appointment_date: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        query_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
        query_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eobs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/eobs',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/eobs/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fee_schedules',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        code: z.string().meta({ description: '' }).exactOptional(),
        code_type: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        payer_id: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fee_schedules/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        code: z.string().meta({ description: '' }).exactOptional(),
        code_type: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        payer_id: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/implantable_devices',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/implantable_devices/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/insurances',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        payer_type: z.string().meta({ description: '' }),
        term: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/insurances/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        payer_type: z.string().meta({ description: '' }),
        term: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_categories',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_categories/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_vaccines',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        status: z.string().meta({ description: '' }).exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/inventory_vaccines',
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/inventory_vaccines/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_documents',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_documents',
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_documents/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_orders',
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_orders/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_orders/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_orders/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders_summary',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_orders_summary/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_results',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_results',
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_tests',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lab_tests',
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lab_tests/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lab_tests/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lab_tests/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lab_tests/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/line_items',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/line_items',
    sValidator(
      'query',
      z.object({
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/line_items/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/line_items/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/line_items/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/line_items/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/medications',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/medications',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/medications/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/medications/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/medications/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/medications/:id/append_to_pharmacy_note',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messages',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        responsible_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messages',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        responsible_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        responsible_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        responsible_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        responsible_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        responsible_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/offices',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/offices/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/offices/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/offices/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/offices/:id/add_exam_room',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_communications',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_communications',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_communications/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_communications/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_communications/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_flag_types',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_flag_types',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_flag_types/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_flag_types/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_flag_types/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_interventions',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_interventions',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_interventions/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_interventions/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_interventions/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_lab_results',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        ordering_doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_lab_results',
    sValidator(
      'query',
      z.object({
        ordering_doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        ordering_doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        ordering_doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patient_lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        ordering_doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_lab_results/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        ordering_doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_messages',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_messages',
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payment_log',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payment_log/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        office: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payments',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_payments',
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_payments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_physical_exams',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_physical_exams',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_physical_exams/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_physical_exams/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_physical_exams/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_risk_assessments',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_risk_assessments',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_risk_assessments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_risk_assessments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_risk_assessments/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_vaccine_records',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patient_vaccine_records',
    sValidator(
      'query',
      z.object({
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patient_vaccine_records/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patient_vaccine_records/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patient_vaccine_records/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients',
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patients/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patients/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/ccda',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/onpatient_access',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients/:id/onpatient_access',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients/:id/onpatient_access',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients/:id/qrda1',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients_summary',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patients_summary',
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patients_summary/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/patients_summary/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patients_summary/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patients_summary/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prescription_messages',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        parent_message: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prescription_messages/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        parent_message: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/problems',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/problems',
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/problems/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/problems/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/problems/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/procedures',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/procedures/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reminder_profiles',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reminder_profiles',
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reminder_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/reminder_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reminder_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/reminder_profiles/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/sublabs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/sublabs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/sublabs/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/sublabs/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/sublabs/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/sublabs/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_categories',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_categories',
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_categories/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_categories/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_categories/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_notes',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        task: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_notes',
    sValidator(
      'query',
      z.object({
        task: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_notes/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        task: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_notes/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        task: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_notes/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        task: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_statuses',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_statuses',
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_statuses/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_statuses/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_statuses/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator('query', z.object({ since: z.string().meta({ description: '' }).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_templates',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task_templates',
    sValidator(
      'query',
      z.object({
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/task_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/task_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/task_templates/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tasks/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tasks/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        category: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        assignee_group: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        line_item: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        line_item: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        appointment: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user_groups',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user_groups/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: '' }) })),
    sValidator(
      'query',
      z.object({
        doctor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
