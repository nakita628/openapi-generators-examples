import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/scores', tbValidator('json', ScoreCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scores/:score',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('json', ScoreModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        now: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/collaborators',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('json', ResourceCollaboratorCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    tbValidator('param', Type.Object({ score: Type.String(), collaborator: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    tbValidator('param', Type.Object({ score: Type.String(), collaborator: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/comments',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sharingKey: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('document'), Type.Literal('inline')])),
        sort: Type.Optional(Type.Literal('date')),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/comments',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    tbValidator('json', ScoreCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment',
    tbValidator('param', Type.Object({ score: Type.String(), comment: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    tbValidator('json', ScoreCommentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment',
    tbValidator('param', Type.Object({ score: Type.String(), comment: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    tbValidator('param', Type.Object({ score: Type.String(), comment: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    tbValidator('param', Type.Object({ score: Type.String(), comment: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/fork',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    tbValidator('json', ScoreForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/revisions',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('json', ScoreRevisionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision',
    tbValidator('param', Type.Object({ score: Type.String(), revision: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    tbValidator(
      'param',
      Type.Object({
        score: Type.String(),
        revision: Type.String(),
        format: Type.Union([
          Type.Literal('json'),
          Type.Literal('mxl'),
          Type.Literal('xml'),
          Type.Literal('mp3'),
          Type.Literal('wav'),
          Type.Literal('midi'),
          Type.Literal('thumbnail.png'),
          Type.Literal('synchronizationPoints'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sharingKey: Type.Optional(Type.String()),
        parts: Type.Optional(Type.String()),
        onlyCached: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        url: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/submissions',
    tbValidator('param', Type.Object({ score: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sharingKey: Type.Optional(Type.String()),
        assignment: Type.Optional(Type.String()),
        listAutoTrack: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/tracks',
    tbValidator('param', Type.Object({ score: Type.String() })),
    tbValidator('json', ScoreTrackCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks/:track',
    tbValidator('param', Type.Object({ score: Type.String(), track: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/tracks/:track',
    tbValidator('param', Type.Object({ score: Type.String(), track: Type.String() })),
    tbValidator('json', ScoreTrackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/tracks/:track',
    tbValidator('param', Type.Object({ score: Type.String(), track: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/untrash',
    tbValidator('param', Type.Object({ score: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
