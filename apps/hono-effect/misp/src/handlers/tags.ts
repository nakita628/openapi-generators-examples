import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TagIdSchema, TagNoIdSchema } from '../components'

export const tagsHandler = new Hono()
  .get('/tags', (c) => { throw new Error('Not implemented') })
  .get(
    '/tags/view/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tags/add', sValidator('json', Schema.toStandardSchemaV1(TagNoIdSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/tags/delete/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/edit/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TagNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/search/:tagSearchTerm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tagSearchTerm: Schema.String.annotate({ jsonSchemaExamples: ['%tlp%'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
