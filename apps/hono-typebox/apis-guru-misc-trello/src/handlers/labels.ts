import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LabelsSchema, LabelsColorSchema, LabelsNameSchema } from '../components'

export const labelsHandler = new Hono()
  .post(
    '/labels',
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel',
    tbValidator('param', Type.Object({ idLabel: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel',
    tbValidator('param', Type.Object({ idLabel: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:idLabel',
    tbValidator('param', Type.Object({ idLabel: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board',
    tbValidator('param', Type.Object({ idLabel: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board/:field',
    tbValidator('param', Type.Object({ idLabel: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/color',
    tbValidator('param', Type.Object({ idLabel: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelsColorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/name',
    tbValidator('param', Type.Object({ idLabel: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
