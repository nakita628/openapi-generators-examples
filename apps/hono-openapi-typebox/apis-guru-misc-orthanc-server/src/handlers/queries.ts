import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(Type.String()),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), index: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), index: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description: 'Identifier of the query, to be used with `/queries/{id}`',
                          },
                        ),
                      ),
                      Path: Type.Optional(
                        Type.Object({}, { description: 'Root path to the query in the REST API' }),
                      ),
                    },
                    { description: '' },
                  ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), index: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Query: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array containing the filter on the values of the DICOM tags',
                },
              ),
            ),
            Timeout: Type.Optional(
              Type.Number({
                description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
              }),
            ),
          },
          { description: '' },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description: 'Identifier of the query, to be used with `/queries/{id}`',
                          },
                        ),
                      ),
                      Path: Type.Optional(
                        Type.Object({}, { description: 'Root path to the query in the REST API' }),
                      ),
                    },
                    { description: '' },
                  ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), index: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Query: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array containing the filter on the values of the DICOM tags',
                },
              ),
            ),
            Timeout: Type.Optional(
              Type.Number({
                description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
              }),
            ),
          },
          { description: '' },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description: 'Identifier of the query, to be used with `/queries/{id}`',
                          },
                        ),
                      ),
                      Path: Type.Optional(
                        Type.Object({}, { description: 'Root path to the query in the REST API' }),
                      ),
                    },
                    { description: '' },
                  ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), index: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Query: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array containing the filter on the values of the DICOM tags',
                },
              ),
            ),
            Timeout: Type.Optional(
              Type.Number({
                description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
              }),
            ),
          },
          { description: '' },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.String({ description: 'In asynchronous mode, identifier of the job' }),
                      ),
                      Path: Type.Optional(
                        Type.String({
                          description:
                            'In asynchronous mode, path to access the job in the REST API',
                        }),
                      ),
                    },
                    { description: '' },
                  ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), index: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Asynchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              }),
            ),
            Full: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
              }),
            ),
            Permissive: Type.Optional(
              Type.Boolean({
                description: 'If `true`, ignore errors during the individual steps of the job.',
              }),
            ),
            Priority: Type.Optional(
              Type.Number({
                description:
                  'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              }),
            ),
            Simplify: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
              }),
            ),
            Synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              }),
            ),
            TargetAet: Type.Optional(
              Type.String({
                description:
                  'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
              }),
            ),
            Timeout: Type.Optional(
              Type.Number({ description: 'Timeout for the C-MOVE command, in seconds' }),
            ),
          },
          { description: '' },
        ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.String({ description: 'In asynchronous mode, identifier of the job' }),
                      ),
                      Path: Type.Optional(
                        Type.String({
                          description:
                            'In asynchronous mode, path to access the job in the REST API',
                        }),
                      ),
                    },
                    { description: '' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Asynchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              }),
            ),
            Full: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
              }),
            ),
            Permissive: Type.Optional(
              Type.Boolean({
                description: 'If `true`, ignore errors during the individual steps of the job.',
              }),
            ),
            Priority: Type.Optional(
              Type.Number({
                description:
                  'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              }),
            ),
            Simplify: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
              }),
            ),
            Synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              }),
            ),
            TargetAet: Type.Optional(
              Type.String({
                description:
                  'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
              }),
            ),
            Timeout: Type.Optional(
              Type.Number({ description: 'Timeout for the C-MOVE command, in seconds' }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
