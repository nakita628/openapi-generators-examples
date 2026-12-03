import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ChannelTypeSchema,
  ConversationIdSchema,
  LegIdSchema,
  LegStateSchema,
  PageSizeSchema,
  RecordIndexSchema,
  TimestampLegEndTimeSchema,
  TimestampLegStartTimeSchema,
  SuccessEmptyJSONResponse,
} from '../components'

export const legsHandler = new Hono()
  .get(
    '/legs',
    describeRoute({
      operationId: 'listLegs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _embedded: Schema.Struct({
                      legs: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            _embedded: Schema.optionalKey(Schema.Struct({})),
                            _links: Schema.optionalKey(Schema.Struct({})),
                            conversation_uuid: Schema.optionalKey(ConversationIdSchema),
                            from: Schema.optionalKey(Schema.Struct({})),
                            start_end: Schema.optionalKey(TimestampLegEndTimeSchema),
                            start_time: Schema.optionalKey(TimestampLegStartTimeSchema),
                            state: Schema.optionalKey(LegStateSchema),
                            to: Schema.optionalKey(Schema.Struct({})),
                            type: Schema.optionalKey(ChannelTypeSchema),
                            uuid: LegIdSchema,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            ['name', 'href'].every((key) => key in input),
                          ),
                        ),
                      ),
                    }).annotate({
                      description:
                        'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                    }),
                    _links: Schema.Struct({
                      self: Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
                    }),
                    count: Schema.Number.annotate({
                      description: 'The total number of records returned by your request.',
                      jsonSchemaExamples: ['100'],
                    }),
                    page_size: PageSizeSchema,
                    record_index: RecordIndexSchema,
                  }).annotate({
                    description: 'List Legs Response Payload Object',
                    jsonSchemaExamples: [
                      {
                        _embedded: {
                          legs: [
                            {
                              _links: {
                                self: {
                                  href: 'https://api.nexmo.com/v0.1/legs/2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                                },
                              },
                              conversation_uuid: 'CON-511d076b-9d39-498c-baa7-b7a4bfbd6e32',
                              end_time: '',
                              from: { type: 'app' },
                              rtc: {
                                session_id: 'SES-84ebef0d-321a-47e6-8446-f4fcc5ca74b9',
                                state: 'terminated',
                              },
                              start_time: '',
                              status: 'completed',
                              to: { type: 'app' },
                              type: 'app',
                              uuid: '2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                            },
                          ],
                        },
                        _links: { self: { href: 'https://api.nexmo.com/v0.1/legs' } },
                        count: 1,
                        page_size: 10,
                        record_index: 0,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'List Legs Successfully',
        },
      },
      summary: 'List legs',
      tags: ['leg'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legs/:leg_id',
    describeRoute({
      operationId: 'deleteLeg',
      responses: { '200': SuccessEmptyJSONResponse },
      summary: 'Delete a leg',
      tags: ['leg'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ leg_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
