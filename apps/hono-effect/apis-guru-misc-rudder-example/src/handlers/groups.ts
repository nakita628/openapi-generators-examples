import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  GroupCategorySchema,
  GroupCategoryUpdateSchema,
  GroupNewSchema,
  GroupUpdateSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .put('/groups', sValidator('json', Schema.toStandardSchemaV1(GroupNewSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/categories',
    sValidator('json', Schema.toStandardSchemaV1(GroupCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Group category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Group category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupCategoryUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/categories/:groupCategoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Group category id',
            jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/tree', (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/reload',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
