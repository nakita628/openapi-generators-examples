import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnsubscribeAddressSchema, UnsubscribeAddressRequestSchema } from '../components'

export const unsubscribeAddressHandler = new Hono().post(
  '/unsubscribeAddress',
  describeRoute({
    deprecated: false,
    description:
      'Deletes an existing subscription/IPN for the given address (and contractaddress).',
    operationId: 'unsubscribeAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
              deleted: true,
              ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
              ok: true,
              url: 'https://yoururl.com/ipnreceiver.php',
            },
            schema: resolver(Schema.toStandardSchemaV1(UnsubscribeAddressSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'unsubscribeAddress',
    tags: ['Subscription/IPN Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UnsubscribeAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
