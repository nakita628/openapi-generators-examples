import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IPAssignmentUpdateInputSchema,
  FindIPAvailabilitiesCidrParameterSchema,
} from '../components'

export const ipsHandler = new Hono()
  .get(
    '/ips/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ips/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ips/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', IPAssignmentUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ips/:id/available',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ cidr: FindIPAvailabilitiesCidrParameterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/:id/customdata', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
