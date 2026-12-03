import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    name: Schema.String,
                  }),
                ),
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
