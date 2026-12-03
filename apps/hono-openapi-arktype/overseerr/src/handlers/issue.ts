import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'pageInfo?': PageInfoSchema, 'results?': type(IssueSchema).array() }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'take?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'skip?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'sort?': "'added' | 'modified'",
        'filter?': "'all' | 'open' | 'resolved'",
        'requestedBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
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
    validator('json', type({ 'issueType?': 'number', 'message?': 'string', 'mediaId?': 'number' })),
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
                type({
                  'total?': 'number',
                  'video?': 'number',
                  'audio?': 'number',
                  'subtitles?': 'number',
                  'others?': 'number',
                  'open?': 'number',
                  'closed?': 'number',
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
      type({
        issueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    validator('param', type({ issueId: 'string' })),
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
      type({
        issueId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('json', type({ message: 'string' })),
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
    validator('param', type({ issueId: 'string', status: "'open' | 'resolved'" })),
    (c) => { throw new Error('Not implemented') },
  )
