import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ResourceCollaboratorCreationSchema,
  ScoreCommentCreationSchema,
  ScoreCommentUpdateSchema,
  ScoreCreationSchema,
  ScoreForkSchema,
  ScoreModificationSchema,
  ScoreRevisionCreationSchema,
  ScoreTrackCreationSchema,
  ScoreTrackUpdateSchema,
} from '../components'

export const scoresHandler = new Hono()
  .post('/scores', sValidator('json', Schema.toStandardSchemaV1(ScoreCreationSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/scores/:score',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScoreModificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          now: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/collaborators',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ResourceCollaboratorCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ score: Schema.String, collaborator: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ score: Schema.String, collaborator: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/comments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingKey: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['document', 'inline'])),
          sort: Schema.optionalKey(Schema.Literal('date')),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/comments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScoreCommentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScoreCommentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/fork',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScoreForkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/revisions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScoreRevisionCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, revision: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          revision: Schema.String,
          format: Schema.Literals([
            'json',
            'mxl',
            'xml',
            'mp3',
            'wav',
            'midi',
            'thumbnail.png',
            'synchronizationPoints',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingKey: Schema.optionalKey(Schema.String),
          parts: Schema.optionalKey(Schema.String),
          onlyCached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/submissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingKey: Schema.optionalKey(Schema.String),
          assignment: Schema.optionalKey(Schema.String),
          listAutoTrack: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/tracks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScoreTrackCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks/:track',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/tracks/:track',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScoreTrackUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/tracks/:track',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/untrash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
