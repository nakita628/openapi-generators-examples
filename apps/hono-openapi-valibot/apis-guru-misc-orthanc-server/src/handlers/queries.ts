import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const queriesHandler = new Hono()
  .get(
    '/queries',
    describeRoute({
      deprecated: false,
      description:
        'List the identifiers of all the query/retrieve operations on DICOM modalities, as initiated by calls to `/modalities/{id}/query`. The length of this list is bounded by the `QueryRetrieveSize` configuration option of Orthanc. https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'JSON array containing the identifiers' },
            },
          },
          description: '',
        },
      },
      summary: 'List query/retrieve operations',
      tags: ['Networking'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id',
    describeRoute({
      deprecated: false,
      description:
        'List the available operations for the query/retrieve operation whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'JSON array containing the list of operations' },
            },
          },
          description: '',
        },
      },
      summary: 'List operations on a query',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queries/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete the query/retrieve operation whose identifier is provided in the URL',
      responses: { '200': { description: '' } },
      summary: 'Delete a query',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers',
    describeRoute({
      deprecated: false,
      description:
        'List the indices of all the available answers resulting from a query/retrieve operation on some DICOM modality, whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description:
                  'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
              },
            },
          },
          description: '',
        },
      },
      summary: 'List answers to a query',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          expand: v.string(),
          short: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          simplify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index',
    describeRoute({
      deprecated: false,
      description:
        'List the available operations on an answer associated with the query/retrieve operation whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'JSON array containing the list of operations' },
            },
          },
          description: '',
        },
      },
      summary: 'List operations on an answer',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string(), index: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index/content',
    describeRoute({
      deprecated: false,
      description:
        'Get the content (DICOM tags) of one answer associated with the query/retrieve operation whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'JSON object containing the DICOM tags of the answer' },
            },
          },
          description: '',
        },
      },
      summary: 'Get one answer',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string(), index: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          short: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          simplify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-instances',
    describeRoute({
      deprecated: false,
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child instances associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.object({}),
                        v.description('Identifier of the query, to be used with `/queries/{id}`'),
                      ),
                      Path: v.pipe(
                        v.object({}),
                        v.description('Root path to the query in the REST API'),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Query the child instances of an answer',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string(), index: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-series',
    describeRoute({
      deprecated: false,
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child series associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.object({}),
                        v.description('Identifier of the query, to be used with `/queries/{id}`'),
                      ),
                      Path: v.pipe(
                        v.object({}),
                        v.description('Root path to the query in the REST API'),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Query the child series of an answer',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string(), index: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-studies',
    describeRoute({
      deprecated: false,
      description:
        'Issue a second DICOM C-FIND operation, in order to query the child studies associated with one answer to some query/retrieve operation whose identifiers are provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.object({}),
                        v.description('Identifier of the query, to be used with `/queries/{id}`'),
                      ),
                      Path: v.pipe(
                        v.object({}),
                        v.description('Root path to the query in the REST API'),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Query the child studies of an answer',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string(), index: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/retrieve',
    describeRoute({
      deprecated: false,
      description:
        'Start a C-MOVE SCU command as a job, in order to retrieve one answer associated with the query/retrieve operation whose identifiers are provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.string(),
                        v.description('In asynchronous mode, identifier of the job'),
                      ),
                      Path: v.pipe(
                        v.string(),
                        v.description(
                          'In asynchronous mode, path to access the job in the REST API',
                        ),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Retrieve one answer',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string(), index: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Asynchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              ),
            ),
            Full: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
              ),
            ),
            Permissive: v.pipe(
              v.boolean(),
              v.description('If `true`, ignore errors during the individual steps of the job.'),
            ),
            Priority: v.pipe(
              v.number(),
              v.description(
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              ),
            ),
            Simplify: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
              ),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            TargetAet: v.pipe(
              v.string(),
              v.description(
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-MOVE command, in seconds'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/level',
    describeRoute({
      deprecated: false,
      description:
        'Get the query level (value of the `QueryRetrieveLevel` tag) of the query/retrieve operation whose identifier is provided in the URL',
      responses: {
        '200': {
          content: { 'text/plain': { examples: {}, schema: { description: 'The level' } } },
          description: '',
        },
      },
      summary: 'Get level of original query',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/modality',
    describeRoute({
      deprecated: false,
      description:
        'Get the identifier of the DICOM modality that was targeted by the query/retrieve operation whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'The identifier of the DICOM modality' },
            },
          },
          description: '',
        },
      },
      summary: 'Get modality of original query',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/query',
    describeRoute({
      deprecated: false,
      description:
        'Get the original DICOM filter associated with the query/retrieve operation whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'Content of the original query' },
            },
          },
          description: '',
        },
      },
      summary: 'Get original query arguments',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          short: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          simplify: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/retrieve',
    describeRoute({
      deprecated: false,
      description:
        'Start a C-MOVE SCU command as a job, in order to retrieve all the answers associated with the query/retrieve operation whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-retrieve-c-move',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.string(),
                        v.description('In asynchronous mode, identifier of the job'),
                      ),
                      Path: v.pipe(
                        v.string(),
                        v.description(
                          'In asynchronous mode, path to access the job in the REST API',
                        ),
                      ),
                    }),
                  ),
                  v.description(''),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Retrieve all answers',
      tags: ['Networking'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Asynchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              ),
            ),
            Full: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
              ),
            ),
            Permissive: v.pipe(
              v.boolean(),
              v.description('If `true`, ignore errors during the individual steps of the job.'),
            ),
            Priority: v.pipe(
              v.number(),
              v.description(
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              ),
            ),
            Simplify: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
              ),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            TargetAet: v.pipe(
              v.string(),
              v.description(
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-MOVE command, in seconds'),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
