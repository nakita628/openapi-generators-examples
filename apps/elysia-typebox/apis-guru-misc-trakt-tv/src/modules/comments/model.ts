import { t, type UnwrapSchema } from 'elysia'

export const CommentsModel = {
  PostACommentHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  PostACommentBody: t.Object(
    {
      comment: t.Optional(t.String()),
      movie: t.Optional(
        t.Object({
          ids: t.Optional(
            t.Object({
              imdb: t.Optional(t.String()),
              slug: t.Optional(t.String()),
              tmdb: t.Optional(t.Number()),
              trakt: t.Optional(t.Number()),
            }),
          ),
          title: t.Optional(t.String()),
          year: t.Optional(t.Number()),
        }),
      ),
      sharing: t.Optional(
        t.Object({
          medium: t.Optional(t.Boolean()),
          tumblr: t.Optional(t.Boolean()),
          twitter: t.Optional(t.Boolean()),
        }),
      ),
      spoiler: t.Optional(t.Boolean()),
    },
    {
      example: {
        comment: "Oh, I wasn't really listening.",
        movie: {
          ids: { imdb: 'tt2015381', slug: 'guardians-of-the-galaxy-2014', tmdb: 118340, trakt: 28 },
          title: 'Guardians of the Galaxy',
          year: 2014,
        },
        sharing: { medium: true, tumblr: false, twitter: true },
        spoiler: false,
      },
    },
  ),
  GetRecentlyCreatedCommentsParams: t.Object({
    comment_type: t.UnionEnum(['all', 'reviews', 'shouts'], { default: undefined }),
    type: t.UnionEnum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists'], {
      default: undefined,
    }),
  }),
  GetRecentlyCreatedCommentsQuery: t.Object({ include_replies: t.Optional(t.String()) }),
  GetRecentlyCreatedCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTrendingCommentsParams: t.Object({
    comment_type: t.UnionEnum(['all', 'reviews', 'shouts'], { default: undefined }),
    type: t.UnionEnum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists'], {
      default: undefined,
    }),
  }),
  GetTrendingCommentsQuery: t.Object({ include_replies: t.Optional(t.String()) }),
  GetTrendingCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRecentlyUpdatedCommentsParams: t.Object({
    comment_type: t.UnionEnum(['all', 'reviews', 'shouts'], { default: undefined }),
    type: t.UnionEnum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists'], {
      default: undefined,
    }),
  }),
  GetRecentlyUpdatedCommentsQuery: t.Object({ include_replies: t.Optional(t.String()) }),
  GetRecentlyUpdatedCommentsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetACommentOrReplyParams: t.Object({ id: t.String() }),
  GetACommentOrReplyHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  UpdateACommentOrReplyParams: t.Object({ id: t.String() }),
  UpdateACommentOrReplyHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  UpdateACommentOrReplyBody: t.Object(
    { comment: t.Optional(t.String()), spoiler: t.Optional(t.Boolean()) },
    {
      example: {
        comment:
          "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
        spoiler: false,
      },
    },
  ),
  DeleteACommentOrReplyParams: t.Object({ id: t.String() }),
  DeleteACommentOrReplyHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetTheAttachedMediaItemParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetTheAttachedMediaItemHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  LikeACommentParams: t.Object({ id: t.String() }),
  LikeACommentHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  RemoveLikeOnACommentParams: t.Object({ id: t.String() }),
  RemoveLikeOnACommentHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetAllUsersWhoLikedACommentParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  GetAllUsersWhoLikedACommentHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetRepliesForACommentParams: t.Object({ id: t.String() }),
  GetRepliesForACommentHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  PostAReplyForACommentParams: t.Object({ id: t.String() }),
  PostAReplyForACommentHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  PostAReplyForACommentBody: t.Object(
    { comment: t.Optional(t.String()), spoiler: t.Optional(t.Boolean()) },
    { example: { comment: "Couldn't agree more with your review!", spoiler: false } },
  ),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
