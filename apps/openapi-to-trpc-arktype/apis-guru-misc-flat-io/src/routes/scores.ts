import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssignmentSubmissionSchema,
  ResourceCollaboratorSchema,
  ScoreCommentContextSchema,
  ScoreCommentSchema,
  ScoreCreationSchema,
  ScoreCreationTypeSchema,
  ScoreDetailsSchema,
  ScoreLicenseSchema,
  ScorePrivacySchema,
  ScoreRevisionSchema,
  ScoreTrackPointSchema,
  ScoreTrackSchema,
  ScoreTrackStateSchema,
} from '../components'

const t = initTRPC.create()

export const scoresRouter = t.router({
  postScores: t.procedure
    .input(ScoreCreationSchema)
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScore: t.procedure
    .input(type({ score: 'string', 'sharingKey?': 'string' }))
    .output(ScoreDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScore: t.procedure
    .input(
      type({
        score: 'string',
        'arranger?': type('string').describe('The arranger of the score'),
        'composer?': type('string').describe('The composer of the score'),
        'creationType?': ScoreCreationTypeSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('Description of the creation'),
        'license?': ScoreLicenseSchema,
        'licenseText?': type('string').describe('The rights info written on the score'),
        'lyricist?': type('string').describe('The lyricist of the score'),
        'privacy?': ScorePrivacySchema,
        'sharingKey?': type('string')
          .and(/^[a-f0-9]{128}$/)
          .describe(
            'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
          ),
        'subtitle?': type('string').describe('The subtitle of the score'),
        'tags?': type('string[]').describe('Tags describing the score'),
        'title?': type('string').describe('The title of the score'),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScore: t.procedure
    .input(type({ score: 'string', 'now?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaborators: t.procedure
    .input(type({ score: 'string', 'sharingKey?': 'string' }))
    .output(type(ResourceCollaboratorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreCollaborators: t.procedure
    .input(
      type({
        score: 'string',
        'aclAdmin?': type('boolean').describe(
          '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
        ),
        'aclRead?': type('boolean').describe(
          '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
        ),
        'aclWrite?': type('boolean').describe('`True` if the related user can modify the score.\n'),
        'group?': type('string').describe('The unique identifier of a Flat group'),
        'user?': type('string').describe('The unique identifier of a Flat user'),
        'userEmail?': type('string').describe(
          'Fill this field to invite an individual user by email.\n',
        ),
        'userToken?': type('string').describe(
          'Token received in an invitation to join the score.\n',
        ),
      }),
    )
    .output(ResourceCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaboratorsCollaborator: t.procedure
    .input(type({ score: 'string', collaborator: 'string', 'sharingKey?': 'string' }))
    .output(ResourceCollaboratorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCollaboratorsCollaborator: t.procedure
    .input(type({ score: 'string', collaborator: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreComments: t.procedure
    .input(
      type({
        score: 'string',
        'sharingKey?': 'string',
        'type?': "'document' | 'inline'",
        'sort?': "'date'",
        'direction?': "'asc' | 'desc'",
      }),
    )
    .output(type(ScoreCommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreComments: t.procedure
    .input(
      type({
        score: 'string',
        'sharingKey?': 'string',
        comment: type('string').describe(
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
        ),
        'context?': ScoreCommentContextSchema,
        'mentions?': type('string[]').describe(
          'The list of user identifiers mentioned in this comment',
        ),
        'rawComment?': type('string').describe(
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
        ),
        'replyTo?': type('string').describe(
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
        ),
        'revision?': type('string').describe(
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
        ),
      }),
    )
    .output(ScoreCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsComment: t.procedure
    .input(
      type({
        score: 'string',
        comment: 'string',
        'sharingKey?': 'string',
        'context?': ScoreCommentContextSchema,
        'rawComment?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
          ),
        'revision?': type('string').describe(
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
        ),
      }),
    )
    .output(ScoreCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsComment: t.procedure
    .input(type({ score: 'string', comment: 'string', 'sharingKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsCommentResolved: t.procedure
    .input(type({ score: 'string', comment: 'string', 'sharingKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsCommentResolved: t.procedure
    .input(type({ score: 'string', comment: 'string', 'sharingKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreFork: t.procedure
    .input(
      type({
        score: 'string',
        'sharingKey?': 'string',
        'collection?': type('string').describe(
          'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
        ),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisions: t.procedure
    .input(type({ score: 'string', 'sharingKey?': 'string' }))
    .output(type(ScoreRevisionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreRevisions: t.procedure
    .input(
      type({
        score: 'string',
        'autosave?': type('boolean').describe(
          'Must be set to `true` if the revision was created automatically.\n',
        ),
        data: type('string').describe(
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
        ),
        'dataEncoding?': type("'base64'").describe(
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
        ),
        'description?': type('string').describe('A description associated to the revision'),
      }),
    )
    .output(ScoreRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevision: t.procedure
    .input(type({ score: 'string', revision: 'string', 'sharingKey?': 'string' }))
    .output(ScoreRevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevisionFormat: t.procedure
    .input(
      type({
        score: 'string',
        revision: 'string',
        format:
          "'json' | 'mxl' | 'xml' | 'mp3' | 'wav' | 'midi' | 'thumbnail.png' | 'synchronizationPoints'",
        'sharingKey?': 'string',
        'parts?': 'string',
        'onlyCached?': 'boolean',
        'url?': 'boolean',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreSubmissions: t.procedure
    .input(type({ score: 'string' }))
    .output(type(AssignmentSubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracks: t.procedure
    .input(
      type({
        score: 'string',
        'sharingKey?': 'string',
        'assignment?': 'string',
        'listAutoTrack?': 'boolean',
      }),
    )
    .output(type(ScoreTrackSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreTracks: t.procedure
    .input(
      type({
        score: 'string',
        'default?': type('boolean').describe(
          'True if the track should be used as default audio source',
        ),
        'state?': ScoreTrackStateSchema,
        'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
        'title?': type('string').describe('Title of the track'),
        'url?': type('string').describe('The URL of the track'),
      }),
    )
    .output(ScoreTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracksTrack: t.procedure
    .input(type({ score: 'string', track: 'string', 'sharingKey?': 'string' }))
    .output(ScoreTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreTracksTrack: t.procedure
    .input(
      type({
        score: 'string',
        track: 'string',
        'default?': type('boolean').describe(
          'True if the track should be used as default audio source',
        ),
        'state?': ScoreTrackStateSchema,
        'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
        'title?': type('string').describe('Title of the track'),
      }),
    )
    .output(ScoreTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreTracksTrack: t.procedure
    .input(type({ score: 'string', track: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreUntrash: t.procedure.input(type({ score: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
