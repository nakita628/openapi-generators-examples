import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                  name: z.string(),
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
