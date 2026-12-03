import { t, type UnwrapSchema } from 'elysia'

export const PublicationModel = {
  getPublicationId_forByPublication_slugParams: t.Object({
    publication_slug: t.String({ example: 'codex' }),
  }),
  getPublicationId_forByPublication_slugResponse200: t.Object({
    publication_id: t.Optional(
      t.String({ example: '29038077e4c6', description: 'Unique hash id of the publication.' }),
    ),
    publication_slug: t.Optional(
      t.String({
        example: 'codex',
        description: 'Same publication slug that you passed in the path parameters.',
      }),
    ),
  }),
  getPublicationByPublication_idParams: t.Object({
    publication_id: t.String({ example: '98111c9905da' }),
  }),
  getPublicationByPublication_idResponse200: t.Object({
    creator: t.Optional(t.String({ example: '8a819983d566' })),
    description: t.Optional(
      t.String({
        example:
          "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
      }),
    ),
    editors: t.Optional(t.Array(t.String({ example: 'aea8a19ea239' }))),
    facebook_pagename: t.Optional(t.String({ example: 'towardsAl' })),
    followers: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 25260 }),
    ),
    id: t.Optional(t.String({ example: '98111c9905da' })),
    instagram_username: t.Optional(t.String({ example: 'towards_ai' })),
    name: t.Optional(t.String({ example: 'Towards AI' })),
    slug: t.Optional(t.String({ example: 'towards-artificial-intelligence' })),
    tagline: t.Optional(t.String({ example: "The World's Leading AI and Technology Publication" })),
    tags: t.Optional(t.Array(t.String({ example: 'ARTIFICIAL INTELLIGENCE' }))),
    twitter_username: t.Optional(t.String({ example: 'towards_AI' })),
    url: t.Optional(t.String({ example: 'pub.towardsai.net' })),
  }),
  getPublicationByPublication_idArticlesParams: t.Object({
    publication_id: t.String({ example: '98111c9905da' }),
  }),
  getPublicationByPublication_idArticlesQuery: t.Object({
    from: t.Optional(t.String({ example: '2023-01-31T13:10:00' })),
  }),
  getPublicationByPublication_idArticlesResponse200: t.Object({
    publication_articles: t.Optional(t.Array(t.String({ example: '67fa62fc1971' }))),
  }),
  getPublicationByPublication_idNewsletterParams: t.Object({
    publication_id: t.String({ example: '98111c9905da' }),
  }),
  getPublicationByPublication_idNewsletterResponse200: t.Object({
    creator_id: t.Optional(t.String({ example: 'aea8a19ea239' })),
    description: t.Optional(
      t.String({
        example: 'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
      }),
    ),
    id: t.Optional(t.String({ example: 'd710a73cd042' })),
    image: t.Optional(
      t.String({ example: 'https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png' }),
    ),
    name: t.Optional(t.String({ example: 'This AI newsletter is all you need' })),
    slug: t.Optional(t.String({ example: 'this-ai-newsletter-is-all-you-need' })),
    subscribers: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 6752 }),
    ),
  }),
} as const

export type PublicationModel = {
  [k in keyof typeof PublicationModel]: UnwrapSchema<(typeof PublicationModel)[k]>
}
