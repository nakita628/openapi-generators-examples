import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommentSchema,
  CommentsListSchema,
  CommentsSchema,
  MetaUsersSchema,
  StreamsSchema,
  TrackSchema,
  TracksListSchema,
  TracksSchema,
  UsersListSchema,
} from '../components'

const t = initTRPC.create()

export const tracksRouter = t.router({
  getTracks: t.procedure
    .input(
      type({
        q: 'string',
        'ids?': 'string',
        'genres?': 'string',
        'tags?': 'string',
        'bpm?': type({
          'from?': type('number.integer').describe('Return tracks with at least this bpm value'),
          'to?': type('number.integer').describe('Return tracks with at most this bpm value'),
        }),
        'duration?': type({
          'from?': type('number.integer').describe(
            'Return tracks with at least this duration value',
          ),
          'to?': type('number.integer').describe('Return tracks with at most this duration value'),
        }),
        'created_at?': type({
          'from?': type('string').describe(
            '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
          ),
          'to?': type('string').describe(
            '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
          ),
        }),
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracks: t.procedure.output(TrackSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTracksTrackId: t.procedure
    .input(type({ track_id: 'number.integer', 'secret_token?': 'string' }))
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTracksTrackId: t.procedure
    .input(
      type({
        track_id: 'number.integer',
        'track?': type({
          'commentable?': 'boolean',
          'description?': 'string',
          'downloadable?': 'boolean',
          'embeddable_by?': type("'all' | 'me' | 'none'").describe(
            'who can embed this track "all", "me", or "none"',
          ),
          'genre?': 'string',
          'isrc?': 'string',
          'label_name?': 'string',
          'license?': type(
            "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
          ).describe(
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
          ),
          'permalink?': 'string',
          'purchase_url?': 'string',
          'release?': 'string',
          'release_date?': type('string').describe(
            'string, formatted as yyyy-mm-dd, representing release date',
          ),
          'sharing?': "'public' | 'private'",
          'streamable?': 'boolean',
          'tag_list?': type('string').describe(
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
          ),
          'title?': 'string',
        }),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTracksTrackId: t.procedure.input(type({ track_id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTracksTrackIdComments: t.procedure
    .input(
      type({
        track_id: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(CommentsSchema).or(CommentsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracksTrackIdComments: t.procedure
    .input(
      type({
        track_id: 'number.integer',
        'comment?': type({
          body: type('string').describe("Comment's content"),
          'timestamp?': type('string | number').describe(
            'Timestamp of a comment. String or float representation is supported',
          ),
        }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdFavoriters: t.procedure
    .input(
      type({
        track_id: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
      }),
    )
    .output(UsersListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdRelated: t.procedure
    .input(
      type({
        track_id: 'number.integer',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdReposters: t.procedure
    .input(
      type({ track_id: 'number.integer', 'limit?': 'number.integer >= 1 & number.integer <= 200' }),
    )
    .output(MetaUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdStreams: t.procedure
    .input(type({ track_id: 'number.integer', 'secret_token?': 'string' }))
    .output(StreamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
