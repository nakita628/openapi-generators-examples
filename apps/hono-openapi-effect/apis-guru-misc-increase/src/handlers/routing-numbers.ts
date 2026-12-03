import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, RoutingNumberListSchema } from '../components'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  describeRoute({
    description:
      'You can use this API to confirm if a routing number is valid, such as when a user is providing you with bank account details. Since routing numbers uniquely identify a bank, this will always return 0 or 1 entry. In Sandbox, the only valid routing number for this method is 110000000.',
    operationId: 'list_routing_numbers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RoutingNumberListSchema)),
          },
        },
        description: 'Routing Number List',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'List Routing Numbers',
  }),
  validator(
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
        routing_number: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 9, {
            expected: 'a string of 9 characters',
          }),
        ).annotate({ description: 'Filter financial institutions by routing number.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
