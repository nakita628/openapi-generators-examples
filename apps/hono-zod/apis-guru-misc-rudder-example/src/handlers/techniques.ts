import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TechniquesSchema } from '../components'

export const techniquesHandler = new Hono()
  .get('/techniques', (c) => { throw new Error('Not implemented') })
  .put('/techniques', sValidator('json', TechniquesSchema), (c) => { throw new Error('Not implemented') })
  .get('/techniques/categories', (c) => { throw new Error('Not implemented') })
  .post('/techniques/reload', (c) => { throw new Error('Not implemented') })
  .get('/techniques/versions', (c) => { throw new Error('Not implemented') })
  .get(
    '/techniques/:techniqueId',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/directives',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    sValidator('json', TechniquesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    sValidator(
      'param',
      z.object({
        techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
        techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
