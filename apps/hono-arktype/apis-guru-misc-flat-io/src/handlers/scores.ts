import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score',
    sValidator('param', type({ score: 'string' })),
    sValidator('json', ScoreModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score',
    sValidator('param', type({ score: 'string' })),
    sValidator(
      'query',
      type({
        'now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators',
    sValidator('param', type({ score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/collaborators',
    sValidator('param', type({ score: 'string' })),
    sValidator('json', ResourceCollaboratorCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    sValidator('param', type({ score: 'string', collaborator: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    sValidator('param', type({ score: 'string', collaborator: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/comments',
    sValidator('param', type({ score: 'string' })),
    sValidator(
      'query',
      type({
        'sharingKey?': 'string',
        'type?': "'document' | 'inline'",
        'sort?': "'date'",
        'direction?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/comments',
    sValidator('param', type({ score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    sValidator('json', ScoreCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment',
    sValidator('param', type({ score: 'string', comment: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    sValidator('json', ScoreCommentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment',
    sValidator('param', type({ score: 'string', comment: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    sValidator('param', type({ score: 'string', comment: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    sValidator('param', type({ score: 'string', comment: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/fork',
    sValidator('param', type({ score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    sValidator('json', ScoreForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions',
    sValidator('param', type({ score: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/revisions',
    sValidator('param', type({ score: 'string' })),
    sValidator('json', ScoreRevisionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision',
    sValidator('param', type({ score: 'string', revision: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    sValidator(
      'param',
      type({
        score: 'string',
        revision: 'string',
        format:
          "'json' | 'mxl' | 'xml' | 'mp3' | 'wav' | 'midi' | 'thumbnail.png' | 'synchronizationPoints'",
      }),
    ),
    sValidator(
      'query',
      type({
        'sharingKey?': 'string',
        'parts?': 'string',
        'onlyCached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'url?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scores/:score/submissions', sValidator('param', type({ score: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scores/:score/tracks',
    sValidator('param', type({ score: 'string' })),
    sValidator(
      'query',
      type({
        'sharingKey?': 'string',
        'assignment?': 'string',
        'listAutoTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/tracks',
    sValidator('param', type({ score: 'string' })),
    sValidator('json', ScoreTrackCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks/:track',
    sValidator('param', type({ score: 'string', track: 'string' })),
    sValidator('query', type({ 'sharingKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/tracks/:track',
    sValidator('param', type({ score: 'string', track: 'string' })),
    sValidator('json', ScoreTrackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/tracks/:track',
    sValidator('param', type({ score: 'string', track: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scores/:score/untrash', sValidator('param', type({ score: 'string' })), (c) => { throw new Error('Not implemented') })
