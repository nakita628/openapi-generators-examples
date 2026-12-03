import { Elysia } from 'elysia'
import { PublicationModel } from './model'

export const publication = new Elysia()
  .get('/publication/id_for/:publication_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicationModel.getPublicationId_forByPublication_slugParams,
    response: { 200: PublicationModel.getPublicationId_forByPublication_slugResponse200 },
    detail: {
      tags: ['Publication'],
      summary: 'Get Publication ID',
      description:
        "Returns the unique `publication_id` for the given `publication_slug`.\n\n**Note:** You can find the `publication_slug` from the publication's homepage URL.\n- medium.com/**publication_slug**\n",
      operationId: 'getPublicationId_forByPublication_slug',
    },
  })
  .get('/publication/:publication_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicationModel.getPublicationByPublication_idParams,
    response: { 200: PublicationModel.getPublicationByPublication_idResponse200 },
    detail: {
      tags: ['Publication'],
      summary: 'Get Publication Info',
      description:
        'Returns the publication related information such as *Publication name, Tagline, Description, Tags, Followers Count, Twitter username, Instagram username, Facebook Page name, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
      operationId: 'getPublicationByPublication_id',
    },
  })
  .get('/publication/:publication_id/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PublicationModel.getPublicationByPublication_idArticlesParams,
    query: PublicationModel.getPublicationByPublication_idArticlesQuery,
    response: { 200: PublicationModel.getPublicationByPublication_idArticlesResponse200 },
    detail: {
      tags: ['Publication'],
      summary: 'Get Publication Articles',
      description:
        'Returns the list of `articles_ids`, of the latest 25 articles, posted in that publication.\n',
      operationId: 'getPublicationByPublication_idArticles',
    },
  })
  .get('/publication/:publication_id/newsletter', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicationModel.getPublicationByPublication_idNewsletterParams,
    response: { 200: PublicationModel.getPublicationByPublication_idNewsletterResponse200 },
    detail: {
      tags: ['Publication'],
      summary: 'Get Publication Newsletter',
      description:
        'Returns the newsletter related information such as *id, name, description, slug, creator_id, subscribers, image_url, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
      operationId: 'getPublicationByPublication_idNewsletter',
    },
  })
