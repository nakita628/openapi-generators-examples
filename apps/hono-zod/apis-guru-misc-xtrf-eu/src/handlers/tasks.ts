import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ContactsDTOSchema,
  CustomFieldsDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  StringDTOSchema,
} from '../components'

export const tasksHandler = new Hono()
  .delete(
    '/tasks/:taskId',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator(
      'query',
      z.object({
        removeFilesFromDisc: z.stringbool().exactOptional(),
        removeExternalProjects: z.stringbool().exactOptional(),
        forceJobsRemoval: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/clientTaskPONumber',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/contacts', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/:taskId/contacts',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/customFields',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/customFields',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/dates', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/:taskId/dates',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/files', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/:taskId/files/input',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', FileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/instructions',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/instructions',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/name',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/progress', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/tasks/:taskId/start', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
