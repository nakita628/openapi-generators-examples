import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const chartHandler = new Hono()
  .get(
    '/chart',
    tbValidator(
      'query',
      Type.Object({
        chart: Type.Optional(Type.String()),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.String()),
        backgroundColor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart',
    tbValidator(
      'json',
      Type.Object({
        backgroundColor: Type.Optional(
          Type.String({ description: 'The background color of the chart.' }),
        ),
        chart: Type.Optional(
          Type.Object({}, { description: 'The chart configuration in JSON format.' }),
        ),
        format: Type.Optional(
          Type.String({
            description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
          }),
        ),
        height: Type.Optional(Type.Integer({ description: 'The height of the chart in pixels.' })),
        width: Type.Optional(Type.Integer({ description: 'The width of the chart in pixels.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
