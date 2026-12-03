import { Hono } from 'hono'
import {
  getApiFacebookPostsByUriHandler,
  getApiHomeHandler,
  getApiMinistriesHandler,
  getApiMinistriesKeyHandler,
  getApiMinistriesKeyMinisterHandler,
  getApiNewslettersHandler,
  getApiNewslettersImagesGuidHandler,
  getApiNewslettersNewsletterKeyHandler,
  getApiNewslettersNewsletterKeyEditionsEditionKeyHandler,
  getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyHandler,
  getApiPostsHandler,
  getApiPostsKeysIndexKindIndexKeyHandler,
  getApiPostsKeysReferenceHandler,
  getApiPostsLatestIndexKindIndexKeyHandler,
  getApiPostsLatestMediaUriMediaTypeHandler,
  getApiPostsKeyHandler,
  getApiResourceLinksHandler,
  getApiSectorsHandler,
  getApiSectorsKeyHandler,
  getApiServicesHandler,
  getApiServicesKeyHandler,
  getApiSlidesHandler,
  getApiSlidesIdHandler,
  getApiTagsHandler,
  getApiTagsKeyHandler,
  getApiThemesHandler,
  getApiThemesKeyHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    getApiFacebookPostsByUriHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Home',
    getApiHomeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Ministries',
    getApiMinistriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Ministries/:key',
    getApiMinistriesKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Ministries/:key/Minister',
    getApiMinistriesKeyMinisterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Newsletters',
    getApiNewslettersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Newsletters/Images/:guid',
    getApiNewslettersImagesGuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    getApiNewslettersNewsletterKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    getApiNewslettersNewsletterKeyEditionsEditionKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/Posts',
    getApiPostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    getApiPostsKeysIndexKindIndexKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/Keys/:reference',
    getApiPostsKeysReferenceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    getApiPostsLatestIndexKindIndexKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    getApiPostsLatestMediaUriMediaTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Posts/:key',
    getApiPostsKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ResourceLinks',
    getApiResourceLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Sectors',
    getApiSectorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Sectors/:key',
    getApiSectorsKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Services',
    getApiServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Services/:key',
    getApiServicesKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Slides',
    getApiSlidesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Slides/:id',
    getApiSlidesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Tags',
    getApiTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Tags/:key',
    getApiTagsKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Themes',
    getApiThemesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/Themes/:key',
    getApiThemesKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
