import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ fileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/ids',
    tbValidator(
      'query',
      Type.Object({
        updatedSince: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('query', Type.Object({ embed: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/contacts',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/contacts',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/customFields',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/customFields',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/dates',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/dates',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/finance',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/payables',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/receivables',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/instructions',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/instructions',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/languageCombinations',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tasks',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', TaskCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
