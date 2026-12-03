import { Elysia, t } from 'elysia'
import {
  AssignmentSubmissionSchema,
  AssignmentSubmissionStateSchema,
  ClassRolesSchema,
  FlatErrorResponseSchema,
  GoogleClassroomSubmissionSchema,
  GroupSchema,
  MediaAttachmentSchema,
  MediaScoreSharingModeSchema,
  MicrosoftGraphSubmissionSchema,
  OrganizationRolesSchema,
  ResourceCollaboratorSchema,
  ResourceCollaboratorCreationSchema,
  ResourceRightsSchema,
  ScoreCommentSchema,
  ScoreCommentContextSchema,
  ScoreCommentCreationSchema,
  ScoreCommentUpdateSchema,
  ScoreCommentsCountsSchema,
  ScoreCreationSchema,
  ScoreCreationTypeSchema,
  ScoreDetailsSchema,
  ScoreForkSchema,
  ScoreLicenseSchema,
  ScoreLikesCountsSchema,
  ScoreModificationSchema,
  ScorePlaysCountsSchema,
  ScorePrivacySchema,
  ScoreRevisionSchema,
  ScoreRevisionCreationSchema,
  ScoreRevisionStatisticsSchema,
  ScoreSourceSchema,
  ScoreSummarySchema,
  ScoreTrackSchema,
  ScoreTrackCreationSchema,
  ScoreTrackPointSchema,
  ScoreTrackStateSchema,
  ScoreTrackTypeSchema,
  ScoreTrackUpdateSchema,
  ScoreViewsCountsSchema,
  UserBasicsSchema,
  UserPublicSchema,
  UserPublicSummarySchema,
} from '../../components/schemas'
import { ScoresModel } from './model'

export const scores = new Elysia()
  .model({
    AssignmentSubmission: AssignmentSubmissionSchema,
    AssignmentSubmissionState: AssignmentSubmissionStateSchema,
    ClassRoles: ClassRolesSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    GoogleClassroomSubmission: GoogleClassroomSubmissionSchema,
    Group: GroupSchema,
    MediaAttachment: MediaAttachmentSchema,
    MediaScoreSharingMode: MediaScoreSharingModeSchema,
    MicrosoftGraphSubmission: MicrosoftGraphSubmissionSchema,
    OrganizationRoles: OrganizationRolesSchema,
    ResourceCollaborator: ResourceCollaboratorSchema,
    ResourceCollaboratorCreation: ResourceCollaboratorCreationSchema,
    ResourceRights: ResourceRightsSchema,
    ScoreComment: ScoreCommentSchema,
    ScoreCommentContext: ScoreCommentContextSchema,
    ScoreCommentCreation: ScoreCommentCreationSchema,
    ScoreCommentUpdate: ScoreCommentUpdateSchema,
    ScoreCommentsCounts: ScoreCommentsCountsSchema,
    ScoreCreation: ScoreCreationSchema,
    ScoreCreationType: ScoreCreationTypeSchema,
    ScoreDetails: ScoreDetailsSchema,
    ScoreFork: ScoreForkSchema,
    ScoreLicense: ScoreLicenseSchema,
    ScoreLikesCounts: ScoreLikesCountsSchema,
    ScoreModification: ScoreModificationSchema,
    ScorePlaysCounts: ScorePlaysCountsSchema,
    ScorePrivacy: ScorePrivacySchema,
    ScoreRevision: ScoreRevisionSchema,
    ScoreRevisionCreation: ScoreRevisionCreationSchema,
    ScoreRevisionStatistics: ScoreRevisionStatisticsSchema,
    ScoreSource: ScoreSourceSchema,
    ScoreSummary: ScoreSummarySchema,
    ScoreTrack: ScoreTrackSchema,
    ScoreTrackCreation: ScoreTrackCreationSchema,
    ScoreTrackPoint: ScoreTrackPointSchema,
    ScoreTrackState: ScoreTrackStateSchema,
    ScoreTrackType: ScoreTrackTypeSchema,
    ScoreTrackUpdate: ScoreTrackUpdateSchema,
    ScoreViewsCounts: ScoreViewsCountsSchema,
    UserBasics: UserBasicsSchema,
    UserPublic: UserPublicSchema,
    UserPublicSummary: UserPublicSummarySchema,
  })
  .post('/scores', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScoreCreation',
    response: {
      200: 'ScoreDetails',
      400: 'FlatErrorResponse',
      402: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Create a new score',
      description:
        "Use this API method to **create a new music score in the current User account**. You will need a MusicXML 3 (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI (`audio/midi`), Guitar Pro (GP3, GP4, GP5, GPX, GP), PowerTab, TuxGuitar, or MuseScore file to create the new Flat document.\n\nThis API call will automatically create the first revision of the document, the score can be modified by the using our web application or by uploading a new revision of this file (`POST /v2/scores/{score}/revisions/{revision}`).\n\nThe currently authenticated user will be granted owner of the file and will be able to add other collaborators (users and groups).\n\nIf no `collection` is specified, the API will create the score in the most appropriate collection. This can be the `root` collection or a different collection based on the user's settings or API authentication method.\nIf a `collection` is specified and this one has more public privacy settings than the score (e.g. `public` vs `private` for the score), the privacy settings of the created score will be adjusted to the collection ones.\nYou can check the adjusted privacy settings in the returned score `privacy`, and optionally adjust these settings if needed using `PUT /scores/{score}`.\n",
      operationId: 'createScore',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreParams,
    query: ScoresModel.getScoreQuery,
    response: {
      200: 'ScoreDetails',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: "Get a score's metadata",
      description:
        'Get the details of a score identified by the `score` parameter in the URL.\nThe currently authenticated user must have at least a read access to the document to use this API call.\n',
      operationId: 'getScore',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .put('/scores/:score', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.editScoreParams,
    body: 'ScoreModification',
    response: {
      200: 'ScoreDetails',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: "Edit a score's metadata",
      description:
        'This API method allows you to change the metadata of a score document (e.g. its `title` or `privacy`), all the properties are optional.\n\nTo edit the file itself, create a new revision using the appropriate method (`POST /v2/scores/{score}/revisions/{revision}`).\n\nWhen editing the `title`, `subtitle`, `composer`, `lyricist`, `arranger` or `licenseText`, the metadatas will be instantly be updated, and a real-time action will be pushed to update the document lazily.\nThis pending document modification will be automatically be saved as a new version by either a connected client or our internal versioning service.\n',
      operationId: 'editScore',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .delete('/scores/:score', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.deleteScoreParams,
    query: ScoresModel.deleteScoreQuery,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Delete a score',
      description:
        "This method can be used by the owner/admin (`aclAdmin` rights) of a score as well as regular collaborators.\n\nWhen called by an owner/admin, it will schedule the deletion of the score, its revisions, and complete history.\nThe score won't be accessible anymore after calling this method and the user's quota will directly be updated.\n\nWhen called by a regular collaborator (`aclRead` / `aclWrite`), the score will be unshared (i.e. removed from the account & own collections).\n",
      operationId: 'deleteScore',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score/collaborators', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreCollaboratorsParams,
    query: ScoresModel.getScoreCollaboratorsQuery,
    response: {
      200: ScoresModel.getScoreCollaboratorsResponse200,
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'List the collaborators',
      description:
        'This API call will list the different collaborators of a score and their rights on the document. The returned list will at least contain the owner of the document.\n\nCollaborators can be a single user (the object `user` will be populated) or a group (the object `group` will be populated).\n',
      operationId: 'getScoreCollaborators',
      security: [{ OAuth2: ['scores.readonly', 'scores'] }],
    },
  })
  .post('/scores/:score/collaborators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.addScoreCollaboratorParams,
    body: 'ResourceCollaboratorCreation',
    response: {
      200: 'ResourceCollaborator',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Add a new collaborator',
      description:
        'Share a score with a single user or a group. This API call allows to add, invite and update the collaborators of a resource.\n- To add an existing Flat user to the resource, specify its unique identifier in the `user` property.\n- To invite an external user to the resource, specify its email in the `userEmail` property.\n- To add a Flat group to the resource, specify its unique identifier in the `group` property.\n- To update an existing collaborator, process the same request with different rights.\n',
      operationId: 'addScoreCollaborator',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score/collaborators/:collaborator', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreCollaboratorParams,
    query: ScoresModel.getScoreCollaboratorQuery,
    response: {
      200: 'ResourceCollaborator',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Get a collaborator',
      description: 'Get the information about a collaborator (User or Group).\n',
      operationId: 'getScoreCollaborator',
      security: [{ OAuth2: ['scores.readonly'] }],
    },
  })
  .delete('/scores/:score/collaborators/:collaborator', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.removeScoreCollaboratorParams,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Delete a collaborator',
      description: 'Remove the specified collaborator from the score\n',
      operationId: 'removeScoreCollaborator',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreCommentsParams,
    query: ScoresModel.getScoreCommentsQuery,
    response: {
      200: ScoresModel.getScoreCommentsResponse200,
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'List comments',
      description:
        'This method lists the different comments added on a music score (documents and inline) sorted by their post dates.',
      operationId: 'getScoreComments',
      security: [{ OAuth2: ['scores.readonly', 'scores.social', 'scores'] }],
    },
  })
  .post('/scores/:score/comments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.postScoreCommentParams,
    query: ScoresModel.postScoreCommentQuery,
    body: 'ScoreCommentCreation',
    response: {
      200: 'ScoreComment',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Post a new comment',
      description:
        "Post a document or a contextualized comment on a document.\n\nPlease note that this method includes an anti-spam system for public scores. We don't guarantee that your comments will be accepted and displayed to end-user. Comments are be blocked by returning a `403` HTTP error and hidden from other users when the `spam` property is `true`.\n",
      operationId: 'postScoreComment',
      security: [{ OAuth2: ['scores.social', 'scores'] }],
    },
  })
  .put('/scores/:score/comments/:comment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.updateScoreCommentParams,
    query: ScoresModel.updateScoreCommentQuery,
    body: 'ScoreCommentUpdate',
    response: {
      200: 'ScoreComment',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Update an existing comment',
      operationId: 'updateScoreComment',
      security: [{ OAuth2: ['scores.social', 'scores'] }],
    },
  })
  .delete('/scores/:score/comments/:comment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.deleteScoreCommentParams,
    query: ScoresModel.deleteScoreCommentQuery,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Delete a comment',
      operationId: 'deleteScoreComment',
      security: [{ OAuth2: ['scores.social', 'scores'] }],
    },
  })
  .put('/scores/:score/comments/:comment/resolved', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.markScoreCommentResolvedParams,
    query: ScoresModel.markScoreCommentResolvedQuery,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Mark the comment as resolved',
      operationId: 'markScoreCommentResolved',
      security: [{ OAuth2: ['scores.social', 'scores'] }],
    },
  })
  .delete('/scores/:score/comments/:comment/resolved', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.markScoreCommentUnresolvedParams,
    query: ScoresModel.markScoreCommentUnresolvedQuery,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Mark the comment as unresolved',
      operationId: 'markScoreCommentUnresolved',
      security: [{ OAuth2: ['scores.social', 'scores'] }],
    },
  })
  .post('/scores/:score/fork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.forkScoreParams,
    query: ScoresModel.forkScoreQuery,
    body: 'ScoreFork',
    response: {
      200: 'ScoreDetails',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score', 'Class'],
      summary: 'Fork a score',
      description:
        'This API call will make a copy of the last revision of the specified score and create a new score. The copy of the score will have a privacy set to `private`.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, the inline and contextualized comments will be accessible in the child document.\n',
      operationId: 'forkScore',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreRevisionsParams,
    query: ScoresModel.getScoreRevisionsQuery,
    response: {
      200: ScoresModel.getScoreRevisionsResponse200,
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'List the revisions',
      description:
        'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to list all of them, sorted by last modification.\n\nDepending the plan of the account, this list can be trunked to the few last revisions.\n',
      operationId: 'getScoreRevisions',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .post('/scores/:score/revisions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.createScoreRevisionParams,
    body: 'ScoreRevisionCreation',
    response: {
      200: 'ScoreRevision',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Create a new revision',
      description: 'Update a score by uploading a new revision for this one.\n',
      operationId: 'createScoreRevision',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score/revisions/:revision', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreRevisionParams,
    query: ScoresModel.getScoreRevisionQuery,
    response: {
      200: 'ScoreRevision',
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Get a score revision',
      description:
        'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to get a specific\nrevision metadata.\n',
      operationId: 'getScoreRevision',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .get('/scores/:score/revisions/:revision/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreRevisionDataParams,
    query: ScoresModel.getScoreRevisionDataQuery,
    response: {
      200: ScoresModel.getScoreRevisionDataResponse200,
      402: 'FlatErrorResponse',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Get a score revision data',
      description:
        'Retrieve the file corresponding to a score revision (the following formats are available): Flat JSON/Adagio JSON `json`, MusicXML\n`mxl`/`xml`, MP3 `mp3`, WAV `wav`, MIDI `midi`, a tumbnail of the first page `thumbnail.png` or auto sync points `synchronizationPoints`.\n',
      operationId: 'getScoreRevisionData',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .get('/scores/:score/submissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreSubmissionsParams,
    response: { 200: ScoresModel.getScoreSubmissionsResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Score', 'Class'],
      summary: 'List submissions related to the score',
      description:
        'This API call will list the different assignments submissions where the score is attached. This method can be used by anyone that are part of the organization and have at least read access to the document.\n',
      operationId: 'getScoreSubmissions',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .get('/scores/:score/tracks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.listScoreTracksParams,
    query: ScoresModel.listScoreTracksQuery,
    response: {
      200: ScoresModel.listScoreTracksResponse200,
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'List the audio or video tracks linked to a score',
      operationId: 'listScoreTracks',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .post('/scores/:score/tracks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.addScoreTrackParams,
    body: 'ScoreTrackCreation',
    response: {
      200: 'ScoreTrack',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Add a new video or audio track to the score',
      description:
        'Use this method to add new track to the score. This track can then be played on flat.io or in an embedded score.\nThis API method support medias hosted on SoundCloud, YouTube and Vimeo.\n',
      operationId: 'addScoreTrack',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .get('/scores/:score/tracks/:track', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.getScoreTrackParams,
    query: ScoresModel.getScoreTrackQuery,
    response: {
      200: 'ScoreTrack',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Retrieve the details of an audio or video track linked to a score',
      operationId: 'getScoreTrack',
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
    },
  })
  .put('/scores/:score/tracks/:track', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.updateScoreTrackParams,
    body: 'ScoreTrackUpdate',
    response: {
      200: 'ScoreTrack',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Update an audio or video track linked to a score',
      operationId: 'updateScoreTrack',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .delete('/scores/:score/tracks/:track', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.deleteScoreTrackParams,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Remove an audio or video track linked to the score',
      operationId: 'deleteScoreTrack',
      security: [{ OAuth2: ['scores'] }],
    },
  })
  .post('/scores/:score/untrash', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScoresModel.untrashScoreParams,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Score'],
      summary: 'Untrash a score',
      description:
        'This method will remove the score from the `trash` collection and from the deletion queue, and add it back to the original collections.\n',
      operationId: 'untrashScore',
      security: [{ OAuth2: ['scores'] }],
    },
  })
