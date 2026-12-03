import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../components'

export const scriptLanguageHandler = new Hono().get(
  '/_script_language',
  describeRoute({
    tags: ['script'],
    summary: 'Get script languages',
    description:
      'Get a list of available script types, languages, and contexts.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
    operationId: 'get-script-languages',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              type({
                language_contexts: type(GlobalGetScriptLanguagesLanguageContextSchema).array(),
                types_allowed: 'string[]',
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
