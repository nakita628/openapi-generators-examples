import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiHostSecurityScheme = { in: 'header', name: 'x-rapidapi-host', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'header', name: 'x-rapidapi-key', type: 'apiKey' }

export const getHandler = defineHandler({
  response: z.object({
    developer: z
      .string()
      .meta({ description: "Full name of the API's developer", examples: ['Nishu Jain'] })
      .exactOptional(),
    documentation: z
      .string()
      .meta({
        description: "Link to the Medium API's documentation",
        examples: ['https://docs.mediumapi.com'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email ID of the developer', examples: ['nishu@mediumapi.com'] })
      .exactOptional(),
    linkedin: z
      .string()
      .meta({
        description: 'LinkedIn Page URL',
        examples: ['https://www.linkedin.com/company/medium-api'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Full name of the API', examples: ['Medium API'] })
      .exactOptional(),
    twitter: z
      .string()
      .meta({ description: 'Twitter Profile URL', examples: ['https://twitter.com/medium_api'] })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description: "Link to the Medium API's website",
        examples: ['https://mediumapi.com'],
      })
      .exactOptional(),
  }),
})

export const getArticleArticleIdHandler = defineHandler({
  param: z.object({ article_id: z.string().meta({ examples: ['f06086080568'] }) }),
  response: z.object({
    author: z
      .string()
      .meta({ examples: ['1985b61817c3'] })
      .exactOptional(),
    claps: z
      .int32()
      .meta({ examples: [53] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['f06086080568'] })
      .exactOptional(),
    image_url: z
      .string()
      .meta({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] })
      .exactOptional(),
    is_locked: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    is_series: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    lang: z
      .string()
      .meta({ examples: ['en'] })
      .exactOptional(),
    last_modified_at: z
      .string()
      .meta({ examples: ['2021-05-28 04:22:48'] })
      .exactOptional(),
    publication_id: z
      .string()
      .meta({ examples: ['e7040e67514c'] })
      .exactOptional(),
    published_at: z
      .string()
      .meta({ examples: ['2020-08-25 11:08:18'] })
      .exactOptional(),
    reading_time: z
      .number()
      .meta({ examples: [3.5720125786164] })
      .exactOptional(),
    responses_count: z
      .int32()
      .meta({ examples: [10] })
      .exactOptional(),
    subtitle: z
      .string()
      .meta({ examples: ['Re-energize your relationship in the midst of a crisis'] })
      .exactOptional(),
    tags: z.array(z.string().meta({ examples: ['relationships'] })).exactOptional(),
    title: z
      .string()
      .meta({ examples: ['4 Tips to Strengthen Your Bonds — Now'] })
      .exactOptional(),
    topics: z.array(z.string().meta({ examples: ['mental-health'] })).exactOptional(),
    url: z
      .string()
      .meta({
        examples: [
          'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
        ],
      })
      .exactOptional(),
    voters: z
      .int32()
      .meta({ examples: [3] })
      .exactOptional(),
    word_count: z
      .int32()
      .meta({ examples: [845] })
      .exactOptional(),
  }),
})

export const getArticleArticleIdContentHandler = defineHandler({
  param: z.object({ article_id: z.string().meta({ examples: ['562c5821b5f0'] }) }),
  response: z.object({
    content: z
      .string()
      .meta({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] })
      .exactOptional(),
  }),
})

export const getArticleArticleIdFansHandler = defineHandler({
  param: z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }),
  response: z.object({
    article_id: z
      .string()
      .meta({ examples: ['67fa62fc1971'] })
      .exactOptional(),
    count: z
      .int32()
      .meta({ examples: [145] })
      .exactOptional(),
    voters: z.array(z.string().meta({ examples: ['fa40650a485'] })).exactOptional(),
  }),
})

export const getArticleArticleIdMarkdownHandler = defineHandler({
  param: z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }),
  response: z.object({
    markdown: z
      .string()
      .meta({
        examples: [
          '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
        ],
      })
      .exactOptional(),
  }),
})

export const getArticleArticleIdRelatedHandler = defineHandler({
  param: z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }),
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['67fa62fc1971'] })
      .exactOptional(),
    related_articles: z.array(z.string().meta({ examples: ['f393206c6626'] })).exactOptional(),
  }),
})

export const getArticleArticleIdResponsesHandler = defineHandler({
  param: z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }),
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['67fa62fc1971'] })
      .exactOptional(),
    responses: z.array(z.string().meta({ examples: ['a9bbc22aa1e6'] })).exactOptional(),
  }),
})

export const getLatestpostsTopicSlugHandler = defineHandler({
  param: z.object({ topic_slug: z.string().meta({ examples: ['artificial-intelligence'] }) }),
  response: z.object({
    latestposts: z.array(z.string().meta({ examples: ['67fa62fc1971'] })).exactOptional(),
  }),
})

export const getListListIdHandler = defineHandler({
  param: z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }),
  response: z.object({
    author: z
      .string()
      .meta({ description: '`user_id` of the author', examples: ['1985b61817c3'] })
      .exactOptional(),
    claps: z
      .int32()
      .meta({ examples: [48] })
      .exactOptional(),
    count: z
      .int32()
      .meta({ description: 'Number of articles in the list', examples: [18] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ examples: ['2023-03-12 06:46:46'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Collections of all the articles and resources related to Medium API'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['38f9e0f9bea6'] })
      .exactOptional(),
    last_item_inserted_at: z
      .string()
      .meta({ examples: ['2023-03-12 06:53:02'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Medium API'] })
      .exactOptional(),
    responses_count: z
      .int32()
      .meta({ examples: [1] })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({
        description: 'Image URL',
        examples: ['https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg'],
      })
      .exactOptional(),
    voters: z
      .int32()
      .meta({ examples: [1] })
      .exactOptional(),
  }),
})

export const getListListIdArticlesHandler = defineHandler({
  param: z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }),
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['38f9e0f9bea6'] })
      .exactOptional(),
    list_articles: z.array(z.string().meta({ examples: ['90a01549d8db'] })).exactOptional(),
  }),
})

export const getListListIdResponsesHandler = defineHandler({
  param: z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) }),
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['38f9e0f9bea6'] })
      .exactOptional(),
    responses: z.array(z.string().meta({ examples: ['f31a257b42e8'] })).exactOptional(),
  }),
})

export const getPublicationIdForPublicationSlugHandler = defineHandler({
  param: z.object({ publication_slug: z.string().meta({ examples: ['codex'] }) }),
  response: z.object({
    publication_id: z
      .string()
      .meta({ description: 'Unique hash id of the publication.', examples: ['29038077e4c6'] })
      .exactOptional(),
    publication_slug: z
      .string()
      .meta({
        description: 'Same publication slug that you passed in the path parameters.',
        examples: ['codex'],
      })
      .exactOptional(),
  }),
})

export const getPublicationPublicationIdHandler = defineHandler({
  param: z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
  response: z.object({
    creator: z
      .string()
      .meta({ examples: ['8a819983d566'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        examples: [
          "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
        ],
      })
      .exactOptional(),
    editors: z.array(z.string().meta({ examples: ['aea8a19ea239'] })).exactOptional(),
    facebook_pagename: z
      .string()
      .meta({ examples: ['towardsAl'] })
      .exactOptional(),
    followers: z
      .int32()
      .meta({ examples: [25260] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['98111c9905da'] })
      .exactOptional(),
    instagram_username: z
      .string()
      .meta({ examples: ['towards_ai'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Towards AI'] })
      .exactOptional(),
    slug: z
      .string()
      .meta({ examples: ['towards-artificial-intelligence'] })
      .exactOptional(),
    tagline: z
      .string()
      .meta({ examples: ["The World's Leading AI and Technology Publication"] })
      .exactOptional(),
    tags: z.array(z.string().meta({ examples: ['ARTIFICIAL INTELLIGENCE'] })).exactOptional(),
    twitter_username: z
      .string()
      .meta({ examples: ['towards_AI'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['pub.towardsai.net'] })
      .exactOptional(),
  }),
})

export const getPublicationPublicationIdArticlesHandler = defineHandler({
  param: z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
  query: z.object({
    from: z
      .string()
      .meta({ examples: ['2023-01-31T13:10:00'] })
      .exactOptional(),
  }),
  response: z.object({
    publication_articles: z.array(z.string().meta({ examples: ['67fa62fc1971'] })).exactOptional(),
  }),
})

export const getPublicationPublicationIdNewsletterHandler = defineHandler({
  param: z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
  response: z.object({
    creator_id: z
      .string()
      .meta({ examples: ['aea8a19ea239'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        examples: ['We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['d710a73cd042'] })
      .exactOptional(),
    image: z
      .string()
      .meta({ examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['This AI newsletter is all you need'] })
      .exactOptional(),
    slug: z
      .string()
      .meta({ examples: ['this-ai-newsletter-is-all-you-need'] })
      .exactOptional(),
    subscribers: z
      .int32()
      .meta({ examples: [6752] })
      .exactOptional(),
  }),
})

export const getRelatedTagsTagHandler = defineHandler({
  param: z.object({ tag: z.string().meta({ examples: ['blockchain'] }) }),
  response: z.object({
    given_tag: z
      .string()
      .meta({ examples: ['blockchain'] })
      .exactOptional(),
    related_tags: z.array(z.string().meta({ examples: ['cryptocurrency'] })).exactOptional(),
  }),
})

export const getSearchArticlesQueryQueryHandler = defineHandler({
  query: z.object({ query: z.string().meta({ examples: ['startup'] }) }),
  response: z.object({
    articles: z.array(z.string().meta({ examples: ['6556feb21311'] })).exactOptional(),
    search_query: z
      .string()
      .meta({ examples: ['startup'] })
      .exactOptional(),
  }),
})

export const getSearchListsQueryQueryHandler = defineHandler({
  query: z.object({ query: z.string().meta({ examples: ['artificial intelligence'] }) }),
  response: z.object({
    lists: z.array(z.string().meta({ examples: ['a8266c175cda'] })).exactOptional(),
    search_query: z
      .string()
      .meta({ examples: ['artificial intelligence'] })
      .exactOptional(),
  }),
})

export const getSearchPublicationsQueryQueryHandler = defineHandler({
  query: z.object({ query: z.string().meta({ examples: ['mental health'] }) }),
  response: z.object({
    publications: z.array(z.string().meta({ examples: ['8d6b8a439e32'] })).exactOptional(),
    search_query: z
      .string()
      .meta({ examples: ['mental health'] })
      .exactOptional(),
  }),
})

export const getSearchTagsQueryQueryHandler = defineHandler({
  query: z.object({ query: z.string().meta({ examples: ['blockchain'] }) }),
  response: z.object({
    search_query: z
      .string()
      .meta({ examples: ['blockchain'] })
      .exactOptional(),
    tags: z.array(z.string().meta({ examples: ['blockchain-technology'] })).exactOptional(),
  }),
})

export const getSearchUsersQueryQueryHandler = defineHandler({
  query: z.object({ query: z.string().meta({ examples: ['data engineer'] }) }),
  response: z.object({
    search_query: z
      .string()
      .meta({ examples: ['data engineer'] })
      .exactOptional(),
    users: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
  }),
})

export const getTopWriterTopicSlugHandler = defineHandler({
  param: z.object({ topic_slug: z.string().meta({ examples: ['relationships'] }) }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z.object({
    top_writers: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
  }),
})

export const getTopfeedsTagModeHandler = defineHandler({
  param: z.object({
    tag: z.string().meta({ examples: ['artificial-intelligence'] }),
    mode: z.string().meta({ examples: ['new'] }),
  }),
  query: z.object({
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ examples: [10] })
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: z.object({
    topfeeds: z.array(z.string().meta({ examples: ['b2076afc4930'] })).exactOptional(),
  }),
})

export const getUserIdForUsernameHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['nishu-jain'] }) }),
  response: z.object({
    id: z
      .string()
      .meta({ description: 'Unique hash id of the user.', examples: ['1985b61817c3'] })
      .exactOptional(),
  }),
})

export const getUserUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }),
  response: z.object({
    allow_notes: z.boolean().exactOptional(),
    bio: z
      .string()
      .meta({
        examples: [
          'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
        ],
      })
      .exactOptional(),
    followers_count: z
      .int32()
      .meta({ examples: [450] })
      .exactOptional(),
    following_count: z
      .int32()
      .meta({ examples: [4] })
      .exactOptional(),
    fullname: z
      .string()
      .meta({ examples: ['Nishu Jain'] })
      .exactOptional(),
    has_list: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['1985b61817c3'] })
      .exactOptional(),
    image_url: z
      .string()
      .meta({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] })
      .exactOptional(),
    is_book_author: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    is_suspended: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    is_writer_program_enrolled: z.boolean().exactOptional(),
    medium_member_at: z
      .string()
      .meta({ examples: ['2020-06-24 16:05:46'] })
      .exactOptional(),
    top_writer_in: z.array(z.string().meta({ examples: ['programming'] })).exactOptional(),
    twitter_username: z
      .string()
      .meta({ examples: ['one_anachronism'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['nishu-jain'] })
      .exactOptional(),
  }),
})

export const getUserUserIdArticlesHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }),
  response: z.object({
    associated_articles: z.array(z.string().meta({ examples: ['562c5821b5f0'] })).exactOptional(),
  }),
})

export const getUserUserIdFollowersHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z.object({
    followers: z.array(z.string().meta({ examples: ['105e6602fb79'] })).exactOptional(),
    id: z
      .string()
      .meta({ examples: ['14d5c41e0264'] })
      .exactOptional(),
  }),
})

export const getUserUserIdFollowingHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) }),
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
  }),
  response: z.object({
    following: z.array(z.string().meta({ examples: ['c61f93eeb8a5'] })).exactOptional(),
    id: z
      .string()
      .meta({ examples: ['14d5c41e0264'] })
      .exactOptional(),
  }),
})

export const getUserUserIdInterestsHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }),
  response: z.object({
    tags_followed: z.array(z.string().meta({ examples: ['software-engineering'] })).exactOptional(),
  }),
})

export const getUserUserIdListsHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['5142451174a3'] }) }),
  response: z.object({
    lists: z.array(z.string().meta({ examples: ['95b41261bee0'] })).exactOptional(),
    user_id: z
      .string()
      .meta({ examples: ['5142451174a3'] })
      .exactOptional(),
  }),
})

export const getUserUserIdPublicationsHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) }),
  response: z.object({
    publications: z.array(z.string().meta({ examples: ['bff2346ccdf1'] })).exactOptional(),
    user_id: z
      .string()
      .meta({ examples: ['14d5c41e0264'] })
      .exactOptional(),
  }),
})

export const getUserUserIdTopArticlesHandler = defineHandler({
  param: z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }),
  response: z.object({
    associated_articles: z.array(z.string().meta({ examples: ['562c5821b5f0'] })).exactOptional(),
  }),
})
