import { t, type UnwrapSchema } from 'elysia'

export const PastWebinarsModel = {
  webinarAbsenteesParams: t.Object({ WebinarUUID: t.String() }),
  webinarAbsenteesQuery: t.Object({
    occurrence_id: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  webinarAbsenteesResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        registrants: t.Optional(
          t.Array(
            t.Intersect([
              t.Object({ id: t.Optional(t.String({ description: 'Registrant ID.' })) }),
              t.Object(
                {
                  address: t.Optional(t.String({ description: "Registrant's address." })),
                  city: t.Optional(t.String({ description: "Registrant's city." })),
                  comments: t.Optional(
                    t.String({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    }),
                  ),
                  country: t.Optional(
                    t.String({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    }),
                  ),
                  custom_questions: t.Optional(
                    t.Array(
                      t.Object(
                        { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                        { description: 'Custom Question.' },
                      ),
                      { description: 'Custom questions.' },
                    ),
                  ),
                  email: t.String({
                    maxLength: 128,
                    description: 'A valid email address of the registrant.',
                  }),
                  first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                  industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                  job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                  last_name: t.Optional(
                    t.String({ maxLength: 64, description: "Registrant's last name." }),
                  ),
                  no_of_employees: t.Optional(
                    t.String({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    }),
                  ),
                  org: t.Optional(t.String({ description: "Registrant's Organization." })),
                  phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                  purchasing_time_frame: t.Optional(
                    t.String({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    }),
                  ),
                  role_in_purchase_process: t.Optional(
                    t.String({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    }),
                  ),
                  state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                  zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
                },
                { description: 'Registrant base object.' },
              ),
              t.Object({
                create_time: t.Optional(
                  t.Date({ description: 'The time at which the registrant registered.' }),
                ),
                join_url: t.Optional(
                  t.String({
                    description: 'The URL using which an approved registrant can join the webinar.',
                  }),
                ),
                status: t.Optional(
                  t.String({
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
    { title: 'Registration List', description: 'List of users.' },
  ),
  listPastWebinarFilesParams: t.Object({ WebinarUUID: t.String() }),
  listPastWebinarFilesResponse200: t.Object({
    in_meeting_files: t.Optional(
      t.Array(
        t.Object({
          download_url: t.Optional(t.String({ description: 'URL to download the file.' })),
          file_name: t.Optional(t.String({ description: 'Name of the file.' })),
          file_size: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes.' }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of files found.' }),
    ),
  }),
  pastWebinarsParams: t.Object({
    WebinarUUID: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  pastWebinarsResponse200: t.Object({
    webinars: t.Optional(
      t.Array(
        t.Object({
          start_time: t.Optional(t.Date({ description: 'Start time.' })),
          uuid: t.Optional(t.String({ description: 'Webinar UUID.' })),
        }),
        { description: 'List of ended webinar instances.' },
      ),
    ),
  }),
  listWebinarParticipantsParams: t.Object({ WebinarUUID: t.String() }),
  listWebinarParticipantsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listWebinarParticipantsResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pages returned for this request.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 300,
        description: 'The total number of records returned from a single API call.',
        default: 30,
      }),
    ),
    participants: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique identifier of the participant.' })),
          name: t.Optional(t.String({ description: 'Name of the participant.' })),
          user_email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the participant.' }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records available across all pages.',
      }),
    ),
  }),
  listPastWebinarPollResultsParams: t.Object({ WebinarUUID: t.String() }),
  listPastWebinarPollResultsResponse200: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({
              description: 'Email address of the user who submitted answers to the poll.',
            }),
          ),
          name: t.Optional(
            t.String({
              description:
                'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
            }),
          ),
          question_details: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(t.String({ description: 'Answer submitted by the user.' })),
                date_time: t.Optional(
                  t.Date({
                    description: 'Date and time at which the answer to the poll was submitted.',
                  }),
                ),
                polling_id: t.Optional(t.String({ description: 'Unique identifier of the poll.' })),
                question: t.Optional(t.String({ description: 'Question asked during the poll.' })),
              }),
            ),
          ),
        }),
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'The start time of the Webinar.' })),
    uuid: t.Optional(t.String({ description: 'Webinar UUID.' })),
  }),
  listPastWebinarQAParams: t.Object({ WebinarUUID: t.String() }),
  listPastWebinarQAResponse200: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ description: 'Email address of the user.' })),
          name: t.Optional(
            t.String({
              description:
                'Name of the user. If "anonymous" option is enabled for the Q&A, the participant\'s  information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
            }),
          ),
          question_details: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(t.String({ description: 'Answer submitted for the question.' })),
                question: t.Optional(t.String({ description: 'Question asked during the Q&A.' })),
              }),
            ),
          ),
        }),
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'The start time of the Webinar.' })),
    uuid: t.Optional(t.String({ description: 'Webinar UUID.' })),
  }),
} as const

export type PastWebinarsModel = {
  [k in keyof typeof PastWebinarsModel]: UnwrapSchema<(typeof PastWebinarsModel)[k]>
}
