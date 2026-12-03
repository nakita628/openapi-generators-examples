import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConnectorderListSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const orderRequiresDeliveryAcceptanceHandler = new Hono().put(
  '/order-requires-delivery-acceptance',
  describeRoute({
    description:
      'This webhook will be invoked when we have determined that an order is required acceptance for delivery. Upon receiving the request, the order should be scheduled for pickup by a courier/driver. We expect an immediate `201` response from this webhook to denote that you have received the request.',
    responses: {
      '201': {
        description:
          'In the event of successful handling of the request, a 201 status code should be returned, indicating acknowledgement of transmission success.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  errors: Type.Optional(
                    Type.Array(
                      Type.Object({
                        code: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('outside_hours'),
                              Type.Literal('too_busy'),
                              Type.Literal('too_far'),
                              Type.Literal('not_supported'),
                              Type.Literal('bad_address'),
                              Type.Literal('bad_request'),
                              Type.Literal('restaurant_not_configured'),
                              Type.Literal('duplicate'),
                              Type.Literal('other'),
                            ],
                            {
                              description:
                                "<p>Each code should be selected from the following list of valid reasons.</p><table><tr><th>code</th><th>explanation</th></tr><tr><td>`outside_hours`</td><td>Delivery partner is closed and not accepting requests.</td></tr><tr><td>`too_busy`</td><td>Delivery partner does not have enough capacity to accept this request.</td></tr><tr><td>`too_far`</td><td>The customer is too far away from the restaurant, either by time or distance.</td></tr><tr><td>`not_supported`</td><td>Delivery partner is currently unable to deliver to the customer's location.</td></tr><tr><td>`bad_address`</td><td>The order contains an address that could not be processed or understood.</td></tr><tr><td>`bad_request`</td><td>The order format is invalid or the order contains required data or information that cannot be processed.</td></tr><tr><td>`restaurant_not_configured`</td><td>Delivery partner is not configured to accept requests for given restaurant.</td></tr><tr><td>`duplicate`</td><td>The request has already been processed before.</td></tr><tr><td>`other`</td><td>Any validation failure or unexpected error not covered by the above codes.</td></tr></table>",
                            },
                          ),
                        ),
                        message: Type.Optional(
                          Type.String({
                            description:
                              '<p>The accompanying message should, in each case, provide an explanation of the specific problem that was experienced.</p><br/><p>Please note that the accompanying explanatory text are part of the code is only intended as an explanation of each reason code - and should not be returned to us as the message.</p>',
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description:
          'In the case that the order cannot be accepted, an appropriate HTTP status code, such as 400 (Bad request) or 500 (Internal server error) should be returned.  In addition to the HTTP status code, a specific reason code and explanatory message should be provided within the response body',
      },
    },
    summary: 'Order requires delivery acceptance',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(ConnectorderListSchema)),
  (c) => { throw new Error('Not implemented') },
)
