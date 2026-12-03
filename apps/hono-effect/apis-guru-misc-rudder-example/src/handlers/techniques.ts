import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TechniquesSchema } from '../components'

export const techniquesHandler = new Hono()
  .get('/techniques', (c) => { throw new Error('Not implemented') })
  .put('/techniques', sValidator('json', Schema.toStandardSchemaV1(TechniquesSchema)), (c) => { throw new Error('Not implemented') })
  .get('/techniques/categories', (c) => { throw new Error('Not implemented') })
  .post('/techniques/reload', (c) => { throw new Error('Not implemented') })
  .get('/techniques/versions', (c) => { throw new Error('Not implemented') })
  .get(
    '/techniques/:techniqueId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/directives',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TechniquesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          techniqueId: Schema.String.annotate({
            description: 'Technique ID',
            jsonSchemaExamples: ['userManagement'],
          }),
          techniqueVersion: Schema.String.annotate({
            description: 'Technique version',
            jsonSchemaExamples: ['6.0'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
