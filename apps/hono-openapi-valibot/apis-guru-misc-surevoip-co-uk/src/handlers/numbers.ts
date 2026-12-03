import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const numbersHandler = new Hono()
  .get(
    '/numbers',
    describeRoute({
      responses: { '200': { description: 'OK' } },
      security: [],
      summary: 'List available SureVoIP Ofcom number allocations for purchase',
      tags: ['numbers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/numbers/areacodes',
    describeRoute({
      description: 'You can search by area name, area code or filter using both.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  name: v.string(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Search available numbers by areacode',
      tags: ['areacodes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
