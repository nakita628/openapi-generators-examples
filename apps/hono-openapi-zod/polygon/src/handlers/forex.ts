import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const forexHandler = new Hono().get(
  '/forex/v1/exchanges',
  describeRoute({
    description:
      'Global foreign exchange (FX) trading venues and market infrastructure, including electronic trading platforms, banks, and other institutions facilitating currency pair trading worldwide.',
    operationId: 'get_forex_v1_exchanges',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              count: 1,
              request_id: 1,
              results: [{ id: '48', name: 'Currency Banks 1', type: 'exchange' }],
              status: 'OK',
            },
            schema: resolver(
              z.object({
                next_url: z
                  .string()
                  .meta({
                    description: 'If present, this value can be used to fetch the next page.',
                  })
                  .exactOptional(),
                request_id: z
                  .string()
                  .meta({ description: 'A request id assigned by the server.' }),
                results: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Numeric identifier for the forex trading venue or institution.',
                        }),
                      name: z
                        .string()
                        .meta({
                          description:
                            'Full name of the foreign exchange trading venue, platform, or financial institution.',
                        }),
                      type: z
                        .string()
                        .meta({
                          description:
                            "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
                        }),
                    }),
                  )
                  .meta({ description: 'The results for this request.' }),
                status: z
                  .literal('OK')
                  .meta({ description: "The status of this request's response." }),
              }),
            ),
          },
          'application/vnd.apache.arrow.file': {
            schema: {
              description:
                "An Apache Arrow IPC file. Its record batch columns match the fields of the entries in the JSON response's `results` array.",
            },
          },
        },
        description: 'A list of results.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                error: z
                  .string()
                  .meta({ description: 'A message describing the source of the error.' }),
                request_id: z
                  .string()
                  .meta({ description: 'A request id assigned by the server.' }),
                status: z
                  .literal('ERROR')
                  .meta({ description: "The status of this request's response." }),
              }),
            ),
          },
        },
        description: 'An error message.',
      },
    },
    tags: ['global_forex'],
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
