import { Elysia } from 'elysia'
import {
  ArticleSchema,
  AssetSchema,
  CategorySchema,
  ContactSchema,
  DataIndexSchema,
  DataModelSchema,
  DocumentSchema,
  DocumentContactSchema,
  EditionSchema,
  EditionImageSchema,
  FacebookPostSchema,
  HomeSchema,
  KeyValuePair2Schema,
  MinisterSchema,
  MinistrySchema,
  NewsletterSchema,
  PostSchema,
  ResourceLinkSchema,
  SectorSchema,
  ServiceSchema,
  SlideSchema,
  TagSchema,
  ThemeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Article: ArticleSchema,
    Asset: AssetSchema,
    Category: CategorySchema,
    Contact: ContactSchema,
    DataIndex: DataIndexSchema,
    DataModel: DataModelSchema,
    Document: DocumentSchema,
    DocumentContact: DocumentContactSchema,
    Edition: EditionSchema,
    EditionImage: EditionImageSchema,
    FacebookPost: FacebookPostSchema,
    Home: HomeSchema,
    KeyValuePair2: KeyValuePair2Schema,
    Minister: MinisterSchema,
    Ministry: MinistrySchema,
    Newsletter: NewsletterSchema,
    Post: PostSchema,
    ResourceLink: ResourceLinkSchema,
    Sector: SectorSchema,
    Service: ServiceSchema,
    Slide: SlideSchema,
    Tag: TagSchema,
    Theme: ThemeSchema,
  })
  .get('/api/FacebookPosts/ByUri', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.FacebookPosts_GetByUriQuery,
    response: { 200: 'FacebookPost' },
    detail: {
      tags: ['FacebookPosts'],
      summary: 'Get a Facebook post based on a Uri',
      operationId: 'FacebookPosts_GetByUri',
    },
  })
  .get('/api/Home', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Home_GetQuery,
    response: { 200: 'Home' },
    detail: {
      tags: ['Home'],
      summary: 'Returns the top level content for the home page',
      operationId: 'Home_Get',
    },
  })
  .get('/api/Ministries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Ministries_GetAllQuery,
    response: { 200: ApiModel.Ministries_GetAllResponse200 },
    detail: {
      tags: ['Ministries'],
      summary: 'Get all ministries',
      operationId: 'Ministries_GetAll',
    },
  })
  .get('/api/Ministries/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Ministries_GetOneParams,
    query: ApiModel.Ministries_GetOneQuery,
    response: { 200: 'Ministry' },
    detail: {
      tags: ['Ministries'],
      summary: 'Get the Ministry associated with the ministry key',
      operationId: 'Ministries_GetOne',
    },
  })
  .get('/api/Ministries/:key/Minister', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Ministries_GetMinisterParams,
    query: ApiModel.Ministries_GetMinisterQuery,
    response: { 200: 'Minister' },
    detail: {
      tags: ['Ministries'],
      summary: 'Get the Minister associated with the ministry key',
      operationId: 'Ministries_GetMinister',
    },
  })
  .get('/api/Newsletters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Newsletters_GetAllQuery,
    response: { 200: ApiModel.Newsletters_GetAllResponse200 },
    detail: {
      tags: ['Newsletters'],
      summary: 'Get all newsletters',
      operationId: 'Newsletters_GetAll',
    },
  })
  .get('/api/Newsletters/Images/:guid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Newsletters_GetImageParams,
    query: ApiModel.Newsletters_GetImageQuery,
    response: { 200: 'EditionImage' },
    detail: {
      tags: ['Newsletters'],
      summary:
        'Get the image object reference by of a Newsletter Edition associated with the image guid',
      operationId: 'Newsletters_GetImage',
    },
  })
  .get('/api/Newsletters/:newsletterKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Newsletters_GetOneParams,
    query: ApiModel.Newsletters_GetOneQuery,
    response: { 200: 'Newsletter' },
    detail: {
      tags: ['Newsletters'],
      summary: 'Get a specific newsletter',
      operationId: 'Newsletters_GetOne',
    },
  })
  .get('/api/Newsletters/:newsletterKey/Editions/:editionKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Newsletters_GetEditionParams,
    query: ApiModel.Newsletters_GetEditionQuery,
    response: { 200: 'Edition' },
    detail: {
      tags: ['Newsletters'],
      summary: 'Returns a specific edition of a newsletter',
      operationId: 'Newsletters_GetEdition',
    },
  })
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.Newsletters_GetArticleParams,
      query: ApiModel.Newsletters_GetArticleQuery,
      response: { 200: 'Article' },
      detail: {
        tags: ['Newsletters'],
        summary: 'Get an article belonging to a Newsletter edition',
        operationId: 'Newsletters_GetArticle',
      },
    },
  )
  .get('/api/Posts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Posts_GetQuery,
    response: { 200: ApiModel.Posts_GetResponse200 },
    detail: {
      tags: ['Posts'],
      summary: 'Get the posts associated with the keys in the list passed in.',
      operationId: 'Posts_Get',
    },
  })
  .get('/api/Posts/Keys/:indexKind/:indexKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Posts_GetAllKeysParams,
    query: ApiModel.Posts_GetAllKeysQuery,
    response: { 200: ApiModel.Posts_GetAllKeysResponse200 },
    detail: {
      tags: ['Posts'],
      summary: 'Get all keys for the specified index (newsroom or category)',
      operationId: 'Posts_GetAllKeys',
    },
  })
  .get('/api/Posts/Keys/:indexKind', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Posts_GetKeyFromReferenceParams,
    query: ApiModel.Posts_GetKeyFromReferenceQuery,
    response: { 200: 'KeyValuePair2' },
    detail: {
      tags: ['Posts'],
      summary: 'Get the post key associated with the reference.',
      operationId: 'Posts_GetKeyFromReference',
    },
  })
  .get('/api/Posts/Latest/:indexKind/:indexKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Posts_GetLatestParams,
    query: ApiModel.Posts_GetLatestQuery,
    response: { 200: ApiModel.Posts_GetLatestResponse200 },
    detail: {
      tags: ['Posts'],
      summary: 'Get the latest posts of postKind for the specified index (default or category)',
      operationId: 'Posts_GetLatest',
    },
  })
  .get('/api/Posts/LatestMediaUri/:mediaType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Posts_GetLatestMediaUriParams,
    query: ApiModel.Posts_GetLatestMediaUriQuery,
    response: { 200: ApiModel.Posts_GetLatestMediaUriResponse200 },
    detail: {
      tags: ['Posts'],
      summary: 'Gets the latest Social Media post for the social media type passed in.',
      operationId: 'Posts_GetLatestMediaUri',
    },
  })
  .get('/api/Posts/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Posts_GetOneParams,
    query: ApiModel.Posts_GetOneQuery,
    response: { 200: 'Post' },
    detail: {
      tags: ['Posts'],
      summary: 'Get the post associated with the key',
      operationId: 'Posts_GetOne',
    },
  })
  .get('/api/ResourceLinks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ResourceLinks_GetAllQuery,
    response: { 200: ApiModel.ResourceLinks_GetAllResponse200 },
    detail: {
      tags: ['ResourceLinks'],
      summary: 'Get all resource links',
      operationId: 'ResourceLinks_GetAll',
    },
  })
  .get('/api/Sectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Sectors_GetAllQuery,
    response: { 200: ApiModel.Sectors_GetAllResponse200 },
    detail: { tags: ['Sectors'], summary: 'Get all Sectors', operationId: 'Sectors_GetAll' },
  })
  .get('/api/Sectors/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Sectors_GetOneParams,
    query: ApiModel.Sectors_GetOneQuery,
    response: { 200: 'Sector' },
    detail: {
      tags: ['Sectors'],
      summary: 'Get the sector associated with the key',
      operationId: 'Sectors_GetOne',
    },
  })
  .get('/api/Services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Services_GetAllQuery,
    response: { 200: ApiModel.Services_GetAllResponse200 },
    detail: { tags: ['Services'], summary: 'Get all Services', operationId: 'Services_GetAll' },
  })
  .get('/api/Services/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Services_GetOneParams,
    query: ApiModel.Services_GetOneQuery,
    response: { 200: 'Service' },
    detail: {
      tags: ['Services'],
      summary: 'Get the service associated with the passed key',
      operationId: 'Services_GetOne',
    },
  })
  .get('/api/Slides', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Slides_GetAllQuery,
    response: { 200: ApiModel.Slides_GetAllResponse200 },
    detail: { tags: ['Slides'], summary: 'Get all Slides', operationId: 'Slides_GetAll' },
  })
  .get('/api/Slides/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Slides_GetOneParams,
    query: ApiModel.Slides_GetOneQuery,
    response: { 200: 'Slide' },
    detail: {
      tags: ['Slides'],
      summary: 'Get the slide associated to the id',
      operationId: 'Slides_GetOne',
    },
  })
  .get('/api/Tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Tags_GetAllQuery,
    response: { 200: ApiModel.Tags_GetAllResponse200 },
    detail: { tags: ['Tags'], summary: 'Get all Tags', operationId: 'Tags_GetAll' },
  })
  .get('/api/Tags/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Tags_GetOneParams,
    query: ApiModel.Tags_GetOneQuery,
    response: { 200: 'Tag' },
    detail: {
      tags: ['Tags'],
      summary: 'Get the Tag associated with the key',
      operationId: 'Tags_GetOne',
    },
  })
  .get('/api/Themes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Themes_GetAllQuery,
    response: { 200: ApiModel.Themes_GetAllResponse200 },
    detail: { tags: ['Themes'], summary: 'Get all Themes', operationId: 'Themes_GetAll' },
  })
  .get('/api/Themes/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.Themes_GetOneParams,
    query: ApiModel.Themes_GetOneQuery,
    response: { 200: 'Theme' },
    detail: {
      tags: ['Themes'],
      summary: 'Get the Theme associated with the key',
      operationId: 'Themes_GetOne',
    },
  })
