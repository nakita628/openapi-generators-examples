import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description:
      'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String),
                  propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                  propWithWriteOnly: Schema.optionalKey(
                    Schema.String.annotate({ writeOnly: true }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        propWithWriteOnly: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
