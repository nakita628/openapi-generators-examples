import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EcSchema } from '../components'

export const ecHandler = new Hono().get(
  '/ec',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(EcSchema) },
          'application/x-yaml': { schema: resolver(EcSchema) },
          'application/xml': { schema: resolver(EcSchema) },
        },
        description: 'The password analysis, including the calculated entropy.',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**\n' },
    },
    summary:
      'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
  }),
  validator(
    'query',
    v.object({
      password: v.string(),
      outputFormat: v.optional(v.string()),
      penalty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      reqId: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
