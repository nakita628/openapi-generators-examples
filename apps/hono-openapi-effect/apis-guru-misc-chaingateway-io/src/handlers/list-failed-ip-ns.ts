import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListFailedIPNsSchema } from '../components'

export const listFailedIpNsHandler = new Hono().post(
  '/listFailedIPNs',
  describeRoute({
    deprecated: false,
    description: 'Returns all subscriptions/IPNs created with an account.',
    operationId: 'listFailedIPNs',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              failed_ipns: [
                {
                  action: 'deposit',
                  amount: '496588.7771277759',
                  contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
                  ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
                  id: '17766',
                  timestamp: '2020-09-19 14:33:01',
                  url: 'https://yoururl.com/ipnreceiver.php',
                },
              ],
              ok: true,
            },
            schema: resolver(Schema.toStandardSchemaV1(ListFailedIPNsSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'listFailedIPNs',
    tags: ['Subscription/IPN Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
