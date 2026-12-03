import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  describeRoute({
    description:
      'Zoom’s [archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) allows account administrators to set up an automated mechanism to record, collect and archive meeting data to a 3rd party platform of their choice and hence, satisfy FINRA and/ or other compliance requirements.<br><br>\nUse this API to retrieve archived meeting or webinar files of an account.\n\n**Scope:** `recording:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br><br>\n**Prerequisites:** <br>\n* Enable cloud recording.\n* Follow the [enablement process](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data#h_01ENPBD3WR68D7FAKTBY92SG45) to access the archiving feature.',
    operationId: 'listArchivedFiles',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  from: '2021-03-11T05:41:36Z',
                  meetings: [
                    {
                      archive_files: [
                        {
                          download_url:
                            'https://zoom.us/rec/archive/download/snGardfsw3435SKIsXAMhJ6wh',
                          file_extension: 'M4A',
                          file_size: 165743,
                          file_type: 'M4A',
                          id: '55hfgsd-sd8e2bd7255',
                          recording_type: 'audio_only',
                          status: 'completed',
                        },
                        {
                          download_url:
                            'https://zoom.us/rec/archive/download/eXy782Ua9dghjhPvao.bUFwLAgQrFOjfOjr',
                          file_extension: 'MP4',
                          file_size: 198720,
                          file_type: 'MP4',
                          id: '9c5daa5b-34a1-40e8-8947-a11be5e373a7',
                          recording_type: 'shared_screen_with_speaker_view',
                          status: 'completed',
                        },
                      ],
                      duration: 3,
                      host_id: 'Dhjdfgdkg8w',
                      id: 553068284,
                      recording_count: 2,
                      start_time: '2021-03-12T01:57:27Z',
                      timezone: '',
                      topic: 'Zoom Meeting',
                      total_size: 364463,
                      type: 1,
                      uuid: 'yO3dfhh3t467UkQ==',
                    },
                  ],
                  next_page_token: '',
                  page_size: 30,
                  to: '2021-03-18T05:41:36Z',
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Start date for the query in "yyyy-MM-dd\'T\'HH:mm:ss\'Z\'" format. The duration for the query defined using the "from" and "to" parameters should not exceed 7 days as this API only provides a week\'s data at once.',
                    }),
                  ),
                  meetings: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        archive_files: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              download_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL using which the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the access_token query parameter and include this query parameter at the end of the URL as shown in the example.\n \nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`\n\nIf a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.\n\nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`',
                                }),
                              ),
                              file_extension: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Extension of the recording file.\n',
                                }),
                              ),
                              file_size: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'The recording file size.\n',
                                }),
                              ),
                              file_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Recorded file type. The value of this field could be one of the following:\n\n`MP4`: Video file of the recording.<br>\n`M4A`: Audio-only file of the recording.<br>\n`TRANSCRIPT`: Transcription file of the recording in VTT format.\nCHAT: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n`CC`: File containing closed captions of the recording in VTT file format.<br>\n`CSV`: File containing polling data in csv format.',
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Unique identifier of the archived file.\n',
                                }),
                              ),
                              recording_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording type. The value of this field can be one of the following:\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `speaker_view`\n* `gallery_view`\n* `shared_screen`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`,\n* `active_speaker`\n* `host_video`\n',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Status of the archived file.\n',
                                }),
                              ),
                            }),
                          ),
                        ),
                        duration: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Scheduled duration of the meeting or the webinar.',
                          }),
                        ),
                        host_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user set as the host of meeting or the webinar that was archived.\n',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Unique identifier of the meeting(meetingId) or the webinar(webinarId).\n',
                          }),
                        ),
                        recording_count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of recording files returned in the response of this API call.\n',
                          }),
                        ),
                        start_time: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The time at which the meeting or the webinar started.\n',
                          }),
                        ),
                        timezone: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Timezone of the host.' }),
                        ),
                        topic: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Meeting or webinar topic.' }),
                        ),
                        total_size: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Total size of the archive.\n',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Type of the meeting or the webinar that was archived.<br>\n<br>Meeting types:<br>\n`1` - Instant meeting<br>\n`2` - Scheduled meeting<br>\n`3` - Recurring meeting with no fixed time<br>\n8 - Recurring meeting with fixed time\n \nWebinar types:<br>\n`5` - Webinar<br>\n`6` - Recurring webinar with no fixed time<br>\n`9` - Recurring webinar with a fixed time\n',
                          }),
                        ),
                        uuid: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique identifier of the meeting instance or the webinar instance during which the archiving took place. Each instance of the meeting will have its own UUID.\n',
                          }),
                        ),
                      }),
                    ),
                  ),
                  next_page_token: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    }),
                  ),
                  page_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of records returned within a single API call.',
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "End date for the query in \"yyyy-MM-dd'T'HH:mm:ss'Z'\" format. ",
                    }),
                  ),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  from: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Start date for the query in "yyyy-MM-dd\'T\'HH:mm:ss\'Z\'" format. The duration for the query defined using the "from" and "to" parameters should not exceed 7 days as this API only provides a week\'s data at once.',
                    }),
                  ),
                  meetings: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        archive_files: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              download_url: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The URL using which the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the access_token query parameter and include this query parameter at the end of the URL as shown in the example.\n \nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`\n\nIf a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.\n\nExample: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`',
                                }),
                              ),
                              file_extension: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Extension of the recording file.\n',
                                }),
                              ),
                              file_size: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'The recording file size.\n',
                                }),
                              ),
                              file_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Recorded file type. The value of this field could be one of the following:\n\n`MP4`: Video file of the recording.<br>\n`M4A`: Audio-only file of the recording.<br>\n`TRANSCRIPT`: Transcription file of the recording in VTT format.\nCHAT: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n`CC`: File containing closed captions of the recording in VTT file format.<br>\n`CSV`: File containing polling data in csv format.',
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Unique identifier of the archived file.\n',
                                }),
                              ),
                              recording_type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The recording type. The value of this field can be one of the following:\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `speaker_view`\n* `gallery_view`\n* `shared_screen`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`,\n* `active_speaker`\n* `host_video`\n',
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Status of the archived file.\n',
                                }),
                              ),
                            }),
                          ),
                        ),
                        duration: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Scheduled duration of the meeting or the webinar.',
                          }),
                        ),
                        host_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user set as the host of meeting or the webinar that was archived.\n',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Unique identifier of the meeting(meetingId) or the webinar(webinarId).\n',
                          }),
                        ),
                        recording_count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Number of recording files returned in the response of this API call.\n',
                          }),
                        ),
                        start_time: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The time at which the meeting or the webinar started.\n',
                          }),
                        ),
                        timezone: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Timezone of the host.' }),
                        ),
                        topic: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Meeting or webinar topic.' }),
                        ),
                        total_size: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Total size of the archive.\n',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Type of the meeting or the webinar that was archived.<br>\n<br>Meeting types:<br>\n`1` - Instant meeting<br>\n`2` - Scheduled meeting<br>\n`3` - Recurring meeting with no fixed time<br>\n8 - Recurring meeting with fixed time\n \nWebinar types:<br>\n`5` - Webinar<br>\n`6` - Recurring webinar with no fixed time<br>\n`9` - Recurring webinar with a fixed time\n',
                          }),
                        ),
                        uuid: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique identifier of the meeting instance or the webinar instance during which the archiving took place. Each instance of the meeting will have its own UUID.\n',
                          }),
                        ),
                      }),
                    ),
                  ),
                  next_page_token: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    }),
                  ),
                  page_size: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of records returned within a single API call.',
                    }),
                  ),
                  to: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "End date for the query in \"yyyy-MM-dd'T'HH:mm:ss'Z'\" format. ",
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: '**HTTP Status Code:** `200` **OK**\nArchived files returned.\n',
      },
      '400': {
        description:
          '**HTTP Status Code:** `400` **Bad request**<br>\n**Error Code:** `2001`<br>\nAccount does not exist: {accountId}.',
      },
    },
    summary: 'List archived files',
    tags: ['Cloud Recording'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        next_page_token: Schema.optionalKey(Schema.String),
        from: Schema.optionalKey(Schema.String),
        to: Schema.optionalKey(Schema.String),
        query_data_type: Schema.Literals(['meeting_start_time', 'archive_complete_time']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('meeting_start_time')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
