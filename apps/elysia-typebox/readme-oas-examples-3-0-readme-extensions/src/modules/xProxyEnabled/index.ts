import { Elysia, t } from 'elysia'
import { XProxyEnabledModel } from './model'

export const xProxyEnabled = new Elysia()
  .post('/x-proxy-enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Toggling our CORS proxy'],
      summary:
        'Disable funneling requests through our CORS proxy with the "x-readme.proxy-enabled" extension',
      description:
        'When `x-readme.proxy-enabled` is set to `false` all requests from the interactive API Explorer will be funneled directly to the configured server URL, otherwise they will be piped through our proxy to allow [CORS-enabled](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) requests for you.\n\nhttps://docs.readme.com/docs/openapi-extensions#cors-proxy-enabled',
      operationId: 'x-readme_proxy-enabled',
    },
  })
  .patch('/x-proxy-enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Toggling our CORS proxy'],
      summary:
        'Disable funneling requests through our CORS proxy with the "x-proxy-enabled" extension',
      description:
        'When `x-proxy-enabled` is set to `false` all requests from the interactive API Explorer will be funneled directly to the configured server URL, otherwise they will be piped through our proxy to allow [CORS-enabled](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) requests for you.\n\n> If this is present alongside `x-readme.proxy-enabled` then the `x-readme.proxy-enabled` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#cors-proxy-enabled',
      operationId: 'x-proxy-enabled',
    },
  })
