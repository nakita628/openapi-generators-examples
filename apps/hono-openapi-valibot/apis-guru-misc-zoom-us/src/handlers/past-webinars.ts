import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.pipe(
                    v.intersect([
                      v.pipe(
                        v.object({
                          next_page_token: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                              ),
                            ),
                          ),
                          page_count: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The number of pages returned for the request made.'),
                            ),
                          ),
                          page_number: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 1),
                            v.description(
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                            ),
                          ),
                          page_size: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                            v.description('The number of records returned with a single API call.'),
                          ),
                          total_records: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total number of all the records available across pages.',
                              ),
                            ),
                          ),
                        }),
                        v.description('Pagination Object.'),
                      ),
                      v.partial(
                        v.object({
                          registrants: v.pipe(
                            v.array(
                              v.intersect([
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Registrant ID.')),
                                  }),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.object({
                                      address: v.optional(
                                        v.pipe(v.string(), v.description("Registrant's address.")),
                                      ),
                                      city: v.optional(
                                        v.pipe(v.string(), v.description("Registrant's city.")),
                                      ),
                                      comments: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'A field that allows registrants to provide any questions or comments that they might have.',
                                          ),
                                        ),
                                      ),
                                      country: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                          ),
                                        ),
                                      ),
                                      custom_questions: v.optional(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({ title: v.string(), value: v.string() }),
                                              ),
                                              v.description('Custom Question.'),
                                            ),
                                          ),
                                          v.description('Custom questions.'),
                                        ),
                                      ),
                                      email: v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(128)),
                                        v.description('A valid email address of the registrant.'),
                                      ),
                                      first_name: v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(64)),
                                        v.description("Registrant's first name."),
                                      ),
                                      industry: v.optional(
                                        v.pipe(v.string(), v.description("Registrant's Industry.")),
                                      ),
                                      job_title: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's job title."),
                                        ),
                                      ),
                                      last_name: v.optional(
                                        v.pipe(
                                          v.pipe(v.string(), v.maxCodePoints(64)),
                                          v.description("Registrant's last name."),
                                        ),
                                      ),
                                      no_of_employees: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                          ),
                                        ),
                                      ),
                                      org: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's Organization."),
                                        ),
                                      ),
                                      phone: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's Phone number."),
                                        ),
                                      ),
                                      purchasing_time_frame: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                          ),
                                        ),
                                      ),
                                      role_in_purchase_process: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                          ),
                                        ),
                                      ),
                                      state: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's State/Province."),
                                        ),
                                      ),
                                      zip: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's Zip/Postal Code."),
                                        ),
                                      ),
                                    }),
                                    v.description('Registrant base object.'),
                                  ),
                                  v.description(' Registrant.'),
                                ),
                                v.partial(
                                  v.object({
                                    create_time: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description('The time at which the registrant registered.'),
                                    ),
                                    join_url: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The URL using which an approved registrant can join the webinar.',
                                      ),
                                    ),
                                    status: v.pipe(
                                      v.string(),
                                      v.description(
                                        "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                      ),
                                    ),
                                  }),
                                ),
                              ]),
                            ),
                            v.description('List of registrant objects.'),
                          ),
                        }),
                      ),
                    ]),
                    v.description('List of users.'),
                  ),
                  v.description('List of users.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.intersect([
                      v.pipe(
                        v.object({
                          next_page_token: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                              ),
                            ),
                          ),
                          page_count: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The number of pages returned for the request made.'),
                            ),
                          ),
                          page_number: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 1),
                            v.description(
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                            ),
                          ),
                          page_size: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                            v.description('The number of records returned with a single API call.'),
                          ),
                          total_records: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total number of all the records available across pages.',
                              ),
                            ),
                          ),
                        }),
                        v.description('Pagination Object.'),
                      ),
                      v.partial(
                        v.object({
                          registrants: v.pipe(
                            v.array(
                              v.intersect([
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Registrant ID.')),
                                  }),
                                ),
                                v.pipe(
                                  v.pipe(
                                    v.object({
                                      address: v.optional(
                                        v.pipe(v.string(), v.description("Registrant's address.")),
                                      ),
                                      city: v.optional(
                                        v.pipe(v.string(), v.description("Registrant's city.")),
                                      ),
                                      comments: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'A field that allows registrants to provide any questions or comments that they might have.',
                                          ),
                                        ),
                                      ),
                                      country: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                          ),
                                        ),
                                      ),
                                      custom_questions: v.optional(
                                        v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({ title: v.string(), value: v.string() }),
                                              ),
                                              v.description('Custom Question.'),
                                            ),
                                          ),
                                          v.description('Custom questions.'),
                                        ),
                                      ),
                                      email: v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(128)),
                                        v.description('A valid email address of the registrant.'),
                                      ),
                                      first_name: v.pipe(
                                        v.pipe(v.string(), v.maxCodePoints(64)),
                                        v.description("Registrant's first name."),
                                      ),
                                      industry: v.optional(
                                        v.pipe(v.string(), v.description("Registrant's Industry.")),
                                      ),
                                      job_title: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's job title."),
                                        ),
                                      ),
                                      last_name: v.optional(
                                        v.pipe(
                                          v.pipe(v.string(), v.maxCodePoints(64)),
                                          v.description("Registrant's last name."),
                                        ),
                                      ),
                                      no_of_employees: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                          ),
                                        ),
                                      ),
                                      org: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's Organization."),
                                        ),
                                      ),
                                      phone: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's Phone number."),
                                        ),
                                      ),
                                      purchasing_time_frame: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                          ),
                                        ),
                                      ),
                                      role_in_purchase_process: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description(
                                            'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                          ),
                                        ),
                                      ),
                                      state: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's State/Province."),
                                        ),
                                      ),
                                      zip: v.optional(
                                        v.pipe(
                                          v.string(),
                                          v.description("Registrant's Zip/Postal Code."),
                                        ),
                                      ),
                                    }),
                                    v.description('Registrant base object.'),
                                  ),
                                  v.description(' Registrant.'),
                                ),
                                v.partial(
                                  v.object({
                                    create_time: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description('The time at which the registrant registered.'),
                                    ),
                                    join_url: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The URL using which an approved registrant can join the webinar.',
                                      ),
                                    ),
                                    status: v.pipe(
                                      v.string(),
                                      v.description(
                                        "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                      ),
                                    ),
                                  }),
                                ),
                              ]),
                            ),
                            v.description('List of registrant objects.'),
                          ),
                        }),
                      ),
                    ]),
                    v.description('List of users.'),
                  ),
                  v.description('List of users.'),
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
    validator('param', v.object({ WebinarUUID: v.string() })),
    validator(
      'query',
      v.object({
        occurrence_id: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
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
                v.partial(
                  v.object({
                    in_meeting_files: v.array(
                      v.partial(
                        v.object({
                          download_url: v.pipe(
                            v.string(),
                            v.description('URL to download the file.'),
                          ),
                          file_name: v.pipe(v.string(), v.description('Name of the file.')),
                          file_size: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Size of the file in bytes.'),
                          ),
                        }),
                      ),
                    ),
                    total_records: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of files found.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    in_meeting_files: v.array(
                      v.partial(
                        v.object({
                          download_url: v.pipe(
                            v.string(),
                            v.description('URL to download the file.'),
                          ),
                          file_name: v.pipe(v.string(), v.description('Name of the file.')),
                          file_size: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Size of the file in bytes.'),
                          ),
                        }),
                      ),
                    ),
                    total_records: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of files found.'),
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
    validator('param', v.object({ webinarId: v.string() })),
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
                v.pipe(
                  v.partial(
                    v.object({
                      webinars: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              start_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('Start time.'),
                              ),
                              uuid: v.pipe(v.string(), v.description('Webinar UUID.')),
                            }),
                          ),
                        ),
                        v.description('List of ended webinar instances.'),
                      ),
                    }),
                  ),
                  v.description('List of webinars.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      webinars: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              start_time: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('Start time.'),
                              ),
                              uuid: v.pipe(v.string(), v.description('Webinar UUID.')),
                            }),
                          ),
                        ),
                        v.description('List of ended webinar instances.'),
                      ),
                    }),
                  ),
                  v.description('List of webinars.'),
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
      v.object({
        webinarId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
                v.object({
                  next_page_token: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                  ),
                  page_count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned for this request.'),
                    ),
                  ),
                  page_size: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                    v.description('The total number of records returned from a single API call.'),
                  ),
                  participants: v.optional(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Unique identifier of the participant.'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the participant.')),
                          user_email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the participant.'),
                          ),
                        }),
                      ),
                    ),
                  ),
                  total_records: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of records available across all pages.'),
                    ),
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.object({
                  next_page_token: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                  ),
                  page_count: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned for this request.'),
                    ),
                  ),
                  page_size: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
                    v.description('The total number of records returned from a single API call.'),
                  ),
                  participants: v.optional(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Unique identifier of the participant.'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the participant.')),
                          user_email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the participant.'),
                          ),
                        }),
                      ),
                    ),
                  ),
                  total_records: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of records available across all pages.'),
                    ),
                  ),
                }),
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
    validator('param', v.object({ webinarId: v.string() })),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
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
                v.partial(
                  v.object({
                    id: v.pipe(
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
                      v.description(
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      ),
                    ),
                    questions: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.string(),
                            v.description(
                              'Email address of the user who submitted answers to the poll.',
                            ),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            ),
                          ),
                          question_details: v.array(
                            v.partial(
                              v.object({
                                answer: v.pipe(
                                  v.string(),
                                  v.description('Answer submitted by the user.'),
                                ),
                                date_time: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'Date and time at which the answer to the poll was submitted.',
                                  ),
                                ),
                                polling_id: v.pipe(
                                  v.string(),
                                  v.description('Unique identifier of the poll.'),
                                ),
                                question: v.pipe(
                                  v.string(),
                                  v.description('Question asked during the poll.'),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The start time of the Webinar.'),
                    ),
                    uuid: v.pipe(v.string(), v.description('Webinar UUID.')),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(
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
                      v.description(
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      ),
                    ),
                    questions: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.string(),
                            v.description(
                              'Email address of the user who submitted answers to the poll.',
                            ),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            ),
                          ),
                          question_details: v.array(
                            v.partial(
                              v.object({
                                answer: v.pipe(
                                  v.string(),
                                  v.description('Answer submitted by the user.'),
                                ),
                                date_time: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'Date and time at which the answer to the poll was submitted.',
                                  ),
                                ),
                                polling_id: v.pipe(
                                  v.string(),
                                  v.description('Unique identifier of the poll.'),
                                ),
                                question: v.pipe(
                                  v.string(),
                                  v.description('Question asked during the poll.'),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The start time of the Webinar.'),
                    ),
                    uuid: v.pipe(v.string(), v.description('Webinar UUID.')),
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
    validator('param', v.object({ webinarId: v.string() })),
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
                v.partial(
                  v.object({
                    id: v.pipe(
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
                      v.description(
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      ),
                    ),
                    questions: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description('Email address of the user.')),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            ),
                          ),
                          question_details: v.array(
                            v.partial(
                              v.object({
                                answer: v.pipe(
                                  v.string(),
                                  v.description('Answer submitted for the question.'),
                                ),
                                question: v.pipe(
                                  v.string(),
                                  v.description('Question asked during the Q&A.'),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The start time of the Webinar.'),
                    ),
                    uuid: v.pipe(v.string(), v.description('Webinar UUID.')),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(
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
                      v.description(
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                      ),
                    ),
                    questions: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description('Email address of the user.')),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            ),
                          ),
                          question_details: v.array(
                            v.partial(
                              v.object({
                                answer: v.pipe(
                                  v.string(),
                                  v.description('Answer submitted for the question.'),
                                ),
                                question: v.pipe(
                                  v.string(),
                                  v.description('Question asked during the Q&A.'),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The start time of the Webinar.'),
                    ),
                    uuid: v.pipe(v.string(), v.description('Webinar UUID.')),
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
    validator('param', v.object({ webinarId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
