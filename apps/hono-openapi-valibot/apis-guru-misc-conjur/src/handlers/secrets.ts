import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  BadRequestResponse,
  InadequatePrivilegesResponse,
  ResourceNotFoundResponse,
  ResourcesNotFoundResponse,
  UnauthorizedErrorResponse,
  UnprocessableEntityResponse,
} from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      description:
        'Fetches multiple secret values in one invocation. It’s faster to fetch secrets in batches than to fetch them one at a time.',
      operationId: 'getSecrets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({}),
                  v.metadata({
                    examples: [
                      {
                        'myorg:variable:secret1': 'secret1Value',
                        'myorg:variable:secret2': 'secret2Value',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'The batch secret values',
        },
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourcesNotFoundResponse,
        '406': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Issue encoding secret into JSON format',
        },
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Fetch multiple secrets',
      tags: ['secrets'],
    }),
    validator(
      'query',
      v.object({
        variable_ids: v.pipe(
          v.string(),
          v.description(
            'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
          ),
          v.metadata({ examples: ['myorg:variable:secret1,myorg:variable:secret1'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
          'accept-encoding': v.literal('base64'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:account/:kind/:identifier',
    describeRoute({
      description:
        'Fetches the value of a secret from the specified Secret. The latest version\nwill be retrieved unless the version parameter is specified. The twenty most recent secret versions are retained.\n\nThe secret data is returned in the response body.\n\nNote: Conjur will allow you to add a secret to any resource, but the best practice is to store\nand retrieve secret data only using Secret resources.\n',
      operationId: 'getSecret',
      responses: {
        '200': {
          content: {
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['supersecret'] }))),
            },
          },
          description: 'The secret value was added successfully',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Fetches the value of a secret from the specified Secret.',
      tags: ['secrets'],
    }),
    validator(
      'param',
      v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Version of the resource (Conjur keeps the last 20 versions of a secret)',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:account/:kind/:identifier',
    describeRoute({
      description:
        'Creates a secret value within the specified Secret.\n\n\nNote: Conjur will allow you to add a secret to any resource, but the\nbest practice is to store and retrieve secret data only using Secret resources.\n',
      operationId: 'createSecret',
      responses: {
        '201': { description: 'The secret value was added successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Creates a secret value within the specified variable.',
      tags: ['secrets'],
    }),
    validator(
      'param',
      v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    validator('query', v.partial(v.object({ expirations: v.string() }))),
    validator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
