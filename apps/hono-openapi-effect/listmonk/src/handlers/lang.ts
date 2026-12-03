import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: Schema.optionalKey(LanguagePackSchema) }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
