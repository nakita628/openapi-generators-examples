import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  name: 'string',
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
