import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SnippetSchema, SnippetCommentSchema } from '../components'

export const snippetsHandler = new Hono()
  .get(
    '/snippets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['owner', 'contributor', 'member'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/snippets', sValidator('json', Schema.toStandardSchemaV1(SnippetSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/snippets/:workspace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['owner', 'contributor', 'member'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SnippetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snippets/:workspace/:encoded_id/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SnippetCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          encoded_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          encoded_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SnippetCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          encoded_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/commits/:revision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/files/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, path: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/watch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/watchers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ encoded_id: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snippets/:workspace/:encoded_id/:node_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:node_id/files/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          node_id: Schema.String,
          path: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/diff',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snippets/:workspace/:encoded_id/:revision/patch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encoded_id: Schema.String,
          revision: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
