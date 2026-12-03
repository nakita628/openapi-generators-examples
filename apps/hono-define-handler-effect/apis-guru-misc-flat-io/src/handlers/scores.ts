import { Hono } from 'hono'
import {
  postScoresHandler,
  getScoresScoreHandler,
  putScoresScoreHandler,
  deleteScoresScoreHandler,
  getScoresScoreCollaboratorsHandler,
  postScoresScoreCollaboratorsHandler,
  getScoresScoreCollaboratorsCollaboratorHandler,
  deleteScoresScoreCollaboratorsCollaboratorHandler,
  getScoresScoreCommentsHandler,
  postScoresScoreCommentsHandler,
  putScoresScoreCommentsCommentHandler,
  deleteScoresScoreCommentsCommentHandler,
  putScoresScoreCommentsCommentResolvedHandler,
  deleteScoresScoreCommentsCommentResolvedHandler,
  postScoresScoreForkHandler,
  getScoresScoreRevisionsHandler,
  postScoresScoreRevisionsHandler,
  getScoresScoreRevisionsRevisionHandler,
  getScoresScoreRevisionsRevisionFormatHandler,
  getScoresScoreSubmissionsHandler,
  getScoresScoreTracksHandler,
  postScoresScoreTracksHandler,
  getScoresScoreTracksTrackHandler,
  putScoresScoreTracksTrackHandler,
  deleteScoresScoreTracksTrackHandler,
  postScoresScoreUntrashHandler,
} from '../routes'

export const scoresHandler = new Hono()
  .post(
    '/scores',
    postScoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score',
    getScoresScoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scores/:score',
    putScoresScoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scores/:score',
    deleteScoresScoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/collaborators',
    getScoresScoreCollaboratorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scores/:score/collaborators',
    postScoresScoreCollaboratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    getScoresScoreCollaboratorsCollaboratorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    deleteScoresScoreCollaboratorsCollaboratorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/comments',
    getScoresScoreCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scores/:score/comments',
    postScoresScoreCommentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scores/:score/comments/:comment',
    putScoresScoreCommentsCommentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scores/:score/comments/:comment',
    deleteScoresScoreCommentsCommentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    putScoresScoreCommentsCommentResolvedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    deleteScoresScoreCommentsCommentResolvedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scores/:score/fork',
    postScoresScoreForkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/revisions',
    getScoresScoreRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scores/:score/revisions',
    postScoresScoreRevisionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/revisions/:revision',
    getScoresScoreRevisionsRevisionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    getScoresScoreRevisionsRevisionFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/submissions',
    getScoresScoreSubmissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/tracks',
    getScoresScoreTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scores/:score/tracks',
    postScoresScoreTracksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scores/:score/tracks/:track',
    getScoresScoreTracksTrackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scores/:score/tracks/:track',
    putScoresScoreTracksTrackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scores/:score/tracks/:track',
    deleteScoresScoreTracksTrackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scores/:score/untrash',
    postScoresScoreUntrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
