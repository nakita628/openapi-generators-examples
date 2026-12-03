import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { Example15Schema } from '../components'

export const supportedLocalesHandler = new Hono().get(
  '/supported_locales',
  describeRoute({
    deprecated: false,
    description: 'Simply returns a list of all supported locales.',
    operationId: 'Locales',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              { display_string: 'Arabic - العربية', locale: 'ar' },
              { display_string: 'German - Deutsch', locale: 'de' },
              { display_string: 'English (United States)', locale: 'en-US' },
            ],
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Example15Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Locales',
    tags: ['Device Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
