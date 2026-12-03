import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProjectSettingsSchema,
  TriggerPipelineRequestSchema,
  PipelineNotTriggeredResponseSchema,
  PipelineTriggeredResponseSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
  _403PermissionDeniedResponse,
  _404ProjectNotFoundResponse,
} from '../components'

export const projectHandler = new Hono()
  .get(
    '/project/:project-slug',
    describeRoute({
      summary: 'Get a project',
      description: 'Retrieves a project by project slug.',
      tags: ['Project'],
      operationId: 'getProjectBySlug',
      responses: {
        '200': {
          description: 'A project object',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    slug: v.pipe(
                      v.string(),
                      v.description(
                        'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
                      ),
                      v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the project'),
                      v.metadata({ examples: ['api-preview-docs'] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    organization_name: v.pipe(
                      v.string(),
                      v.description('The name of the organization the project belongs to'),
                      v.metadata({ examples: ['CircleCI-Public'] }),
                    ),
                    organization_slug: v.pipe(
                      v.string(),
                      v.description('The slug of the organization the project belongs to'),
                      v.metadata({ examples: ['gh/CircleCI-Public'] }),
                    ),
                    organization_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The id of the organization the project belongs to'),
                      v.metadata({ examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'] }),
                    ),
                    vcs_info: v.pipe(
                      v.object({
                        vcs_url: v.pipe(
                          v.string(),
                          v.description("URL to the repository hosting the project's code"),
                          v.metadata({
                            examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                          }),
                        ),
                        provider: v.pipe(
                          v.picklist(['Bitbucket', 'CircleCI', 'GitHub']),
                          v.description('The VCS provider'),
                        ),
                        default_branch: v.pipe(v.string(), v.metadata({ examples: ['main'] })),
                      }),
                      v.description(
                        'Information about the VCS that hosts the project source code.',
                      ),
                    ),
                  }),
                  v.description('NOTE: The definition of Project is subject to change.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug',
    describeRoute({
      summary: 'Delete a project',
      description: 'Deletes a project by project slug',
      tags: ['Project'],
      operationId: 'deleteProjectBySlug',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    message: v.pipe(v.string(), v.description('A human-readable message')),
                  }),
                  v.description('message response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key',
    describeRoute({
      summary: 'Get all checkout keys',
      description: 'Returns a sequence of checkout keys for `:project`.',
      tags: ['Project'],
      operationId: 'listCheckoutKeys',
      responses: {
        '200': {
          description: 'A sequence of checkout keys.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.pipe(
                      v.object({
                        'public-key': v.pipe(
                          v.string(),
                          v.description('A public SSH key.'),
                          v.metadata({ examples: ['ssh-rsa ...'] }),
                        ),
                        type: v.pipe(
                          v.picklist(['deploy-key', 'github-user-key']),
                          v.description(
                            'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                          ),
                          v.metadata({ examples: ['deploy-key'] }),
                        ),
                        fingerprint: v.pipe(
                          v.string(),
                          v.description('An SSH key fingerprint.'),
                          v.metadata({
                            examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
                          }),
                        ),
                        preferred: v.pipe(
                          v.boolean(),
                          v.description('A boolean value that indicates if this key is preferred.'),
                          v.metadata({ examples: [true] }),
                        ),
                        'created-at': v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The date and time the checkout key was created.'),
                          v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
                        ),
                      }),
                      v.description('A checkout key'),
                    ),
                  ),
                  next_page_token: v.pipe(
                    v.string(),
                    v.description(
                      'A token to pass as a `page-token` query parameter to return the next page of results.',
                    ),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator('query', v.partial(v.object({ digest: v.picklist(['sha256', 'md5']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/checkout-key',
    describeRoute({
      summary: 'Create a new checkout key',
      description:
        'Not available to projects that use GitLab or GitHub App. Creates a new checkout key. This API request is only usable with a user API token.\n                           Please ensure that you have authorized your account with GitHub before creating user keys.\n                           This is necessary to give CircleCI the permission to create a user key associated with\n                           your GitHub user account. You can find this page by visiting Project Settings > Checkout SSH Keys',
      tags: ['Project'],
      operationId: 'createCheckoutKey',
      responses: {
        '201': {
          description: 'The checkout key.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    'public-key': v.pipe(
                      v.string(),
                      v.description('A public SSH key.'),
                      v.metadata({ examples: ['ssh-rsa ...'] }),
                    ),
                    type: v.pipe(
                      v.picklist(['deploy-key', 'github-user-key']),
                      v.description(
                        'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                      ),
                      v.metadata({ examples: ['deploy-key'] }),
                    ),
                    fingerprint: v.pipe(
                      v.string(),
                      v.description('An SSH key fingerprint.'),
                      v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
                    ),
                    preferred: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that indicates if this key is preferred.'),
                      v.metadata({ examples: [true] }),
                    ),
                    'created-at': v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the checkout key was created.'),
                      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
                    ),
                  }),
                  v.description('A checkout key'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'json',
      v.object({
        type: v.pipe(
          v.picklist(['user-key', 'deploy-key']),
          v.description(
            'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
          ),
          v.metadata({ examples: ['deploy-key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/checkout-key/:fingerprint',
    describeRoute({
      summary: 'Get a checkout key',
      description:
        'Returns an individual checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      tags: ['Project'],
      operationId: 'getCheckoutKey',
      responses: {
        '200': {
          description: 'The checkout key.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    'public-key': v.pipe(
                      v.string(),
                      v.description('A public SSH key.'),
                      v.metadata({ examples: ['ssh-rsa ...'] }),
                    ),
                    type: v.pipe(
                      v.picklist(['deploy-key', 'github-user-key']),
                      v.description(
                        'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
                      ),
                      v.metadata({ examples: ['deploy-key'] }),
                    ),
                    fingerprint: v.pipe(
                      v.string(),
                      v.description('An SSH key fingerprint.'),
                      v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
                    ),
                    preferred: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that indicates if this key is preferred.'),
                      v.metadata({ examples: [true] }),
                    ),
                    'created-at': v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the checkout key was created.'),
                      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
                    ),
                  }),
                  v.description('A checkout key'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), fingerprint: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/checkout-key/:fingerprint',
    describeRoute({
      summary: 'Delete a checkout key',
      description:
        'Deletes the checkout key via md5 or sha256 fingerprint. sha256 keys should be url-encoded.',
      tags: ['Project'],
      operationId: 'deleteCheckoutKey',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    message: v.pipe(v.string(), v.description('A human-readable message')),
                  }),
                  v.description('message response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), fingerprint: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar',
    describeRoute({
      summary: 'List all environment variables',
      description:
        "Returns four 'x' characters, in addition to the last four ASCII characters of the value, consistent with the display of environment variable values on the CircleCI website.",
      tags: ['Project'],
      operationId: 'listEnvVars',
      responses: {
        '200': {
          description: 'A sequence of environment variables.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  items: v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the environment variable.'),
                          v.metadata({ examples: ['foo'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('The value of the environment variable.'),
                          v.metadata({ examples: ['xxxx1234'] }),
                        ),
                        'created-at': v.optional(
                          v.pipe(
                            v.any(),
                            v.description('The creation timestamp of the environment variable.'),
                            v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
                          ),
                        ),
                      }),
                      v.description(
                        'An environment variable is a map containing a value and an optional timestamp.',
                      ),
                    ),
                  ),
                  next_page_token: v.pipe(
                    v.string(),
                    v.description(
                      'A token to pass as a `page-token` query parameter to return the next page of results.',
                    ),
                  ),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/envvar',
    describeRoute({
      summary: 'Create an environment variable',
      description: 'Creates a new environment variable.',
      tags: ['Project'],
      operationId: 'createEnvVar',
      responses: {
        '201': {
          description: 'The environment variable.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the environment variable.'),
                      v.metadata({ examples: ['foo'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('The value of the environment variable.'),
                      v.metadata({ examples: ['xxxx1234'] }),
                    ),
                    'created-at': v.optional(
                      v.pipe(
                        v.any(),
                        v.description('The creation timestamp of the environment variable.'),
                        v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
                      ),
                    ),
                  }),
                  v.description(
                    'An environment variable is a map containing a value and an optional timestamp.',
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the environment variable.'),
            v.metadata({ examples: ['foo'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable.'),
            v.metadata({ examples: ['xxxx1234'] }),
          ),
        }),
        v.description('An environment variable request requires a name and a value'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/envvar/:name',
    describeRoute({
      summary: 'Get a masked environment variable',
      description: 'Returns the masked value of environment variable :name.',
      tags: ['Project'],
      operationId: 'getEnvVar',
      responses: {
        '200': {
          description: 'The environment variable.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the environment variable.'),
                      v.metadata({ examples: ['foo'] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('The value of the environment variable.'),
                      v.metadata({ examples: ['xxxx1234'] }),
                    ),
                    'created-at': v.optional(
                      v.pipe(
                        v.any(),
                        v.description('The creation timestamp of the environment variable.'),
                        v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
                      ),
                    ),
                  }),
                  v.description(
                    'An environment variable is a map containing a value and an optional timestamp.',
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project/:project-slug/envvar/:name',
    describeRoute({
      summary: 'Delete an environment variable',
      description: 'Deletes the environment variable named :name.',
      tags: ['Project'],
      operationId: 'deleteEnvVar',
      responses: {
        '200': {
          description: 'A confirmation message.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    message: v.pipe(v.string(), v.description('A human-readable message')),
                  }),
                  v.description('message response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/job/:job-number/cancel',
    describeRoute({
      summary: 'Cancel job by job number',
      description: 'Cancel job with a given job number.',
      tags: ['Job'],
      operationId: 'cancelJobByJobNumber',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    message: v.pipe(v.string(), v.description('A human-readable message')),
                  }),
                  v.description('message response'),
                ),
              ),
            },
          },
          description: '',
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'job-number': v.any(), 'project-slug': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline',
    describeRoute({
      summary: 'Get all pipelines',
      description: 'Returns all pipelines for this project.',
      tags: ['Pipeline'],
      operationId: 'listPipelinesForProject',
      responses: {
        '200': {
          description: 'A sequence of pipelines.',
          links: {
            NextPipelinePage: {
              operationId: 'listPipelinesForProject',
              parameters: {
                'project-slug': '$request.path.project-slug',
                'page-token': '$response.body#/next_page_token',
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    items: v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('The unique ID of the pipeline.'),
                            v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                          ),
                          errors: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  type: v.pipe(
                                    v.picklist([
                                      'config',
                                      'invalid-trigger-setup',
                                      'config-fetch',
                                      'timeout',
                                      'permission',
                                      'other',
                                      'trigger-rule',
                                      'plan',
                                    ]),
                                    v.description('The type of error.'),
                                  ),
                                  message: v.pipe(
                                    v.string(),
                                    v.description('A human-readable error message.'),
                                  ),
                                }),
                                v.description('An error with a type and message.'),
                              ),
                            ),
                            v.description(
                              'A sequence of errors that have occurred within the pipeline.',
                            ),
                          ),
                          project_slug: v.pipe(
                            v.string(),
                            v.description('The project-slug for the pipeline.'),
                            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                          ),
                          updated_at: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The date and time the pipeline was last updated.'),
                            ),
                          ),
                          number: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('The number of the pipeline.'),
                            v.metadata({ examples: [25] }),
                          ),
                          trigger_parameters: v.optional(
                            v.record(
                              v.string(),
                              v.union([
                                v.string(),
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.boolean(),
                                v.object({}),
                              ]),
                            ),
                          ),
                          state: v.pipe(
                            v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                            v.description('The current state of the pipeline.'),
                          ),
                          created_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the pipeline was created.'),
                          ),
                          warnings: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  type: v.pipe(v.string(), v.description('The type of warning.')),
                                  message: v.pipe(
                                    v.string(),
                                    v.description('A human-readable warning message.'),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.description('A short description of the warning type.'),
                                  ),
                                  url: v.optional(
                                    v.pipe(
                                      v.string(),
                                      v.description(
                                        'A URL with more information about the warning.',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('A warning with a type and message.'),
                              ),
                            ),
                            v.description(
                              'A sequence of warnings that have occurred within the pipeline.',
                            ),
                          ),
                          trigger: v.pipe(
                            v.object({
                              type: v.pipe(
                                v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                                v.description('The type of trigger.'),
                              ),
                              received_at: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('The date and time the trigger was received.'),
                              ),
                              actor: v.pipe(
                                v.object({
                                  login: v.pipe(
                                    v.string(),
                                    v.description('The login information for the user on the VCS.'),
                                  ),
                                  avatar_url: v.pipe(
                                    v.string(),
                                    v.description("URL to the user's avatar on the VCS"),
                                  ),
                                }),
                                v.description('The user who triggered the Pipeline.'),
                              ),
                            }),
                            v.description('A summary of the trigger.'),
                          ),
                          vcs: v.optional(
                            v.pipe(
                              v.object({
                                provider_name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                                  ),
                                  v.metadata({ examples: ['GitHub'] }),
                                ),
                                target_repository_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                ),
                                branch: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                    ),
                                    v.metadata({ examples: ['feature/design-new-api'] }),
                                  ),
                                ),
                                review_id: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('The code review id.'),
                                    v.metadata({ examples: ['123'] }),
                                  ),
                                ),
                                review_url: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('The code review URL.'),
                                    v.metadata({
                                      examples: [
                                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                      ],
                                    }),
                                  ),
                                ),
                                revision: v.pipe(
                                  v.string(),
                                  v.description('The code revision the pipeline ran.'),
                                  v.metadata({
                                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                                  }),
                                ),
                                tag: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                    ),
                                    v.metadata({ examples: ['v3.1.4159'] }),
                                  ),
                                ),
                                commit: v.optional(
                                  v.pipe(
                                    v.object({
                                      subject: v.pipe(
                                        v.string(),
                                        v.description('The subject of the commit message.'),
                                      ),
                                      body: v.pipe(
                                        v.string(),
                                        v.description('The body of the commit message.'),
                                      ),
                                    }),
                                    v.description('The latest commit in the pipeline.'),
                                  ),
                                ),
                                origin_repository_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                ),
                              }),
                              v.description('VCS information for the pipeline.'),
                            ),
                          ),
                        }),
                        v.description('A pipeline response.'),
                      ),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('List of pipelines'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator('query', v.partial(v.object({ branch: v.string(), 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/pipeline',
    describeRoute({
      summary: 'Trigger a new pipeline',
      description:
        '**[This endpoint is superseded by the [new Trigger Pipeline API](#tag/Pipeline/operation/triggerPipelineRun), which supports all organization and pipeline types except GitLab.]** Triggers a new pipeline on the project. Does not support triggering pipelines integrated with GitLab or GitHub App.',
      tags: ['Pipeline'],
      operationId: 'triggerPipeline',
      responses: {
        '201': {
          description: 'The created pipeline.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The unique ID of the pipeline.'),
                      v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                    ),
                    state: v.pipe(
                      v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                      v.description('The current state of the pipeline.'),
                    ),
                    number: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('The number of the pipeline.'),
                      v.metadata({ examples: [25] }),
                    ),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the pipeline was created.'),
                    ),
                  }),
                  v.description('A pipeline creation response.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            branch: v.pipe(
              v.string(),
              v.description(
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              ),
              v.metadata({ examples: ['feature/design-new-api'] }),
            ),
            tag: v.pipe(
              v.string(),
              v.description(
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              ),
              v.metadata({ examples: ['v3.1.4159'] }),
            ),
            parameters: v.pipe(
              v.record(
                v.string(),
                v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
              ),
              v.description(
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              ),
              v.metadata({ examples: [{ deploy_prod: true }] }),
            ),
          }),
        ),
        v.description('The information you can supply when triggering a pipeline.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/mine',
    describeRoute({
      summary: 'Get your pipelines',
      description: 'Returns a sequence of all pipelines for this project triggered by the user.',
      tags: ['Pipeline'],
      operationId: 'listMyPipelines',
      responses: {
        '200': {
          description: 'A sequence of pipelines.',
          links: {
            NextPipelinePage: {
              operationId: 'listMyPipelines',
              parameters: {
                'project-slug': '$request.path.project-slug',
                'page-token': '$response.body#/next_page_token',
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    items: v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('The unique ID of the pipeline.'),
                            v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                          ),
                          errors: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  type: v.pipe(
                                    v.picklist([
                                      'config',
                                      'invalid-trigger-setup',
                                      'config-fetch',
                                      'timeout',
                                      'permission',
                                      'other',
                                      'trigger-rule',
                                      'plan',
                                    ]),
                                    v.description('The type of error.'),
                                  ),
                                  message: v.pipe(
                                    v.string(),
                                    v.description('A human-readable error message.'),
                                  ),
                                }),
                                v.description('An error with a type and message.'),
                              ),
                            ),
                            v.description(
                              'A sequence of errors that have occurred within the pipeline.',
                            ),
                          ),
                          project_slug: v.pipe(
                            v.string(),
                            v.description('The project-slug for the pipeline.'),
                            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                          ),
                          updated_at: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('The date and time the pipeline was last updated.'),
                            ),
                          ),
                          number: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description('The number of the pipeline.'),
                            v.metadata({ examples: [25] }),
                          ),
                          trigger_parameters: v.optional(
                            v.record(
                              v.string(),
                              v.union([
                                v.string(),
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                                v.boolean(),
                                v.object({}),
                              ]),
                            ),
                          ),
                          state: v.pipe(
                            v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                            v.description('The current state of the pipeline.'),
                          ),
                          created_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the pipeline was created.'),
                          ),
                          warnings: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  type: v.pipe(v.string(), v.description('The type of warning.')),
                                  message: v.pipe(
                                    v.string(),
                                    v.description('A human-readable warning message.'),
                                  ),
                                  description: v.pipe(
                                    v.string(),
                                    v.description('A short description of the warning type.'),
                                  ),
                                  url: v.optional(
                                    v.pipe(
                                      v.string(),
                                      v.description(
                                        'A URL with more information about the warning.',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description('A warning with a type and message.'),
                              ),
                            ),
                            v.description(
                              'A sequence of warnings that have occurred within the pipeline.',
                            ),
                          ),
                          trigger: v.pipe(
                            v.object({
                              type: v.pipe(
                                v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                                v.description('The type of trigger.'),
                              ),
                              received_at: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('The date and time the trigger was received.'),
                              ),
                              actor: v.pipe(
                                v.object({
                                  login: v.pipe(
                                    v.string(),
                                    v.description('The login information for the user on the VCS.'),
                                  ),
                                  avatar_url: v.pipe(
                                    v.string(),
                                    v.description("URL to the user's avatar on the VCS"),
                                  ),
                                }),
                                v.description('The user who triggered the Pipeline.'),
                              ),
                            }),
                            v.description('A summary of the trigger.'),
                          ),
                          vcs: v.optional(
                            v.pipe(
                              v.object({
                                provider_name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                                  ),
                                  v.metadata({ examples: ['GitHub'] }),
                                ),
                                target_repository_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                ),
                                branch: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                                    ),
                                    v.metadata({ examples: ['feature/design-new-api'] }),
                                  ),
                                ),
                                review_id: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('The code review id.'),
                                    v.metadata({ examples: ['123'] }),
                                  ),
                                ),
                                review_url: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('The code review URL.'),
                                    v.metadata({
                                      examples: [
                                        'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                      ],
                                    }),
                                  ),
                                ),
                                revision: v.pipe(
                                  v.string(),
                                  v.description('The code revision the pipeline ran.'),
                                  v.metadata({
                                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                                  }),
                                ),
                                tag: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                                    ),
                                    v.metadata({ examples: ['v3.1.4159'] }),
                                  ),
                                ),
                                commit: v.optional(
                                  v.pipe(
                                    v.object({
                                      subject: v.pipe(
                                        v.string(),
                                        v.description('The subject of the commit message.'),
                                      ),
                                      body: v.pipe(
                                        v.string(),
                                        v.description('The body of the commit message.'),
                                      ),
                                    }),
                                    v.description('The latest commit in the pipeline.'),
                                  ),
                                ),
                                origin_repository_url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'https://github.com/CircleCI-Public/api-preview-docs',
                                    ],
                                  }),
                                ),
                              }),
                              v.description('VCS information for the pipeline.'),
                            ),
                          ),
                        }),
                        v.description('A pipeline response.'),
                      ),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('List of pipelines'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator('query', v.partial(v.object({ 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/pipeline/:pipeline-number',
    describeRoute({
      summary: 'Get a pipeline by pipeline number',
      description: 'Returns a pipeline by the pipeline number.',
      tags: ['Pipeline'],
      operationId: 'getPipelineByNumber',
      responses: {
        '200': {
          description: 'A pipeline object.',
          links: {
            ProjectFromPipeline: {
              operationId: 'getProjectBySlug',
              parameters: { project_slug: '$response.body#/project_slug' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The unique ID of the pipeline.'),
                      v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
                    ),
                    errors: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            type: v.pipe(
                              v.picklist([
                                'config',
                                'invalid-trigger-setup',
                                'config-fetch',
                                'timeout',
                                'permission',
                                'other',
                                'trigger-rule',
                                'plan',
                              ]),
                              v.description('The type of error.'),
                            ),
                            message: v.pipe(
                              v.string(),
                              v.description('A human-readable error message.'),
                            ),
                          }),
                          v.description('An error with a type and message.'),
                        ),
                      ),
                      v.description('A sequence of errors that have occurred within the pipeline.'),
                    ),
                    project_slug: v.pipe(
                      v.string(),
                      v.description('The project-slug for the pipeline.'),
                      v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                    ),
                    updated_at: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The date and time the pipeline was last updated.'),
                      ),
                    ),
                    number: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('The number of the pipeline.'),
                      v.metadata({ examples: [25] }),
                    ),
                    trigger_parameters: v.optional(
                      v.record(
                        v.string(),
                        v.union([
                          v.string(),
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.boolean(),
                          v.object({}),
                        ]),
                      ),
                    ),
                    state: v.pipe(
                      v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
                      v.description('The current state of the pipeline.'),
                    ),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the pipeline was created.'),
                    ),
                    warnings: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            type: v.pipe(v.string(), v.description('The type of warning.')),
                            message: v.pipe(
                              v.string(),
                              v.description('A human-readable warning message.'),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('A short description of the warning type.'),
                            ),
                            url: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('A URL with more information about the warning.'),
                              ),
                            ),
                          }),
                          v.description('A warning with a type and message.'),
                        ),
                      ),
                      v.description(
                        'A sequence of warnings that have occurred within the pipeline.',
                      ),
                    ),
                    trigger: v.pipe(
                      v.object({
                        type: v.pipe(
                          v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                          v.description('The type of trigger.'),
                        ),
                        received_at: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('The date and time the trigger was received.'),
                        ),
                        actor: v.pipe(
                          v.object({
                            login: v.pipe(
                              v.string(),
                              v.description('The login information for the user on the VCS.'),
                            ),
                            avatar_url: v.pipe(
                              v.string(),
                              v.description("URL to the user's avatar on the VCS"),
                            ),
                          }),
                          v.description('The user who triggered the Pipeline.'),
                        ),
                      }),
                      v.description('A summary of the trigger.'),
                    ),
                    vcs: v.optional(
                      v.pipe(
                        v.object({
                          provider_name: v.pipe(
                            v.string(),
                            v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                            v.metadata({ examples: ['GitHub'] }),
                          ),
                          target_repository_url: v.pipe(
                            v.string(),
                            v.description(
                              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                            ),
                            v.metadata({
                              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                            }),
                          ),
                          branch: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                              ),
                              v.metadata({ examples: ['feature/design-new-api'] }),
                            ),
                          ),
                          review_id: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The code review id.'),
                              v.metadata({ examples: ['123'] }),
                            ),
                          ),
                          review_url: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The code review URL.'),
                              v.metadata({
                                examples: [
                                  'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                                ],
                              }),
                            ),
                          ),
                          revision: v.pipe(
                            v.string(),
                            v.description('The code revision the pipeline ran.'),
                            v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                          ),
                          tag: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                              ),
                              v.metadata({ examples: ['v3.1.4159'] }),
                            ),
                          ),
                          commit: v.optional(
                            v.pipe(
                              v.object({
                                subject: v.pipe(
                                  v.string(),
                                  v.description('The subject of the commit message.'),
                                ),
                                body: v.pipe(
                                  v.string(),
                                  v.description('The body of the commit message.'),
                                ),
                              }),
                              v.description('The latest commit in the pipeline.'),
                            ),
                          ),
                          origin_repository_url: v.pipe(
                            v.string(),
                            v.description(
                              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                            ),
                            v.metadata({
                              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                            }),
                          ),
                        }),
                        v.description('VCS information for the pipeline.'),
                      ),
                    ),
                  }),
                  v.description('A pipeline response.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), 'pipeline-number': v.any() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:project-slug/schedule',
    describeRoute({
      summary: 'List schedule triggers',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nFor a given project, returns all schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. Does not return schedule triggers associated with GitHub App pipelines. To fetch schedule triggers associated with GitHub App pipelines, use the [List pipeline definition triggers](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/listPipelineDefinitionTriggers) endpoint.',
      tags: ['Schedule'],
      operationId: 'listSchedulesForProject',
      responses: {
        '200': {
          description: 'A sequence of schedules.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    items: v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('The unique ID of the schedule.'),
                          ),
                          timetable: v.pipe(
                            v.union([
                              v.object({
                                'per-hour': v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                                  ),
                                ),
                                'hours-of-day': v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Hour in a day in UTC, value must be between 0 and 24',
                                      ),
                                    ),
                                  ),
                                  v.description('Hours in a day in which the schedule triggers.'),
                                ),
                                'days-of-week': v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                                      v.description('Day in a week, in three letters format'),
                                    ),
                                  ),
                                  v.description('Days in a week in which the schedule triggers.'),
                                ),
                                'days-of-month': v.optional(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Day in a month, between 1 and 31.'),
                                      ),
                                    ),
                                    v.description(
                                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                    ),
                                  ),
                                ),
                                months: v.optional(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'MAR',
                                          'NOV',
                                          'DEC',
                                          'JUN',
                                          'MAY',
                                          'OCT',
                                          'FEB',
                                          'APR',
                                          'SEP',
                                          'AUG',
                                          'JAN',
                                          'JUL',
                                        ]),
                                        v.description('Month, in three letters format.'),
                                      ),
                                    ),
                                    v.description('Months in which the schedule triggers.'),
                                  ),
                                ),
                              }),
                              v.object({
                                'per-hour': v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                                  ),
                                ),
                                'hours-of-day': v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Hour in a day in UTC, value must be between 0 and 24',
                                      ),
                                    ),
                                  ),
                                  v.description('Hours in a day in which the schedule triggers.'),
                                ),
                                'days-of-month': v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Day in a month, between 1 and 31.'),
                                    ),
                                  ),
                                  v.description(
                                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                                  ),
                                ),
                                'days-of-week': v.optional(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'TUE',
                                          'SAT',
                                          'SUN',
                                          'MON',
                                          'THU',
                                          'WED',
                                          'FRI',
                                        ]),
                                        v.description('Day in a week, in three letters format'),
                                      ),
                                    ),
                                    v.description('Days in a week in which the schedule triggers.'),
                                  ),
                                ),
                                months: v.optional(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.picklist([
                                          'MAR',
                                          'NOV',
                                          'DEC',
                                          'JUN',
                                          'MAY',
                                          'OCT',
                                          'FEB',
                                          'APR',
                                          'SEP',
                                          'AUG',
                                          'JAN',
                                          'JUL',
                                        ]),
                                        v.description('Month, in three letters format.'),
                                      ),
                                    ),
                                    v.description('Months in which the schedule triggers.'),
                                  ),
                                ),
                              }),
                            ]),
                            v.description('Timetable that specifies when a schedule triggers.'),
                          ),
                          'updated-at': v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the pipeline was last updated.'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the schedule.')),
                          'created-at': v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the pipeline was created.'),
                          ),
                          'project-slug': v.pipe(
                            v.string(),
                            v.description('The project-slug for the schedule'),
                            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                          ),
                          parameters: v.pipe(
                            v.record(
                              v.string(),
                              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
                            ),
                            v.description(
                              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                            ),
                            v.metadata({
                              examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                            }),
                          ),
                          actor: v.pipe(
                            v.object({
                              avatar_url: v.pipe(
                                v.string(),
                                v.description("URL to the user's avatar on the VCS"),
                              ),
                              id: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                  ),
                                ),
                                v.description('The unique ID of the user.'),
                              ),
                              login: v.pipe(
                                v.string(),
                                v.description('The login information for the user on the VCS.'),
                              ),
                              name: v.pipe(v.string(), v.description('The name of the user.')),
                            }),
                            v.description(
                              'The attribution actor who will run the scheduled pipeline.',
                            ),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('Description of the schedule.'),
                          ),
                        }),
                        v.description('A schedule response'),
                      ),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('A sequence of schedules'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator('query', v.partial(v.object({ 'page-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:project-slug/schedule',
    describeRoute({
      summary: 'Create a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreates a schedule and returns the created schedule. Available only on organizations of type `bitbucket` and `github`, and for the latter will exclusively create schedule triggers associated with the GitHub OAuth pipeline definition. For projects of type `circleci`, or to create schedule triggers for GitHub App pipeline definitions, use the [Create trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/createTrigger) endpoint.',
      tags: ['Schedule'],
      operationId: 'createSchedule',
      responses: {
        '201': {
          description: 'A schedule object.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The unique ID of the schedule.'),
                    ),
                    timetable: v.pipe(
                      v.union([
                        v.object({
                          'per-hour': v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            ),
                          ),
                          'hours-of-day': v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Hour in a day in UTC, value must be between 0 and 24',
                                ),
                              ),
                            ),
                            v.description('Hours in a day in which the schedule triggers.'),
                          ),
                          'days-of-week': v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                                v.description('Day in a week, in three letters format'),
                              ),
                            ),
                            v.description('Days in a week in which the schedule triggers.'),
                          ),
                          'days-of-month': v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Day in a month, between 1 and 31.'),
                                ),
                              ),
                              v.description(
                                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                              ),
                            ),
                          ),
                          months: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist([
                                    'MAR',
                                    'NOV',
                                    'DEC',
                                    'JUN',
                                    'MAY',
                                    'OCT',
                                    'FEB',
                                    'APR',
                                    'SEP',
                                    'AUG',
                                    'JAN',
                                    'JUL',
                                  ]),
                                  v.description('Month, in three letters format.'),
                                ),
                              ),
                              v.description('Months in which the schedule triggers.'),
                            ),
                          ),
                        }),
                        v.object({
                          'per-hour': v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Number of times a schedule triggers per hour, value must be between 1 and 60',
                            ),
                          ),
                          'hours-of-day': v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Hour in a day in UTC, value must be between 0 and 24',
                                ),
                              ),
                            ),
                            v.description('Hours in a day in which the schedule triggers.'),
                          ),
                          'days-of-month': v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Day in a month, between 1 and 31.'),
                              ),
                            ),
                            v.description(
                              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                            ),
                          ),
                          'days-of-week': v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                                  v.description('Day in a week, in three letters format'),
                                ),
                              ),
                              v.description('Days in a week in which the schedule triggers.'),
                            ),
                          ),
                          months: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.picklist([
                                    'MAR',
                                    'NOV',
                                    'DEC',
                                    'JUN',
                                    'MAY',
                                    'OCT',
                                    'FEB',
                                    'APR',
                                    'SEP',
                                    'AUG',
                                    'JAN',
                                    'JUL',
                                  ]),
                                  v.description('Month, in three letters format.'),
                                ),
                              ),
                              v.description('Months in which the schedule triggers.'),
                            ),
                          ),
                        }),
                      ]),
                      v.description('Timetable that specifies when a schedule triggers.'),
                    ),
                    'updated-at': v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the pipeline was last updated.'),
                    ),
                    name: v.pipe(v.string(), v.description('Name of the schedule.')),
                    'created-at': v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The date and time the pipeline was created.'),
                    ),
                    'project-slug': v.pipe(
                      v.string(),
                      v.description('The project-slug for the schedule'),
                      v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
                    ),
                    parameters: v.pipe(
                      v.record(
                        v.string(),
                        v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
                      ),
                      v.description(
                        'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                      ),
                      v.metadata({
                        examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
                      }),
                    ),
                    actor: v.pipe(
                      v.object({
                        avatar_url: v.pipe(
                          v.string(),
                          v.description("URL to the user's avatar on the VCS"),
                        ),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('The unique ID of the user.'),
                        ),
                        login: v.pipe(
                          v.string(),
                          v.description('The login information for the user on the VCS.'),
                        ),
                        name: v.pipe(v.string(), v.description('The name of the user.')),
                      }),
                      v.description('The attribution actor who will run the scheduled pipeline.'),
                    ),
                    description: v.pipe(v.string(), v.description('Description of the schedule.')),
                  }),
                  v.description('A schedule response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the schedule.')),
          timetable: v.pipe(
            v.union([
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-week': v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                      v.description('Day in a week, in three letters format'),
                    ),
                  ),
                  v.description('Days in a week in which the schedule triggers.'),
                ),
                'days-of-month': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
              v.object({
                'per-hour': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Number of times a schedule triggers per hour, value must be between 1 and 60',
                  ),
                ),
                'hours-of-day': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Hour in a day in UTC, value must be between 0 and 24'),
                    ),
                  ),
                  v.description('Hours in a day in which the schedule triggers.'),
                ),
                'days-of-month': v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day in a month, between 1 and 31.'),
                    ),
                  ),
                  v.description(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                ),
                'days-of-week': v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                ),
                months: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ]),
                        v.description('Month, in three letters format.'),
                      ),
                    ),
                    v.description('Months in which the schedule triggers.'),
                  ),
                ),
              }),
            ]),
            v.description('Timetable that specifies when a schedule triggers.'),
          ),
          'attribution-actor': v.pipe(
            v.picklist(['current', 'system']),
            v.description('The attribution-actor of the scheduled pipeline.'),
            v.metadata({ examples: ['current'] }),
          ),
          parameters: v.pipe(
            v.record(
              v.string(),
              v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
            ),
            v.description(
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            ),
            v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('Description of the schedule.')),
          ),
        }),
        v.description('The parameters for a create schedule request'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/project/:provider/:organization/:project/settings',
    describeRoute({
      operationId: 'getProjectSettings',
      summary: 'Get project settings',
      description:
        'Returns a list of the advanced settings for a CircleCI project, whether enabled (true) or not (false).',
      tags: ['Project'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: { 'application/json': { schema: resolver(ProjectSettingsSchema) } },
        },
        '401': _401InvalidTokenResponse,
        '403': _403PermissionDeniedResponse,
        '404': _404ProjectNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/project/:provider/:organization/:project/settings',
    describeRoute({
      operationId: 'patchProjectSettings',
      summary: 'Update project settings',
      description: 'Updates one or more of the advanced settings for a CircleCI project.',
      tags: ['Project'],
      responses: {
        '200': {
          description:
            'Successful response. Always includes the full advanced settings object. Returned even when the provided updates match the existing settings, but can also be returned when `oss: true` fails to set.',
          content: { 'application/json': { schema: resolver(ProjectSettingsSchema) } },
        },
        '400': {
          description: 'Request is malformed, e.g. with improperly encoded JSON',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.strictObject({ message: v.string() }))),
              examples: {
                invalid_json: {
                  summary: 'Invalid JSON body',
                  value: { message: 'Invalid JSON body.' },
                },
                too_many_branch_overrides: {
                  summary: 'More than 100 branches sent for `pr_only_branch_overrides`',
                  value: {
                    message: "Field 'pr_only_branch_overrides' only supports up to 100 branches.",
                  },
                },
                no_json: {
                  summary: 'Empty JSON request body',
                  value: { message: 'No JSON fields found.' },
                },
                unexpected_field: {
                  summary: 'Incorrect root field name',
                  value: { message: "Unexpected JSON field 'incorrect'" },
                },
                unknown_setting: {
                  summary: 'Incorrect setting name',
                  value: { message: "Unknown advanced setting 'incorrect'." },
                },
                incorrect_type: {
                  summary: 'Incorrect setting type',
                  value: { message: "Setting 'autocancel_builds' must be boolean." },
                },
                oss: {
                  summary: 'Incorrect OSS value for project',
                  value: { message: "Feature flag 'oss' is not settable for this project." },
                },
              },
            },
          },
        },
        '401': _401InvalidTokenResponse,
        '403': _403PermissionDeniedResponse,
        '404': _404ProjectNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    ),
    validator('json', ProjectSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project/:provider/:organization/:project/pipeline/run',
    describeRoute({
      operationId: 'triggerPipelineRun',
      summary: '[Recommended] Trigger a new pipeline',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server. To trigger a pipeline on Server, use [Trigger a new pipeline](https://circleci.com/docs/api/v2/index.html#tag/Pipeline/operation/triggerPipeline).\n\nTrigger a pipeline given a pipeline definition ID. Currently only supported for pipeline definitions where `config_source.provider` is `github_app`, `github_server`, `github_oauth`, or `bitbucket_oauth`.\n\nThe slash-separated project slug is shown in Project Settings > Overview.\n\nDepending on the organization type, the project slug may have a human-readable format (`vcs_type/org_name/project_name`)\nor be an opaque string (e.g. `circleci/43G3lM5RtfFE7v5sa4nWAU/44n9wujWcTnVZ2b5S8Fnat`).',
      tags: ['Pipeline'],
      responses: {
        '200': {
          description: 'Successful response with no created pipeline.',
          content: { 'application/json': { schema: resolver(PipelineNotTriggeredResponseSchema) } },
        },
        '201': {
          description: 'Successful response.',
          content: { 'application/json': { schema: resolver(PipelineTriggeredResponseSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
        organization: v.string(),
        project: v.string(),
      }),
    ),
    validator('json', TriggerPipelineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
