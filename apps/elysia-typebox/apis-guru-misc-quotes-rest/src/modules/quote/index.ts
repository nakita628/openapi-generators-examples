import { Elysia, t } from 'elysia'
import { NewQuoteSchema, QuoteSchema, QuoteResponseSchema } from '../../components/schemas'
import { QuoteModel } from './model'

export const quote = new Elysia()
  .model({ NewQuote: NewQuoteSchema, Quote: QuoteSchema, QuoteResponse: QuoteResponseSchema })
  .get('/quote', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteQuery,
    response: { 200: 'QuoteResponse', 401: t.Void() },
    detail: {
      tags: ['Quote', 'Private Quotes'],
      description: 'Gets a `Quote` with a given `id`.',
      operationId: 'getQuote',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .put('/quote', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.putQuoteQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description: 'Add a new quote to your private collection.',
      operationId: 'putQuote',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description:
        "Add a new quote to your private collection. Same as 'PUT' but added since some clients don't handle PUT well.",
      operationId: 'postQuote',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/quote', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.deleteQuoteQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description:
        'Delete a quote. The user needs to be the owner of the quote to be able to delete it.\n',
      operationId: 'deleteQuote',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .patch('/quote', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.patchQuoteQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description: 'Update a quote',
      operationId: 'patchQuote',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/authors/popular', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteAuthorsPopularQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Quote'],
      description: 'Gets a list of popular author names in the system. \n',
      operationId: 'getQuoteAuthorsPopular',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/authors/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteAuthorsSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Quote'],
      description: 'Gets a list of author names in the system. \n',
      operationId: 'getQuoteAuthorsSearch',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/categories/popular', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteCategoriesPopularQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Quote'],
      description: 'Gets a list of popular `Quote` Categories.\n',
      operationId: 'getQuoteCategoriesPopular',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/categories/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteCategoriesSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Quote'],
      description: 'Gets a list of `Quote` Categories matching the query string.\n',
      operationId: 'getQuoteCategoriesSearch',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .put('/quote/dislike', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.putQuoteDislikeQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description:
        "Dislike the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      operationId: 'putQuoteDislike',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/dislike', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteDislikeQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description:
        "Dislike the given Quote as a user of the API Key. Same as `put` but a convenient alias for those clients that don't support `put` cleanly.",
      operationId: 'postQuoteDislike',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/quote/dislike', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.deleteQuoteDislikeQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description: 'Remove the disLike for the given Quote as a user of the API Key.',
      operationId: 'deleteQuoteDislike',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/image', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Gets a Quote image for a given id. Response can be an image file as a binary or a base64 encoded contents wrapped in json. `TODO`\n',
      operationId: 'getQuoteImage',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .put('/quote/image', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.putQuoteImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Create a new quote image for a given quote. Choose background colors/images , choose different font styles and generate a beautiful quote image. Did you just had a feeling of being a god or what?!\n',
      operationId: 'putQuoteImage',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/quote/image', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.deleteQuoteImageQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Delete a quote image. The user needs to be the owner of the quote image to be able to delete it.\n',
      operationId: 'deleteQuoteImage',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/image/background', ({ body }) => { throw new Error('Not implemented') }, {
    body: QuoteModel.postQuoteImageBackgroundBody,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Add an image for use later as a quote background image.',
      operationId: 'postQuoteImageBackground',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/quote/image/background', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.deleteQuoteImageBackgroundQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Delete a background image file. The user needs to be the owner of the background image to be able to delete it.\n',
      operationId: 'deleteQuoteImageBackground',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/image/background/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteImageBackgroundListQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      operationId: 'getQuoteImageBackgroundList',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/image/background/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteImageBackgroundSearchQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Searches for a background image with a given tag. \n',
      operationId: 'getQuoteImageBackgroundSearch',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/image/background/tags/add', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteImageBackgroundTagsAddQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Add a tag to a given Image.',
      operationId: 'postQuoteImageBackgroundTagsAdd',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/image/background/tags/remove', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteImageBackgroundTagsRemoveQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Image.',
      operationId: 'postQuoteImageBackgroundTagsRemove',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/image/font', ({ body }) => { throw new Error('Not implemented') }, {
    body: QuoteModel.postQuoteImageFontBody,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Add a font file for use later in creating a quote image. This is essentially a `PUT` but not many clients handle PUT with binary stream i.e. a file, gracefully.',
      operationId: 'postQuoteImageFont',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/quote/image/font', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.deleteQuoteImageFontQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Delete a font file. The user needs to be the owner of the font to be able to delete it.\n',
      operationId: 'deleteQuoteImageFont',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/image/font/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteImageFontListQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Lists background images in your private collection. \n',
      operationId: 'getQuoteImageFontList',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/image/font/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteImageFontSearchQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Searches for a font with a given tag. \n',
      operationId: 'getQuoteImageFontSearch',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/image/font/tags/add', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteImageFontTagsAddQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Add a tag to a given font.',
      operationId: 'postQuoteImageFontTagsAdd',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/image/font/tags/remove', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteImageFontTagsRemoveQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description: 'Remove a tag from a given Font.',
      operationId: 'postQuoteImageFontTagsRemove',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/image/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteImageSearchQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote Images'],
      description:
        'Gets a Random Quote image. Optional `category` param determines the category of quote used in the image. Optional `author` param gets the quote image of a given author. \n',
      operationId: 'getQuoteImageSearch',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .put('/quote/like', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.putQuoteLikeQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description:
        "Like the given Quote as a user of the API Key. Some clients don't cleanly support `PUT`, in such scenarios use the `POST` version of this.",
      operationId: 'putQuoteLike',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/like', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteLikeQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description:
        "Like the given Quote as a user of the API Key. Same as `PUT` but a convenient alias for those clients that don't support `PUT` cleanly.",
      operationId: 'postQuoteLike',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .delete('/quote/like', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.deleteQuoteLikeQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description: 'Remove the Like for the given Quote as a user of the API Key.',
      operationId: 'deleteQuoteLike',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteListQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description: 'Get the list of quotes in your private collection.',
      operationId: 'getQuoteList',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/random', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteRandomQuery,
    response: { 200: 'QuoteResponse', 401: t.Void() },
    detail: {
      tags: ['Quote'],
      description:
        'Gets a `Random Quote`. When you are in a hurry this is what you call to get a random famous quote.',
      operationId: 'getQuoteRandom',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .get('/quote/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.getQuoteSearchQuery,
    response: { 200: 'QuoteResponse', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quote'],
      description:
        'Search for a `Quote` in They Said So platform. Optional `category` , `author`, `minlength`, `maxlength` params determines the filters applied while searching for the quote. ',
      operationId: 'getQuoteSearch',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/tags/add', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteTagsAddQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description: 'Add a tag to a given Quote.',
      operationId: 'postQuoteTagsAdd',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
  .post('/quote/tags/remove', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuoteModel.postQuoteTagsRemoveQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Private Quotes'],
      description: 'Remove a tag from a given quote.',
      operationId: 'postQuoteTagsRemove',
      security: [{ 'X-TheySaidSo-Api-Secret': [] }],
    },
  })
