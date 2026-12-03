import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  getUserId_forByUsernameParams: t.Object({ username: t.String({ example: 'nishu-jain' }) }),
  getUserId_forByUsernameResponse200: t.Object({
    id: t.Optional(
      t.String({ example: '1985b61817c3', description: 'Unique hash id of the user.' }),
    ),
  }),
  getUserByUser_idParams: t.Object({ user_id: t.String({ example: '1985b61817c3' }) }),
  getUserByUser_idResponse200: t.Object({
    allow_notes: t.Optional(t.Boolean()),
    bio: t.Optional(
      t.String({
        example:
          'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
      }),
    ),
    followers_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 450 }),
    ),
    following_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 4 }),
    ),
    fullname: t.Optional(t.String({ example: 'Nishu Jain' })),
    has_list: t.Optional(t.Boolean({ example: true })),
    id: t.Optional(t.String({ example: '1985b61817c3' })),
    image_url: t.Optional(
      t.String({ example: 'https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg' }),
    ),
    is_book_author: t.Optional(t.Boolean({ example: false })),
    is_suspended: t.Optional(t.Boolean({ example: false })),
    is_writer_program_enrolled: t.Optional(t.Boolean()),
    medium_member_at: t.Optional(t.String({ example: '2020-06-24 16:05:46' })),
    top_writer_in: t.Optional(t.Array(t.String({ example: 'programming' }))),
    twitter_username: t.Optional(t.String({ example: 'one_anachronism' })),
    username: t.Optional(t.String({ example: 'nishu-jain' })),
  }),
  getUserByUser_idArticlesParams: t.Object({ user_id: t.String({ example: '1985b61817c3' }) }),
  getUserByUser_idArticlesResponse200: t.Object({
    associated_articles: t.Optional(t.Array(t.String({ example: '562c5821b5f0' }))),
  }),
  getUserByUser_idFollowersParams: t.Object({ user_id: t.String({ example: '1985b61817c3' }) }),
  getUserByUser_idFollowersQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  }),
  getUserByUser_idFollowersResponse200: t.Object({
    followers: t.Optional(t.Array(t.String({ example: '105e6602fb79' }))),
    id: t.Optional(t.String({ example: '14d5c41e0264' })),
  }),
  getUserByUser_idFollowingParams: t.Object({ user_id: t.String({ example: '14d5c41e0264' }) }),
  getUserByUser_idFollowingQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  }),
  getUserByUser_idFollowingResponse200: t.Object({
    following: t.Optional(t.Array(t.String({ example: 'c61f93eeb8a5' }))),
    id: t.Optional(t.String({ example: '14d5c41e0264' })),
  }),
  getUserByUser_idInterestsParams: t.Object({ user_id: t.String({ example: '1985b61817c3' }) }),
  getUserByUser_idInterestsResponse200: t.Object({
    tags_followed: t.Optional(t.Array(t.String({ example: 'software-engineering' }))),
  }),
  getUserByUser_idListsParams: t.Object({ user_id: t.String({ example: '5142451174a3' }) }),
  getUserByUser_idListsResponse200: t.Object({
    lists: t.Optional(t.Array(t.String({ example: '95b41261bee0' }))),
    user_id: t.Optional(t.String({ example: '5142451174a3' })),
  }),
  getUserByUser_idPublicationsParams: t.Object({ user_id: t.String({ example: '14d5c41e0264' }) }),
  getUserByUser_idPublicationsResponse200: t.Object({
    publications: t.Optional(t.Array(t.String({ example: 'bff2346ccdf1' }))),
    user_id: t.Optional(t.String({ example: '14d5c41e0264' })),
  }),
  getUserByUser_idTop_articlesParams: t.Object({ user_id: t.String({ example: '1985b61817c3' }) }),
  getUserByUser_idTop_articlesResponse200: t.Object({
    associated_articles: t.Optional(t.Array(t.String({ example: '562c5821b5f0' }))),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
