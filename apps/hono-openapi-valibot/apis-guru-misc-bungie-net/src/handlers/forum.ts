import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        categoryFilter: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        quickDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        sort: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ locales: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(TagsModelsContractsTagResponseSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
    validator('query', v.partial(v.object({ partialtag: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        childPostId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ showbanned: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        childPostId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ showbanned: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        getParentPost: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        parentPostId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        replySize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        rootThreadMode: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        sortMode: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ showbanned: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        childPostId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        replySize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        rootThreadMode: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        sortMode: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ showbanned: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        contentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        categoryFilter: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        group: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        quickDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        sort: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ locales: v.string(), tagstring: v.string() }))),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: ForumPostSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
      v.object({
        topicId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(ForumForumRecruitmentDetailSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
