import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreateAWireDrawdownRequestParametersSchema } from '../components'

export const wireDrawdownRequestsHandler = new Hono()
  .get(
    '/wire_drawdown_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_drawdown_requests',
    sValidator('json', Schema.toStandardSchemaV1(CreateAWireDrawdownRequestParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_drawdown_requests/:wire_drawdown_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wire_drawdown_request_id: Schema.String.annotate({
            description: 'The identifier of the Wire Drawdown Request to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
