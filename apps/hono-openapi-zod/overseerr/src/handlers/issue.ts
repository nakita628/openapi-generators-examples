import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PageInfoSchema, IssueSchema } from '../components'

export const issueHandler = new Hono()
  .get(
    '/issue',
    describeRoute({
      summary: 'Get all issues',
      description: 'Returns a list of issues in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issues returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pageInfo: PageInfoSchema.exactOptional(),
                  results: z.array(IssueSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        filter: z.enum(['all', 'open', 'resolved']).default('open').exactOptional(),
        requestedBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [1] }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue',
    describeRoute({
      summary: 'Create new issue',
      description: 'Creates a new issue\n',
      tags: ['issue'],
      responses: {
        '201': {
          description: 'Succesfully created the issue',
          content: { 'application/json': { schema: resolver(IssueSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        issueType: z.number().exactOptional(),
        message: z.string().exactOptional(),
        mediaId: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue/count',
    describeRoute({
      summary: 'Gets issue counts',
      description:
        'Returns the number of open and closed issues, as well as the number of issues of each type.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issue counts returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.number().exactOptional(),
                  video: z.number().exactOptional(),
                  audio: z.number().exactOptional(),
                  subtitles: z.number().exactOptional(),
                  others: z.number().exactOptional(),
                  open: z.number().exactOptional(),
                  closed: z.number().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue/:issueId',
    describeRoute({
      summary: 'Get issue',
      description: 'Returns a single issue in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issues returned',
          content: { 'application/json': { schema: resolver(IssueSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        issueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue/:issueId',
    describeRoute({
      summary: 'Delete issue',
      description:
        'Removes an issue. If the user has the `MANAGE_ISSUES` permission, any issue can be removed. Otherwise, only a users own issues can be removed.',
      tags: ['issue'],
      responses: { '204': { description: 'Succesfully removed issue' } },
    }),
    validator('param', z.object({ issueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/comment',
    describeRoute({
      summary: 'Create a comment',
      description: 'Creates a comment and returns associated issue in JSON format.\n',
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issue returned with new comment',
          content: { 'application/json': { schema: resolver(IssueSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        issueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    validator('json', z.object({ message: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/:status',
    describeRoute({
      summary: "Update an issue's status",
      description:
        "Updates an issue's status to approved or declined. Also returns the issue in a JSON object.\n\nRequires the `MANAGE_ISSUES` permission or `ADMIN`.\n",
      tags: ['issue'],
      responses: {
        '200': {
          description: 'Issue status changed',
          content: { 'application/json': { schema: resolver(IssueSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        issueId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['open', 'resolved']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
