import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({
                            description:
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      registrants: z
                        .array(
                          z.intersection(
                            z.intersection(
                              z.object({
                                id: z
                                  .string()
                                  .meta({ description: 'Registrant ID.' })
                                  .exactOptional(),
                              }),
                              z
                                .object({
                                  address: z
                                    .string()
                                    .meta({ description: "Registrant's address." })
                                    .exactOptional(),
                                  city: z
                                    .string()
                                    .meta({ description: "Registrant's city." })
                                    .exactOptional(),
                                  comments: z
                                    .string()
                                    .meta({
                                      description:
                                        'A field that allows registrants to provide any questions or comments that they might have.',
                                    })
                                    .exactOptional(),
                                  country: z
                                    .string()
                                    .meta({
                                      description:
                                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                    })
                                    .exactOptional(),
                                  custom_questions: z
                                    .array(
                                      z
                                        .object({
                                          title: z.string().exactOptional(),
                                          value: z.string().exactOptional(),
                                        })
                                        .meta({ description: 'Custom Question.' }),
                                    )
                                    .meta({ description: 'Custom questions.' })
                                    .exactOptional(),
                                  email: z
                                    .string()
                                    .max(128)
                                    .meta({
                                      description: 'A valid email address of the registrant.',
                                    }),
                                  first_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's first name." }),
                                  industry: z
                                    .string()
                                    .meta({ description: "Registrant's Industry." })
                                    .exactOptional(),
                                  job_title: z
                                    .string()
                                    .meta({ description: "Registrant's job title." })
                                    .exactOptional(),
                                  last_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's last name." })
                                    .exactOptional(),
                                  no_of_employees: z
                                    .string()
                                    .meta({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    })
                                    .exactOptional(),
                                  org: z
                                    .string()
                                    .meta({ description: "Registrant's Organization." })
                                    .exactOptional(),
                                  phone: z
                                    .string()
                                    .meta({ description: "Registrant's Phone number." })
                                    .exactOptional(),
                                  purchasing_time_frame: z
                                    .string()
                                    .meta({
                                      description:
                                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                    })
                                    .exactOptional(),
                                  role_in_purchase_process: z
                                    .string()
                                    .meta({
                                      description:
                                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                    })
                                    .exactOptional(),
                                  state: z
                                    .string()
                                    .meta({ description: "Registrant's State/Province." })
                                    .exactOptional(),
                                  zip: z
                                    .string()
                                    .meta({ description: "Registrant's Zip/Postal Code." })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Registrant base object.' })
                                .meta({ description: ' Registrant.' }),
                            ),
                            z.object({
                              create_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which the registrant registered.',
                                })
                                .exactOptional(),
                              join_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which an approved registrant can join the webinar.',
                                })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({
                                  description:
                                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                })
                                .exactOptional(),
                            }),
                          ),
                        )
                        .meta({ description: 'List of registrant objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of users.' })
                  .meta({ description: 'List of users.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .intersection(
                    z
                      .object({
                        next_page_token: z
                          .string()
                          .meta({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                          })
                          .exactOptional(),
                        page_count: z
                          .int()
                          .meta({
                            description: 'The number of pages returned for the request made.',
                          })
                          .exactOptional(),
                        page_number: z
                          .int()
                          .default(1)
                          .meta({
                            description:
                              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                          })
                          .exactOptional(),
                        page_size: z
                          .int()
                          .max(300)
                          .default(30)
                          .meta({
                            description: 'The number of records returned with a single API call.',
                          })
                          .exactOptional(),
                        total_records: z
                          .int()
                          .meta({
                            description:
                              'The total number of all the records available across pages.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Pagination Object.' }),
                    z.object({
                      registrants: z
                        .array(
                          z.intersection(
                            z.intersection(
                              z.object({
                                id: z
                                  .string()
                                  .meta({ description: 'Registrant ID.' })
                                  .exactOptional(),
                              }),
                              z
                                .object({
                                  address: z
                                    .string()
                                    .meta({ description: "Registrant's address." })
                                    .exactOptional(),
                                  city: z
                                    .string()
                                    .meta({ description: "Registrant's city." })
                                    .exactOptional(),
                                  comments: z
                                    .string()
                                    .meta({
                                      description:
                                        'A field that allows registrants to provide any questions or comments that they might have.',
                                    })
                                    .exactOptional(),
                                  country: z
                                    .string()
                                    .meta({
                                      description:
                                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                                    })
                                    .exactOptional(),
                                  custom_questions: z
                                    .array(
                                      z
                                        .object({
                                          title: z.string().exactOptional(),
                                          value: z.string().exactOptional(),
                                        })
                                        .meta({ description: 'Custom Question.' }),
                                    )
                                    .meta({ description: 'Custom questions.' })
                                    .exactOptional(),
                                  email: z
                                    .string()
                                    .max(128)
                                    .meta({
                                      description: 'A valid email address of the registrant.',
                                    }),
                                  first_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's first name." }),
                                  industry: z
                                    .string()
                                    .meta({ description: "Registrant's Industry." })
                                    .exactOptional(),
                                  job_title: z
                                    .string()
                                    .meta({ description: "Registrant's job title." })
                                    .exactOptional(),
                                  last_name: z
                                    .string()
                                    .max(64)
                                    .meta({ description: "Registrant's last name." })
                                    .exactOptional(),
                                  no_of_employees: z
                                    .string()
                                    .meta({
                                      description:
                                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                                    })
                                    .exactOptional(),
                                  org: z
                                    .string()
                                    .meta({ description: "Registrant's Organization." })
                                    .exactOptional(),
                                  phone: z
                                    .string()
                                    .meta({ description: "Registrant's Phone number." })
                                    .exactOptional(),
                                  purchasing_time_frame: z
                                    .string()
                                    .meta({
                                      description:
                                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                                    })
                                    .exactOptional(),
                                  role_in_purchase_process: z
                                    .string()
                                    .meta({
                                      description:
                                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                                    })
                                    .exactOptional(),
                                  state: z
                                    .string()
                                    .meta({ description: "Registrant's State/Province." })
                                    .exactOptional(),
                                  zip: z
                                    .string()
                                    .meta({ description: "Registrant's Zip/Postal Code." })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Registrant base object.' })
                                .meta({ description: ' Registrant.' }),
                            ),
                            z.object({
                              create_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description: 'The time at which the registrant registered.',
                                })
                                .exactOptional(),
                              join_url: z
                                .string()
                                .meta({
                                  description:
                                    'The URL using which an approved registrant can join the webinar.',
                                })
                                .exactOptional(),
                              status: z
                                .string()
                                .meta({
                                  description:
                                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                                })
                                .exactOptional(),
                            }),
                          ),
                        )
                        .meta({ description: 'List of registrant objects.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of users.' })
                  .meta({ description: 'List of users.' }),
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
    validator('param', z.object({ WebinarUUID: z.string() })),
    validator(
      'query',
      z.object({
        occurrence_id: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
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
                z.object({
                  in_meeting_files: z
                    .array(
                      z.object({
                        download_url: z
                          .string()
                          .meta({ description: 'URL to download the file.' })
                          .exactOptional(),
                        file_name: z
                          .string()
                          .meta({ description: 'Name of the file.' })
                          .exactOptional(),
                        file_size: z
                          .int()
                          .meta({ description: 'Size of the file in bytes.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of files found.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  in_meeting_files: z
                    .array(
                      z.object({
                        download_url: z
                          .string()
                          .meta({ description: 'URL to download the file.' })
                          .exactOptional(),
                        file_name: z
                          .string()
                          .meta({ description: 'Name of the file.' })
                          .exactOptional(),
                        file_size: z
                          .int()
                          .meta({ description: 'Size of the file in bytes.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({ description: 'The total number of files found.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.string() })),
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
                z
                  .object({
                    webinars: z
                      .array(
                        z.object({
                          start_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Start time.' })
                            .exactOptional(),
                          uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of ended webinar instances.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'List of webinars.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    webinars: z
                      .array(
                        z.object({
                          start_time: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Start time.' })
                            .exactOptional(),
                          uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
                        }),
                      )
                      .meta({ description: 'List of ended webinar instances.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'List of webinars.' }),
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
    validator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_count: z
                    .int()
                    .meta({ description: 'The number of pages returned for this request.' })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(300)
                    .default(30)
                    .meta({
                      description: 'The total number of records returned from a single API call.',
                    })
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the participant.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the participant.' })
                          .exactOptional(),
                        user_email: z
                          .email()
                          .meta({ description: 'Email address of the participant.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of records available across all pages.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_count: z
                    .int()
                    .meta({ description: 'The number of pages returned for this request.' })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .max(300)
                    .default(30)
                    .meta({
                      description: 'The total number of records returned from a single API call.',
                    })
                    .exactOptional(),
                  participants: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Unique identifier of the participant.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the participant.' })
                          .exactOptional(),
                        user_email: z
                          .email()
                          .meta({ description: 'Email address of the participant.' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of records available across all pages.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ webinarId: z.string() })),
    validator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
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
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                    })
                    .exactOptional(),
                  questions: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({
                            description:
                              'Email address of the user who submitted answers to the poll.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                          })
                          .exactOptional(),
                        question_details: z
                          .array(
                            z.object({
                              answer: z
                                .string()
                                .meta({ description: 'Answer submitted by the user.' })
                                .exactOptional(),
                              date_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description:
                                    'Date and time at which the answer to the poll was submitted.',
                                })
                                .exactOptional(),
                              polling_id: z
                                .string()
                                .meta({ description: 'Unique identifier of the poll.' })
                                .exactOptional(),
                              question: z
                                .string()
                                .meta({ description: 'Question asked during the poll.' })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The start time of the Webinar.' })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                    })
                    .exactOptional(),
                  questions: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({
                            description:
                              'Email address of the user who submitted answers to the poll.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                          })
                          .exactOptional(),
                        question_details: z
                          .array(
                            z.object({
                              answer: z
                                .string()
                                .meta({ description: 'Answer submitted by the user.' })
                                .exactOptional(),
                              date_time: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description:
                                    'Date and time at which the answer to the poll was submitted.',
                                })
                                .exactOptional(),
                              polling_id: z
                                .string()
                                .meta({ description: 'Unique identifier of the poll.' })
                                .exactOptional(),
                              question: z
                                .string()
                                .meta({ description: 'Question asked during the poll.' })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The start time of the Webinar.' })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.string() })),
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
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                    })
                    .exactOptional(),
                  questions: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: 'Email address of the user.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                          })
                          .exactOptional(),
                        question_details: z
                          .array(
                            z.object({
                              answer: z
                                .string()
                                .meta({ description: 'Answer submitted for the question.' })
                                .exactOptional(),
                              question: z
                                .string()
                                .meta({ description: 'Question asked during the Q&A.' })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The start time of the Webinar.' })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description:
                        'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                    })
                    .exactOptional(),
                  questions: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: 'Email address of the user.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description:
                              'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                          })
                          .exactOptional(),
                        question_details: z
                          .array(
                            z.object({
                              answer: z
                                .string()
                                .meta({ description: 'Answer submitted for the question.' })
                                .exactOptional(),
                              question: z
                                .string()
                                .meta({ description: 'Question asked during the Q&A.' })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  start_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'The start time of the Webinar.' })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
                }),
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
    validator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
