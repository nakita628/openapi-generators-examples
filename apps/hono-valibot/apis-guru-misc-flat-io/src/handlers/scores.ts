import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .post('/scores', sValidator('json', ScoreCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scores/:score',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('json', ScoreModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score',
    sValidator('param', v.object({ score: v.string() })),
    sValidator(
      'query',
      v.object({
        now: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/collaborators',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('json', ResourceCollaboratorCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    sValidator('param', v.object({ score: v.string(), collaborator: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    sValidator('param', v.object({ score: v.string(), collaborator: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/comments',
    sValidator('param', v.object({ score: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sharingKey: v.string(),
          type: v.picklist(['document', 'inline']),
          sort: v.literal('date'),
          direction: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/comments',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    sValidator('json', ScoreCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment',
    sValidator('param', v.object({ score: v.string(), comment: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    sValidator('json', ScoreCommentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment',
    sValidator('param', v.object({ score: v.string(), comment: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    sValidator('param', v.object({ score: v.string(), comment: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    sValidator('param', v.object({ score: v.string(), comment: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/fork',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    sValidator('json', ScoreForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/revisions',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('json', ScoreRevisionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision',
    sValidator('param', v.object({ score: v.string(), revision: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    sValidator(
      'param',
      v.object({
        score: v.string(),
        revision: v.string(),
        format: v.picklist([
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
    sValidator(
      'query',
      v.partial(
        v.object({
          sharingKey: v.string(),
          parts: v.string(),
          onlyCached: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          url: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/submissions',
    sValidator('param', v.object({ score: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks',
    sValidator('param', v.object({ score: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sharingKey: v.string(),
          assignment: v.string(),
          listAutoTrack: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/tracks',
    sValidator('param', v.object({ score: v.string() })),
    sValidator('json', ScoreTrackCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks/:track',
    sValidator('param', v.object({ score: v.string(), track: v.string() })),
    sValidator('query', v.partial(v.object({ sharingKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/tracks/:track',
    sValidator('param', v.object({ score: v.string(), track: v.string() })),
    sValidator('json', ScoreTrackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/tracks/:track',
    sValidator('param', v.object({ score: v.string(), track: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scores/:score/untrash', sValidator('param', v.object({ score: v.string() })), (c) => { throw new Error('Not implemented') })
