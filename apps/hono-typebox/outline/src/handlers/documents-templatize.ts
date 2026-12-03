import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      collectionId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description: 'Identifier for the collection where the template should be created',
          }),
          Type.Null(),
        ]),
      ),
      publish: Type.Boolean({ description: 'Whether the new template should be published' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
