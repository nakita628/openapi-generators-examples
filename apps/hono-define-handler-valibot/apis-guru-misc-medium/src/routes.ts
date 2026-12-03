import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiHostSecurityScheme = { in: 'header', name: 'x-rapidapi-host', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'header', name: 'x-rapidapi-key', type: 'apiKey' }

export const getHandler = defineHandler({
  response: v.partial(
    v.object({
      developer: v.pipe(
        v.string(),
        v.description("Full name of the API's developer"),
        v.metadata({ examples: ['Nishu Jain'] }),
      ),
      documentation: v.pipe(
        v.string(),
        v.description("Link to the Medium API's documentation"),
        v.metadata({ examples: ['https://docs.mediumapi.com'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email ID of the developer'),
        v.metadata({ examples: ['nishu@mediumapi.com'] }),
      ),
      linkedin: v.pipe(
        v.string(),
        v.description('LinkedIn Page URL'),
        v.metadata({ examples: ['https://www.linkedin.com/company/medium-api'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of the API'),
        v.metadata({ examples: ['Medium API'] }),
      ),
      twitter: v.pipe(
        v.string(),
        v.description('Twitter Profile URL'),
        v.metadata({ examples: ['https://twitter.com/medium_api'] }),
      ),
      website: v.pipe(
        v.string(),
        v.description("Link to the Medium API's website"),
        v.metadata({ examples: ['https://mediumapi.com'] }),
      ),
    }),
  ),
})

export const getArticleArticleIdHandler = defineHandler({
  param: v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })) }),
  response: v.partial(
    v.object({
      author: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
      claps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [53] }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })),
      image_url: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] }),
      ),
      is_locked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      is_series: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
      last_modified_at: v.pipe(v.string(), v.metadata({ examples: ['2021-05-28 04:22:48'] })),
      publication_id: v.pipe(v.string(), v.metadata({ examples: ['e7040e67514c'] })),
      published_at: v.pipe(v.string(), v.metadata({ examples: ['2020-08-25 11:08:18'] })),
      reading_time: v.pipe(v.number(), v.metadata({ examples: [3.5720125786164] })),
      responses_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [10] }),
      ),
      subtitle: v.pipe(
        v.string(),
        v.metadata({ examples: ['Re-energize your relationship in the midst of a crisis'] }),
      ),
      tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['relationships'] }))),
      title: v.pipe(
        v.string(),
        v.metadata({ examples: ['4 Tips to Strengthen Your Bonds — Now'] }),
      ),
      topics: v.array(v.pipe(v.string(), v.metadata({ examples: ['mental-health'] }))),
      url: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
          ],
        }),
      ),
      voters: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [3] }),
      ),
      word_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [845] }),
      ),
    }),
  ),
})

export const getArticleArticleIdContentHandler = defineHandler({
  param: v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })) }),
  response: v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.metadata({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] }),
      ),
    }),
  ),
})

export const getArticleArticleIdFansHandler = defineHandler({
  param: v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
  response: v.partial(
    v.object({
      article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [145] }),
      ),
      voters: v.array(v.pipe(v.string(), v.metadata({ examples: ['fa40650a485'] }))),
    }),
  ),
})

export const getArticleArticleIdMarkdownHandler = defineHandler({
  param: v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
  response: v.partial(
    v.object({
      markdown: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
          ],
        }),
      ),
    }),
  ),
})

export const getArticleArticleIdRelatedHandler = defineHandler({
  param: v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
      related_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['f393206c6626'] }))),
    }),
  ),
})

export const getArticleArticleIdResponsesHandler = defineHandler({
  param: v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
      responses: v.array(v.pipe(v.string(), v.metadata({ examples: ['a9bbc22aa1e6'] }))),
    }),
  ),
})

export const getLatestpostsTopicSlugHandler = defineHandler({
  param: v.object({
    topic_slug: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
  }),
  response: v.partial(
    v.object({
      latestposts: v.array(v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] }))),
    }),
  ),
})

export const getListListIdHandler = defineHandler({
  param: v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
  response: v.partial(
    v.object({
      author: v.pipe(
        v.string(),
        v.description('`user_id` of the author'),
        v.metadata({ examples: ['1985b61817c3'] }),
      ),
      claps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [48] }),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of articles in the list'),
        v.metadata({ examples: [18] }),
      ),
      created_at: v.pipe(v.string(), v.metadata({ examples: ['2023-03-12 06:46:46'] })),
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: ['Collections of all the articles and resources related to Medium API'],
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
      last_item_inserted_at: v.pipe(v.string(), v.metadata({ examples: ['2023-03-12 06:53:02'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Medium API'] })),
      responses_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      thumbnail: v.pipe(
        v.string(),
        v.description('Image URL'),
        v.metadata({
          examples: ['https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg'],
        }),
      ),
      voters: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const getListListIdArticlesHandler = defineHandler({
  param: v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
      list_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['90a01549d8db'] }))),
    }),
  ),
})

export const getListListIdResponsesHandler = defineHandler({
  param: v.object({ list_id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })) }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['38f9e0f9bea6'] })),
      responses: v.array(v.pipe(v.string(), v.metadata({ examples: ['f31a257b42e8'] }))),
    }),
  ),
})

export const getPublicationIdForPublicationSlugHandler = defineHandler({
  param: v.object({ publication_slug: v.pipe(v.string(), v.metadata({ examples: ['codex'] })) }),
  response: v.partial(
    v.object({
      publication_id: v.pipe(
        v.string(),
        v.description('Unique hash id of the publication.'),
        v.metadata({ examples: ['29038077e4c6'] }),
      ),
      publication_slug: v.pipe(
        v.string(),
        v.description('Same publication slug that you passed in the path parameters.'),
        v.metadata({ examples: ['codex'] }),
      ),
    }),
  ),
})

export const getPublicationPublicationIdHandler = defineHandler({
  param: v.object({
    publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
  }),
  response: v.partial(
    v.object({
      creator: v.pipe(v.string(), v.metadata({ examples: ['8a819983d566'] })),
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
          ],
        }),
      ),
      editors: v.array(v.pipe(v.string(), v.metadata({ examples: ['aea8a19ea239'] }))),
      facebook_pagename: v.pipe(v.string(), v.metadata({ examples: ['towardsAl'] })),
      followers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [25260] }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
      instagram_username: v.pipe(v.string(), v.metadata({ examples: ['towards_ai'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Towards AI'] })),
      slug: v.pipe(v.string(), v.metadata({ examples: ['towards-artificial-intelligence'] })),
      tagline: v.pipe(
        v.string(),
        v.metadata({ examples: ["The World's Leading AI and Technology Publication"] }),
      ),
      tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['ARTIFICIAL INTELLIGENCE'] }))),
      twitter_username: v.pipe(v.string(), v.metadata({ examples: ['towards_AI'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['pub.towardsai.net'] })),
    }),
  ),
})

export const getPublicationPublicationIdArticlesHandler = defineHandler({
  param: v.object({
    publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
  }),
  query: v.partial(
    v.object({ from: v.pipe(v.string(), v.metadata({ examples: ['2023-01-31T13:10:00'] })) }),
  ),
  response: v.partial(
    v.object({
      publication_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] }))),
    }),
  ),
})

export const getPublicationPublicationIdNewsletterHandler = defineHandler({
  param: v.object({
    publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
  }),
  response: v.partial(
    v.object({
      creator_id: v.pipe(v.string(), v.metadata({ examples: ['aea8a19ea239'] })),
      description: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
          ],
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['d710a73cd042'] })),
      image: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['This AI newsletter is all you need'] })),
      slug: v.pipe(v.string(), v.metadata({ examples: ['this-ai-newsletter-is-all-you-need'] })),
      subscribers: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [6752] }),
      ),
    }),
  ),
})

export const getRelatedTagsTagHandler = defineHandler({
  param: v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }),
  response: v.partial(
    v.object({
      given_tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
      related_tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['cryptocurrency'] }))),
    }),
  ),
})

export const getSearchArticlesQueryQueryHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  response: v.partial(
    v.object({
      articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['6556feb21311'] }))),
      search_query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    }),
  ),
})

export const getSearchListsQueryQueryHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
  }),
  response: v.partial(
    v.object({
      lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['a8266c175cda'] }))),
      search_query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
    }),
  ),
})

export const getSearchPublicationsQueryQueryHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })) }),
  response: v.partial(
    v.object({
      publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['8d6b8a439e32'] }))),
      search_query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })),
    }),
  ),
})

export const getSearchTagsQueryQueryHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }),
  response: v.partial(
    v.object({
      search_query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
      tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['blockchain-technology'] }))),
    }),
  ),
})

export const getSearchUsersQueryQueryHandler = defineHandler({
  query: v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })) }),
  response: v.partial(
    v.object({
      search_query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })),
      users: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
    }),
  ),
})

export const getTopWriterTopicSlugHandler = defineHandler({
  param: v.object({ topic_slug: v.pipe(v.string(), v.metadata({ examples: ['relationships'] })) }),
  query: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      top_writers: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
    }),
  ),
})

export const getTopfeedsTagModeHandler = defineHandler({
  param: v.object({
    tag: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
    mode: v.pipe(v.string(), v.metadata({ examples: ['new'] })),
  }),
  query: v.object({
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [10], default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ examples: [20], default: 25 }),
    ),
  }),
  response: v.partial(
    v.object({ topfeeds: v.array(v.pipe(v.string(), v.metadata({ examples: ['b2076afc4930'] }))) }),
  ),
})

export const getUserIdForUsernameHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })) }),
  response: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique hash id of the user.'),
        v.metadata({ examples: ['1985b61817c3'] }),
      ),
    }),
  ),
})

export const getUserUserIdHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
  response: v.partial(
    v.object({
      allow_notes: v.boolean(),
      bio: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
          ],
        }),
      ),
      followers_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [450] }),
      ),
      following_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [4] }),
      ),
      fullname: v.pipe(v.string(), v.metadata({ examples: ['Nishu Jain'] })),
      has_list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
      image_url: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] }),
      ),
      is_book_author: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      is_suspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      is_writer_program_enrolled: v.boolean(),
      medium_member_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-24 16:05:46'] })),
      top_writer_in: v.array(v.pipe(v.string(), v.metadata({ examples: ['programming'] }))),
      twitter_username: v.pipe(v.string(), v.metadata({ examples: ['one_anachronism'] })),
      username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })),
    }),
  ),
})

export const getUserUserIdArticlesHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
  response: v.partial(
    v.object({
      associated_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] }))),
    }),
  ),
})

export const getUserUserIdFollowersHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
  query: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      followers: v.array(v.pipe(v.string(), v.metadata({ examples: ['105e6602fb79'] }))),
      id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
    }),
  ),
})

export const getUserUserIdFollowingHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }),
  query: v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      following: v.array(v.pipe(v.string(), v.metadata({ examples: ['c61f93eeb8a5'] }))),
      id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
    }),
  ),
})

export const getUserUserIdInterestsHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
  response: v.partial(
    v.object({
      tags_followed: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['software-engineering'] })),
      ),
    }),
  ),
})

export const getUserUserIdListsHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })) }),
  response: v.partial(
    v.object({
      lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['95b41261bee0'] }))),
      user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })),
    }),
  ),
})

export const getUserUserIdPublicationsHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }),
  response: v.partial(
    v.object({
      publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['bff2346ccdf1'] }))),
      user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
    }),
  ),
})

export const getUserUserIdTopArticlesHandler = defineHandler({
  param: v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }),
  response: v.partial(
    v.object({
      associated_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] }))),
    }),
  ),
})
