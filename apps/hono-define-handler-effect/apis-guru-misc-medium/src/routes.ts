import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiHostSecurityScheme = { in: 'header', name: 'x-rapidapi-host', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'header', name: 'x-rapidapi-key', type: 'apiKey' }

export const getHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      developer: Schema.optionalKey(
        Schema.String.annotate({
          description: "Full name of the API's developer",
          jsonSchemaExamples: ['Nishu Jain'],
        }),
      ),
      documentation: Schema.optionalKey(
        Schema.String.annotate({
          description: "Link to the Medium API's documentation",
          jsonSchemaExamples: ['https://docs.mediumapi.com'],
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Email ID of the developer',
          jsonSchemaExamples: ['nishu@mediumapi.com'],
        }),
      ),
      linkedin: Schema.optionalKey(
        Schema.String.annotate({
          description: 'LinkedIn Page URL',
          jsonSchemaExamples: ['https://www.linkedin.com/company/medium-api'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Full name of the API',
          jsonSchemaExamples: ['Medium API'],
        }),
      ),
      twitter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Twitter Profile URL',
          jsonSchemaExamples: ['https://twitter.com/medium_api'],
        }),
      ),
      website: Schema.optionalKey(
        Schema.String.annotate({
          description: "Link to the Medium API's website",
          jsonSchemaExamples: ['https://mediumapi.com'],
        }),
      ),
    }),
  ),
})

export const getArticleArticleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ article_id: Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      author: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
      claps: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [53] }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] })),
      image_url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'],
        }),
      ),
      is_locked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      is_series: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      lang: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      last_modified_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-05-28 04:22:48'] }),
      ),
      publication_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['e7040e67514c'] }),
      ),
      published_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-08-25 11:08:18'] }),
      ),
      reading_time: Schema.optionalKey(
        Schema.Number.annotate({ jsonSchemaExamples: [3.5720125786164] }),
      ),
      responses_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [10] }),
      ),
      subtitle: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Re-energize your relationship in the midst of a crisis'],
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['relationships'] })),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['4 Tips to Strengthen Your Bonds — Now'] }),
      ),
      topics: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['mental-health'] })),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
          ],
        }),
      ),
      voters: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [3] }),
      ),
      word_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [845] }),
      ),
    }),
  ),
})

export const getArticleArticleIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ article_id: Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['Article title\nArticle Subtitle\nArticle Content ....\n'],
        }),
      ),
    }),
  ),
})

export const getArticleArticleIdFansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      article_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
      ),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [145] }),
      ),
      voters: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['fa40650a485'] })),
      ),
    }),
  ),
})

export const getArticleArticleIdMarkdownHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      markdown: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
          ],
        }),
      ),
    }),
  ),
})

export const getArticleArticleIdRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
      related_articles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['f393206c6626'] })),
      ),
    }),
  ),
})

export const getArticleArticleIdResponsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
      responses: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a9bbc22aa1e6'] })),
      ),
    }),
  ),
})

export const getLatestpostsTopicSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic_slug: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      latestposts: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
      ),
    }),
  ),
})

export const getListListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      author: Schema.optionalKey(
        Schema.String.annotate({
          description: '`user_id` of the author',
          jsonSchemaExamples: ['1985b61817c3'],
        }),
      ),
      claps: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [48] }),
      ),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of articles in the list',
          jsonSchemaExamples: [18],
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2023-03-12 06:46:46'] }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Collections of all the articles and resources related to Medium API',
          ],
        }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] })),
      last_item_inserted_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2023-03-12 06:53:02'] }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Medium API'] })),
      responses_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
      ),
      thumbnail: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Image URL',
          jsonSchemaExamples: [
            'https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg',
          ],
        }),
      ),
      voters: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
})

export const getListListIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] })),
      list_articles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['90a01549d8db'] })),
      ),
    }),
  ),
})

export const getListListIdResponsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] })),
      responses: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['f31a257b42e8'] })),
      ),
    }),
  ),
})

export const getPublicationIdForPublicationSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ publication_slug: Schema.String.annotate({ jsonSchemaExamples: ['codex'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      publication_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique hash id of the publication.',
          jsonSchemaExamples: ['29038077e4c6'],
        }),
      ),
      publication_slug: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Same publication slug that you passed in the path parameters.',
          jsonSchemaExamples: ['codex'],
        }),
      ),
    }),
  ),
})

export const getPublicationPublicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      creator: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['8a819983d566'] })),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
          ],
        }),
      ),
      editors: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['aea8a19ea239'] })),
      ),
      facebook_pagename: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['towardsAl'] }),
      ),
      followers: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [25260] }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] })),
      instagram_username: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['towards_ai'] }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Towards AI'] })),
      slug: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['towards-artificial-intelligence'] }),
      ),
      tagline: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ["The World's Leading AI and Technology Publication"],
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ARTIFICIAL INTELLIGENCE'] })),
      ),
      twitter_username: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['towards_AI'] }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['pub.towardsai.net'] }),
      ),
    }),
  ),
})

export const getPublicationPublicationIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2023-01-31T13:10:00'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      publication_articles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
      ),
    }),
  ),
})

export const getPublicationPublicationIdNewsletterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      creator_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['aea8a19ea239'] }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
          ],
        }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d710a73cd042'] })),
      image: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['This AI newsletter is all you need'] }),
      ),
      slug: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['this-ai-newsletter-is-all-you-need'] }),
      ),
      subscribers: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [6752] }),
      ),
    }),
  ),
})

export const getRelatedTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      given_tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] })),
      related_tags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['cryptocurrency'] })),
      ),
    }),
  ),
})

export const getSearchArticlesQueryQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      articles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['6556feb21311'] })),
      ),
      search_query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['startup'] })),
    }),
  ),
})

export const getSearchListsQueryQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      lists: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a8266c175cda'] })),
      ),
      search_query: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
      ),
    }),
  ),
})

export const getSearchPublicationsQueryQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      publications: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['8d6b8a439e32'] })),
      ),
      search_query: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }),
      ),
    }),
  ),
})

export const getSearchTagsQueryQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      search_query: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['blockchain-technology'] })),
      ),
    }),
  ),
})

export const getSearchUsersQueryQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      search_query: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
      ),
    }),
  ),
})

export const getTopWriterTopicSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic_slug: Schema.String.annotate({ jsonSchemaExamples: ['relationships'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      top_writers: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
      ),
    }),
  ),
})

export const getTopfeedsTagModeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
      mode: Schema.String.annotate({ jsonSchemaExamples: ['new'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [10] }),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({ jsonSchemaExamples: [20] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      topfeeds: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['b2076afc4930'] })),
      ),
    }),
  ),
})

export const getUserIdForUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['nishu-jain'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique hash id of the user.',
          jsonSchemaExamples: ['1985b61817c3'],
        }),
      ),
    }),
  ),
})

export const getUserUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_notes: Schema.optionalKey(Schema.Boolean),
      bio: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
          ],
        }),
      ),
      followers_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [450] }),
      ),
      following_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [4] }),
      ),
      fullname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Nishu Jain'] })),
      has_list: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
      image_url: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'],
        }),
      ),
      is_book_author: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      is_suspended: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      is_writer_program_enrolled: Schema.optionalKey(Schema.Boolean),
      medium_member_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-06-24 16:05:46'] }),
      ),
      top_writer_in: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['programming'] })),
      ),
      twitter_username: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['one_anachronism'] }),
      ),
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['nishu-jain'] })),
    }),
  ),
})

export const getUserUserIdArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      associated_articles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] })),
      ),
    }),
  ),
})

export const getUserUserIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      followers: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['105e6602fb79'] })),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] })),
    }),
  ),
})

export const getUserUserIdFollowingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      following: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['c61f93eeb8a5'] })),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] })),
    }),
  ),
})

export const getUserUserIdInterestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags_followed: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['software-engineering'] })),
      ),
    }),
  ),
})

export const getUserUserIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['5142451174a3'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      lists: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['95b41261bee0'] })),
      ),
      user_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5142451174a3'] })),
    }),
  ),
})

export const getUserUserIdPublicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      publications: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['bff2346ccdf1'] })),
      ),
      user_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] })),
    }),
  ),
})

export const getUserUserIdTopArticlesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      associated_articles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] })),
      ),
    }),
  ),
})
