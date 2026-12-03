import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelsSchema, LabelsColorSchema, LabelsNameSchema } from '../components'

export const labelsHandler = new Hono()
  .post(
    '/labels',
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel',
    sValidator('param', type({ idLabel: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel',
    sValidator('param', type({ idLabel: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:idLabel',
    sValidator('param', type({ idLabel: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board',
    sValidator('param', type({ idLabel: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board/:field',
    sValidator('param', type({ idLabel: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/color',
    sValidator('param', type({ idLabel: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelsColorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/name',
    sValidator('param', type({ idLabel: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
