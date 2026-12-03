import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CategoryInfoSchema, CategorySubscriptionInfoSchema } from '../components'

export const categoriesHandler = new Hono()
  .get('/categories/images', (c) => { throw new Error('Not implemented') })
  .get(
    '/categories/:teamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CategoryInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/metrics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:teamId/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CategoryInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:teamId/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
