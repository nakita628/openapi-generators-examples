import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AnnunciatorMessageTypeSchema, MessageViewModelSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Message/message/:annunciator/current',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageViewModelSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MessageViewModelSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MessageViewModelSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'Not Found' },
      },
      summary: 'Return the current message by annunciator type',
      tags: ['Message'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ annunciator: AnnunciatorMessageTypeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Message/message/:annunciator/:date',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageViewModelSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MessageViewModelSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MessageViewModelSchema)) },
          },
          description: 'Latest message for given annunciator was issued before specified date',
        },
        '400': { description: "Date provided wasn't in a valid format" },
        '404': { description: 'No message for given annunciator was issued before specified date' },
      },
      summary: 'Return the most recent message by annunciator after date time specified',
      tags: ['Message'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          annunciator: AnnunciatorMessageTypeSchema,
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
