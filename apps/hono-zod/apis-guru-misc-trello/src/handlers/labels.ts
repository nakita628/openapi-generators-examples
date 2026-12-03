import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelsSchema, LabelsColorSchema, LabelsNameSchema } from '../components'

export const labelsHandler = new Hono()
  .post(
    '/labels',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel',
    sValidator('param', z.object({ idLabel: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel',
    sValidator('param', z.object({ idLabel: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:idLabel',
    sValidator('param', z.object({ idLabel: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board',
    sValidator('param', z.object({ idLabel: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board/:field',
    sValidator('param', z.object({ idLabel: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/color',
    sValidator('param', z.object({ idLabel: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelsColorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/name',
    sValidator('param', z.object({ idLabel: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
