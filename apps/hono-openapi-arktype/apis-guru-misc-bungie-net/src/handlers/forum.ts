import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        categoryFilter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        quickDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'locales?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type(TagsModelsContractsTagResponseSchema).array(),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Forum'],
    }),
    validator('query', type({ 'partialtag?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'showbanned?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'showbanned?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        getParentPost: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        parentPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        replySize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        rootThreadMode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        sortMode: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'showbanned?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        childPostId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        replySize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        rootThreadMode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        sortMode: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'showbanned?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        contentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        categoryFilter: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        group: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        pageSize: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        quickDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sort: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'locales?': 'string', 'tagstring?': 'string' })),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ForumPostSearchResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
      type({
        topicId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type(ForumForumRecruitmentDetailSchema).array(),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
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
