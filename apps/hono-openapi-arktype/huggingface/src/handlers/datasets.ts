import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:namespace/:repo/resolve/:rev/:path',
    describeRoute({
      description: 'This endpoint requires to follow redirection',
      summary: 'Resolve a file',
      tags: ['datasets'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  hash: type('string').describe('The XET hash of the file'),
                  refreshUrl: type('string').describe('The XET auth URL for the file'),
                  reconstructionUrl: type('string').describe(
                    'The XET reconstruction URL for the file',
                  ),
                  etag: type('string').describe('The ETag of the file'),
                  size: type('number').describe('The size of the file'),
                  '+': 'reject',
                }),
              ),
            },
          },
          description:
            'The XET file info only available if the accept header is set to application/vnd.xet-fileinfo+json',
        },
        '302': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Redirection to file',
        },
        '304': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Not modified',
        },
        '307': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Redirection to Xet endpoint',
        },
      },
    }),
    validator(
      'param',
      type({
        namespace: 'string',
        repo: 'string',
        rev: 'string',
        path: type('string').describe('Wildcard path parameter'),
      }),
    ),
    validator(
      'header',
      type({
        'range?': type('string').describe('The range in bytes of the file to download'),
        'accept?': type("'application/vnd.xet-fileinfo+json'").describe(
          'Returns json information about the XET file info - if the file is a xet file',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:namespace/:repo/ask-access',
    describeRoute({
      description:
        'Request access to a gated repository. The fields requested by repository card metadata (https://huggingface.co/docs/hub/en/models-gated#customize-requested-information)',
      summary: 'Request access',
      tags: ['datasets'],
      responses: {
        '303': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Redirection to the repo',
        },
      },
    }),
    validator('param', type({ namespace: 'string', repo: 'string' })),
    validator('json', type({ '[string]': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:namespace/:repo/user-access-report',
    describeRoute({
      description: 'Export a report of all access requests for a gated repository',
      summary: 'Export access report',
      tags: ['datasets'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'The report of all access requests for a gated repository',
          headers: {
            'Content-Disposition': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema', type: 'string' },
              description: 'The filename of the report',
            },
          },
        },
      },
    }),
    validator('param', type({ namespace: 'string', repo: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
