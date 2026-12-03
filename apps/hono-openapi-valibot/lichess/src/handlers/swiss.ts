import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  describeRoute({
    operationId: 'swissTrf',
    summary: 'Export TRF of a Swiss tournament',
    description:
      'Download a tournament in the Tournament Report File format, the FIDE standard.\nDocumentation: <https://www.fide.com/FIDE/handbook/C04Annex2_TRF16.pdf>\nExample: <https://lichess.org/swiss/j8rtJ5GL.trf>\n',
    tags: ['Tournaments (Swiss)'],
    security: [],
    responses: {
      '200': {
        description: 'The TRF representation of a Swiss tournament.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'text/plain': {
            schema: resolver(v.string()),
            examples: { default: { $ref: '#/components/examples/swiss-exportTrfOfSwiss.txt' } },
          },
        },
      },
    },
  }),
  validator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
