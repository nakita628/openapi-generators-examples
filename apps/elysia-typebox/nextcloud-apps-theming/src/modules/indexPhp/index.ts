import { Elysia, t } from 'elysia'
import { BackgroundSchema, OCSMetaSchema } from '../../components/schemas'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia()
  .model({ Background: BackgroundSchema, OCSMeta: OCSMetaSchema })
  .get('/index.php/apps/theming/image/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.themingGetImageParams,
    query: IndexPhpModel.themingGetImageQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['theming'],
      summary: 'Get an image',
      operationId: 'theming-get-image',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/apps/theming/manifest/:app', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.themingGetManifestParams,
    response: {
      200: IndexPhpModel.themingGetManifestResponse200,
      404: IndexPhpModel.themingGetManifestResponse404,
    },
    detail: {
      tags: ['theming'],
      summary: 'Get the manifest for an app',
      operationId: 'theming-get-manifest',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/apps/theming/favicon/:app', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.iconGetFaviconParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['icon'],
      summary: 'Return a 32x32 favicon as png',
      operationId: 'icon-get-favicon',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/apps/theming/icon/:app', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.iconGetTouchIconParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['icon'],
      summary: 'Return a 512x512 icon for touch devices',
      operationId: 'icon-get-touch-icon',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/apps/theming/img/:app/:image', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.iconGetThemedIconParams,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['icon'],
      summary: 'Get a themed icon',
      operationId: 'icon-get-themed-icon',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/apps/theming/background', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: IndexPhpModel.userThemeGetBackgroundHeaders,
    response: {
      200: t.Void(),
      401: IndexPhpModel.userThemeGetBackgroundResponse401,
      404: t.Void(),
    },
    detail: {
      tags: ['user_theme'],
      summary: 'Get the background image',
      operationId: 'user_theme-get-background',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/apps/theming/background/:type', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.userThemeSetBackgroundParams,
    headers: IndexPhpModel.userThemeSetBackgroundHeaders,
    body: IndexPhpModel.userThemeSetBackgroundBody,
    response: {
      200: 'Background',
      400: IndexPhpModel.userThemeSetBackgroundResponse400,
      401: IndexPhpModel.userThemeSetBackgroundResponse401,
      500: IndexPhpModel.userThemeSetBackgroundResponse500,
    },
    detail: {
      tags: ['user_theme'],
      summary: 'Set the background',
      operationId: 'user_theme-set-background',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/index.php/apps/theming/background/custom', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: IndexPhpModel.userThemeDeleteBackgroundHeaders,
    response: { 200: 'Background', 401: IndexPhpModel.userThemeDeleteBackgroundResponse401 },
    detail: {
      tags: ['user_theme'],
      summary: 'Delete the background',
      operationId: 'user_theme-delete-background',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
