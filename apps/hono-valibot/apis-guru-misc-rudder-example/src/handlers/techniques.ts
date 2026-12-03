import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/directives',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    sValidator('json', TechniquesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    sValidator(
      'param',
      v.object({
        techniqueId: v.pipe(
          v.string(),
          v.description('Technique ID'),
          v.metadata({ examples: ['userManagement'] }),
        ),
        techniqueVersion: v.pipe(
          v.string(),
          v.description('Technique version'),
          v.metadata({ examples: ['6.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
