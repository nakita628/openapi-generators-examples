import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiHostSecurityScheme = { in: 'header', name: 'x-rapidapi-host', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'header', name: 'x-rapidapi-key', type: 'apiKey' }

export const getHandler = defineHandler({
  response: {
    '~standard': type({
      'developer?': type('string').describe("Full name of the API's developer"),
      'documentation?': type('string').describe("Link to the Medium API's documentation"),
      'email?': type('string').describe('Email ID of the developer'),
      'linkedin?': type('string').describe('LinkedIn Page URL'),
      'name?': type('string').describe('Full name of the API'),
      'twitter?': type('string').describe('Twitter Profile URL'),
      'website?': type('string').describe("Link to the Medium API's website"),
    })['~standard'],
  },
})

export const getArticleArticleIdHandler = defineHandler({
  param: { '~standard': type({ article_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'author?': 'string',
      'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'id?': 'string',
      'image_url?': 'string',
      'is_locked?': 'boolean',
      'is_series?': 'boolean',
      'lang?': 'string',
      'last_modified_at?': 'string',
      'publication_id?': 'string',
      'published_at?': 'string',
      'reading_time?': 'number',
      'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'subtitle?': 'string',
      'tags?': 'string[]',
      'title?': 'string',
      'topics?': 'string[]',
      'url?': 'string',
      'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'word_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getArticleArticleIdContentHandler = defineHandler({
  param: { '~standard': type({ article_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'content?': 'string' })['~standard'] },
})

export const getArticleArticleIdFansHandler = defineHandler({
  param: { '~standard': type({ article_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'article_id?': 'string',
      'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'voters?': 'string[]',
    })['~standard'],
  },
})

export const getArticleArticleIdMarkdownHandler = defineHandler({
  param: { '~standard': type({ article_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'markdown?': 'string' })['~standard'] },
})

export const getArticleArticleIdRelatedHandler = defineHandler({
  param: { '~standard': type({ article_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'id?': 'string', 'related_articles?': 'string[]' })['~standard'],
  },
})

export const getArticleArticleIdResponsesHandler = defineHandler({
  param: { '~standard': type({ article_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'id?': 'string', 'responses?': 'string[]' })['~standard'] },
})

export const getLatestpostsTopicSlugHandler = defineHandler({
  param: { '~standard': type({ topic_slug: 'string' })['~standard'] },
  response: { '~standard': type({ 'latestposts?': 'string[]' })['~standard'] },
})

export const getListListIdHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'author?': type('string').describe('`user_id` of the author'),
      'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of articles in the list',
      ),
      'created_at?': 'string',
      'description?': 'string',
      'id?': 'string',
      'last_item_inserted_at?': 'string',
      'name?': 'string',
      'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'thumbnail?': type('string').describe('Image URL'),
      'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getListListIdArticlesHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'id?': 'string', 'list_articles?': 'string[]' })['~standard'] },
})

export const getListListIdResponsesHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'id?': 'string', 'responses?': 'string[]' })['~standard'] },
})

export const getPublicationIdForPublicationSlugHandler = defineHandler({
  param: { '~standard': type({ publication_slug: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'publication_id?': type('string').describe('Unique hash id of the publication.'),
      'publication_slug?': type('string').describe(
        'Same publication slug that you passed in the path parameters.',
      ),
    })['~standard'],
  },
})

export const getPublicationPublicationIdHandler = defineHandler({
  param: { '~standard': type({ publication_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'creator?': 'string',
      'description?': 'string',
      'editors?': 'string[]',
      'facebook_pagename?': 'string',
      'followers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'id?': 'string',
      'instagram_username?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'tagline?': 'string',
      'tags?': 'string[]',
      'twitter_username?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const getPublicationPublicationIdArticlesHandler = defineHandler({
  param: { '~standard': type({ publication_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'from?': 'string' })['~standard'] },
  response: { '~standard': type({ 'publication_articles?': 'string[]' })['~standard'] },
})

export const getPublicationPublicationIdNewsletterHandler = defineHandler({
  param: { '~standard': type({ publication_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'creator_id?': 'string',
      'description?': 'string',
      'id?': 'string',
      'image?': 'string',
      'name?': 'string',
      'slug?': 'string',
      'subscribers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getRelatedTagsTagHandler = defineHandler({
  param: { '~standard': type({ tag: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'given_tag?': 'string', 'related_tags?': 'string[]' })['~standard'],
  },
})

export const getSearchArticlesQueryQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'articles?': 'string[]', 'search_query?': 'string' })['~standard'],
  },
})

export const getSearchListsQueryQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': type({ 'lists?': 'string[]', 'search_query?': 'string' })['~standard'] },
})

export const getSearchPublicationsQueryQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'publications?': 'string[]', 'search_query?': 'string' })['~standard'],
  },
})

export const getSearchTagsQueryQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': type({ 'search_query?': 'string', 'tags?': 'string[]' })['~standard'] },
})

export const getSearchUsersQueryQueryHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': type({ 'search_query?': 'string', 'users?': 'string[]' })['~standard'] },
})

export const getTopWriterTopicSlugHandler = defineHandler({
  param: { '~standard': type({ topic_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'top_writers?': 'string[]' })['~standard'] },
})

export const getTopfeedsTagModeHandler = defineHandler({
  param: { '~standard': type({ tag: 'string', mode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'topfeeds?': 'string[]' })['~standard'] },
})

export const getUserIdForUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'id?': type('string').describe('Unique hash id of the user.') })[
      '~standard'
    ],
  },
})

export const getUserUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'allow_notes?': 'boolean',
      'bio?': 'string',
      'followers_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'following_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'fullname?': 'string',
      'has_list?': 'boolean',
      'id?': 'string',
      'image_url?': 'string',
      'is_book_author?': 'boolean',
      'is_suspended?': 'boolean',
      'is_writer_program_enrolled?': 'boolean',
      'medium_member_at?': 'string',
      'top_writer_in?': 'string[]',
      'twitter_username?': 'string',
      'username?': 'string',
    })['~standard'],
  },
})

export const getUserUserIdArticlesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'associated_articles?': 'string[]' })['~standard'] },
})

export const getUserUserIdFollowersHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'followers?': 'string[]', 'id?': 'string' })['~standard'] },
})

export const getUserUserIdFollowingHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type({ 'following?': 'string[]', 'id?': 'string' })['~standard'] },
})

export const getUserUserIdInterestsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'tags_followed?': 'string[]' })['~standard'] },
})

export const getUserUserIdListsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'lists?': 'string[]', 'user_id?': 'string' })['~standard'] },
})

export const getUserUserIdPublicationsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'publications?': 'string[]', 'user_id?': 'string' })['~standard'],
  },
})

export const getUserUserIdTopArticlesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'associated_articles?': 'string[]' })['~standard'] },
})
