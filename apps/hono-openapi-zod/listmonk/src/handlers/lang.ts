import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { LanguagePackSchema } from '../components'

export const langHandler = new Hono().get(
  '/lang/:lang',
  describeRoute({
    tags: ['Miscellaneous'],
    description: 'returns the JSON language pack given the language code',
    operationId: 'getI18nLang',
    responses: {
      '200': {
        description: 'requested language pack',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: LanguagePackSchema.exactOptional() })),
          },
        },
      },
    },
  }),
  validator('param', z.object({ lang: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
