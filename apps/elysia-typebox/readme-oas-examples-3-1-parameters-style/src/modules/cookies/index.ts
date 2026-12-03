import { Elysia } from 'elysia'
import { CookiesModel } from './model'

export const cookies = new Elysia().get('/cookies', ({ cookie }) => { throw new Error('Not implemented') }, {
  cookie: CookiesModel.cookies_standardCookie,
  detail: {
    tags: ['Cookie'],
    summary: 'Standard (no style)',
    description:
      'Support and handling of cookie parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
    operationId: 'cookies_standard',
  },
})
