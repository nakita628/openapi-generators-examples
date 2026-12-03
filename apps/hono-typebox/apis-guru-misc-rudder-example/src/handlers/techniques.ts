import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TechniquesSchema } from '../components'

export const techniquesHandler = new Hono()
  .get('/techniques', (c) => { throw new Error('Not implemented') })
  .put('/techniques', tbValidator('json', TechniquesSchema), (c) => { throw new Error('Not implemented') })
  .get('/techniques/categories', (c) => { throw new Error('Not implemented') })
  .post('/techniques/reload', (c) => { throw new Error('Not implemented') })
  .get('/techniques/versions', (c) => { throw new Error('Not implemented') })
  .get(
    '/techniques/:techniqueId',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/directives',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    tbValidator('json', TechniquesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    tbValidator(
      'param',
      Type.Object({
        techniqueId: Type.String({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: Type.String({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
