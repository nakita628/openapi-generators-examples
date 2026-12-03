import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LanguageSchema } from '../components'

export const findPlacesPrefixHandler = new Hono().get(
  '/find_places_prefix',
  sValidator(
    'query',
    type({
      text: type('string').describe('Place name or ZIP code'),
      'language?': LanguageSchema.describe(
        'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
      ),
      'key?': type('string').describe(
        'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
