import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      _embedded: Type.Object(
                        {
                          legs: Type.Array(
                            Type.Object({
                              _embedded: Type.Optional(Type.Object({})),
                              _links: Type.Optional(Type.Object({})),
                              conversation_uuid: Type.Optional(ConversationIdSchema),
                              from: Type.Optional(Type.Object({})),
                              start_end: Type.Optional(TimestampLegEndTimeSchema),
                              start_time: Type.Optional(TimestampLegStartTimeSchema),
                              state: Type.Optional(LegStateSchema),
                              to: Type.Optional(Type.Object({})),
                              type: Type.Optional(ChannelTypeSchema),
                              uuid: LegIdSchema,
                              name: Type.Unknown(),
                              href: Type.Unknown(),
                            }),
                          ),
                        },
                        {
                          description:
                            'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
                        },
                      ),
                      _links: Type.Object({
                        self: Type.Object({ href: Type.Optional(Type.String()) }),
                      }),
                      count: Type.Number({
                        description: 'The total number of records returned by your request.',
                        examples: ['100'],
                      }),
                      page_size: PageSizeSchema,
                      record_index: RecordIndexSchema,
                    },
                    {
                      description: 'List Legs Response Payload Object',
                      examples: [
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
                    },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ leg_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
