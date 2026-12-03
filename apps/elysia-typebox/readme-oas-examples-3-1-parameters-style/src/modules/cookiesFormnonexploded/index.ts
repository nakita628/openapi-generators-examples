import { Elysia } from 'elysia'
import { CookiesFormnonexplodedModel } from './model'

export const cookiesFormnonexploded = new Elysia().get(
  '/cookies#formNonExploded',
  ({ cookie }) => { throw new Error('Not implemented') },
  {
    cookie: CookiesFormnonexplodedModel.cookies_form_nonExplodedCookie,
    detail: {
      tags: ['Cookie'],
      summary: 'Form (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
      operationId: 'cookies_form_nonExploded',
    },
  },
)
