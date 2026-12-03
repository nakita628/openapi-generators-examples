import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
      z.object({
        categoryFilter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        quickDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sort: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ locales: z.string().exactOptional() })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.array(TagsModelsContractsTagResponseSchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
    validator('query', z.object({ partialtag: z.string().exactOptional() })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
    validator('param', z.object({ childPostId: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ showbanned: z.string().exactOptional() })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
    validator('param', z.object({ childPostId: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ showbanned: z.string().exactOptional() })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
      z.object({
        getParentPost: z.stringbool(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        parentPostId: z.coerce.bigint().pipe(z.int64()),
        replySize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        rootThreadMode: z.stringbool(),
        sortMode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ showbanned: z.string().exactOptional() })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
      z.object({
        childPostId: z.coerce.bigint().pipe(z.int64()),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        replySize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        rootThreadMode: z.stringbool(),
        sortMode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ showbanned: z.string().exactOptional() })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
    validator('param', z.object({ contentId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
      z.object({
        categoryFilter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        group: z.coerce.bigint().pipe(z.int64()),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pageSize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        quickDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sort: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ locales: z.string().exactOptional(), tagstring: z.string().exactOptional() }),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: ForumPostSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
    validator('param', z.object({ topicId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.array(ForumForumRecruitmentDetailSchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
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
