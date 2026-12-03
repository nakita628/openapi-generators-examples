import { Elysia, t } from 'elysia'
import {
  GifSchema,
  ImageSchema,
  MetaSchema,
  PaginationSchema,
  UserSchema,
} from '../../components/schemas'
import { GifsModel } from './model'

export const gifs = new Elysia()
  .model({
    Gif: GifSchema,
    Image: ImageSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    User: UserSchema,
  })
  .get('/gifs', ({ query }) => { throw new Error('Not implemented') }, {
    query: GifsModel.getGifsByIdQuery,
    response: {
      200: GifsModel.getGifsByIdResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['gifs'],
      summary: 'Get GIFs by ID',
      description: 'A multiget version of the get GIF by ID endpoint.\n',
      operationId: 'getGifsById',
    },
  })
  .get('/gifs/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: GifsModel.randomGifQuery,
    response: {
      200: GifsModel.randomGifResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['gifs'],
      summary: 'Random GIF',
      description:
        'Returns a random GIF, limited by tag. Excluding the tag parameter will return a random GIF from the GIPHY catalog.\n',
      operationId: 'randomGif',
    },
  })
  .get('/gifs/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: GifsModel.searchGifsQuery,
    response: {
      200: GifsModel.searchGifsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['gifs'],
      summary: 'Search GIFs',
      description:
        'Search all GIPHY GIFs for a word or phrase. Punctuation will be stripped and ignored.  Use a plus or url encode for phrases. Example paul+rudd, ryan+gosling or american+psycho.\n',
      operationId: 'searchGifs',
    },
  })
  .get('/gifs/translate', ({ query }) => { throw new Error('Not implemented') }, {
    query: GifsModel.translateGifQuery,
    response: {
      200: GifsModel.translateGifResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['gifs'],
      summary: 'Translate phrase to GIF',
      description:
        'The translate API draws on search, but uses the GIPHY `special sauce` to handle translating from one vocabulary to another. In this case, words and phrases to GIF\n',
      operationId: 'translateGif',
    },
  })
  .get('/gifs/trending', ({ query }) => { throw new Error('Not implemented') }, {
    query: GifsModel.trendingGifsQuery,
    response: {
      200: GifsModel.trendingGifsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['gifs'],
      summary: 'Trending GIFs',
      description:
        'Fetch GIFs currently trending online. Hand curated by the GIPHY editorial team.  The data returned mirrors the GIFs showcased on the GIPHY homepage. Returns 25 results by default.\n',
      operationId: 'trendingGifs',
    },
  })
  .get('/gifs/:gifId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GifsModel.getGifByIdParams,
    response: {
      200: GifsModel.getGifByIdResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['gifs'],
      summary: 'Get GIF by Id',
      description: "Returns a GIF given that GIF's unique ID\n",
      operationId: 'getGifById',
    },
  })
