import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  describeRoute({
    deprecated: false,
    operationId: 'requestApiKey',
    responses: { '200': { description: '', headers: {} } },
    servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
    summary: 'requestApiKey',
    tags: ['Request Api Key'],
  }),
  validator(
    'form',
    v.object({
      apiKey_l1: v.pipe(
        v.string(),
        v.description('Api Key for client'),
        v.metadata({ examples: ['qNahlSrEaduQ'] }),
      ),
      apiKey_l2: v.pipe(
        v.string(),
        v.description('Integration Partner Api Key'),
        v.metadata({ examples: ['eCqMeAfaDBWG'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('User email'),
        v.metadata({ examples: ['abcd@gmail.com'] }),
      ),
      password: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('User password'),
        v.metadata({ examples: [234] }),
      ),
      userFirstName: v.pipe(
        v.string(),
        v.description('User first name'),
        v.metadata({ examples: ['usman'] }),
      ),
      userLastName: v.pipe(
        v.string(),
        v.description('User last name'),
        v.metadata({ examples: ['ch'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
