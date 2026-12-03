import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          removeFilesFromDisc: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          removeExternalProjects: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          forceJobsRemoval: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/clientTaskPONumber',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/contacts', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/:taskId/contacts',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/customFields',
    sValidator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/customFields',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/dates', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/:taskId/dates',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/files', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/tasks/:taskId/files/input',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', FileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/instructions',
    sValidator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/instructions',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/name',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId/progress', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/tasks/:taskId/start', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
