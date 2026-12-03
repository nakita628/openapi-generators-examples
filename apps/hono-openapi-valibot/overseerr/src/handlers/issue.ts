import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(IssueSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        take: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified']), 'added'),
        filter: v.optional(v.picklist(['all', 'open', 'resolved']), 'open'),
        requestedBy: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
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
      v.partial(v.object({ issueType: v.number(), message: v.string(), mediaId: v.number() })),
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
                v.partial(
                  v.object({
                    total: v.number(),
                    video: v.number(),
                    audio: v.number(),
                    subtitles: v.number(),
                    others: v.number(),
                    open: v.number(),
                    closed: v.number(),
                  }),
                ),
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
      v.object({
        issueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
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
    validator('param', v.object({ issueId: v.string() })),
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
      v.object({
        issueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator('json', v.object({ message: v.string() })),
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
      v.object({
        issueId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.picklist(['open', 'resolved']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
