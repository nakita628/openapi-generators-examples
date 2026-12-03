import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TechniquesSchema } from '../components'

export const techniquesHandler = new Hono()
  .get('/techniques', (c) => { throw new Error('Not implemented') })
  .put('/techniques', sValidator('json', TechniquesSchema), (c) => { throw new Error('Not implemented') })
  .get('/techniques/categories', (c) => { throw new Error('Not implemented') })
  .post('/techniques/reload', (c) => { throw new Error('Not implemented') })
  .get('/techniques/versions', (c) => { throw new Error('Not implemented') })
  .get(
    '/techniques/:techniqueId',
    sValidator('param', type({ techniqueId: type('string').describe('Technique ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/directives',
    sValidator('param', type({ techniqueId: type('string').describe('Technique ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    ),
    sValidator('json', TechniquesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    sValidator(
      'param',
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    sValidator(
      'param',
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    sValidator(
      'param',
      type({
        techniqueId: type('string').describe('Technique ID'),
        techniqueVersion: type('string').describe('Technique version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
