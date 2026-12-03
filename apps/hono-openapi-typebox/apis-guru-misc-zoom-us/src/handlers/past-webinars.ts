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

export const pastWebinarsHandler = new Hono()
  .get(
    '/past_webinars/:WebinarUUID/absentees',
    describeRoute({
      description:
        'List absentees of a webinar.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'webinarAbsentees',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_count: 1,
                    page_number: 1,
                    page_size: 30,
                    registrants: [
                      {
                        address: 'dsfhkdjsfh st',
                        city: 'jackson heights',
                        comments: 'Looking forward to the Webinar',
                        country: 'USA',
                        create_time: '2019-02-26T23:01:16.899Z',
                        custom_questions: [
                          {
                            title: 'What do you hope to learn from this Webinar?',
                            value:
                              'Look forward to learning how you come up with new recipes and what other services you offer.',
                          },
                        ],
                        email: 'sjfkghdsg@someemail.dfgjd',
                        first_name: 'Jill',
                        id: '24000002122',
                        industry: 'Food',
                        job_title: 'Chef',
                        join_url: 'https://zoom.us/webinar/mywebinarissocooldighdghodghodg',
                        last_name: 'Chill',
                        no_of_employees: '10',
                        org: 'Cooking Org',
                        phone: '00000000',
                        purchasing_time_frame: '1-3 months',
                        role_in_purchase_process: 'Influencer',
                        state: 'NY',
                        status: 'approved',
                        zip: '11371',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        registrants: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Registrant ID.' })),
                              }),
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.String({ description: "Registrant's address." }),
                                  ),
                                  city: Type.Optional(
                                    Type.String({ description: "Registrant's city." }),
                                  ),
                                  comments: Type.Optional(
                                    Type.String({
                                      description:
                                        'A field that allows registrants to provide any questions or comments that they might have.',
                                    }),
                                  ),
                                  country: Type.Optional(
                                    Type.String({
                                      description:
                                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                    }),
                                  ),
                                  custom_questions: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          title: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        },
                                        { description: 'Custom Question.' },
                                      ),
                                      { description: 'Custom questions.' },
                                    ),
                                  ),
                                  email: Type.String({
                                    maxLength: 128,
                                    description: 'A valid email address of the registrant.',
                                  }),
                                  first_name: Type.String({
                                    maxLength: 64,
                                    description: "Registrant's first name.",
                                  }),
                                  industry: Type.Optional(
                                    Type.String({ description: "Registrant's Industry." }),
                                  ),
                                  job_title: Type.Optional(
                                    Type.String({ description: "Registrant's job title." }),
                                  ),
                                  last_name: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: "Registrant's last name.",
                                    }),
                                  ),
                                  no_of_employees: Type.Optional(
                                    Type.String({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    }),
                                  ),
                                  org: Type.Optional(
                                    Type.String({ description: "Registrant's Organization." }),
                                  ),
                                  phone: Type.Optional(
                                    Type.String({ description: "Registrant's Phone number." }),
                                  ),
                                  purchasing_time_frame: Type.Optional(
                                    Type.String({
                                      description:
                                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                    }),
                                  ),
                                  role_in_purchase_process: Type.Optional(
                                    Type.String({
                                      description:
                                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                    }),
                                  ),
                                  state: Type.Optional(
                                    Type.String({ description: "Registrant's State/Province." }),
                                  ),
                                  zip: Type.Optional(
                                    Type.String({ description: "Registrant's Zip/Postal Code." }),
                                  ),
                                },
                                { description: 'Registrant base object.' },
                              ),
                              Type.Object({
                                create_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which the registrant registered.',
                                  }),
                                ),
                                join_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL using which an approved registrant can join the webinar.',
                                  }),
                                ),
                                status: Type.Optional(
                                  Type.String({
                                    description:
                                      "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                  }),
                                ),
                              }),
                            ]),
                            { description: 'List of registrant objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'List of users.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description:
                                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                              default: 1,
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 300,
                              description: 'The number of records returned with a single API call.',
                              default: 30,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of all the records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination Object.' },
                      ),
                      Type.Object({
                        registrants: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Registrant ID.' })),
                              }),
                              Type.Object(
                                {
                                  address: Type.Optional(
                                    Type.String({ description: "Registrant's address." }),
                                  ),
                                  city: Type.Optional(
                                    Type.String({ description: "Registrant's city." }),
                                  ),
                                  comments: Type.Optional(
                                    Type.String({
                                      description:
                                        'A field that allows registrants to provide any questions or comments that they might have.',
                                    }),
                                  ),
                                  country: Type.Optional(
                                    Type.String({
                                      description:
                                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                    }),
                                  ),
                                  custom_questions: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          title: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String()),
                                        },
                                        { description: 'Custom Question.' },
                                      ),
                                      { description: 'Custom questions.' },
                                    ),
                                  ),
                                  email: Type.String({
                                    maxLength: 128,
                                    description: 'A valid email address of the registrant.',
                                  }),
                                  first_name: Type.String({
                                    maxLength: 64,
                                    description: "Registrant's first name.",
                                  }),
                                  industry: Type.Optional(
                                    Type.String({ description: "Registrant's Industry." }),
                                  ),
                                  job_title: Type.Optional(
                                    Type.String({ description: "Registrant's job title." }),
                                  ),
                                  last_name: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: "Registrant's last name.",
                                    }),
                                  ),
                                  no_of_employees: Type.Optional(
                                    Type.String({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    }),
                                  ),
                                  org: Type.Optional(
                                    Type.String({ description: "Registrant's Organization." }),
                                  ),
                                  phone: Type.Optional(
                                    Type.String({ description: "Registrant's Phone number." }),
                                  ),
                                  purchasing_time_frame: Type.Optional(
                                    Type.String({
                                      description:
                                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                    }),
                                  ),
                                  role_in_purchase_process: Type.Optional(
                                    Type.String({
                                      description:
                                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                    }),
                                  ),
                                  state: Type.Optional(
                                    Type.String({ description: "Registrant's State/Province." }),
                                  ),
                                  zip: Type.Optional(
                                    Type.String({ description: "Registrant's Zip/Postal Code." }),
                                  ),
                                },
                                { description: 'Registrant base object.' },
                              ),
                              Type.Object({
                                create_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which the registrant registered.',
                                  }),
                                ),
                                join_url: Type.Optional(
                                  Type.String({
                                    description:
                                      'The URL using which an approved registrant can join the webinar.',
                                  }),
                                ),
                                status: Type.Optional(
                                  Type.String({
                                    description:
                                      "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                  }),
                                ),
                              }),
                            ]),
                            { description: 'List of registrant objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'List of users.' },
                  ),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nSuccess.<br>**Error Code:** `200`<br>\nWebinar plan subscription is missing. Enable webinar for this user once the subscription is added:{userId}.',
        },
        '300': { description: '**Error Code:** `300`<br>Invalid webinar UUID.' },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `300`<br>\nThe request could not be completed because you have provided an invalid occurence ID: {occurenceId}<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n**Error Code:** `3000`<br>\nThis Webinar has not registration required: {webinarUUID}',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `1001`<br>\nUser {userId} does not exist or does not belong to this account.<br>\n**Error Code:** `3001`<br>Meeting ID is invalid or not end.\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar absentees',
      tags: ['Webinars'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ WebinarUUID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          occurrence_id: Type.Optional(Type.String()),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/files',
    describeRoute({
      description:
        '**Note: This API has been deprecated and is no longer supported due to GCM encryption updates for security purposes.**\n\nList files sent via in-meeting chat during a meeting. The in-meeting files are deleted after 24 hours of the meeting completion time. \n<br><br>\n**Scope:** `webinar:read`, `webinar:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n',
      operationId: 'listPastWebinarFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    in_meeting_files: [
                      {
                        download_url: 'somefile.txt/randomurl',
                        file_name: 'somefile.txt',
                        file_size: 300,
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    in_meeting_files: Type.Optional(
                      Type.Array(
                        Type.Object({
                          download_url: Type.Optional(
                            Type.String({ description: 'URL to download the file.' }),
                          ),
                          file_name: Type.Optional(
                            Type.String({ description: 'Name of the file.' }),
                          ),
                          file_size: Type.Optional(
                            Type.Integer({ description: 'Size of the file in bytes.' }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of files found.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    in_meeting_files: Type.Optional(
                      Type.Array(
                        Type.Object({
                          download_url: Type.Optional(
                            Type.String({ description: 'URL to download the file.' }),
                          ),
                          file_name: Type.Optional(
                            Type.String({ description: 'Name of the file.' }),
                          ),
                          file_size: Type.Optional(
                            Type.Integer({ description: 'Size of the file in bytes.' }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({ description: 'The total number of files found.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nFiles retrieved successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `3001`<br>\nWebinar ID is invalid or not end.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List past webinar files',
      tags: ['Deprecated API Endpoints'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/instances',
    describeRoute({
      description:
        'List past webinar instances.<br><br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'pastWebinars',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    webinars: [{ start_time: '2019-06-07T03:42:34.548Z', uuid: 'ut44544gisi' }],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    webinars: Type.Optional(
                      Type.Array(
                        Type.Object({
                          start_time: Type.Optional(
                            Type.String({ format: 'date-time', description: 'Start time.' }),
                          ),
                          uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
                        }),
                        { description: 'List of ended webinar instances.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    webinars: Type.Optional(
                      Type.Array(
                        Type.Object({
                          start_time: Type.Optional(
                            Type.String({ format: 'date-time', description: 'Start time.' }),
                          ),
                          uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
                        }),
                        { description: 'List of ended webinar instances.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of past webinar instances returned.',
        },
        '300': { description: '**HTTP Status Code:** `300`<br>\nInvalid webinar ID.' },
        '404': { description: '**HTTP Status Code:** `404`<br>\nWebinar not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'List past webinar instances',
      tags: ['Webinars'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webinarId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/participants',
    describeRoute({
      description:
        'Use this API to list all the participants who attended a webinar hosted in the past. <br>\n\n**Prerequisites:**\n* Pro or higher plan with a Webinar Add-on.<br>\n**Scopes:** `webinar:read:admin` `webinar:read`<br> \n<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n\n',
      operationId: 'listWebinarParticipants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'mdnf23qbsf4wr',
                    page_count: 1,
                    page_size: 1,
                    participants: [
                      { id: 'sdjhf3ui', name: 'Matt', user_email: 'matt@123.jhdyuerys' },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_count: Type.Optional(
                      Type.Integer({
                        description: 'The number of pages returned for this request.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 300,
                        description: 'The total number of records returned from a single API call.',
                        default: 30,
                      }),
                    ),
                    participants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the participant.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the participant.' }),
                          ),
                          user_email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records available across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_count: Type.Optional(
                      Type.Integer({
                        description: 'The number of pages returned for this request.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        maximum: 300,
                        description: 'The total number of records returned from a single API call.',
                        default: 30,
                      }),
                    ),
                    participants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the participant.' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Name of the participant.' }),
                          ),
                          user_email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records available across all pages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nParticipants list returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad request**<br>\n\n**Error Code:** `200`<br>\nNo permission.<br>\nOnly available for paid account: {accountId}.<br><br>\n**Error Code:**  `300`<br>\nThe next page token is invalid or expired.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`\n**Error Code:**`3001`<br>\nWebinar does not exist.',
        },
      },
      summary: 'List webinar participants',
      tags: ['Webinars'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 300,
                () => 'must be <= 300',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/polls',
    describeRoute({
      description:
        'The polling feature for webinar allows you to create single choice or multiple choice polling questions for your webinars. Use this API to retrieve the results for Webinar Polls of a specific Webinar.\n\n**Prerequisites:**<br>\n* [Webinar license](https://zoom.us/webinar)<br>\n**Scopes**: `webinar:read:admin`, `webinar:read`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n',
      operationId: 'listPastWebinarPollResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 123456,
                    questions: [
                      {
                        email: 'myemail@jksdlfkjdf.djfk',
                        name: 'Sam S',
                        question_details: [{ answer: 'I am wonderful.', question: 'How are you?' }],
                      },
                    ],
                    start_time: '2019-02-01T12:34:12.660Z',
                    title: 'Learn something new',
                    uuid: 'gsdjfhsdfkhjdsf',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      }),
                    ),
                    questions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              description:
                                'Email address of the user who submitted answers to the poll.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description:
                                'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Type.Optional(
                            Type.Array(
                              Type.Object({
                                answer: Type.Optional(
                                  Type.String({ description: 'Answer submitted by the user.' }),
                                ),
                                date_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'Date and time at which the answer to the poll was submitted.',
                                  }),
                                ),
                                polling_id: Type.Optional(
                                  Type.String({ description: 'Unique identifier of the poll.' }),
                                ),
                                question: Type.Optional(
                                  Type.String({ description: 'Question asked during the poll.' }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The start time of the Webinar.',
                      }),
                    ),
                    uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      }),
                    ),
                    questions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({
                              description:
                                'Email address of the user who submitted answers to the poll.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description:
                                'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Type.Optional(
                            Type.Array(
                              Type.Object({
                                answer: Type.Optional(
                                  Type.String({ description: 'Answer submitted by the user.' }),
                                ),
                                date_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'Date and time at which the answer to the poll was submitted.',
                                  }),
                                ),
                                polling_id: Type.Optional(
                                  Type.String({ description: 'Unique identifier of the poll.' }),
                                ),
                                question: Type.Optional(
                                  Type.String({ description: 'Question asked during the poll.' }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The start time of the Webinar.',
                      }),
                    ),
                    uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nPolls returned successfully.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401` **Unauthorized**<br>\n**Error Code:** `1010`<br>  User does not belong to this account:{accountId}.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not found**<br>\nWebinar not found.<br>\n\n**Error Code:** `3001`<br>\nWebinar ID is invalid or not end.<br>\nThis webinar id does not belong to you:{webinarId}.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List past webinar poll results',
      tags: ['Webinars'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/qa',
    describeRoute({
      description:
        'The [Question & Answer (Q&A)](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) feature for Webinars allows attendees to ask questions during the Webinar and for the panelists, co-hosts and host to answer their questions.<br>\nUse this API to list Q&A of a specific Webinar.\n\n**Prerequisites:**<br>\n* [Webinar license](https://zoom.us/webinar)<br>\n**Scopes**: `webinar:read:admin`, `webinar:read`<br>\n <br>\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listPastWebinarQA',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 123456,
                    questions: [
                      {
                        email: 'myemail@jksdlfkjdf.djfk',
                        name: 'Sam S',
                        question_details: [{ answer: 'I am wonderful.', question: 'How are you?' }],
                      },
                    ],
                    start_time: '2019-02-01T12:34:12.660Z',
                    title: 'Learn something new',
                    uuid: 'gsdjfhsdfkhjdsf',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      }),
                    ),
                    questions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({ description: 'Email address of the user.' }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description:
                                'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Type.Optional(
                            Type.Array(
                              Type.Object({
                                answer: Type.Optional(
                                  Type.String({
                                    description: 'Answer submitted for the question.',
                                  }),
                                ),
                                question: Type.Optional(
                                  Type.String({ description: 'Question asked during the Q&A.' }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The start time of the Webinar.',
                      }),
                    ),
                    uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description:
                          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      }),
                    ),
                    questions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(
                            Type.String({ description: 'Email address of the user.' }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description:
                                'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Type.Optional(
                            Type.Array(
                              Type.Object({
                                answer: Type.Optional(
                                  Type.String({
                                    description: 'Answer submitted for the question.',
                                  }),
                                ),
                                question: Type.Optional(
                                  Type.String({ description: 'Question asked during the Q&A.' }),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The start time of the Webinar.',
                      }),
                    ),
                    uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nQ&A returned successfully.',
        },
        '401': {
          description:
            '**HTTP Status Code:** `401` **Unauthorized**<br>\n**Error Code:** `1010`<br>  User does not belong to this account:{accountId}.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not found**<br>\nWebinar not found.<br>\n\n**Error Code:** `3001`<br>\nWebinar ID is invalid or not end.<br>\nThis webinar id does not belong to you:{webinarId}.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Q&A of past webinar',
      tags: ['Webinars'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
