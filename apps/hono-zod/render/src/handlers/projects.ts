import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectPOSTInputSchema, ProjectPATCHInputSchema } from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/projects', sValidator('json', ProjectPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/projects/:projectId', sValidator('param', z.object({ projectId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ProjectPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
