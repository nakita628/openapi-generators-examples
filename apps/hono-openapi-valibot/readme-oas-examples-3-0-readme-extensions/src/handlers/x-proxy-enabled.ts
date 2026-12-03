import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const xProxyEnabledHandler = new Hono()
  .post(
    '/x-proxy-enabled',
    describeRoute({
      operationId: 'x-readme_proxy-enabled',
      summary:
        'Disable funneling requests through our CORS proxy with the "x-readme.proxy-enabled" extension',
      description:
        'When `x-readme.proxy-enabled` is set to `false` all requests from the interactive API Explorer will be funneled directly to the configured server URL, otherwise they will be piped through our proxy to allow [CORS-enabled](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) requests for you.\n\nhttps://docs.readme.com/docs/openapi-extensions#cors-proxy-enabled',
      tags: ['Toggling our CORS proxy'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/x-proxy-enabled',
    describeRoute({
      operationId: 'x-proxy-enabled',
      summary:
        'Disable funneling requests through our CORS proxy with the "x-proxy-enabled" extension',
      description:
        'When `x-proxy-enabled` is set to `false` all requests from the interactive API Explorer will be funneled directly to the configured server URL, otherwise they will be piped through our proxy to allow [CORS-enabled](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) requests for you.\n\n> If this is present alongside `x-readme.proxy-enabled` then the `x-readme.proxy-enabled` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#cors-proxy-enabled',
      tags: ['Toggling our CORS proxy'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
