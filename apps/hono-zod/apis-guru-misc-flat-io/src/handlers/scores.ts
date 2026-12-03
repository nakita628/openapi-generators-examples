import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('json', ScoreModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('query', z.object({ now: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/collaborators',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('json', ResourceCollaboratorCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    sValidator('param', z.object({ score: z.string(), collaborator: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    sValidator('param', z.object({ score: z.string(), collaborator: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/comments',
    sValidator('param', z.object({ score: z.string() })),
    sValidator(
      'query',
      z.object({
        sharingKey: z.string().exactOptional(),
        type: z.enum(['document', 'inline']).exactOptional(),
        sort: z.literal('date').exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/comments',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    sValidator('json', ScoreCommentCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment',
    sValidator('param', z.object({ score: z.string(), comment: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    sValidator('json', ScoreCommentUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment',
    sValidator('param', z.object({ score: z.string(), comment: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    sValidator('param', z.object({ score: z.string(), comment: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    sValidator('param', z.object({ score: z.string(), comment: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/fork',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    sValidator('json', ScoreForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/revisions',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('json', ScoreRevisionCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision',
    sValidator('param', z.object({ score: z.string(), revision: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    sValidator(
      'param',
      z.object({
        score: z.string(),
        revision: z.string(),
        format: z.enum([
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
      z.object({
        sharingKey: z.string().exactOptional(),
        parts: z.string().exactOptional(),
        onlyCached: z.stringbool().exactOptional(),
        url: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/submissions',
    sValidator('param', z.object({ score: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks',
    sValidator('param', z.object({ score: z.string() })),
    sValidator(
      'query',
      z.object({
        sharingKey: z.string().exactOptional(),
        assignment: z.string().exactOptional(),
        listAutoTrack: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/tracks',
    sValidator('param', z.object({ score: z.string() })),
    sValidator('json', ScoreTrackCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks/:track',
    sValidator('param', z.object({ score: z.string(), track: z.string() })),
    sValidator('query', z.object({ sharingKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/tracks/:track',
    sValidator('param', z.object({ score: z.string(), track: z.string() })),
    sValidator('json', ScoreTrackUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/tracks/:track',
    sValidator('param', z.object({ score: z.string(), track: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scores/:score/untrash', sValidator('param', z.object({ score: z.string() })), (c) => { throw new Error('Not implemented') })
