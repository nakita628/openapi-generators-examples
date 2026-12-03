import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsHandler = new Hono()
  .get(
    '/comments/:comment_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:comment_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: { content: 'changed comment content' },
                id: '{comment_id}',
                type: 'comments',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:comment_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ comment_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
