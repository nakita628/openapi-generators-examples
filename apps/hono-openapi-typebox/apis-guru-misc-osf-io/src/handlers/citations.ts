import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const citationsHandler = new Hono()
  .get(
    '/citations/styles/',
    describeRoute({
      description:
        '\nA paginated list of all standard citation styles available for rendering citations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 citation styles. Each resource in the array is a separate citation syle and contains the full representation of the citation style object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/citations/styles/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.\n#### Errors\nThis request should never return an error.',
      operationId: 'citations_styles_list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      attributes: Type.Object(
                        {
                          date_parsed: Type.String({
                            format: 'date-time',
                            description:
                              'The time at which the citation style was first parsed, as an iso8601 formatted timestamp.',
                            readOnly: true,
                          }),
                          short_title: Type.Optional(
                            Type.String({
                              description: 'The short name for the citation style.',
                              readOnly: true,
                            }),
                          ),
                          summary: Type.Optional(
                            Type.String({
                              description: 'The summary of the citation style.',
                              readOnly: true,
                            }),
                          ),
                          title: Type.String({
                            description: 'The official name of the citation style.',
                            readOnly: true,
                          }),
                        },
                        {
                          description: 'The properties of the citation style entity.',
                          readOnly: true,
                        },
                      ),
                      id: Type.String({
                        description: 'The identifier of the citation style, e.g. APA.',
                        readOnly: true,
                      }),
                      links: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'URLs to alternative representations of the citation style entity.',
                            readOnly: true,
                          },
                        ),
                      ),
                      type: Type.String({
                        description:
                          'The type identifier of the citation style entity (`citation-styles`).',
                        readOnly: true,
                      }),
                    }),
                  ),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        attributes: {
                          date_parsed: '2015-02-16T04:16:25.732000',
                          short_title: 'AMR',
                          summary: null,
                          title: 'Academy of Management Review',
                        },
                        id: 'academy-of-management-review',
                        links: {},
                        type: 'citation-styles',
                      },
                    ],
                    links: {
                      first: null,
                      last: 'https://api.osf.io/v2/citations/styles/?page=115',
                      meta: { per_page: 10, total: 1149 },
                      next: 'https://api.osf.io/v2/citations/styles/?page=2',
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all citation styles',
      tags: ['Citations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/citations/styles/:style_id/',
    describeRoute({
      description:
        'Retrieves the details of a citation style.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested citation style, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'citations_styles_read',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributes: Type.Object(
                      {
                        date_parsed: Type.String({
                          format: 'date-time',
                          description:
                            'The time at which the citation style was first parsed, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        }),
                        short_title: Type.Optional(
                          Type.String({
                            description: 'The short name for the citation style.',
                            readOnly: true,
                          }),
                        ),
                        summary: Type.Optional(
                          Type.String({
                            description: 'The summary of the citation style.',
                            readOnly: true,
                          }),
                        ),
                        title: Type.String({
                          description: 'The official name of the citation style.',
                          readOnly: true,
                        }),
                      },
                      {
                        description: 'The properties of the citation style entity.',
                        readOnly: true,
                      },
                    ),
                    id: Type.String({
                      description: 'The identifier of the citation style, e.g. APA.',
                      readOnly: true,
                    }),
                    links: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'URLs to alternative representations of the citation style entity.',
                          readOnly: true,
                        },
                      ),
                    ),
                    type: Type.String({
                      description:
                        'The type identifier of the citation style entity (`citation-styles`).',
                      readOnly: true,
                    }),
                  }),
                ),
              ),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      attributes: {
                        date_parsed: '2015-02-16T04:16:26.233000',
                        short_title: 'APA',
                        summary: null,
                        title: 'American Psychological Association 6th edition',
                      },
                      id: 'apa',
                      links: {},
                      type: 'citation-styles',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a citation style',
      tags: ['Citations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
