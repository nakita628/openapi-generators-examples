import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DirectiveSchema, DirectiveNewSchema } from '../components'

export const directivesHandler = new Hono()
  .get('/directives', (c) => { throw new Error('Not implemented') })
  .put('/directives', sValidator('json', Schema.toStandardSchemaV1(DirectiveNewSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/directives/:directiveId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DirectiveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/directives/:directiveId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/directives/:directiveId/check',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directiveId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DirectiveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
