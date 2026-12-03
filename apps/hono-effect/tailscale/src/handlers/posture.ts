import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PostureIntegrationSchema } from '../components'

export const postureHandler = new Hono()
  .get(
    '/posture/integrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posture/integrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/posture/integrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostureIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
