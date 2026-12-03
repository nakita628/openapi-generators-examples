import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  TagsModelsContractsTagResponseSchema,
} from '../components'

export const forumHandler = new Hono()
  .get(
    '/Forum/GetCoreTopicsPaged/:page/:sort/:quickDate/:categoryFilter/',
    describeRoute({
      deprecated: false,
      description: 'Gets a listing of all topics marked as part of the core group.',
      operationId: 'Forum.GetCoreTopicsPaged',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryFilter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          quickDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ locales: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetForumTagSuggestions/',
    describeRoute({
      deprecated: false,
      description:
        'Gets tag suggestions based on partial text entry, matching them with other tags previously used in the forums.',
      operationId: 'Forum.GetForumTagSuggestions',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(
                      Schema.Array(TagsModelsContractsTagResponseSchema),
                    ),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ partialtag: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetPostAndParent/:childPostId/',
    describeRoute({
      deprecated: false,
      description: 'Returns the post specified and its immediate parent.',
      operationId: 'Forum.GetPostAndParent',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          childPostId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ showbanned: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetPostAndParentAwaitingApproval/:childPostId/',
    describeRoute({
      deprecated: false,
      description:
        'Returns the post specified and its immediate parent of posts that are awaiting approval.',
      operationId: 'Forum.GetPostAndParentAwaitingApproval',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          childPostId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ showbanned: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetPostsThreadedPaged/:parentPostId/:page/:pageSize/:replySize/:getParentPost/:rootThreadMode/:sortMode/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a thread of posts at the given parent, optionally returning replies to those posts as well as the original parent.',
      operationId: 'Forum.GetPostsThreadedPaged',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          getParentPost: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          parentPostId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          replySize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          rootThreadMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          sortMode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ showbanned: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetPostsThreadedPagedFromChild/:childPostId/:page/:pageSize/:replySize/:rootThreadMode/:sortMode/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a thread of posts starting at the topicId of the input childPostId, optionally returning replies to those posts as well as the original parent.',
      operationId: 'Forum.GetPostsThreadedPagedFromChild',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          childPostId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          replySize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          rootThreadMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          sortMode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ showbanned: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetTopicForContent/:contentId/',
    describeRoute({
      deprecated: false,
      description: "Gets the post Id for the given content item's comments, if it exists.",
      operationId: 'Forum.GetTopicForContent',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                    ),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/GetTopicsPaged/:page/:pageSize/:group/:sort/:quickDate/:categoryFilter/',
    describeRoute({
      deprecated: false,
      description: 'Get topics from any forum.',
      operationId: 'Forum.GetTopicsPaged',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryFilter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          group: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          quickDate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locales: Schema.optionalKey(Schema.String),
          tagstring: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Forum/Poll/:topicId/',
    describeRoute({
      deprecated: false,
      description: 'Gets the specified forum poll.',
      operationId: 'Forum.GetPoll',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(ForumPostSearchResponseSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Forum/Recruit/Summaries/',
    describeRoute({
      deprecated: false,
      description:
        'Allows the caller to get a list of to 25 recruitment thread summary information objects.',
      operationId: 'Forum.GetRecruitmentThreadSummaries',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(Schema.Array(ForumForumRecruitmentDetailSchema)),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
