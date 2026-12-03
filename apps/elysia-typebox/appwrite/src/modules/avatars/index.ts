import { Elysia, t } from 'elysia'
import { AvatarsModel } from './model'

export const avatars = new Elysia()
  .get('/avatars/browsers/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AvatarsModel.avatarsGetBrowserParams,
    query: AvatarsModel.avatarsGetBrowserQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get browser icon',
      description:
        'You can use this endpoint to show different browser icons to your users. The code argument receives the browser code as it appears in your user [GET /account/sessions](https://appwrite.io/docs/references/cloud/client-web/account#getSessions) endpoint. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.',
      operationId: 'avatarsGetBrowser',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/avatars/credit-cards/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AvatarsModel.avatarsGetCreditCardParams,
    query: AvatarsModel.avatarsGetCreditCardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get credit card icon',
      description:
        'The credit card endpoint will return you the icon of the credit card provider you need. Use width, height and quality arguments to change the output settings.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
      operationId: 'avatarsGetCreditCard',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/avatars/favicon', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvatarsModel.avatarsGetFaviconQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get favicon',
      description:
        'Use this endpoint to fetch the favorite icon (AKA favicon) of any remote website URL.\n\nThis endpoint does not follow HTTP redirects.',
      operationId: 'avatarsGetFavicon',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/avatars/flags/:code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AvatarsModel.avatarsGetFlagParams,
    query: AvatarsModel.avatarsGetFlagQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get country flag',
      description:
        'You can use this endpoint to show different country flags icons to your users. The code argument receives the 2 letter country code. Use width, height and quality arguments to change the output settings. Country codes follow the [ISO 3166-1](https://en.wikipedia.org/wiki/ISO_3166-1) standard.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n',
      operationId: 'avatarsGetFlag',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/avatars/image', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvatarsModel.avatarsGetImageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get image from URL',
      description:
        'Use this endpoint to fetch a remote image URL and crop it to any image size you want. This endpoint is very useful if you need to crop and display remote images in your app or in case you want to make sure a 3rd party image is properly served using a TLS protocol.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 400x400px.\n\nThis endpoint does not follow HTTP redirects.',
      operationId: 'avatarsGetImage',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/avatars/initials', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvatarsModel.avatarsGetInitialsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get user initials',
      description:
        "Use this endpoint to show your user initials avatar icon on your website or app. By default, this route will try to print your logged-in user name or email initials. You can also overwrite the user name if you pass the 'name' parameter. If no name is given and no user is logged, an empty avatar will be returned.\n\nYou can use the color and background params to change the avatar colors. By default, a random theme will be selected. The random theme will persist for the user's initials when reloading the same theme will always return for the same initials.\n\nWhen one dimension is specified and the other is 0, the image is scaled with preserved aspect ratio. If both dimensions are 0, the API provides an image at source quality. If dimensions are not specified, the default size of image returned is 100x100px.\n",
      operationId: 'avatarsGetInitials',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/avatars/qr', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvatarsModel.avatarsGetQRQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['avatars'],
      summary: 'Get QR code',
      description:
        'Converts a given plain text to a QR code image. You can use the query parameters to change the size and style of the resulting image.\n',
      operationId: 'avatarsGetQR',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
