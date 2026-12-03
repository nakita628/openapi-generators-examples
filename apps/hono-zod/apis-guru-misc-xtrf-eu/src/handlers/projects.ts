import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommonLanguageCombinationDTOSchema,
  ContactsDTOSchema,
  CustomFieldsDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ProjectDatesDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  TaskCreateDTOSchema,
} from '../components'

export const projectsHandler = new Hono()
  .post('/projects', (c) => { throw new Error('Not implemented') })
  .get(
    '/projects/files/:fileId/download',
    sValidator('param', z.object({ fileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/ids',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('query', z.object({ embed: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/contacts',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/contacts',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/customFields',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/customFields',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/dates',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/dates',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/finance',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/payables',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/receivables',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/instructions',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/instructions',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/languageCombinations',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tasks',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', TaskCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
