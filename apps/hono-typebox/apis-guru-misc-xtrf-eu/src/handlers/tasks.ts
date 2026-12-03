import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        removeFilesFromDisc: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        removeExternalProjects: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        forceJobsRemoval: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/clientTaskPONumber',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/contacts',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/contacts',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/customFields',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/customFields',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/dates',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/dates',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/files',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/files/input',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', FileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/instructions',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/instructions',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/name',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/progress',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/start',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
