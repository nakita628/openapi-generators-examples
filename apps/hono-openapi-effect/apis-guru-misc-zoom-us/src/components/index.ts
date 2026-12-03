import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  email: Schema.String.annotate({ description: "User's email address." }),
  first_name: Schema.String.annotate({ description: "User's first name." }),
  last_name: Schema.String.annotate({ description: "User's last name." }),
  options: Schema.Struct({
    billing_auto_renew: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Toggle whether automatic billing renewal is on or off.',
      }),
    ),
    meeting_connector_list: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
      }),
    ),
    pay_mode: Schema.Literals(['master', 'sub'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('master')))
      .annotate({
        description:
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
      }),
    room_connector_list: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
      }),
    ),
    share_mc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
    }),
    share_rc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
    }),
  }).annotate({ description: 'Account options object.' }),
  password: Schema.String.annotate({ description: "User's password." }),
  vanity_url: Schema.optionalKey(Schema.String.annotate({ description: 'Account Vanity URL' })),
})
  .annotate({
    description:
      "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
  })
  .annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    accounts: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          account_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Account name.' }),
          ),
          account_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Account Number of the account.' }),
          ),
          account_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Account type.' }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Account creation date and time.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
          owner_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Account owner email.',
              jsonSchemaExamples: ['john.doe@zoom.us'],
            }),
          ),
          seats: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Account seats.' }),
          ),
          subscription_end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Account subscription end date and time.' }),
          ),
          subscription_start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Account subscription start date and time.' }),
          ),
        }),
      ).annotate({ description: 'List of Account objects.' }),
    ),
  }).annotate({ description: 'Account object in the account list.' }).fields,
})
  .annotate({ description: 'List of Accounts.' })
  .annotate({ identifier: 'AccountList' })

export type AccountList = Schema.Schema.Type<typeof AccountListSchema>

export const AccountListItemSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account_name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name.' })),
        account_number: Schema.optionalKey(
          Schema.String.annotate({ description: 'Account Number of the account.' }),
        ),
        account_type: Schema.optionalKey(Schema.String.annotate({ description: 'Account type.' })),
        created_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Account creation date and time.' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
        owner_email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Account owner email.',
            jsonSchemaExamples: ['john.doe@zoom.us'],
          }),
        ),
        seats: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Account seats.' }),
        ),
        subscription_end_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Account subscription end date and time.' }),
        ),
        subscription_start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Account subscription start date and time.' }),
        ),
      }),
    ).annotate({ description: 'List of Account objects.' }),
  ),
})
  .annotate({ description: 'Account object in the account list.' })
  .annotate({ identifier: 'AccountListItem' })

export type AccountListItem = Schema.Schema.Type<typeof AccountListItemSchema>

export const AccountOptionsSchema = Schema.Struct({
  billing_auto_renew: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Toggle whether automatic billing renewal is on or off.',
    }),
  ),
  meeting_connector_list: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
    }),
  ),
  pay_mode: Schema.Literals(['master', 'sub'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('master')))
    .annotate({
      description:
        'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
    }),
  room_connector_list: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
    }),
  ),
  share_mc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
  }),
  share_rc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
  }),
})
  .annotate({ description: 'Account options object.' })
  .annotate({ identifier: 'AccountOptions' })

export type AccountOptions = Schema.Schema.Type<typeof AccountOptionsSchema>

export const AccountPlanSchema = Schema.Struct({
  hosts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Account plan number of hosts.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
    }),
  ),
})
  .annotate({ description: 'Account plan object.' })
  .annotate({ identifier: 'AccountPlan' })

export type AccountPlan = Schema.Schema.Type<typeof AccountPlanSchema>

export const AccountPlanBaseRequiredSchema = Schema.Struct({
  hosts: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
  }),
  type: Schema.String.annotate({
    description:
      'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
  }),
})
  .annotate({ description: 'Account base plan object.' })
  .annotate({ identifier: 'AccountPlanBaseRequired' })

export type AccountPlanBaseRequired = Schema.Schema.Type<typeof AccountPlanBaseRequiredSchema>

export const AccountPlanRequiredSchema = Schema.Struct({
  hosts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of hosts for this plan.',
  }),
  type: Schema.String.annotate({
    description:
      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
  }),
})
  .annotate({ description: 'Account plan object.' })
  .annotate({ identifier: 'AccountPlanRequired' })

export type AccountPlanRequired = Schema.Schema.Type<typeof AccountPlanRequiredSchema>

export const AccountPlansSchema = Schema.Struct({
  plan_audio: Schema.optionalKey(
    Schema.Struct({
      callout_countries: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
        }),
      ),
      ddi_numbers: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Dedicated dial-In numbers.' }),
      ),
      premium_countries: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
        }),
      ),
      tollfree_countries: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
        }),
      ),
    }).annotate({
      description:
        'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
    }),
  ),
  plan_base: Schema.Struct({
    hosts: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
    }),
    type: Schema.String.annotate({
      description:
        'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
    }),
  }).annotate({ description: 'Account base plan object.' }),
  plan_large_meeting: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        hosts: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Account plan number of hosts.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        ),
      }).annotate({ description: 'Account plan object.' }),
    ).annotate({ description: 'Additional large meeting Plans.' }),
  ),
  plan_phone: Schema.optionalKey(
    Schema.Struct({
      plan_base: Schema.optionalKey(
        Schema.Struct({
          callout_countries: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        }).annotate({ description: 'Additional phone base plans.' }),
      ),
      plan_calling: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
              }),
            ),
          }),
        ).annotate({ description: 'Additional phone calling plans.' }),
      ),
      plan_number: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
              }),
            ),
          }),
        ).annotate({ description: 'Additional phone number plans.' }),
      ),
    }).annotate({ description: 'Phone Plan Object' }),
  ),
  plan_recording: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional cloud recording plan.' }),
  ),
  plan_room_connector: Schema.optionalKey(
    Schema.Struct({
      hosts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Account plan number of hosts.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        }),
      ),
    }).annotate({ description: 'Account plan object.' }),
  ),
  plan_webinar: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        hosts: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Account plan number of hosts.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        ),
      }).annotate({ description: 'Account plan object.' }),
    ).annotate({ description: 'Additional webinar plans.' }),
  ),
  plan_zoom_rooms: Schema.optionalKey(
    Schema.Struct({
      hosts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Account plan number of hosts.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        }),
      ),
    }).annotate({ description: 'Account plan object.' }),
  ),
})
  .annotate({ description: 'Account Plans object.' })
  .annotate({ identifier: 'AccountPlans' })

export type AccountPlans = Schema.Schema.Type<typeof AccountPlansSchema>

export const AccountSettingsSchema = Schema.Struct({
  email_notification: Schema.optionalKey(
    Schema.Struct({
      alternative_host_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Notify when an alternative host is set or removed from a meeting.',
        }),
      ),
      cancel_meeting_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Notify the host and participants when a meeting is cancelled.',
        }),
      ),
      cloud_recording_avaliable_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Notify host when cloud recording is available.' }),
      ),
      jbh_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Notify the host when participants join the meeting before them.',
        }),
      ),
      low_host_count_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Notify user when host licenses are running low.' }),
      ),
      schedule_for_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Notification.' }),
  ),
  feature: Schema.optionalKey(
    Schema.Struct({
      meeting_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Set the maximum number of participants a host can have in a single meeting.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Feature.' }),
  ),
  in_meeting: Schema.Struct({
    alert_guest_join: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identify guest participants in a meeting or webinar.',
      }),
    ),
    allow_live_streaming: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
    ),
    allow_participants_to_rename: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
      }),
    ),
    allow_show_zoom_windows: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show the Zoom desktop application when sharing screens. ',
      }),
    ),
    annotation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow participants to use annotation tools to add information to shared screens.',
      }),
    ),
    anonymous_question_answer: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow an anonymous Q&A in a webinar.' }),
    ),
    attendee_on_hold: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    }),
    auto_answer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
      }),
    ),
    auto_saving_chat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
      }),
    ),
    breakout_room: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow host to split meeting participants into separate, smaller rooms.',
      }),
    ),
    chat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow meeting participants to send a message that is visible to all participants.',
      }),
    ),
    closed_caption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
      }),
    ),
    co_host: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow the host to add co-hosts.' }),
    ),
    custom_data_center_regions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Custom live streaming.' }),
    ),
    custom_service_instructions: Schema.optionalKey(
      Schema.String.annotate({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: Schema.optionalKey(
      Schema.Union([
        Schema.Literal('EU'),
        Schema.Literal('HK'),
        Schema.Literal('AU'),
        Schema.Literal('IN'),
        Schema.Literal('TY'),
        Schema.Literal('CN'),
        Schema.Literal('US'),
        Schema.Literal('CA'),
      ]).annotate({
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
      }),
    ),
    dscp_audio: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(63),
      ).annotate({ description: 'DSCP audio.' }),
    ),
    dscp_marking: Schema.optionalKey(Schema.Boolean.annotate({ description: 'DSCP marking.' })),
    dscp_video: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(63),
      ).annotate({ description: 'DSCP video.' }),
    ),
    e2e_encryption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: Schema.optionalKey(
      Schema.Literals(['host', 'all', 'none']).annotate({
        description:
          'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
      }),
    ),
    far_end_camera_control: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow another user to take control of your camera during a meeting.',
      }),
    ),
    feedback: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
      }),
    ),
    file_transfer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
      }),
    ),
    group_hd: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
      }),
    ),
    meeting_reactions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
      }),
    ),
    original_audio: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow users to select original sound in their client settings.',
      }),
    ),
    p2p_connetion: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Peer to peer connection while only two people are in a meeting.',
      }),
    ),
    p2p_ports: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Peer to peer listening ports range.' }),
    ),
    polling: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Add "Polls" to the meeting controls.' }),
    ),
    ports_range: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
    }),
    post_meeting_feedback: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Display a thumbs up or down survey at the end of each meeting.',
      }),
    ),
    private_chat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow a meeting participant to send a private message to another participant.',
      }),
    ),
    record_play_own_voice: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
    ),
    remote_control: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow users to request remote control.' }),
    ),
    request_permission_to_unmute: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
      }),
    ),
    screen_sharing: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow screen sharing.' }),
    ),
    sending_default_email_invites: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only show the default email when sending email invites.',
      }),
    ),
    show_a_join_from_your_browser_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
      }),
    ),
    show_meeting_control_toolbar: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Always show the meeting control toolbar.' }),
    ),
    stereo_audio: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow users to select stereo audio in their client settings.',
      }),
    ),
    use_html_format_email: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Use HTML formatted email for the Outlook plugin.' }),
    ),
    virtual_background: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
      }),
    ),
    virtual_background_settings: Schema.optionalKey(
      Schema.Struct({
        allow_upload_custom: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow users to upload custom backgrounds.' }),
        ),
        allow_videos: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
        ),
        files: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique identifier of the file.' }),
              ),
              is_default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether or not this file is the default virtual background file.',
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
              size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
            }),
          ),
        ),
      }).annotate({ description: 'Settings to manage virtual background.' }),
    ),
    watermark: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Add a watermark when viewing a shared screen.' }),
    ),
    webinar_question_answer: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow a Q&A in a webinar.' }),
    ),
    whiteboard: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow participants to share a whiteboard that includes annotation tools.',
      }),
    ),
    who_can_share_screen: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    workplace_by_facebook: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Workplace by facebook.' }),
    ),
  }).annotate({ description: 'Account Settings: In Meeting.' }),
  integration: Schema.optionalKey(
    Schema.Struct({
      box: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Box account.',
        }),
      ),
      dropbox: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
        }),
      ),
      google_calendar: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable meetings to be scheduled using Google Calendar.',
        }),
      ),
      google_drive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
        }),
      ),
      kubi: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users to control a connected Kubi device from within a Zoom meeting.',
        }),
      ),
      microsoft_one_drive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Integration.' }),
  ),
  profile: Schema.optionalKey(
    Schema.Struct({
      recording_storage_location: Schema.optionalKey(
        Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Abbreviated country code.' }),
          ),
        }),
      ),
    }),
  ),
  recording: Schema.optionalKey(
    Schema.Struct({
      account_user_access_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
        }),
      ),
      allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
        }),
      ),
      archive: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable the archiving feature.' }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              audio_file: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include in-meeting and/or in-webinar audio in the archive.',
                }),
              ),
              cc_transcript_file: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include closed caption or transcript in the archive.',
                }),
              ),
              chat_file: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Include in-meeting chat in the archive.' }),
              ),
              chat_with_sender_email: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include user email in in-meeting chat file.',
                }),
              ),
              video_file: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include in-meeting and/or in-webinar video in the archive.',
                }),
              ),
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
            }),
          ),
        }).annotate({
          description:
            '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
        }),
      ),
      auto_delete_cmr: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
        }),
      ),
      auto_delete_cmr_days: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
        }),
      ),
      auto_recording: Schema.optionalKey(
        Schema.Literals(['local', 'cloud', 'none']).annotate({
          description:
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        }),
      ),
      cloud_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Allow hosts to record and save the meeting in the cloud.',
        }),
      ),
      cloud_recording_download: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Cloud recording downloads.' }),
      ),
      cloud_recording_download_host: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Only the host can download cloud recordings.' }),
      ),
      host_delete_cloud_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
        }),
      ),
      ip_address_access_control: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            }),
          ),
          ip_addresses_or_ranges: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
            }),
          ),
        }).annotate({
          description:
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
        }),
      ),
      local_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Allow hosts and participants to record the meeting using a local file.',
        }),
      ),
      prevent_host_access_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
        }),
      ),
      record_audio_file: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Record an audio only file.' }),
      ),
      record_gallery_view: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Record the gallery view with a shared screen.' }),
      ),
      record_speaker_view: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Record the active speaker with a shared screen.' }),
      ),
      recording_audio_transcript: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatically transcribe the audio of the meeting or webinar to the cloud.',
        }),
      ),
      recording_disclaimer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show a disclaimer to participants before a recording starts\n',
        }),
      ),
      recording_password_requirement: Schema.optionalKey(
        Schema.Struct({
          have_letter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
            }),
          ),
          have_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain at least one number(1, 2, 3..).',
            }),
          ),
          have_special_character: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain at least one special character(!, @, #..).',
            }),
          ),
          length: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
              description: 'Minimum required length for the password.',
            }),
          ),
          only_allow_numeric: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain only numeric characters.',
            }),
          ),
        }).annotate({
          description:
            'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
        }),
      ),
      required_password_for_existing_cloud_recordings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Require a passcode to access existing cloud recordings.',
        }),
      ),
      save_chat_text: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Save the chat text from the meeting.' }),
      ),
      show_timestamp: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Add a timestamp to the recording.' }),
      ),
    }).annotate({ description: 'Account Settings: Recording.' }),
  ),
  schedule_meeting: Schema.Struct({
    audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
      }),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only Zoom users who are signed in can join meetings.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Only signed in users with a specified domain can join the meeting. ',
      }),
    ),
    enforce_login_with_domains: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only signed in users with a specific domain can join meetings.',
      }),
    ),
    force_pmi_jbh_password: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a password for Personal Meetings if attendees can join before host.',
      }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start meetings with the host video on.' }),
    ),
    join_before_host: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow participants to join the meeting before the host arrives.',
      }),
    ),
    meeting_password_requirement: Schema.optionalKey(
      Schema.Struct({
        consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
        have_letter: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
          }),
        ),
        have_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
          }),
        ),
        have_special_character: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must have at least 1 special character (!,@,#...).',
          }),
        ),
        have_upper_and_lower_characters: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must include both uppercase and lowercase characters.',
          }),
        ),
        length: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The minimum length that the meeting/webinar password needs to have.',
          }),
        ),
        only_allow_numeric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must only contain numbers and no other characters.',
          }),
        ),
        weak_enhance_detection: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, users will be informed if the provided password is weak.',
          }),
        ),
      }).annotate({
        description:
          'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
      }),
    ),
    not_store_meeting_topic: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Always display "Zoom Meeting" as the meeting topic.',
      }),
    ),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Start meetings with the participant video on. Participants can change this setting during the meeting.',
      }),
    ),
    personal_meeting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    require_password_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: Schema.optionalKey(
      Schema.Literals(['jbh_only', 'all', 'none']).annotate({
        description:
          'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a password for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
      }),
    ),
    use_pmi_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
      }),
    ),
  }).annotate({ description: 'Account Settings: Schedule Meeting.' }),
  security: Schema.optionalKey(
    Schema.Struct({
      admin_change_name_pic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Only account administrators can change a user's username and picture.",
        }),
      ),
      hide_billing_info: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Hide billing information.' }),
      ),
      import_photos_from_devices: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Allow users to import photos from a photo library on a  device.',
        }),
      ),
      password_requirement: Schema.optionalKey(
        Schema.Struct({
          consecutive_characters_length: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
            }),
          ),
          have_special_character: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
            }),
          ),
          minimum_password_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(14),
            ).annotate({
              description:
                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
            }),
          ),
          weak_enhance_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
            }),
          ),
        }).annotate({
          description:
            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
        }),
      ),
      sign_again_period_for_inactivity_on_client: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
        }),
      ),
      sign_again_period_for_inactivity_on_web: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
        }),
      ),
      sign_in_with_two_factor_auth: Schema.optionalKey(
        Schema.Literals(['all', 'group', 'role', 'none']).annotate({
          description:
            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
        }),
      ),
      sign_in_with_two_factor_auth_groups: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
        }),
      ),
      sign_in_with_two_factor_auth_roles: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
        }),
      ),
    }).annotate({
      description:
        '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
    }),
  ),
  telephony: Schema.optionalKey(
    Schema.Struct({
      audio_conference_info: Schema.optionalKey(
        Schema.String.annotate({ description: 'Third party audio conference info.' }),
      ),
      telephony_regions: Schema.optionalKey(
        Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Telephony region options provided by Zoom to select from.',
            }),
          ),
          selection_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
            }),
          ),
        }).annotate({
          description:
            'Indicates where most of the participants call into or call from duriing a meeting.',
        }),
      ),
      third_party_audio: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Users can join the meeting using the existing third party audio configuration.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Telephony.' }),
  ),
  tsp: Schema.optionalKey(
    Schema.Struct({
      call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
      call_out_countries: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Call Out Countries/Regions' }),
      ),
      display_toll_free_numbers: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Display toll-free numbers' }),
      ),
      show_international_numbers_link: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show international numbers link on the invitation email',
        }),
      ),
    }).annotate({ description: 'Account Settings: TSP.' }),
  ),
  zoom_rooms: Schema.optionalKey(
    Schema.Struct({
      auto_start_stop_scheduled_meetings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatic start and stop for scheduled meetings.',
        }),
      ),
      cmr_for_instant_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Cloud recording for instant meetings.' }),
      ),
      force_private_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Shift all meetings to private.' }),
      ),
      hide_host_information: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Hide host and meeting ID from private meetings.' }),
      ),
      list_meetings_with_calendar: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Display meeting list with calendar integration.' }),
      ),
      start_airplay_manually: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start AirPlay service manually.' }),
      ),
      ultrasonic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatic direct sharing using an ultrasonic proximity signal.',
        }),
      ),
      upcoming_meeting_alert: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Upcoming meeting alert.' }),
      ),
      weekly_system_restart: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Weekly system restart.' }),
      ),
      zr_post_meeting_feedback: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Zoom Room post meeting feedback.' }),
      ),
    }).annotate({ description: 'Account Settings: Zoom Rooms.' }),
  ),
}).annotate({ identifier: 'AccountSettings' })

export type AccountSettings = Schema.Schema.Type<typeof AccountSettingsSchema>

export const AccountSettingsAuthenticationSchema = Schema.Union([
  Schema.Struct({
    authentication_options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          default_option: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication default option' }),
          ),
          domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domians' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication id' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication name' })),
          type: Schema.optionalKey(
            Schema.Literals([
              'enforce_login',
              'enforce_login_with_same_account',
              'enforce_login_with_domains',
            ]).annotate({
              description:
                ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
            }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication visible' }),
          ),
        }),
      ).annotate({ description: 'Meeting Authentication Options' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Only authenticated users can join meetings' }),
    ),
  }),
  Schema.Struct({
    authentication_options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          default_option: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication default option' }),
          ),
          domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domians' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication id' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication name' })),
          type: Schema.optionalKey(
            Schema.Literals(['internally', 'enforce_login', 'enforce_login_with_domains']).annotate(
              { description: 'Authentication type' },
            ),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication visible' }),
          ),
        }),
      ),
    ),
    recording_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only authenticated users can view cloud recordings',
      }),
    ),
  }),
]).annotate({ identifier: 'AccountSettingsAuthentication' })

export type AccountSettingsAuthentication = Schema.Schema.Type<
  typeof AccountSettingsAuthenticationSchema
>

export const AccountSettingsAuthenticationUpdateSchema = Schema.Union([
  Schema.Struct({
    authentication_option: Schema.optionalKey(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['update', 'delete', 'add']).annotate({
            description:
              'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
          }),
        ),
        default_option: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Specify whether you would like to set this authentication option as the default option or not.',
          }),
        ),
        domains: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique name for the authentication option.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([
            'enforce_login',
            'enforce_login_with_same_account',
            'enforce_login_with_domains',
          ]).annotate({
            description:
              ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
          }),
        ),
      }).annotate({ description: 'Meeting Authentication Options' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
      }),
    ),
  }).annotate({
    description:
      'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
  }),
  Schema.Struct({
    authentication_option: Schema.optionalKey(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['update', 'delete', 'add']).annotate({
            description:
              'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
          }),
        ),
        default_option: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Specify whether you would like to set this authentication option as the default option or not.',
          }),
        ),
        domains: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique name for the authentication option.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['internally', 'enforce_login', 'enforce_login_with_domains']).annotate({
            description:
              'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
          }),
        ),
      }).annotate({ description: 'Specify the authentication options for this account.' }),
    ),
    recording_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      }),
    ),
  }).annotate({
    description:
      'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
  }),
]).annotate({ identifier: 'AccountSettingsAuthenticationUpdate' })

export type AccountSettingsAuthenticationUpdate = Schema.Schema.Type<
  typeof AccountSettingsAuthenticationUpdateSchema
>

export const AccountSettingsEmailNotificationSchema = Schema.Struct({
  alternative_host_reminder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notify when an alternative host is set or removed from a meeting.',
    }),
  ),
  cancel_meeting_reminder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notify the host and participants when a meeting is cancelled.',
    }),
  ),
  cloud_recording_avaliable_reminder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Notify host when cloud recording is available.' }),
  ),
  jbh_reminder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notify the host when participants join the meeting before them.',
    }),
  ),
  low_host_count_reminder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Notify user when host licenses are running low.' }),
  ),
  schedule_for_reminder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
    }),
  ),
})
  .annotate({ description: 'Account Settings: Notification.' })
  .annotate({ identifier: 'AccountSettingsEmailNotification' })

export type AccountSettingsEmailNotification = Schema.Schema.Type<
  typeof AccountSettingsEmailNotificationSchema
>

export const AccountSettingsFeatureSchema = Schema.Struct({
  meeting_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Set the maximum number of participants a host can have in a single meeting.',
    }),
  ),
})
  .annotate({ description: 'Account Settings: Feature.' })
  .annotate({ identifier: 'AccountSettingsFeature' })

export type AccountSettingsFeature = Schema.Schema.Type<typeof AccountSettingsFeatureSchema>

export const AccountSettingsInMeetingSchema = Schema.Struct({
  alert_guest_join: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identify guest participants in a meeting or webinar.',
    }),
  ),
  allow_live_streaming: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
  ),
  allow_participants_to_rename: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
    }),
  ),
  allow_show_zoom_windows: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show the Zoom desktop application when sharing screens. ',
    }),
  ),
  annotation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow participants to use annotation tools to add information to shared screens.',
    }),
  ),
  anonymous_question_answer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow an anonymous Q&A in a webinar.' }),
  ),
  attendee_on_hold: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    },
  ),
  auto_answer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
    }),
  ),
  auto_saving_chat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
    }),
  ),
  breakout_room: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow host to split meeting participants into separate, smaller rooms.',
    }),
  ),
  chat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow meeting participants to send a message that is visible to all participants.',
    }),
  ),
  closed_caption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
    }),
  ),
  co_host: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow the host to add co-hosts.' }),
  ),
  custom_data_center_regions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
    }),
  ),
  custom_live_streaming_service: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Custom live streaming.' }),
  ),
  custom_service_instructions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom service instructions.' }),
  ),
  data_center_regions: Schema.optionalKey(
    Schema.Union([
      Schema.Literal('EU'),
      Schema.Literal('HK'),
      Schema.Literal('AU'),
      Schema.Literal('IN'),
      Schema.Literal('TY'),
      Schema.Literal('CN'),
      Schema.Literal('US'),
      Schema.Literal('CA'),
    ]).annotate({
      description:
        'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
    }),
  ),
  dscp_audio: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(63),
    ).annotate({ description: 'DSCP audio.' }),
  ),
  dscp_marking: Schema.optionalKey(Schema.Boolean.annotate({ description: 'DSCP marking.' })),
  dscp_video: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(63),
    ).annotate({ description: 'DSCP video.' }),
  ),
  e2e_encryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
    }),
  ),
  entry_exit_chime: Schema.optionalKey(
    Schema.Literals(['host', 'all', 'none']).annotate({
      description:
        'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
    }),
  ),
  far_end_camera_control: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow another user to take control of your camera during a meeting.',
    }),
  ),
  feedback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
    }),
  ),
  file_transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
    }),
  ),
  group_hd: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
    }),
  ),
  meeting_reactions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
    }),
  ),
  original_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow users to select original sound in their client settings.',
    }),
  ),
  p2p_connetion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Peer to peer connection while only two people are in a meeting.',
    }),
  ),
  p2p_ports: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Peer to peer listening ports range.' }),
  ),
  polling: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Add "Polls" to the meeting controls.' }),
  ),
  ports_range: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
  }),
  post_meeting_feedback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Display a thumbs up or down survey at the end of each meeting.',
    }),
  ),
  private_chat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow a meeting participant to send a private message to another participant.',
    }),
  ),
  record_play_own_voice: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
  ),
  remote_control: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow users to request remote control.' }),
  ),
  request_permission_to_unmute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
    }),
  ),
  screen_sharing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow screen sharing.' }),
  ),
  sending_default_email_invites: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only show the default email when sending email invites.',
    }),
  ),
  show_a_join_from_your_browser_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
    }),
  ),
  show_meeting_control_toolbar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Always show the meeting control toolbar.' }),
  ),
  stereo_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow users to select stereo audio in their client settings.',
    }),
  ),
  use_html_format_email: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use HTML formatted email for the Outlook plugin.' }),
  ),
  virtual_background: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
    }),
  ),
  virtual_background_settings: Schema.optionalKey(
    Schema.Struct({
      allow_upload_custom: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Allow users to upload custom backgrounds.' }),
      ),
      allow_videos: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
      ),
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
      ),
      files: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique identifier of the file.' }),
            ),
            is_default: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether or not this file is the default virtual background file.',
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
            size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
          }),
        ),
      ),
    }).annotate({ description: 'Settings to manage virtual background.' }),
  ),
  watermark: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Add a watermark when viewing a shared screen.' }),
  ),
  webinar_question_answer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow a Q&A in a webinar.' }),
  ),
  whiteboard: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow participants to share a whiteboard that includes annotation tools.',
    }),
  ),
  who_can_share_screen: Schema.optionalKey(
    Schema.Literals(['host', 'all']).annotate({
      description:
        'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    }),
  ),
  who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
    Schema.Literals(['host', 'all']).annotate({
      description:
        'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    }),
  ),
  workplace_by_facebook: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Workplace by facebook.' }),
  ),
})
  .annotate({ description: 'Account Settings: In Meeting.' })
  .annotate({ identifier: 'AccountSettingsInMeeting' })

export type AccountSettingsInMeeting = Schema.Schema.Type<typeof AccountSettingsInMeetingSchema>

export const AccountSettingsIntegrationSchema = Schema.Struct({
  box: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable users who join a meeting from their mobile device to share content from their Box account.',
    }),
  ),
  dropbox: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
    }),
  ),
  google_calendar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable meetings to be scheduled using Google Calendar.',
    }),
  ),
  google_drive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
    }),
  ),
  kubi: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable users to control a connected Kubi device from within a Zoom meeting.',
    }),
  ),
  microsoft_one_drive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
    }),
  ),
})
  .annotate({ description: 'Account Settings: Integration.' })
  .annotate({ identifier: 'AccountSettingsIntegration' })

export type AccountSettingsIntegration = Schema.Schema.Type<typeof AccountSettingsIntegrationSchema>

export const AccountSettingsRecordingSchema = Schema.Struct({
  account_user_access_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
    }),
  ),
  allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
    }),
  ),
  archive: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable the archiving feature.' }),
      ),
      settings: Schema.optionalKey(
        Schema.Struct({
          audio_file: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Include in-meeting and/or in-webinar audio in the archive.',
            }),
          ),
          cc_transcript_file: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Include closed caption or transcript in the archive.',
            }),
          ),
          chat_file: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include in-meeting chat in the archive.' }),
          ),
          chat_with_sender_email: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Include user email in in-meeting chat file.' }),
          ),
          video_file: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Include in-meeting and/or in-webinar video in the archive.',
            }),
          ),
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([1, 2, 3]).annotate({
          description:
            'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
        }),
      ),
    }).annotate({
      description:
        '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
    }),
  ),
  auto_delete_cmr: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
    }),
  ),
  auto_delete_cmr_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
    }),
  ),
  auto_recording: Schema.optionalKey(
    Schema.Literals(['local', 'cloud', 'none']).annotate({
      description:
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    }),
  ),
  cloud_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow hosts to record and save the meeting in the cloud.',
    }),
  ),
  cloud_recording_download: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Cloud recording downloads.' }),
  ),
  cloud_recording_download_host: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only the host can download cloud recordings.' }),
  ),
  host_delete_cloud_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
    }),
  ),
  ip_address_access_control: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
        }),
      ),
      ip_addresses_or_ranges: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
        }),
      ),
    }).annotate({
      description:
        'Setting to allow cloud recording access only from specific IP address ranges.\n',
    }),
  ),
  local_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow hosts and participants to record the meeting using a local file.',
    }),
  ),
  prevent_host_access_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
    }),
  ),
  record_audio_file: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Record an audio only file.' }),
  ),
  record_gallery_view: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Record the gallery view with a shared screen.' }),
  ),
  record_speaker_view: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Record the active speaker with a shared screen.' }),
  ),
  recording_audio_transcript: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically transcribe the audio of the meeting or webinar to the cloud.',
    }),
  ),
  recording_disclaimer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show a disclaimer to participants before a recording starts\n',
    }),
  ),
  recording_password_requirement: Schema.optionalKey(
    Schema.Struct({
      have_letter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
        }),
      ),
      have_number: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether or not password must contain at least one number(1, 2, 3..).',
        }),
      ),
      have_special_character: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether or not password must contain at least one special character(!, @, #..).',
        }),
      ),
      length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
          description: 'Minimum required length for the password.',
        }),
      ),
      only_allow_numeric: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether or not password must contain only numeric characters.',
        }),
      ),
    }).annotate({
      description:
        'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
    }),
  ),
  required_password_for_existing_cloud_recordings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a passcode to access existing cloud recordings.',
    }),
  ),
  save_chat_text: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Save the chat text from the meeting.' }),
  ),
  show_timestamp: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Add a timestamp to the recording.' }),
  ),
})
  .annotate({ description: 'Account Settings: Recording.' })
  .annotate({ identifier: 'AccountSettingsRecording' })

export type AccountSettingsRecording = Schema.Schema.Type<typeof AccountSettingsRecordingSchema>

export const AccountSettingsRecordingAuthenticationUpdateSchema = Schema.Struct({
  authentication_option: Schema.optionalKey(
    Schema.Struct({
      action: Schema.optionalKey(Schema.Literals(['update', 'add', 'delete'])),
      default_option: Schema.optionalKey(Schema.Boolean),
      domains: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Literals(['internally', 'enforce_login', 'enforce_login_with_domains']),
      ),
    }),
  ),
  recording_authentication: Schema.optionalKey(Schema.Boolean),
})
  .annotate({
    description:
      'Only authenticated users can view cloud recordings\nThe viewers need to authenticate prior to viewing the cloud recordings, hosts can choose one of the authentication methods when sharing a cloud recording.',
  })
  .annotate({ identifier: 'AccountSettingsRecordingAuthenticationUpdate' })

export type AccountSettingsRecordingAuthenticationUpdate = Schema.Schema.Type<
  typeof AccountSettingsRecordingAuthenticationUpdateSchema
>

export const AccountSettingsScheduleMeetingSchema = Schema.Struct({
  audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
    .annotate({
      description:
        'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
    }),
  enforce_login: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only Zoom users who are signed in can join meetings.',
    }),
  ),
  enforce_login_domains: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only signed in users with a specified domain can join the meeting. ',
    }),
  ),
  enforce_login_with_domains: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only signed in users with a specific domain can join meetings.',
    }),
  ),
  force_pmi_jbh_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a password for Personal Meetings if attendees can join before host.',
    }),
  ),
  host_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start meetings with the host video on.' }),
  ),
  join_before_host: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow participants to join the meeting before the host arrives.',
    }),
  ),
  meeting_password_requirement: Schema.optionalKey(
    Schema.Struct({
      consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
      have_letter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
        }),
      ),
      have_number: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
        }),
      ),
      have_special_character: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the password must have at least 1 special character (!,@,#...).',
        }),
      ),
      have_upper_and_lower_characters: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the password must include both uppercase and lowercase characters.',
        }),
      ),
      length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The minimum length that the meeting/webinar password needs to have.',
        }),
      ),
      only_allow_numeric: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the password must only contain numbers and no other characters.',
        }),
      ),
      weak_enhance_detection: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to `true`, users will be informed if the provided password is weak.',
        }),
      ),
    }).annotate({
      description:
        'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
    }),
  ),
  not_store_meeting_topic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
  ),
  participant_video: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Start meetings with the participant video on. Participants can change this setting during the meeting.',
    }),
  ),
  personal_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
    }),
  ),
  require_password_for_instant_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    }),
  ),
  require_password_for_pmi_meetings: Schema.optionalKey(
    Schema.Literals(['jbh_only', 'all', 'none']).annotate({
      description:
        'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    }),
  ),
  require_password_for_scheduled_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a password for meetings which have already been scheduled\n',
    }),
  ),
  require_password_for_scheduling_new_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
    }),
  ),
  use_pmi_for_instant_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
    }),
  ),
  use_pmi_for_scheduled_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
    }),
  ),
})
  .annotate({ description: 'Account Settings: Schedule Meeting.' })
  .annotate({ identifier: 'AccountSettingsScheduleMeeting' })

export type AccountSettingsScheduleMeeting = Schema.Schema.Type<
  typeof AccountSettingsScheduleMeetingSchema
>

export const AccountSettingsSecuritySchema = Schema.Struct({
  admin_change_name_pic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Only account administrators can change a user's username and picture.",
    }),
  ),
  hide_billing_info: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Hide billing information.' }),
  ),
  import_photos_from_devices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow users to import photos from a photo library on a  device.',
    }),
  ),
  password_requirement: Schema.optionalKey(
    Schema.Struct({
      consecutive_characters_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
        }),
      ),
      have_special_character: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
        }),
      ),
      minimum_password_length: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(8),
          Schema.isLessThanOrEqualTo(14),
        ).annotate({
          description:
            'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
        }),
      ),
      weak_enhance_detection: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
        }),
      ),
    }).annotate({
      description:
        "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
    }),
  ),
  sign_again_period_for_inactivity_on_client: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
    }),
  ),
  sign_again_period_for_inactivity_on_web: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
    }),
  ),
  sign_in_with_two_factor_auth: Schema.optionalKey(
    Schema.Literals(['all', 'group', 'role', 'none']).annotate({
      description:
        'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
    }),
  ),
  sign_in_with_two_factor_auth_groups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
    }),
  ),
  sign_in_with_two_factor_auth_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
    }),
  ),
})
  .annotate({
    description:
      '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
  })
  .annotate({ identifier: 'AccountSettingsSecurity' })

export type AccountSettingsSecurity = Schema.Schema.Type<typeof AccountSettingsSecuritySchema>

export const AccountSettingsTSPSchema = Schema.Struct({
  call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
  call_out_countries: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Call Out Countries/Regions' }),
  ),
  display_toll_free_numbers: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Display toll-free numbers' }),
  ),
  show_international_numbers_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show international numbers link on the invitation email',
    }),
  ),
})
  .annotate({ description: 'Account Settings: TSP.' })
  .annotate({ identifier: 'AccountSettingsTSP' })

export type AccountSettingsTSP = Schema.Schema.Type<typeof AccountSettingsTSPSchema>

export const AccountSettingsTelephonySchema = Schema.Struct({
  audio_conference_info: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third party audio conference info.' }),
  ),
  telephony_regions: Schema.optionalKey(
    Schema.Struct({
      allowed_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Telephony region options provided by Zoom to select from.',
        }),
      ),
      selection_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
        }),
      ),
    }).annotate({
      description:
        'Indicates where most of the participants call into or call from duriing a meeting.',
    }),
  ),
  third_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Users can join the meeting using the existing third party audio configuration.',
    }),
  ),
})
  .annotate({ description: 'Account Settings: Telephony.' })
  .annotate({ identifier: 'AccountSettingsTelephony' })

export type AccountSettingsTelephony = Schema.Schema.Type<typeof AccountSettingsTelephonySchema>

export const AccountSettingsUpdateTelephonySchema = Schema.Struct({
  audio_conference_info: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third party audio conference info.' }),
  ),
  telephony_regions: Schema.optionalKey(
    Schema.Struct({
      selection_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
        }),
      ),
    }).annotate({
      description:
        'Indicates where most of the participants call into or call from duriing a meeting.',
    }),
  ),
  third_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Users can join the meeting using the existing third party audio configuration.',
    }),
  ),
})
  .annotate({ description: 'Account Settings Update: Telephony.' })
  .annotate({ identifier: 'AccountSettingsUpdateTelephony' })

export type AccountSettingsUpdateTelephony = Schema.Schema.Type<
  typeof AccountSettingsUpdateTelephonySchema
>

export const AccountSettingsZoomRoomsSchema = Schema.Struct({
  auto_start_stop_scheduled_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Automatic start and stop for scheduled meetings.' }),
  ),
  cmr_for_instant_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Cloud recording for instant meetings.' }),
  ),
  force_private_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Shift all meetings to private.' }),
  ),
  hide_host_information: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Hide host and meeting ID from private meetings.' }),
  ),
  list_meetings_with_calendar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Display meeting list with calendar integration.' }),
  ),
  start_airplay_manually: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start AirPlay service manually.' }),
  ),
  ultrasonic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatic direct sharing using an ultrasonic proximity signal.',
    }),
  ),
  upcoming_meeting_alert: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Upcoming meeting alert.' }),
  ),
  weekly_system_restart: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Weekly system restart.' }),
  ),
  zr_post_meeting_feedback: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Zoom Room post meeting feedback.' }),
  ),
})
  .annotate({ description: 'Account Settings: Zoom Rooms.' })
  .annotate({ identifier: 'AccountSettingsZoomRooms' })

export type AccountSettingsZoomRooms = Schema.Schema.Type<typeof AccountSettingsZoomRoomsSchema>

export const AccountUpdateSettingsSchema = Schema.Struct({
  email_notification: Schema.optionalKey(
    Schema.Struct({
      alternative_host_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Notify when an alternative host is set or removed from a meeting.',
        }),
      ),
      cancel_meeting_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Notify the host and participants when a meeting is cancelled.',
        }),
      ),
      cloud_recording_avaliable_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Notify host when cloud recording is available.' }),
      ),
      jbh_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Notify the host when participants join the meeting before them.',
        }),
      ),
      low_host_count_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Notify user when host licenses are running low.' }),
      ),
      schedule_for_reminder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Notification.' }),
  ),
  feature: Schema.optionalKey(
    Schema.Struct({
      meeting_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Set the maximum number of participants a host can have in a single meeting.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Feature.' }),
  ),
  in_meeting: Schema.Struct({
    alert_guest_join: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Identify guest participants in a meeting or webinar.',
      }),
    ),
    allow_live_streaming: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
    ),
    allow_participants_to_rename: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
      }),
    ),
    allow_show_zoom_windows: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show the Zoom desktop application when sharing screens. ',
      }),
    ),
    annotation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow participants to use annotation tools to add information to shared screens.',
      }),
    ),
    anonymous_question_answer: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow an anonymous Q&A in a webinar.' }),
    ),
    attendee_on_hold: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    }),
    auto_answer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
      }),
    ),
    auto_saving_chat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
      }),
    ),
    breakout_room: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow host to split meeting participants into separate, smaller rooms.',
      }),
    ),
    chat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow meeting participants to send a message that is visible to all participants.',
      }),
    ),
    closed_caption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
      }),
    ),
    co_host: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow the host to add co-hosts.' }),
    ),
    custom_data_center_regions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Custom live streaming.' }),
    ),
    custom_service_instructions: Schema.optionalKey(
      Schema.String.annotate({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: Schema.optionalKey(
      Schema.Union([
        Schema.Literal('EU'),
        Schema.Literal('HK'),
        Schema.Literal('AU'),
        Schema.Literal('IN'),
        Schema.Literal('TY'),
        Schema.Literal('CN'),
        Schema.Literal('US'),
        Schema.Literal('CA'),
      ]).annotate({
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
      }),
    ),
    dscp_audio: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(63),
      ).annotate({ description: 'DSCP audio.' }),
    ),
    dscp_marking: Schema.optionalKey(Schema.Boolean.annotate({ description: 'DSCP marking.' })),
    dscp_video: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(63),
      ).annotate({ description: 'DSCP video.' }),
    ),
    e2e_encryption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: Schema.optionalKey(
      Schema.Literals(['host', 'all', 'none']).annotate({
        description:
          'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
      }),
    ),
    far_end_camera_control: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow another user to take control of your camera during a meeting.',
      }),
    ),
    feedback: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
      }),
    ),
    file_transfer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
      }),
    ),
    group_hd: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
      }),
    ),
    meeting_reactions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
      }),
    ),
    original_audio: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow users to select original sound in their client settings.',
      }),
    ),
    p2p_connetion: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Peer to peer connection while only two people are in a meeting.',
      }),
    ),
    p2p_ports: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Peer to peer listening ports range.' }),
    ),
    polling: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Add "Polls" to the meeting controls.' }),
    ),
    ports_range: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
    }),
    post_meeting_feedback: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Display a thumbs up or down survey at the end of each meeting.',
      }),
    ),
    private_chat: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow a meeting participant to send a private message to another participant.',
      }),
    ),
    record_play_own_voice: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
    ),
    remote_control: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow users to request remote control.' }),
    ),
    request_permission_to_unmute: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
      }),
    ),
    screen_sharing: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow screen sharing.' }),
    ),
    sending_default_email_invites: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only show the default email when sending email invites.',
      }),
    ),
    show_a_join_from_your_browser_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
      }),
    ),
    show_meeting_control_toolbar: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Always show the meeting control toolbar.' }),
    ),
    stereo_audio: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow users to select stereo audio in their client settings.',
      }),
    ),
    use_html_format_email: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Use HTML formatted email for the Outlook plugin.' }),
    ),
    virtual_background: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
      }),
    ),
    virtual_background_settings: Schema.optionalKey(
      Schema.Struct({
        allow_upload_custom: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow users to upload custom backgrounds.' }),
        ),
        allow_videos: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
        ),
        files: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique identifier of the file.' }),
              ),
              is_default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether or not this file is the default virtual background file.',
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
              size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
            }),
          ),
        ),
      }).annotate({ description: 'Settings to manage virtual background.' }),
    ),
    watermark: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Add a watermark when viewing a shared screen.' }),
    ),
    webinar_question_answer: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow a Q&A in a webinar.' }),
    ),
    whiteboard: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow participants to share a whiteboard that includes annotation tools.',
      }),
    ),
    who_can_share_screen: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    workplace_by_facebook: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Workplace by facebook.' }),
    ),
  }).annotate({ description: 'Account Settings: In Meeting.' }),
  integration: Schema.optionalKey(
    Schema.Struct({
      box: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Box account.',
        }),
      ),
      dropbox: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
        }),
      ),
      google_calendar: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Enable meetings to be scheduled using Google Calendar.',
        }),
      ),
      google_drive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
        }),
      ),
      kubi: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users to control a connected Kubi device from within a Zoom meeting.',
        }),
      ),
      microsoft_one_drive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
        }),
      ),
    }).annotate({ description: 'Account Settings: Integration.' }),
  ),
  profile: Schema.optionalKey(
    Schema.Struct({
      recording_storage_location: Schema.optionalKey(
        Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Abbreviated country code.' }),
          ),
        }),
      ),
    }),
  ),
  recording: Schema.optionalKey(
    Schema.Struct({
      account_user_access_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
        }),
      ),
      allow_recovery_deleted_cloud_recordings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
        }),
      ),
      archive: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable the archiving feature.' }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              audio_file: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include in-meeting and/or in-webinar audio in the archive.',
                }),
              ),
              cc_transcript_file: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include closed caption or transcript in the archive.',
                }),
              ),
              chat_file: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Include in-meeting chat in the archive.' }),
              ),
              chat_with_sender_email: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include user email in in-meeting chat file.',
                }),
              ),
              video_file: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include in-meeting and/or in-webinar video in the archive.',
                }),
              ),
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
            }),
          ),
        }).annotate({
          description:
            '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
        }),
      ),
      auto_delete_cmr: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
        }),
      ),
      auto_delete_cmr_days: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
        }),
      ),
      auto_recording: Schema.optionalKey(
        Schema.Literals(['local', 'cloud', 'none']).annotate({
          description:
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        }),
      ),
      cloud_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Allow hosts to record and save the meeting in the cloud.',
        }),
      ),
      cloud_recording_download: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Cloud recording downloads.' }),
      ),
      cloud_recording_download_host: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Only the host can download cloud recordings.' }),
      ),
      host_delete_cloud_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
        }),
      ),
      ip_address_access_control: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            }),
          ),
          ip_addresses_or_ranges: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
            }),
          ),
        }).annotate({
          description:
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
        }),
      ),
      local_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Allow hosts and participants to record the meeting using a local file.',
        }),
      ),
      prevent_host_access_recording: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
        }),
      ),
      record_audio_file: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Record an audio only file.' }),
      ),
      record_gallery_view: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Record the gallery view with a shared screen.' }),
      ),
      record_speaker_view: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Record the active speaker with a shared screen.' }),
      ),
      recording_audio_transcript: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatically transcribe the audio of the meeting or webinar to the cloud.',
        }),
      ),
      recording_disclaimer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show a disclaimer to participants before a recording starts\n',
        }),
      ),
      recording_password_requirement: Schema.optionalKey(
        Schema.Struct({
          have_letter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
            }),
          ),
          have_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain at least one number(1, 2, 3..).',
            }),
          ),
          have_special_character: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain at least one special character(!, @, #..).',
            }),
          ),
          length: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
              description: 'Minimum required length for the password.',
            }),
          ),
          only_allow_numeric: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether or not password must contain only numeric characters.',
            }),
          ),
        }).annotate({
          description:
            'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
        }),
      ),
      required_password_for_existing_cloud_recordings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Require a passcode to access existing cloud recordings.',
        }),
      ),
      save_chat_text: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Save the chat text from the meeting.' }),
      ),
      show_timestamp: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Add a timestamp to the recording.' }),
      ),
    }).annotate({ description: 'Account Settings: Recording.' }),
  ),
  schedule_meeting: Schema.Struct({
    audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
      }),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only Zoom users who are signed in can join meetings.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Only signed in users with a specified domain can join the meeting. ',
      }),
    ),
    enforce_login_with_domains: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only signed in users with a specific domain can join meetings.',
      }),
    ),
    force_pmi_jbh_password: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a password for Personal Meetings if attendees can join before host.',
      }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start meetings with the host video on.' }),
    ),
    join_before_host: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow participants to join the meeting before the host arrives.',
      }),
    ),
    meeting_password_requirement: Schema.optionalKey(
      Schema.Struct({
        consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
        have_letter: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
          }),
        ),
        have_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
          }),
        ),
        have_special_character: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must have at least 1 special character (!,@,#...).',
          }),
        ),
        have_upper_and_lower_characters: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must include both uppercase and lowercase characters.',
          }),
        ),
        length: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The minimum length that the meeting/webinar password needs to have.',
          }),
        ),
        only_allow_numeric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the password must only contain numbers and no other characters.',
          }),
        ),
        weak_enhance_detection: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, users will be informed if the provided password is weak.',
          }),
        ),
      }).annotate({
        description:
          'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
      }),
    ),
    not_store_meeting_topic: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Always display "Zoom Meeting" as the meeting topic.',
      }),
    ),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Start meetings with the participant video on. Participants can change this setting during the meeting.',
      }),
    ),
    personal_meeting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    require_password_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: Schema.optionalKey(
      Schema.Literals(['jbh_only', 'all', 'none']).annotate({
        description:
          'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a password for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
      }),
    ),
    use_pmi_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
      }),
    ),
  }).annotate({ description: 'Account Settings: Schedule Meeting.' }),
  security: Schema.optionalKey(
    Schema.Struct({
      admin_change_name_pic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Only account administrators can change a user's username and picture.",
        }),
      ),
      hide_billing_info: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Hide billing information.' }),
      ),
      import_photos_from_devices: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Allow users to import photos from a photo library on a  device.',
        }),
      ),
      password_requirement: Schema.optionalKey(
        Schema.Struct({
          consecutive_characters_length: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
            }),
          ),
          have_special_character: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
            }),
          ),
          minimum_password_length: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(14),
            ).annotate({
              description:
                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
            }),
          ),
          weak_enhance_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
            }),
          ),
        }).annotate({
          description:
            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
        }),
      ),
      sign_again_period_for_inactivity_on_client: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
        }),
      ),
      sign_again_period_for_inactivity_on_web: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
        }),
      ),
      sign_in_with_two_factor_auth: Schema.optionalKey(
        Schema.Literals(['all', 'group', 'role', 'none']).annotate({
          description:
            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
        }),
      ),
      sign_in_with_two_factor_auth_groups: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
        }),
      ),
      sign_in_with_two_factor_auth_roles: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
        }),
      ),
    }).annotate({
      description:
        '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
    }),
  ),
  telephony: Schema.optionalKey(
    Schema.Struct({
      audio_conference_info: Schema.optionalKey(
        Schema.String.annotate({ description: 'Third party audio conference info.' }),
      ),
      telephony_regions: Schema.optionalKey(
        Schema.Struct({
          selection_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
            }),
          ),
        }).annotate({
          description:
            'Indicates where most of the participants call into or call from duriing a meeting.',
        }),
      ),
      third_party_audio: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Users can join the meeting using the existing third party audio configuration.',
        }),
      ),
    }).annotate({ description: 'Account Settings Update: Telephony.' }),
  ),
  tsp: Schema.optionalKey(
    Schema.Struct({
      call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
      call_out_countries: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Call Out Countries/Regions' }),
      ),
      display_toll_free_numbers: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Display toll-free numbers' }),
      ),
      show_international_numbers_link: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show international numbers link on the invitation email',
        }),
      ),
    }).annotate({ description: 'Account Settings: TSP.' }),
  ),
  zoom_rooms: Schema.optionalKey(
    Schema.Struct({
      auto_start_stop_scheduled_meetings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatic start and stop for scheduled meetings.',
        }),
      ),
      cmr_for_instant_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Cloud recording for instant meetings.' }),
      ),
      force_private_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Shift all meetings to private.' }),
      ),
      hide_host_information: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Hide host and meeting ID from private meetings.' }),
      ),
      list_meetings_with_calendar: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Display meeting list with calendar integration.' }),
      ),
      start_airplay_manually: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start AirPlay service manually.' }),
      ),
      ultrasonic: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Automatic direct sharing using an ultrasonic proximity signal.',
        }),
      ),
      upcoming_meeting_alert: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Upcoming meeting alert.' }),
      ),
      weekly_system_restart: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Weekly system restart.' }),
      ),
      zr_post_meeting_feedback: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Zoom Room post meeting feedback.' }),
      ),
    }).annotate({ description: 'Account Settings: Zoom Rooms.' }),
  ),
}).annotate({ identifier: 'AccountUpdateSettings' })

export type AccountUpdateSettings = Schema.Schema.Type<typeof AccountUpdateSettingsSchema>

export const BillingContactSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's address." }),
  ),
  apt: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "Billing Contact's city." })),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's country." }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's email address." }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's last name." }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's phone number." }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: "Billing Contact's state." })),
  zip: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's zip/postal code." }),
  ),
})
  .annotate({ description: 'Billing Contact object.' })
  .annotate({ identifier: 'BillingContact' })

export type BillingContact = Schema.Schema.Type<typeof BillingContactSchema>

export const BillingContactRequiredSchema = Schema.Struct({
  address: Schema.String.annotate({ description: "Billing Contact's address." }),
  apt: Schema.optionalKey(
    Schema.String.annotate({ description: "Billing Contact's apartment/suite." }),
  ),
  city: Schema.String.annotate({ description: "Billing Contact's city." }),
  country: Schema.String.annotate({
    description:
      "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
  }),
  email: Schema.String.annotate({ description: "Billing Contact's email address." }),
  first_name: Schema.String.annotate({ description: "Billing Contact's first name." }),
  last_name: Schema.String.annotate({ description: "Billing Contact's last name." }),
  phone_number: Schema.String.annotate({ description: "Billing Contact's phone number." }),
  state: Schema.String.annotate({ description: "Billing Contact's state." }),
  zip: Schema.String.annotate({ description: "Billing Contact's zip/postal code." }),
})
  .annotate({ description: 'Billing Contact object.' })
  .annotate({ identifier: 'BillingContactRequired' })

export type BillingContactRequired = Schema.Schema.Type<typeof BillingContactRequiredSchema>

export const ChannelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel Id.' })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'Name of the channel.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({
      description:
        'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
    }),
  ),
})
  .annotate({
    description:
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
  })
  .annotate({ identifier: 'Channel' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const CloudArchivedFilesSchema = Schema.StructWithRest(
  Schema.Struct({
    archive_files: Schema.Array(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            download_url: Schema.String.annotate({
              description:
                'The URL where the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example. Example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`.<br>If a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token(https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.<br>For example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`.',
            }),
            file_extension: Schema.String.annotate({
              description: 'The file extension of the recording.',
            }),
            file_size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The file size of the recording.',
            }),
            file_type: Schema.String.annotate({
              description:
                'The file type of the recording. The value of this field could be one of the following:`MP4`: Video file of the recording.<br>`M4A`: Audio-only file of the recording.<br>`TRANSCRIPT`: Transcription file of the recording in VTT format.<br>`CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
            }),
            id: Schema.String.annotate({
              description: 'The unique identifier of the archived file.',
            }),
            recording_type: Schema.String.annotate({
              description:
                'The value of this field can be one of the following:* `shared_screen_with_speaker_view(CC)`* `shared_screen_with_speaker_view`* `shared_screen_with_gallery_view`* `speaker_view`* `gallery_view`* `shared_screen`* `audio_only`* `audio_transcript`* `chat_file`,* `active_speaker`* `host_video`. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
            }),
            status: Schema.String.annotate({ description: 'Status of the archived file.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'download_url',
                'file_extension',
                'file_size',
                'file_type',
                'id',
                'recording_type',
                'status',
              ].includes(key),
            ),
          ),
        ),
      ]),
    ).annotate({ description: 'An explanation about the purpose of this instance.' }),
    duration: Schema.Number.check(Schema.isInt()).annotate({ description: 'The duration.' }),
    host_id: Schema.String.annotate({
      description: 'The ID of the user who set as the host of the meeting.',
    }),
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Meeting ID, also known as the meeting number in long (int64) format.',
    }),
    recording_count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of recording files returned in the response of this API call.',
    }),
    start_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Meeting start time.' }),
    timezone: Schema.String.annotate({ description: 'Timezone to format the meeting start time.' }),
    topic: Schema.String.annotate({ description: 'The meeting topic.' }),
    total_size: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total size of the archive.',
    }),
    type: Schema.Literals([1, 2, 3, 8]).annotate({
      description:
        'The meeting type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
    }),
    uuid: Schema.String.annotate({
      description:
        'The Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'archive_files',
          'duration',
          'host_id',
          'id',
          'recording_count',
          'start_time',
          'timezone',
          'topic',
          'total_size',
          'type',
          'uuid',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CloudArchivedFiles' })

export type CloudArchivedFiles = Schema.Schema.Type<typeof CloudArchivedFilesSchema>

export const CreateWebinarSettingsSchema = Schema.Struct({
  allow_multiple_devices: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
  ),
  alternative_hosts: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alternative host emails or IDs. Multiple values separated by comma.',
    }),
  ),
  approval_type: Schema.Literals([0, 1, 2])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    }),
  attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
          description:
            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
        }),
      ),
    }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
  ),
  audio: Schema.Literals(['both', 'telephony', 'voip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
    .annotate({
      description: 'Determine how participants can join the audio portion of the meeting.',
    }),
  authentication_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
    }),
  ),
  authentication_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
    }),
  ),
  auto_recording: Schema.Literals(['local', 'cloud', 'none'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({
      description:
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    }),
  close_registration: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
  ),
  contact_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact email for registration' }),
  ),
  contact_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact name for registration' }),
  ),
  email_language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
    }),
  ),
  enforce_login: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
    }),
  ),
  enforce_login_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
    }),
  ),
  follow_up_absentees_email_notification: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
          description:
            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        }),
      ),
    }).annotate({ description: 'Send follow-up email to absentees.' }),
  ),
  follow_up_attendees_email_notification: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
          description:
            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        }),
      ),
    }).annotate({ description: 'Send follow-up email to attendees.' }),
  ),
  global_dial_in_countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
  ),
  hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Default to HD video.',
  }),
  host_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
  ),
  meeting_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
    }),
  ),
  on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Make the webinar on-demand',
  }),
  panelists_invitation_email_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
    }),
  ),
  panelists_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
  ),
  post_webinar_survey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Zoom will open a survey page in attendees' browsers after leaving the webinar",
    }),
  ),
  practice_session: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Enable practice session.' },
  ),
  question_and_answer: Schema.optionalKey(
    Schema.Struct({
      allow_anonymous_questions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
        }),
      ),
      answer_questions: Schema.optionalKey(
        Schema.Literals(['only', 'all']).annotate({
          description:
            'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
        }),
      ),
      attendees_can_comment: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
        }),
      ),
      attendees_can_upvote: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
        }),
      ),
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
        }),
      ),
    }).annotate({
      description:
        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
    }),
  ),
  registrants_email_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    }),
  ),
  registrants_restrict_number: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(20000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
    }),
  registration_type: Schema.Literals([1, 2, 3])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
    }),
  show_share_button: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show social share buttons on the registration page.' }),
  ),
  survey_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
  ),
})
  .annotate({ description: 'Create Webinar settings.' })
  .annotate({ identifier: 'CreateWebinarSettings' })

export type CreateWebinarSettings = Schema.Schema.Type<typeof CreateWebinarSettingsSchema>

export const CustomQuestionSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Custom Question.' })
  .annotate({ identifier: 'CustomQuestion' })

export type CustomQuestion = Schema.Schema.Type<typeof CustomQuestionSchema>

export const DateTimeSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Start Date.' }),
  ),
  to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'End Date.' }),
  ),
})
  .annotate({ description: 'DateTime Object.' })
  .annotate({ identifier: 'DateTime' })

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const DeviceSchema = Schema.Struct({
  encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
    description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
  }),
  ip: Schema.String.annotate({ description: 'Device IP.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Device name.' }),
  protocol: Schema.Literals(['H.323', 'SIP']).annotate({
    description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
  }),
})
  .annotate({ description: 'The H.323/SIP device object.' })
  .annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    devices: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Device ID.' })),
          }).fields,
          ...Schema.Struct({
            encryption: Schema.Literals(['auto', 'yes', 'no']).annotate({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
            ip: Schema.String.annotate({ description: 'Device IP.' }),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Device name.' }),
            protocol: Schema.Literals(['H.323', 'SIP']).annotate({
              description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            }),
          }).annotate({ description: 'The H.323/SIP device object.' }).fields,
        }),
      ).annotate({ description: 'List of H.323/SIP Device objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of H.323/SIP Devices.' })
  .annotate({ identifier: 'DeviceList' })

export type DeviceList = Schema.Schema.Type<typeof DeviceListSchema>

export const DomainsListSchema = Schema.Struct({
  domains: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        domain: Schema.optionalKey(Schema.String.annotate({ description: 'Domain name.' })),
        status: Schema.optionalKey(Schema.String.annotate({ description: 'Domain status.' })),
      }),
    ).annotate({ description: 'List of managed domain objects.' }),
  ),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total records.' }),
  ),
})
  .annotate({ description: 'List of managed domains.' })
  .annotate({ identifier: 'DomainsList' })

export type DomainsList = Schema.Schema.Type<typeof DomainsListSchema>

export const GroupSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
  total_members: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of members in this group.',
    }),
  ),
})
  .annotate({ description: 'Group object.' })
  .annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupListSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Group ID.' })),
        }).fields,
        ...Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
          total_members: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of members in this group.',
            }),
          ),
        }).annotate({ description: 'Group object.' }).fields,
      }),
    ).annotate({ description: 'List of Group objects.' }),
  ),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total records.' }),
  ),
})
  .annotate({ description: 'List of Groups.' })
  .annotate({ identifier: 'GroupList' })

export type GroupList = Schema.Schema.Type<typeof GroupListSchema>

export const GroupMemberSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'User first name.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'User last name.' })),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
    }),
  ),
})
  .annotate({ description: 'Group member object.' })
  .annotate({ identifier: 'GroupMember' })

export type GroupMember = Schema.Schema.Type<typeof GroupMemberSchema>

export const GroupMemberListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    members: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User first name.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: 'User last name.' })),
          type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
            }),
          ),
        }).annotate({ description: 'Group member object.' }),
      ).annotate({ description: 'List of Group member objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of Group Members.' })
  .annotate({ identifier: 'GroupMemberList' })

export type GroupMemberList = Schema.Schema.Type<typeof GroupMemberListSchema>

export const GroupUserSettingsAuthenticationSchema = Schema.Union([
  Schema.Struct({
    authentication_options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          default_option: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication default option' }),
          ),
          domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domains' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication id' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication name' })),
          type: Schema.optionalKey(
            Schema.Literals([
              'enforce_login',
              'enforce_login_with_same_account',
              'enforce_login_with_domains',
            ]).annotate({
              description:
                ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
            }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication visible' }),
          ),
        }),
      ).annotate({ description: 'Meeting Authentication Options' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Only authenticated users can join meetings' }),
    ),
  }),
  Schema.Struct({
    authentication_options: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          default_option: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication default option' }),
          ),
          domains: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication domians' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication id' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication name' })),
          type: Schema.optionalKey(
            Schema.Literals(['internally', 'enforce_login', 'enforce_login_with_domains']).annotate(
              { description: 'Authentication type' },
            ),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Authentication visible' }),
          ),
        }),
      ).annotate({ description: 'Authentication Options' }),
    ),
    recording_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only authenticated users can view cloud recordings',
      }),
    ),
  }),
]).annotate({ identifier: 'GroupUserSettingsAuthentication' })

export type GroupUserSettingsAuthentication = Schema.Schema.Type<
  typeof GroupUserSettingsAuthenticationSchema
>

export const GroupUserSettingsAuthenticationUpdateSchema = Schema.Union([
  Schema.Struct({
    authentication_option: Schema.optionalKey(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['update', 'show', 'hide']).annotate({
            description: 'Authentication action',
          }),
        ),
        default_option: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Authentication default option' }),
        ),
        domains: Schema.optionalKey(
          Schema.String.annotate({ description: 'Authentication domains' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication id' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication name' })),
        type: Schema.optionalKey(
          Schema.Literals([
            'enforce_login',
            'enforce_login_with_same_account',
            'enforce_login_with_domains',
          ]).annotate({
            description:
              ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
          }),
        ),
      }).annotate({ description: 'Meeting Authentication Options' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Only authenticated users can join meetings' }),
    ),
  }),
  Schema.Struct({
    authentication_option: Schema.optionalKey(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['update', 'show', 'hide']).annotate({
            description: 'Authentication action',
          }),
        ),
        default_option: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Authentication default option' }),
        ),
        domians: Schema.optionalKey(
          Schema.String.annotate({ description: 'Authentication domians' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication id' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Authentication name' })),
        type: Schema.optionalKey(
          Schema.Literals(['internally', 'enforce_login', 'enforce_login_with_domains']).annotate({
            description: 'Authentication type',
          }),
        ),
      }).annotate({ description: 'Authentication Options' }),
    ),
    recording_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Only authenticated users can view cloud recordings',
      }),
    ),
  }),
]).annotate({ identifier: 'GroupUserSettingsAuthenticationUpdate' })

export type GroupUserSettingsAuthenticationUpdate = Schema.Schema.Type<
  typeof GroupUserSettingsAuthenticationUpdateSchema
>

export const IMGroupSchema = Schema.Struct({
  ...Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
    total_members: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of members in this group.',
      }),
    ),
  }).annotate({ description: 'Group object.' }).fields,
  ...Schema.Struct({
    search_by_account: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Members can search for others under same account.' }),
    ),
    search_by_domain: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Members can search for others in the same email domain.',
      }),
    ),
    search_by_ma_account: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Members can search for others under same master account - including all sub accounts.',
      }),
    ),
    type: Schema.Literals(['normal', 'shared', 'restricted'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
      .annotate({
        description:
          'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
      }),
  }).fields,
})
  .annotate({ description: 'IM group object.' })
  .annotate({ identifier: 'IMGroup' })

export type IMGroup = Schema.Schema.Type<typeof IMGroupSchema>

export const IMGroupListSchema = Schema.Struct({
  ...Schema.Struct({
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of records returned.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    groups: Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'IM group ID.' })),
        }).fields,
        ...Schema.Struct({
          ...Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
            total_members: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of members in this group.',
              }),
            ),
          }).annotate({ description: 'Group object.' }).fields,
          ...Schema.Struct({
            search_by_account: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Members can search for others under same account.',
              }),
            ),
            search_by_domain: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Members can search for others in the same email domain.',
              }),
            ),
            search_by_ma_account: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Members can search for others under same master account - including all sub accounts.',
              }),
            ),
            type: Schema.Literals(['normal', 'shared', 'restricted'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('normal')))
              .annotate({
                description:
                  'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
              }),
          }).fields,
        }).annotate({ description: 'IM group object.' }).fields,
      }),
    ).annotate({ description: 'List of group objects.' }),
  }).fields,
})
  .annotate({ description: 'List of IM Groups.' })
  .annotate({ identifier: 'IMGroupList' })

export type IMGroupList = Schema.Schema.Type<typeof IMGroupListSchema>

export const MeetingSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Meeting duration (minutes). Used for scheduled meetings only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      }),
    ),
    alternative_hosts_email_notification: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    }),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    approved_or_denied_countries_or_regions: Schema.optionalKey(
      Schema.Struct({
        approved_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can join this meeting. ',
          }),
        ),
        denied_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can not join this meeting. ',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
          }),
        ),
        method: Schema.optionalKey(
          Schema.Literals(['approve', 'deny']).annotate({
            description:
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
          }),
        ),
      }).annotate({
        description:
          'Approve or block users from specific regions/countries from joining this meeting. \n',
      }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_exception: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the participant.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the participant.' }),
          ),
        }),
      ).annotate({
        description:
          'The participants added here will receive unique meeting invite links and bypass authentication.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Meeting authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    breakout_room: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
          }),
        ),
        rooms: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the breakout room.' }),
              ),
              participants: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Email addresses of the participants who are to be assigned to the breakout room.',
                }),
              ),
            }),
          ).annotate({ description: 'Create room(s).' }),
        ),
      }).annotate({
        description:
          'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      }),
    ),
    close_registration: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Close registration after event date' }),
    cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in China.',
    }),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    custom_keys: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Custom key associated with the user.' }),
          ),
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Value of the custom key associated with the user.' }),
          ),
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
    ),
    encryption_type: Schema.optionalKey(
      Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    global_dial_in_numbers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'City of the number, if any. For example, Chicago.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country code. For example, BR.' }),
          ),
          country_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
          ),
        }),
      ).annotate({ description: 'Global Dial-in Countries/Regions' }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in India.',
    }),
    jbh_time: Schema.optionalKey(
      Schema.Literals([0, 5, 10]).annotate({
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      }),
    ),
    join_before_host: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    }),
    language_interpretation: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(Schema.Boolean),
        interpreters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the interpreter.' }),
              ),
              languages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                }),
              ),
            }),
          ).annotate({ description: 'Information associated with the interpreter.' }),
        ),
      }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join meetings.',
      }),
    ),
    mute_upon_entry: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Mute participants upon entry.' }),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send confirmation email to registrants upon successful registration.',
      }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    }),
    waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable waiting room',
    }),
    watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add watermark when viewing a shared screen.',
    }),
  }).annotate({ description: 'Meeting settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
    }),
})
  .annotate({ description: 'Base object for sessions.' })
  .annotate({ description: 'Meeting object.' })
  .annotate({ identifier: 'Meeting' })

export type Meeting = Schema.Schema.Type<typeof MeetingSchema>

export const MeetingCreateSchema = Schema.Struct({
  agenda: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'Meeting description.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Meeting duration (minutes). Used for scheduled meetings only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  schedule_for: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
    }),
  ),
  settings: Schema.Struct({
    additional_data_center_regions: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
      }),
    ),
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
      }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description: "Alternative host's emails or IDs: multiple values separated by a comma.",
      }),
    ),
    alternative_hosts_email_notification: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    }),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    approved_or_denied_countries_or_regions: Schema.optionalKey(
      Schema.Struct({
        approved_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can join this meeting. ',
          }),
        ),
        denied_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can not join this meeting. ',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
          }),
        ),
        method: Schema.optionalKey(
          Schema.Literals(['approve', 'deny']).annotate({
            description:
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
          }),
        ),
      }).annotate({
        description:
          'Approve or block users from specific regions/countries from joining this meeting. \n',
      }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
      }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    breakout_room: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
          }),
        ),
        rooms: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the breakout room.' }),
              ),
              participants: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Email addresses of the participants who are to be assigned to the breakout room.',
                }),
              ),
            }),
          ).annotate({ description: 'Create room(s).' }),
        ),
      }).annotate({
        description:
          'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      }),
    ),
    close_registration: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Close registration after event date' }),
    cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in China.',
    }),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    encryption_type: Schema.optionalKey(
      Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in India.',
    }),
    jbh_time: Schema.optionalKey(
      Schema.Literals([0, 5, 10]).annotate({
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      }),
    ),
    join_before_host: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
    }),
    language_interpretation: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
          }),
        ),
        interpreters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the interpreter.' }),
              ),
              languages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                }),
              ),
            }),
          ).annotate({ description: 'Information associated with the interpreter.' }),
        ),
      }).annotate({
        description:
          "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
      }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
      }),
    ),
    mute_upon_entry: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Mute participants upon entry.' }),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
      }),
    ),
    use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
    }),
    waiting_room: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
      }),
    ),
    watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add watermark when viewing a shared screen.',
    }),
  }).annotate({ description: 'Meeting settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
    }),
  ),
  template_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.String.annotate({ description: 'Label of the tracking field.' }),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
    }),
})
  .annotate({ description: 'Base object for meeting.' })
  .annotate({ identifier: 'MeetingCreate' })

export type MeetingCreate = Schema.Schema.Type<typeof MeetingCreateSchema>

export const MeetingInfoSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Agenda' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time at which this meeting was created.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
  ),
  h323_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'H.323/SIP room system password' }),
  ),
  join_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
    }),
  ),
  occurrences: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration.' }),
        ),
        occurrence_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
          }),
        ),
        start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Start time.' }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ description: 'Occurrence status.' })),
      }).annotate({
        description: 'Occurence object. This object is only returned for Recurring Webinars.',
      }),
    ).annotate({ description: 'Array of occurrence objects.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
    }),
  ),
  pmi: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      }),
    ),
    alternative_hosts_email_notification: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    }),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    approved_or_denied_countries_or_regions: Schema.optionalKey(
      Schema.Struct({
        approved_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can join this meeting. ',
          }),
        ),
        denied_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can not join this meeting. ',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
          }),
        ),
        method: Schema.optionalKey(
          Schema.Literals(['approve', 'deny']).annotate({
            description:
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
          }),
        ),
      }).annotate({
        description:
          'Approve or block users from specific regions/countries from joining this meeting. \n',
      }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_exception: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the participant.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the participant.' }),
          ),
        }),
      ).annotate({
        description:
          'The participants added here will receive unique meeting invite links and bypass authentication.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Meeting authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    breakout_room: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
          }),
        ),
        rooms: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the breakout room.' }),
              ),
              participants: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Email addresses of the participants who are to be assigned to the breakout room.',
                }),
              ),
            }),
          ).annotate({ description: 'Create room(s).' }),
        ),
      }).annotate({
        description:
          'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      }),
    ),
    close_registration: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Close registration after event date' }),
    cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in China.',
    }),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    custom_keys: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Custom key associated with the user.' }),
          ),
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Value of the custom key associated with the user.' }),
          ),
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
    ),
    encryption_type: Schema.optionalKey(
      Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    global_dial_in_numbers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'City of the number, if any. For example, Chicago.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country code. For example, BR.' }),
          ),
          country_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
          ),
        }),
      ).annotate({ description: 'Global Dial-in Countries/Regions' }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in India.',
    }),
    jbh_time: Schema.optionalKey(
      Schema.Literals([0, 5, 10]).annotate({
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      }),
    ),
    join_before_host: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    }),
    language_interpretation: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(Schema.Boolean),
        interpreters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the interpreter.' }),
              ),
              languages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                }),
              ),
            }),
          ).annotate({ description: 'Information associated with the interpreter.' }),
        ),
      }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join meetings.',
      }),
    ),
    mute_upon_entry: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Mute participants upon entry.' }),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send confirmation email to registrants upon successful registration.',
      }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    }),
    waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable waiting room',
    }),
    watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add watermark when viewing a shared screen.',
    }),
  }).annotate({ description: 'Meeting settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
    }),
  ),
  start_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timezone to format start_time' }),
  ),
  topic: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Meeting topic' }),
  ),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(
          Schema.String.annotate({ description: 'Label of the tracking field.' }),
        ),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Value for the field.' })),
        visible: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
          }),
        ),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({ description: 'Meeting Type' }),
})
  .annotate({ description: 'Meeting object' })
  .annotate({ identifier: 'MeetingInfo' })

export type MeetingInfo = Schema.Schema.Type<typeof MeetingInfoSchema>

export const MeetingInfoGetSchema = Schema.Struct({
  agenda: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'Meeting description' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time of creation. ' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
  ),
  encrypted_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encrypted passcode for third party endpoints (H323/SIP).',
    }),
  ),
  h323_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'H.323/SIP room system passcode.' }),
  ),
  join_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
    }),
  ),
  occurrences: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration.' }),
        ),
        occurrence_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
          }),
        ),
        start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Start time.' }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ description: 'Occurrence status.' })),
      }).annotate({
        description: 'Occurence object. This object is only returned for Recurring Webinars.',
      }),
    ).annotate({ description: 'Array of occurrence objects.' }),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting passcode.' })),
  pmi: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      }),
    ),
    alternative_hosts_email_notification: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    }),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    approved_or_denied_countries_or_regions: Schema.optionalKey(
      Schema.Struct({
        approved_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can join this meeting. ',
          }),
        ),
        denied_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can not join this meeting. ',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
          }),
        ),
        method: Schema.optionalKey(
          Schema.Literals(['approve', 'deny']).annotate({
            description:
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
          }),
        ),
      }).annotate({
        description:
          'Approve or block users from specific regions/countries from joining this meeting. \n',
      }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_exception: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the participant.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the participant.' }),
          ),
        }),
      ).annotate({
        description:
          'The participants added here will receive unique meeting invite links and bypass authentication.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Meeting authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    breakout_room: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
          }),
        ),
        rooms: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the breakout room.' }),
              ),
              participants: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Email addresses of the participants who are to be assigned to the breakout room.',
                }),
              ),
            }),
          ).annotate({ description: 'Create room(s).' }),
        ),
      }).annotate({
        description:
          'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      }),
    ),
    close_registration: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Close registration after event date' }),
    cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in China.',
    }),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    custom_keys: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Custom key associated with the user.' }),
          ),
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Value of the custom key associated with the user.' }),
          ),
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
    ),
    encryption_type: Schema.optionalKey(
      Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    global_dial_in_numbers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'City of the number, if any. For example, Chicago.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country code. For example, BR.' }),
          ),
          country_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
          ),
        }),
      ).annotate({ description: 'Global Dial-in Countries/Regions' }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in India.',
    }),
    jbh_time: Schema.optionalKey(
      Schema.Literals([0, 5, 10]).annotate({
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      }),
    ),
    join_before_host: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    }),
    language_interpretation: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(Schema.Boolean),
        interpreters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the interpreter.' }),
              ),
              languages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                }),
              ),
            }),
          ).annotate({ description: 'Information associated with the interpreter.' }),
        ),
      }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join meetings.',
      }),
    ),
    mute_upon_entry: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Mute participants upon entry.' }),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send confirmation email to registrants upon successful registration.',
      }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    }),
    waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable waiting room',
    }),
    watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add watermark when viewing a shared screen.',
    }),
  }).annotate({ description: 'Meeting settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
    }),
  ),
  start_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['waiting', 'started']).annotate({ description: 'Meeting status' }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timezone to format the meeting start time on the .' }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(
          Schema.String.annotate({ description: 'Label of the tracking field.' }),
        ),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Value for the field.' })),
        visible: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
          }),
        ),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
    }),
})
  .annotate({ description: 'Meeting object.' })
  .annotate({ identifier: 'MeetingInfoGet' })

export type MeetingInfoGet = Schema.Schema.Type<typeof MeetingInfoGetSchema>

export const MeetingInstancesSchema = Schema.Struct({
  meetings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Start time' }),
        ),
        uuid: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
          }),
        ),
      }),
    ).annotate({ description: 'List of ended meeting instances.' }),
  ),
})
  .annotate({ description: 'List of Meetings' })
  .annotate({ identifier: 'MeetingInstances' })

export type MeetingInstances = Schema.Schema.Type<typeof MeetingInstancesSchema>

export const MeetingInvitationSchema = Schema.Struct({
  invitation: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting invitation.' })),
})
  .annotate({ description: 'Meeting invitation details.' })
  .annotate({ identifier: 'MeetingInvitation' })

export type MeetingInvitation = Schema.Schema.Type<typeof MeetingInvitationSchema>

export const MeetingListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    meetings: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          agenda: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time of creation. ' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
          ),
          host_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the user who is set as the host of the meeting.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Meeting ID - also known as the meeting number in double (int64) format.',
              }),
          ),
          join_url: Schema.optionalKey(Schema.String.annotate({ description: 'Join URL.' })),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Meeting start time.' }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Timezone to format the meeting start time. ' }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3, 8]).annotate({
              description:
                'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
            }),
          ),
        }),
      ).annotate({ description: 'List of Meeting objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of meetings.' })
  .annotate({ identifier: 'MeetingList' })

export type MeetingList = Schema.Schema.Type<typeof MeetingListSchema>

export const MeetingLiveStreamSchema = Schema.Struct({
  page_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'The livestream page URL.' }),
  ),
  stream_key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 512, {
      expected: 'a string of at most 512 characters',
    }),
  ).annotate({ description: 'Stream name and key.' }),
  stream_url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({ description: 'Streaming URL.' }),
})
  .annotate({ description: 'Meeting live stream.' })
  .annotate({ identifier: 'MeetingLiveStream' })

export type MeetingLiveStream = Schema.Schema.Type<typeof MeetingLiveStreamSchema>

export const MeetingLiveStreamStatusSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['start', 'stop']).annotate({
      description:
        'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      active_speaker_name: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Display the name of the active speaker during a live stream.',
        }),
      ),
      display_name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ).annotate({ description: 'Display name of the live stream.' }),
      ),
    }).annotate({
      description:
        'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
    }),
  ),
})
  .annotate({ description: 'Meeting live stream status.' })
  .annotate({ identifier: 'MeetingLiveStreamStatus' })

export type MeetingLiveStreamStatus = Schema.Schema.Type<typeof MeetingLiveStreamStatusSchema>

export const MeetingMetricSchema = Schema.Struct({
  custom_keys: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Custom key associated with the meetinh.' }),
        ),
        value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Value of the custom key associated with the meeting.' }),
        ),
      }),
    )
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
  ),
  dept: Schema.optionalKey(Schema.String.annotate({ description: 'Department of the host.' })),
  duration: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting duration.' })),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address of the host.' })),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Meeting end time.' }),
  ),
  has_3rd_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
    }),
  ),
  has_pstn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not the PSTN was used in the meeting.',
    }),
  ),
  has_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not the recording feature was used in the meeting. ',
    }),
  ),
  has_screen_share: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not screenshare feature was used in the meeting.',
    }),
  ),
  has_sip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not someone joined the meeting using SIP.',
    }),
  ),
  has_video: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not video was used in the meeting.',
    }),
  ),
  has_voip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not VoIP was used in the meeting.',
    }),
  ),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'Host display name.' })),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
  ),
  in_room_participants: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Zoom Room participants in the meeting.',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting participant count.' }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Meeting start time.' }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  user_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'License type of the user.' }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
    }),
  ),
})
  .annotate({ description: 'Meeting metric details.' })
  .annotate({ identifier: 'MeetingMetric' })

export type MeetingMetric = Schema.Schema.Type<typeof MeetingMetricSchema>

export const MeetingRecordingRegistrantListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    registrants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({ id: Schema.optionalKey(Schema.String) }).fields,
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: ' Registrant.' }).fields,
        }),
      ).annotate({ description: 'List of Registrant objects' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of Recording Registration' })
  .annotate({ description: 'List of meeting recording registrant' })
  .annotate({ identifier: 'MeetingRecordingRegistrantList' })

export type MeetingRecordingRegistrantList = Schema.Schema.Type<
  typeof MeetingRecordingRegistrantListSchema
>

export const MeetingRegistrantSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's address." })),
  city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
  comments: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field that allows registrants to provide any questions or comments that they might have.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
    }),
  ),
  custom_questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }).annotate({ description: 'Custom Question.' }),
    ).annotate({ description: 'Custom questions.' }),
  ),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'A valid email address of the registrant.' }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: "Registrant's first name." }),
  industry: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Industry." })),
  job_title: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's job title." })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "Registrant's last name." }),
  ),
  no_of_employees: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
    }),
  ),
  org: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Organization." })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Phone number." })),
  purchasing_time_frame: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
    }),
  ),
  role_in_purchase_process: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: "Registrant's State/Province." }),
  ),
  zip: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Zip/Postal Code." })),
})
  .annotate({ description: 'Registrant base object.' })
  .annotate({ description: ' Registrant.' })
  .annotate({ identifier: 'MeetingRegistrant' })

export type MeetingRegistrant = Schema.Schema.Type<typeof MeetingRegistrantSchema>

export const MeetingRegistrantListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    registrants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Registrant ID.' })),
          }).fields,
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: ' Registrant.' }).fields,
          ...Schema.Struct({
            create_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The time at which the registrant registered.' }),
            ),
            join_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL using which an approved registrant can join the webinar.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
              }),
            ),
          }).fields,
        }),
      ).annotate({ description: 'List of registrant objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of users.' })
  .annotate({ description: 'List of users.' })
  .annotate({ identifier: 'MeetingRegistrantList' })

export type MeetingRegistrantList = Schema.Schema.Type<typeof MeetingRegistrantListSchema>

export const MeetingRegistrantQuestionsSchema = Schema.Struct({
  custom_questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        answers: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
          }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not the custom question is required to be answered by participants or not.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Title of the custom question.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['short', 'single']).annotate({
            description: 'Type of the question being asked.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of Registrant Custom Questions' }),
  ),
  questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field_name: Schema.optionalKey(
          Schema.Literals([
            'address',
            'city',
            'country',
            'zip',
            'state',
            'phone',
            'industry',
            'org',
            'job_title',
            'purchasing_time_frame',
            'role_in_purchase_process',
            'no_of_employees',
            'comments',
          ]).annotate({ description: 'Field name of the question.' }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not the displayed fields are required to be filled out by registrants.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of Registrant Questions' }),
  ),
})
  .annotate({ description: 'Meeting Registrant Questions' })
  .annotate({ identifier: 'MeetingRegistrantQuestions' })

export type MeetingRegistrantQuestions = Schema.Schema.Type<typeof MeetingRegistrantQuestionsSchema>

export const MeetingSecuritySettingsSchema = Schema.Struct({
  meeting_security: Schema.optionalKey(
    Schema.Struct({
      auto_security: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
        }),
      ),
      embed_password_in_join_link: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
        }),
      ),
      encryption_type: Schema.optionalKey(
        Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
          description:
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
        }),
      ),
      end_to_end_encrypted_meetings: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
        }),
      ),
      meeting_password: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
        }),
      ),
      meeting_password_requirement: Schema.optionalKey(
        Schema.Struct({
          consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
          have_letter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
            }),
          ),
          have_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
            }),
          ),
          have_special_character: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
            }),
          ),
          have_upper_and_lower_characters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the passcode must include both uppercase and lowercase characters.',
            }),
          ),
          length: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The minimum length that the meeting/webinar passcode needs to have.',
            }),
          ),
          only_allow_numeric: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, the passcode must only contain numbers and no other characters.',
            }),
          ),
          weak_enhance_detection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, users will be informed if the provided passcode is weak.',
            }),
          ),
        }).annotate({
          description:
            'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
        }),
      ),
      phone_password: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
        }),
      ),
      pmi_password: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
        }),
      ),
      require_password_for_scheduled_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Require a passcode for meetings which have already been scheduled.\n',
        }),
      ),
      require_password_for_scheduled_webinar: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Require a passcode for webinars which have already been scheduled.\n',
        }),
      ),
      waiting_room: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
        }),
      ),
      waiting_room_settings: Schema.optionalKey(
        Schema.Struct({
          participants_to_place_in_waiting_room: Schema.optionalKey(
            Schema.Literals([0, 1, 2]).annotate({
              description:
                '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
            }),
          ),
          users_who_can_admit_participants_from_waiting_room: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
            }),
          ),
          whitelisted_domains_for_waiting_room: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
            }),
          ),
        }).annotate({
          description: 'Specify the settings to be applied if waiting room is enabled.',
        }),
      ),
      webinar_password: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'MeetingSecuritySettings' })

export type MeetingSecuritySettings = Schema.Schema.Type<typeof MeetingSecuritySettingsSchema>

export const MeetingSettingsSchema = Schema.Struct({
  allow_multiple_devices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    }),
  ),
  alternative_hosts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
    }),
  ),
  alternative_hosts_email_notification: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
  }),
  approval_type: Schema.Literals([0, 1, 2])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    }),
  approved_or_denied_countries_or_regions: Schema.optionalKey(
    Schema.Struct({
      approved_list: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of countries/regions from where participants can join this meeting. ',
        }),
      ),
      denied_list: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'List of countries/regions from where participants can not join this meeting. ',
        }),
      ),
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
        }),
      ),
      method: Schema.optionalKey(
        Schema.Literals(['approve', 'deny']).annotate({
          description:
            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
        }),
      ),
    }).annotate({
      description:
        'Approve or block users from specific regions/countries from joining this meeting. \n',
    }),
  ),
  audio: Schema.Literals(['both', 'telephony', 'voip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
    .annotate({
      description:
        'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
    }),
  authentication_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    }),
  ),
  authentication_exception: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'Email address of the participant.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the participant.' }),
        ),
      }),
    ).annotate({
      description:
        'The participants added here will receive unique meeting invite links and bypass authentication.',
    }),
  ),
  authentication_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    }),
  ),
  authentication_option: Schema.optionalKey(
    Schema.String.annotate({ description: 'Meeting authentication option id.' }),
  ),
  auto_recording: Schema.Literals(['local', 'cloud', 'none'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({
      description:
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    }),
  breakout_room: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
        }),
      ),
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the breakout room.' }),
            ),
            participants: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Email addresses of the participants who are to be assigned to the breakout room.',
              }),
            ),
          }),
        ).annotate({ description: 'Create room(s).' }),
      ),
    }).annotate({
      description:
        'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
    }),
  ),
  close_registration: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Close registration after event date' }),
  cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Host meeting in China.',
  }),
  contact_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact email for registration' }),
  ),
  contact_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact name for registration' }),
  ),
  custom_keys: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Custom key associated with the user.' }),
        ),
        value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Value of the custom key associated with the user.' }),
        ),
      }),
    )
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
  ),
  encryption_type: Schema.optionalKey(
    Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
      description:
        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
    }),
  ),
  enforce_login: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    }),
  ),
  enforce_login_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    }),
  ),
  global_dial_in_countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
  ),
  global_dial_in_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.String.annotate({
            description: 'City of the number, if any. For example, Chicago.',
          }),
        ),
        country: Schema.optionalKey(
          Schema.String.annotate({ description: 'Country code. For example, BR.' }),
        ),
        country_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
        ),
        number: Schema.optionalKey(
          Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
        ),
      }),
    ).annotate({ description: 'Global Dial-in Countries/Regions' }),
  ),
  host_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
  ),
  in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Host meeting in India.',
  }),
  jbh_time: Schema.optionalKey(
    Schema.Literals([0, 5, 10]).annotate({
      description:
        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
    }),
  ),
  join_before_host: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    },
  ),
  language_interpretation: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(Schema.Boolean),
      interpreters: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'Email address of the interpreter.' }),
            ),
            languages: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
              }),
            ),
          }),
        ).annotate({ description: 'Information associated with the interpreter.' }),
      ),
    }),
  ),
  meeting_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '`true`- Only authenticated users can join meetings.' }),
  ),
  mute_upon_entry: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Mute participants upon entry.',
  }),
  participant_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
  ),
  registrants_confirmation_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Send confirmation email to registrants upon successful registration.',
    }),
  ),
  registrants_email_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    }),
  ),
  registration_type: Schema.Literals([1, 2, 3])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
    }),
  show_share_button: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    }),
  ),
  use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
  }),
  waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable waiting room',
  }),
  watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Add watermark when viewing a shared screen.',
  }),
})
  .annotate({ description: 'Meeting settings.' })
  .annotate({ identifier: 'MeetingSettings' })

export type MeetingSettings = Schema.Schema.Type<typeof MeetingSettingsSchema>

export const MeetingUpdateSchema = Schema.Struct({
  agenda: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'Meeting description.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Meeting duration (minutes). Used for scheduled meetings only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    ...Schema.Struct({
      allow_multiple_devices: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
        }),
      ),
      alternative_hosts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
        }),
      ),
      alternative_hosts_email_notification: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description:
          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
      }),
      approval_type: Schema.Literals([0, 1, 2])
        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
        .annotate({
          description:
            'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        }),
      approved_or_denied_countries_or_regions: Schema.optionalKey(
        Schema.Struct({
          approved_list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of countries/regions from where participants can join this meeting. ',
            }),
          ),
          denied_list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of countries/regions from where participants can not join this meeting. ',
            }),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
            }),
          ),
          method: Schema.optionalKey(
            Schema.Literals(['approve', 'deny']).annotate({
              description:
                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
            }),
          ),
        }).annotate({
          description:
            'Approve or block users from specific regions/countries from joining this meeting. \n',
        }),
      ),
      audio: Schema.Literals(['both', 'telephony', 'voip'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
        .annotate({
          description:
            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
        }),
      authentication_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
        }),
      ),
      authentication_exception: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'Email address of the participant.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the participant.' }),
            ),
          }),
        ).annotate({
          description:
            'The participants added here will receive unique meeting invite links and bypass authentication.',
        }),
      ),
      authentication_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
        }),
      ),
      authentication_option: Schema.optionalKey(
        Schema.String.annotate({ description: 'Meeting authentication option id.' }),
      ),
      auto_recording: Schema.Literals(['local', 'cloud', 'none'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
        .annotate({
          description:
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        }),
      breakout_room: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
            }),
          ),
          rooms: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the breakout room.' }),
                ),
                participants: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Email addresses of the participants who are to be assigned to the breakout room.',
                  }),
                ),
              }),
            ).annotate({ description: 'Create room(s).' }),
          ),
        }).annotate({
          description:
            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
        }),
      ),
      close_registration: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Close registration after event date' }),
      cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Host meeting in China.',
      }),
      contact_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact email for registration' }),
      ),
      contact_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact name for registration' }),
      ),
      custom_keys: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: 'Custom key associated with the user.' }),
            ),
            value: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({ description: 'Value of the custom key associated with the user.' }),
            ),
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
      ),
      encryption_type: Schema.optionalKey(
        Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
          description:
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
        }),
      ),
      enforce_login: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
        }),
      ),
      enforce_login_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
        }),
      ),
      global_dial_in_countries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
      ),
      global_dial_in_numbers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            city: Schema.optionalKey(
              Schema.String.annotate({
                description: 'City of the number, if any. For example, Chicago.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({ description: 'Country code. For example, BR.' }),
            ),
            country_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
            ),
          }),
        ).annotate({ description: 'Global Dial-in Countries/Regions' }),
      ),
      host_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
      ),
      in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Host meeting in India.',
      }),
      jbh_time: Schema.optionalKey(
        Schema.Literals([0, 5, 10]).annotate({
          description:
            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
        }),
      ),
      join_before_host: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
      }),
      language_interpretation: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(Schema.Boolean),
          interpreters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the interpreter.' }),
                ),
                languages: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                  }),
                ),
              }),
            ).annotate({ description: 'Information associated with the interpreter.' }),
          ),
        }),
      ),
      meeting_authentication: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true`- Only authenticated users can join meetings.',
        }),
      ),
      mute_upon_entry: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Mute participants upon entry.' }),
      participant_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
      ),
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send confirmation email to registrants upon successful registration.',
        }),
      ),
      registrants_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
        }),
      ),
      registration_type: Schema.Literals([1, 2, 3])
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
        }),
      show_share_button: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
        }),
      ),
      use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
      waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        { description: 'Enable waiting room' },
      ),
      watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Add watermark when viewing a shared screen.',
      }),
    }).annotate({ description: 'Meeting settings.' }).fields,
    ...Schema.Struct({
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send confirmation Email to Registrants' }),
      ),
    }).fields,
  }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
    }),
  ),
  template_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
    }),
})
  .annotate({ description: 'Base object for sessions.' })
  .annotate({ description: 'Meeting object' })
  .annotate({ identifier: 'MeetingUpdate' })

export type MeetingUpdate = Schema.Schema.Type<typeof MeetingUpdateSchema>

export const OccurrenceSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration.' }),
  ),
  occurrence_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start time.' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Occurrence status.' })),
})
  .annotate({
    description: 'Occurence object. This object is only returned for Recurring Webinars.',
  })
  .annotate({ identifier: 'Occurrence' })

export type Occurrence = Schema.Schema.Type<typeof OccurrenceSchema>

export const OccurrencesSchema = Schema.Array(
  Schema.Struct({
    duration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration.' }),
    ),
    occurrence_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      }),
    ),
    start_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Start time.' }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Occurrence status.' })),
  }).annotate({
    description: 'Occurence object. This object is only returned for Recurring Webinars.',
  }),
)
  .annotate({ description: 'Array of occurrence objects.' })
  .annotate({ identifier: 'Occurrences' })

export type Occurrences = Schema.Schema.Type<typeof OccurrencesSchema>

export const PACSchema = Schema.Struct({
  conference_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Conference ID.' }),
  ),
  dedicated_dial_in_number: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String.annotate({ description: 'Country code.' })),
        number: Schema.optionalKey(
          Schema.String.annotate({ description: 'Dial-in number: length is less than 16.' }),
        ),
      }),
    ).annotate({ description: 'List of dedicated dial-in numbers.' }),
  ),
  global_dial_in_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        country: Schema.optionalKey(Schema.String.annotate({ description: 'Country code.' })),
        number: Schema.optionalKey(
          Schema.String.annotate({ description: 'Dial-in number: length is less than 16.' }),
        ),
      }),
    ).annotate({ description: 'List of global dial-in numbers.' }),
  ),
  listen_only_password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({ description: 'Listen-Only passcode: numeric value - length is less than 6.' }),
  ),
  participant_password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({ description: 'Participant passcode: numeric value - length is less than 6.' }),
  ),
})
  .annotate({ description: 'List of PAC accounts.' })
  .annotate({ identifier: 'PAC' })

export type PAC = Schema.Schema.Type<typeof PACSchema>

export const PaginationSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    }),
  ),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pages returned for the request made.',
    }),
  ),
  page_number: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    }),
  page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'The number of records returned with a single API call.' }),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of all the records available across pages.',
    }),
  ),
})
  .annotate({ description: 'Pagination Object.' })
  .annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const PaginationTokenSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    }),
  ),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pages returned for the request made.',
    }),
  ),
  page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'The number of records returned within a single API call.' }),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of all records available across pages.',
    }),
  ),
})
  .annotate({ description: 'Pagination object.' })
  .annotate({ identifier: 'PaginationToken' })

export type PaginationToken = Schema.Schema.Type<typeof PaginationTokenSchema>

export const PaginationToken4IMChatSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
    }),
  ),
  page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'The amount of records returns within a single API call. ' }),
})
  .annotate({ description: 'Pagination object.' })
  .annotate({ identifier: 'PaginationToken4IMChat' })

export type PaginationToken4IMChat = Schema.Schema.Type<typeof PaginationToken4IMChatSchema>

export const PaginationToken4QosSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
    }),
  ),
  page_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of pages returned for the request made.' }),
  ),
  page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The number of items per page.' }),
  total_records: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of all records available across pages.' }),
  ),
})
  .annotate({ description: 'Pagination object.' })
  .annotate({ identifier: 'PaginationToken4Qos' })

export type PaginationToken4Qos = Schema.Schema.Type<typeof PaginationToken4QosSchema>

export const PanelistSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "Panelist's email." }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "Panelist's full name." })),
})
  .annotate({ description: 'Panelist base object.' })
  .annotate({ identifier: 'Panelist' })

export type Panelist = Schema.Schema.Type<typeof PanelistSchema>

export const PanelistListSchema = Schema.Struct({
  panelists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: "Panelist's ID." })),
        }).fields,
        ...Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: "Panelist's email." }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "Panelist's full name." }),
          ),
        }).annotate({ description: 'Panelist base object.' }).fields,
        ...Schema.Struct({
          join_url: Schema.optionalKey(Schema.String.annotate({ description: 'Join URL.' })),
        }).fields,
      }),
    ).annotate({ description: 'List of panelist objects.' }),
  ),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total records.' }),
  ),
})
  .annotate({ description: 'List of panelists.' })
  .annotate({ identifier: 'PanelistList' })

export type PanelistList = Schema.Schema.Type<typeof PanelistListSchema>

export const PhonePlanSchema = Schema.Struct({
  plan_base: Schema.optionalKey(
    Schema.Struct({
      callout_countries: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
        }),
      ),
    }).annotate({ description: 'Additional phone base plans.' }),
  ),
  plan_calling: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
          }),
        ),
      }),
    ).annotate({ description: 'Additional phone calling plans.' }),
  ),
  plan_number: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        hosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
          }),
        ),
      }),
    ).annotate({ description: 'Additional phone number plans.' }),
  ),
})
  .annotate({ description: 'Phone Plan Object' })
  .annotate({ identifier: 'PhonePlan' })

export type PhonePlan = Schema.Schema.Type<typeof PhonePlanSchema>

export const PollSchema = Schema.Struct({
  questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        answers: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Answers to the questions' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Question to be asked to the attendees.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['single', 'multiple']).annotate({
            description:
              'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
          }),
        ),
      }),
    ).annotate({ description: 'Array of Polls' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the poll.' })),
})
  .annotate({ description: 'Poll' })
  .annotate({ identifier: 'Poll' })

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const PollListSchema = Schema.Struct({
  polls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of Poll' })),
          status: Schema.optionalKey(
            Schema.Literals(['notstart', 'started', 'ended', 'sharing']).annotate({
              description:
                'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
            }),
          ),
        }).fields,
        ...Schema.Struct({
          questions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                answers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'Answers to the questions' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Question to be asked to the attendees.' }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals(['single', 'multiple']).annotate({
                    description:
                      'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of Polls' }),
          ),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the poll.' })),
        }).annotate({ description: 'Poll' }).fields,
      }),
    ).annotate({ description: 'Array of Polls' }),
  ),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of all records available across pages',
    }),
  ),
})
  .annotate({ description: 'Poll List' })
  .annotate({ identifier: 'PollList' })

export type PollList = Schema.Schema.Type<typeof PollListSchema>

export const ProfileSchema = Schema.Struct({
  recording_storage_location: Schema.optionalKey(
    Schema.Struct({
      allowed_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'Abbreviated country code.' }),
      ),
    }),
  ),
}).annotate({ identifier: 'Profile' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const QOSAudioSchema = Schema.Struct({
  avg_loss: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
    }),
  ),
  bitrate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
    }),
  ),
  latency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
    }),
  ),
  max_loss: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
    }),
  ),
})
  .annotate({ description: 'Quality of Service object.' })
  .annotate({ identifier: 'QOSAudio' })

export type QOSAudio = Schema.Schema.Type<typeof QOSAudioSchema>

export const QOSParticipantSchema = Schema.Struct({
  device: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of device using which the participant joined the meeting.',
    }),
  ),
  domain: Schema.optionalKey(Schema.String.annotate({ description: "Participant's PC domain." })),
  harddisk_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Participant's hard disk ID." }),
  ),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({ description: "Participant's IP address." }),
  ),
  join_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which participant joined the meeting.' }),
  ),
  leave_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which participant left the meeting.' }),
  ),
  location: Schema.optionalKey(Schema.String.annotate({ description: "Participant's location." })),
  mac_addr: Schema.optionalKey(
    Schema.String.annotate({ description: "Participant's MAC address." }),
  ),
  pc_name: Schema.optionalKey(Schema.String.annotate({ description: "Participant's PC name." })),
  user_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Participant ID.' }),
  ),
  user_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Participant display name.' }),
  ),
  user_qos: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        as_device_from_crc: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({
            description:
              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
          }),
        ),
        as_device_to_crc: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({
            description:
              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
          }),
        ),
        as_input: Schema.optionalKey(
          Schema.Struct({
            ...Schema.Struct({
              avg_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                }),
              ),
              bitrate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                }),
              ),
              jitter: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                }),
              ),
              latency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                }),
              ),
              max_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                }),
              ),
            }).annotate({ description: 'Quality of Service object.' }).fields,
            ...Schema.Struct({
              frame_rate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                }),
              ),
              resolution: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of pixels in each dimension that can be displayed by your video camera.',
                }),
              ),
            }).fields,
          }).annotate({ description: 'Quality of service object.' }),
        ),
        as_output: Schema.optionalKey(
          Schema.Struct({
            ...Schema.Struct({
              avg_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                }),
              ),
              bitrate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                }),
              ),
              jitter: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                }),
              ),
              latency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                }),
              ),
              max_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                }),
              ),
            }).annotate({ description: 'Quality of Service object.' }).fields,
            ...Schema.Struct({
              frame_rate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                }),
              ),
              resolution: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of pixels in each dimension that can be displayed by your video camera.',
                }),
              ),
            }).fields,
          }).annotate({ description: 'Quality of service object.' }),
        ),
        audio_device_from_crc: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({
            description:
              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
          }),
        ),
        audio_device_to_crc: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({
            description:
              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
          }),
        ),
        audio_input: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({ description: 'Quality of Service object.' }),
        ),
        audio_output: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({ description: 'Quality of Service object.' }),
        ),
        cpu_usage: Schema.optionalKey(
          Schema.Struct({
            system_max_cpu_usage: Schema.optionalKey(
              Schema.String.annotate({ description: 'System Maximum CPU Usage' }),
            ),
            zoom_avg_cpu_usage: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom Average CPU Usage' }),
            ),
            zoom_max_cpu_usage: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom Maximum CPU Usage' }),
            ),
            zoom_min_cpu_usage: Schema.optionalKey(
              Schema.String.annotate({ description: 'Zoom Minimum CPU Usage' }),
            ),
          }),
        ),
        date_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date-time of QOS' }),
        ),
        video_device_from_crc: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({
            description:
              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
          }),
        ),
        video_device_to_crc: Schema.optionalKey(
          Schema.Struct({
            avg_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              }),
            ),
            bitrate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              }),
            ),
            jitter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              }),
            ),
            latency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              }),
            ),
            max_loss: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              }),
            ),
          }).annotate({
            description:
              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
          }),
        ),
        video_input: Schema.optionalKey(
          Schema.Struct({
            ...Schema.Struct({
              avg_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                }),
              ),
              bitrate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                }),
              ),
              jitter: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                }),
              ),
              latency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                }),
              ),
              max_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                }),
              ),
            }).annotate({ description: 'Quality of Service object.' }).fields,
            ...Schema.Struct({
              frame_rate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                }),
              ),
              resolution: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of pixels in each dimension that can be displayed by your video camera.',
                }),
              ),
            }).fields,
          }).annotate({ description: 'Quality of service object.' }),
        ),
        video_output: Schema.optionalKey(
          Schema.Struct({
            ...Schema.Struct({
              avg_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                }),
              ),
              bitrate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                }),
              ),
              jitter: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                }),
              ),
              latency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                }),
              ),
              max_loss: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                }),
              ),
            }).annotate({ description: 'Quality of Service object.' }).fields,
            ...Schema.Struct({
              frame_rate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                }),
              ),
              resolution: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The number of pixels in each dimension that can be displayed by your video camera.',
                }),
              ),
            }).fields,
          }).annotate({ description: 'Quality of service object.' }),
        ),
      }),
    ).annotate({ description: 'Quality of service provided to the user.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: "Participant's Zoom Client version." }),
  ),
})
  .annotate({ description: 'Participant QOS.' })
  .annotate({ identifier: 'QOSParticipant' })

export type QOSParticipant = Schema.Schema.Type<typeof QOSParticipantSchema>

export const QOSParticipantListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of pages returned for the request made.' }),
    ),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({ description: 'The number of items per page.' }),
    total_records: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of all records available across pages.' }),
    ),
  }).annotate({ description: 'Pagination object.' }).fields,
  ...Schema.Struct({
    participants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          device: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of device using which the participant joined the meeting.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's PC domain." }),
          ),
          harddisk_id: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's hard disk ID." }),
          ),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's IP address." }),
          ),
          join_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which participant joined the meeting.' }),
          ),
          leave_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which participant left the meeting.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's location." }),
          ),
          mac_addr: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's MAC address." }),
          ),
          pc_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's PC name." }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Participant ID.' }),
          ),
          user_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Participant display name.' }),
          ),
          user_qos: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                as_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                as_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                as_input: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                as_output: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                audio_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                audio_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                audio_input: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({ description: 'Quality of Service object.' }),
                ),
                audio_output: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({ description: 'Quality of Service object.' }),
                ),
                cpu_usage: Schema.optionalKey(
                  Schema.Struct({
                    system_max_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'System Maximum CPU Usage' }),
                    ),
                    zoom_avg_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Average CPU Usage' }),
                    ),
                    zoom_max_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Maximum CPU Usage' }),
                    ),
                    zoom_min_cpu_usage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Zoom Minimum CPU Usage' }),
                    ),
                  }),
                ),
                date_time: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date-time of QOS' }),
                ),
                video_device_from_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  }),
                ),
                video_device_to_crc: Schema.optionalKey(
                  Schema.Struct({
                    avg_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  }),
                ),
                video_input: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
                video_output: Schema.optionalKey(
                  Schema.Struct({
                    ...Schema.Struct({
                      avg_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    }).annotate({ description: 'Quality of Service object.' }).fields,
                    ...Schema.Struct({
                      frame_rate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                        }),
                      ),
                      resolution: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                        }),
                      ),
                    }).fields,
                  }).annotate({ description: 'Quality of service object.' }),
                ),
              }),
            ).annotate({ description: 'Quality of service provided to the user.' }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: "Participant's Zoom Client version." }),
          ),
        }).annotate({ description: 'Participant QOS.' }),
      ).annotate({ description: 'Array of user objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'Participant QOS list.' })
  .annotate({ identifier: 'QOSParticipantList' })

export type QOSParticipantList = Schema.Schema.Type<typeof QOSParticipantListSchema>

export const QOSVideoSchema = Schema.Struct({
  ...Schema.Struct({
    avg_loss: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
      }),
    ),
    bitrate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
      }),
    ),
    jitter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
      }),
    ),
    latency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
      }),
    ),
    max_loss: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
      }),
    ),
  }).annotate({ description: 'Quality of Service object.' }).fields,
  ...Schema.Struct({
    frame_rate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
      }),
    ),
    resolution: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of pixels in each dimension that can be displayed by your video camera.',
      }),
    ),
  }).fields,
})
  .annotate({ description: 'Quality of service object.' })
  .annotate({ identifier: 'QOSVideo' })

export type QOSVideo = Schema.Schema.Type<typeof QOSVideoSchema>

export const QoSPhoneSchema = Schema.Struct({
  avg_loss: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
    }),
  ),
  bitrate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of bits per second that can be transmitted along a digital network.',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.annotate({ description: 'The variation in the delay of received packets.' }),
  ),
  max_loss: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
    }),
  ),
  mos: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
    }),
  ),
  network_delay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of time it takes for a VoIP packet to travel from one point to another.',
    }),
  ),
})
  .annotate({ description: 'Quality of Service object.' })
  .annotate({ identifier: 'QoSPhone' })

export type QoSPhone = Schema.Schema.Type<typeof QoSPhoneSchema>

export const RecordingSchema = Schema.Struct({
  deleted_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which recording was deleted. Returned in the response only for trash query.',
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
    }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The recording file size.' }),
  ),
  file_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The recording file ID. Included in the response of general query.',
    }),
  ),
  meeting_id: Schema.optionalKey(Schema.String.annotate({ description: 'The meeting ID. ' })),
  play_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL using which a recording file can be played.' }),
  ),
  recording_end: Schema.optionalKey(
    Schema.String.annotate({ description: 'The recording end time. Response in general query.' }),
  ),
  recording_start: Schema.optionalKey(
    Schema.String.annotate({ description: 'The recording start time.' }),
  ),
  recording_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literal('completed').annotate({ description: 'The recording status.' }),
  ),
})
  .annotate({ description: 'Recording file object.' })
  .annotate({ identifier: 'Recording' })

export type Recording = Schema.Schema.Type<typeof RecordingSchema>

export const RecordingListSchema = Schema.Struct({
  recording_files: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        deleted_time: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The time at which recording was deleted. Returned in the response only for trash query.',
          }),
        ),
        download_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
          }),
        ),
        file_size: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The recording file size.' }),
        ),
        file_type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The recording file ID. Included in the response of general query.',
          }),
        ),
        meeting_id: Schema.optionalKey(Schema.String.annotate({ description: 'The meeting ID. ' })),
        play_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL using which a recording file can be played.',
          }),
        ),
        recording_end: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The recording end time. Response in general query.',
          }),
        ),
        recording_start: Schema.optionalKey(
          Schema.String.annotate({ description: 'The recording start time.' }),
        ),
        recording_type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literal('completed').annotate({ description: 'The recording status.' }),
        ),
      }).annotate({ description: 'Recording file object.' }),
    ).annotate({ description: 'List of recording file.' }),
  ),
})
  .annotate({ description: 'List of recording file.' })
  .annotate({ identifier: 'RecordingList' })

export type RecordingList = Schema.Schema.Type<typeof RecordingListSchema>

export const RecordingMeetingSchema = Schema.Struct({
  ...Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique Identifier of the user account.' }),
    ),
    duration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
    ),
    host_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the user set as host of meeting.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Meeting ID - also known as the meeting number.' }),
    ),
    recording_count: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of recording files returned in the response of this API call.',
      }),
    ),
    start_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time at which the meeting started.' }),
    ),
    topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
    total_size: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total size of the recording.' }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
      }),
    ),
  }).fields,
  ...Schema.Struct({
    recording_files: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          deleted_time: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time at which recording was deleted. Returned in the response only for trash query.',
            }),
          ),
          download_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
            }),
          ),
          file_size: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The recording file size.' }),
          ),
          file_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The recording file ID. Included in the response of general query.',
            }),
          ),
          meeting_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The meeting ID. ' }),
          ),
          play_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL using which a recording file can be played.',
            }),
          ),
          recording_end: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The recording end time. Response in general query.',
            }),
          ),
          recording_start: Schema.optionalKey(
            Schema.String.annotate({ description: 'The recording start time.' }),
          ),
          recording_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literal('completed').annotate({ description: 'The recording status.' }),
          ),
        }).annotate({ description: 'Recording file object.' }),
      ).annotate({ description: 'List of recording file.' }),
    ),
  }).annotate({ description: 'List of recording file.' }).fields,
})
  .annotate({ description: 'The recording meeting object.' })
  .annotate({ identifier: 'RecordingMeeting' })

export type RecordingMeeting = Schema.Schema.Type<typeof RecordingMeetingSchema>

export const RecordingMeetingListSchema = Schema.Struct({
  ...Schema.Struct({
    from: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start Date.' }),
    ),
    to: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End Date.' }),
    ),
  }).annotate({ description: 'DateTime Object.' }).fields,
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned within a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of all records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination object.' }).fields,
  ...Schema.Struct({
    meetings: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({
            account_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique Identifier of the user account.' }),
            ),
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
            ),
            host_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'ID of the user set as host of meeting.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Meeting ID - also known as the meeting number.',
              }),
            ),
            recording_count: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Number of recording files returned in the response of this API call.',
              }),
            ),
            start_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The time at which the meeting started.' }),
            ),
            topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
            total_size: Schema.optionalKey(
              Schema.String.annotate({ description: 'Total size of the recording.' }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
              }),
            ),
            uuid: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            recording_files: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  deleted_time: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The time at which recording was deleted. Returned in the response only for trash query.',
                    }),
                  ),
                  download_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                    }),
                  ),
                  file_size: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The recording file size.' }),
                  ),
                  file_type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The recording file ID. Included in the response of general query.',
                    }),
                  ),
                  meeting_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The meeting ID. ' }),
                  ),
                  play_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL using which a recording file can be played.',
                    }),
                  ),
                  recording_end: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The recording end time. Response in general query.',
                    }),
                  ),
                  recording_start: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The recording start time.' }),
                  ),
                  recording_type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Literal('completed').annotate({ description: 'The recording status.' }),
                  ),
                }).annotate({ description: 'Recording file object.' }),
              ).annotate({ description: 'List of recording file.' }),
            ),
          }).annotate({ description: 'List of recording file.' }).fields,
        }).annotate({ description: 'The recording meeting object.' }),
      ).annotate({ description: 'List of recordings.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of recordings.' })
  .annotate({ identifier: 'RecordingMeetingList' })

export type RecordingMeetingList = Schema.Schema.Type<typeof RecordingMeetingListSchema>

export const RecordingRegistrantListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    registrants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({ id: Schema.optionalKey(Schema.String) }).fields,
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: ' Registrant.' }).fields,
        }),
      ).annotate({ description: 'List of Registrant objects' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of Recording Registration' })
  .annotate({ identifier: 'RecordingRegistrantList' })

export type RecordingRegistrantList = Schema.Schema.Type<typeof RecordingRegistrantListSchema>

export const RecordingRegistrantQuestionsSchema = Schema.Struct({
  custom_questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        answers: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Answer choices for the question. Can not be used with Short answer type.',
          }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'State whether registrants are required to answer custom questions or not.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Title of the question.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['short', 'single', 'multiple']).annotate({
            description: 'The type of registration question and answers.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of Registrant Custom Questions' }),
  ),
  questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field_name: Schema.optionalKey(
          Schema.Literals([
            'last_name',
            'address',
            'city',
            'country',
            'zip',
            'state',
            'phone',
            'industry',
            'org',
            'job_title',
            'purchasing_time_frame',
            'role_in_purchase_process',
            'no_of_employees',
            'comments',
          ]).annotate({ description: 'Field name.' }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'State whether the field is required to be answered by the registrant or not.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of Registrant Questions' }),
  ),
})
  .annotate({ description: 'Recording Registrant Questions' })
  .annotate({ identifier: 'RecordingRegistrantQuestions' })

export type RecordingRegistrantQuestions = Schema.Schema.Type<
  typeof RecordingRegistrantQuestionsSchema
>

export const RecordingRegistrantStatusSchema = Schema.Struct({
  action: Schema.Literals(['approve', 'deny']),
  registrants: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.optionalKey(Schema.String) })).annotate({
      description: 'List of registrants',
    }),
  ),
})
  .annotate({ description: 'Registrant Status' })
  .annotate({ identifier: 'RecordingRegistrantStatus' })

export type RecordingRegistrantStatus = Schema.Schema.Type<typeof RecordingRegistrantStatusSchema>

export const RecordingSettingsSchema = Schema.Struct({
  approval_type: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
    }),
  ),
  authentication_domains: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication domains.' }),
  ),
  authentication_option: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authentication Options.' }),
  ),
  on_demand: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determine whether registration  isrequired to view the recording.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    }),
  ),
  recording_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only authenticated users can view.' }),
  ),
  send_email_to_host: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
    }),
  ),
  share_recording: Schema.optionalKey(
    Schema.Literals(['publicly', 'internally', 'none']).annotate({
      description: 'Determine how the meeting recording is shared.',
    }),
  ),
  show_social_share_buttons: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Show social share buttons on registration page. This applies for On-demand recordings only.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the recording.' })),
  viewer_download: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determine whether a viewer can download the recording file or not.',
    }),
  ),
}).annotate({ identifier: 'RecordingSettings' })

export type RecordingSettings = Schema.Schema.Type<typeof RecordingSettingsSchema>

export const RecurrenceSchema = Schema.Struct({
  end_date_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    }),
  ),
  end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    }),
  monthly_day: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    }),
  monthly_week: Schema.optionalKey(
    Schema.Literals([-1, 1, 2, 3, 4]).annotate({
      description:
        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    }),
  ),
  monthly_week_day: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
      description:
        "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    }),
  ),
  repeat_interval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    }),
  ),
  type: Schema.Literals([1, 2, 3]).annotate({
    description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
  }),
  weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
    .annotate({
      description:
        'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    }),
})
  .annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  })
  .annotate({ identifier: 'Recurrence' })

export type Recurrence = Schema.Schema.Type<typeof RecurrenceSchema>

export const RegistrantSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's address." })),
  city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
  comments: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field that allows registrants to provide any questions or comments that they might have.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
    }),
  ),
  custom_questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }).annotate({ description: 'Custom Question.' }),
    ).annotate({ description: 'Custom questions.' }),
  ),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'A valid email address of the registrant.' }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: "Registrant's first name." }),
  industry: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Industry." })),
  job_title: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's job title." })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "Registrant's last name." }),
  ),
  no_of_employees: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
    }),
  ),
  org: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Organization." })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Phone number." })),
  purchasing_time_frame: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
    }),
  ),
  role_in_purchase_process: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: "Registrant's State/Province." }),
  ),
  zip: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Zip/Postal Code." })),
})
  .annotate({ description: 'Registrant base object.' })
  .annotate({ identifier: 'Registrant' })

export type Registrant = Schema.Schema.Type<typeof RegistrantSchema>

export const RegistrantListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    registrants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Registrant ID.' })),
          }).fields,
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: ' Registrant.' }).fields,
          ...Schema.Struct({
            create_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The time at which the registrant registered.' }),
            ),
            join_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL using which an approved registrant can join the webinar.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
              }),
            ),
          }).fields,
        }),
      ).annotate({ description: 'List of registrant objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of users.' })
  .annotate({ identifier: 'RegistrantList' })

export type RegistrantList = Schema.Schema.Type<typeof RegistrantListSchema>

export const RegistrantStatusSchema = Schema.Struct({
  action: Schema.Literals(['approve', 'cancel', 'deny']).annotate({
    description:
      "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
  }),
  registrants: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of registrants.' }),
  ),
}).annotate({ identifier: 'RegistrantStatus' })

export type RegistrantStatus = Schema.Schema.Type<typeof RegistrantStatusSchema>

export const RoleListSchema = Schema.Struct({
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Role Description' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Role Name' })),
        total_members: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total members in this role',
          }),
        ),
      }),
    ).annotate({ description: 'List of Roles objects' }),
  ),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of all records available across pages',
    }),
  ),
})
  .annotate({ description: 'List of Roles' })
  .annotate({ identifier: 'RoleList' })

export type RoleList = Schema.Schema.Type<typeof RoleListSchema>

export const RoleMembersAddSchema = Schema.Struct({
  members: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'User email address. Must have id or email, if given id, the email is ignored.',
          }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID' })),
      }),
    ).annotate({ description: "List of Role's members" }),
  ),
})
  .annotate({ description: 'Add Role Members' })
  .annotate({ identifier: 'RoleMembersAdd' })

export type RoleMembersAdd = Schema.Schema.Type<typeof RoleMembersAddSchema>

export const RoleMembersListSchema = Schema.Struct({
  members: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        department: Schema.optionalKey(
          Schema.String.annotate({ description: 'Member Department' }),
        ),
        email: Schema.optionalKey(Schema.String.annotate({ description: 'Member Email' })),
        first_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Member First Name' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'Member ID' })),
        last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Member Last Name' })),
        type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Member Type' }),
        ),
      }),
    ).annotate({ description: 'List of a Role Members' }),
  ),
  next_page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    }),
  ),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pages returned for the request made.',
    }),
  ),
  page_number: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The page number of the current results.' }),
  page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({ description: 'The number of records returned within a single API call.' }),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of all the records available across pages.',
    }),
  ),
})
  .annotate({ description: 'List of a Role Members' })
  .annotate({ identifier: 'RoleMembersList' })

export type RoleMembersList = Schema.Schema.Type<typeof RoleMembersListSchema>

export const SessionSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Meeting duration (minutes). Used for scheduled meetings only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      }),
    ),
    alternative_hosts_email_notification: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    }),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    approved_or_denied_countries_or_regions: Schema.optionalKey(
      Schema.Struct({
        approved_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can join this meeting. ',
          }),
        ),
        denied_list: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'List of countries/regions from where participants can not join this meeting. ',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
          }),
        ),
        method: Schema.optionalKey(
          Schema.Literals(['approve', 'deny']).annotate({
            description:
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
          }),
        ),
      }).annotate({
        description:
          'Approve or block users from specific regions/countries from joining this meeting. \n',
      }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_exception: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'Email address of the participant.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the participant.' }),
          ),
        }),
      ).annotate({
        description:
          'The participants added here will receive unique meeting invite links and bypass authentication.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Meeting authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    breakout_room: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
          }),
        ),
        rooms: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the breakout room.' }),
              ),
              participants: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Email addresses of the participants who are to be assigned to the breakout room.',
                }),
              ),
            }),
          ).annotate({ description: 'Create room(s).' }),
        ),
      }).annotate({
        description:
          'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      }),
    ),
    close_registration: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Close registration after event date' }),
    cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in China.',
    }),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    custom_keys: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Custom key associated with the user.' }),
          ),
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Value of the custom key associated with the user.' }),
          ),
        }),
      )
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
    ),
    encryption_type: Schema.optionalKey(
      Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    global_dial_in_numbers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.String.annotate({
              description: 'City of the number, if any. For example, Chicago.',
            }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country code. For example, BR.' }),
          ),
          country_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
          ),
        }),
      ).annotate({ description: 'Global Dial-in Countries/Regions' }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Host meeting in India.',
    }),
    jbh_time: Schema.optionalKey(
      Schema.Literals([0, 5, 10]).annotate({
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      }),
    ),
    join_before_host: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    }),
    language_interpretation: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(Schema.Boolean),
        interpreters: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address of the interpreter.' }),
              ),
              languages: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                }),
              ),
            }),
          ).annotate({ description: 'Information associated with the interpreter.' }),
        ),
      }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join meetings.',
      }),
    ),
    mute_upon_entry: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Mute participants upon entry.' }),
    participant_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send confirmation email to registrants upon successful registration.',
      }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    }),
    waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable waiting room',
    }),
    watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add watermark when viewing a shared screen.',
    }),
  }).annotate({ description: 'Meeting settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
    }),
})
  .annotate({ description: 'Base object for sessions.' })
  .annotate({ identifier: 'Session' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const SessionUpdateSchema = Schema.Struct({
  agenda: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'Meeting description.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Meeting duration (minutes). Used for scheduled meetings only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    ...Schema.Struct({
      allow_multiple_devices: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
        }),
      ),
      alternative_hosts: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
        }),
      ),
      alternative_hosts_email_notification: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description:
          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
      }),
      approval_type: Schema.Literals([0, 1, 2])
        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
        .annotate({
          description:
            'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        }),
      approved_or_denied_countries_or_regions: Schema.optionalKey(
        Schema.Struct({
          approved_list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of countries/regions from where participants can join this meeting. ',
            }),
          ),
          denied_list: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of countries/regions from where participants can not join this meeting. ',
            }),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
            }),
          ),
          method: Schema.optionalKey(
            Schema.Literals(['approve', 'deny']).annotate({
              description:
                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
            }),
          ),
        }).annotate({
          description:
            'Approve or block users from specific regions/countries from joining this meeting. \n',
        }),
      ),
      audio: Schema.Literals(['both', 'telephony', 'voip'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
        .annotate({
          description:
            'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
        }),
      authentication_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
        }),
      ),
      authentication_exception: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'Email address of the participant.' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the participant.' }),
            ),
          }),
        ).annotate({
          description:
            'The participants added here will receive unique meeting invite links and bypass authentication.',
        }),
      ),
      authentication_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
        }),
      ),
      authentication_option: Schema.optionalKey(
        Schema.String.annotate({ description: 'Meeting authentication option id.' }),
      ),
      auto_recording: Schema.Literals(['local', 'cloud', 'none'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
        .annotate({
          description:
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        }),
      breakout_room: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
            }),
          ),
          rooms: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the breakout room.' }),
                ),
                participants: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Email addresses of the participants who are to be assigned to the breakout room.',
                  }),
                ),
              }),
            ).annotate({ description: 'Create room(s).' }),
          ),
        }).annotate({
          description:
            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
        }),
      ),
      close_registration: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Close registration after event date' }),
      cn_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Host meeting in China.',
      }),
      contact_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact email for registration' }),
      ),
      contact_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact name for registration' }),
      ),
      custom_keys: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: 'Custom key associated with the user.' }),
            ),
            value: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({ description: 'Value of the custom key associated with the user.' }),
            ),
          }),
        )
          .check(Schema.isMaxLength(10))
          .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
      ),
      encryption_type: Schema.optionalKey(
        Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
          description:
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
        }),
      ),
      enforce_login: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
        }),
      ),
      enforce_login_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
        }),
      ),
      global_dial_in_countries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
      ),
      global_dial_in_numbers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            city: Schema.optionalKey(
              Schema.String.annotate({
                description: 'City of the number, if any. For example, Chicago.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({ description: 'Country code. For example, BR.' }),
            ),
            country_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Full name of country. For example, Brazil.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Phone number. For example, +1 2332357613.' }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['toll', 'tollfree']).annotate({ description: 'Type of number. ' }),
            ),
          }),
        ).annotate({ description: 'Global Dial-in Countries/Regions' }),
      ),
      host_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when the host joins the meeting.' }),
      ),
      in_meeting: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Host meeting in India.',
      }),
      jbh_time: Schema.optionalKey(
        Schema.Literals([0, 5, 10]).annotate({
          description:
            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
        }),
      ),
      join_before_host: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
      }),
      language_interpretation: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(Schema.Boolean),
          interpreters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ description: 'Email address of the interpreter.' }),
                ),
                languages: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                  }),
                ),
              }),
            ).annotate({ description: 'Information associated with the interpreter.' }),
          ),
        }),
      ),
      meeting_authentication: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true`- Only authenticated users can join meetings.',
        }),
      ),
      mute_upon_entry: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Mute participants upon entry.' }),
      participant_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when participants join the meeting.' }),
      ),
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send confirmation email to registrants upon successful registration.',
        }),
      ),
      registrants_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
        }),
      ),
      registration_type: Schema.Literals([1, 2, 3])
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
        }),
      show_share_button: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
        }),
      ),
      use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
      waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        { description: 'Enable waiting room' },
      ),
      watermark: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Add watermark when viewing a shared screen.',
      }),
    }).annotate({ description: 'Meeting settings.' }).fields,
    ...Schema.Struct({
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send confirmation Email to Registrants' }),
      ),
    }).fields,
  }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
    }),
  ),
  template_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([1, 2, 3, 8])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
    }),
})
  .annotate({ description: 'Base object for sessions.' })
  .annotate({ identifier: 'SessionUpdate' })

export type SessionUpdate = Schema.Schema.Type<typeof SessionUpdateSchema>

export const SessionWebinarSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Webinar duration (minutes). Used for scheduled webinars only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    ),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      }),
    ),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
          }),
        ),
      }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description: 'Determine how participants can join the audio portion of the webinar.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Webinar authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    close_registration: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
    ),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    email_language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    follow_up_absentees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to absentees.' }),
    ),
    follow_up_attendees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to attendees.' }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Default to HD video.',
    }),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join Webinar.',
      }),
    ),
    notify_registrants: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send notification email to registrants when the host updates a webinar.',
      }),
    ),
    on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Make the webinar on-demand',
    }),
    panelists_invitation_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable practice session.' }),
    question_and_answer: Schema.optionalKey(
      Schema.Struct({
        allow_anonymous_questions: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
          }),
        ),
        answer_questions: Schema.optionalKey(
          Schema.Literals(['only', 'all']).annotate({
            description:
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
          }),
        ),
        attendees_can_comment: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
          }),
        ),
        attendees_can_upvote: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
          }),
        ),
      }).annotate({
        description:
          "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(20000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      }),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show social share buttons on the registration page.',
      }),
    ),
    survey_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
    ),
  }).annotate({ description: 'Webinar settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([5, 6, 9])
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
    }),
})
  .annotate({ description: 'Base webinar object for sessions.' })
  .annotate({ identifier: 'SessionWebinar' })

export type SessionWebinar = Schema.Schema.Type<typeof SessionWebinarSchema>

export const SessionWebinarUpdateSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Webinar duration (minutes). Used for scheduled webinar only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    ...Schema.Struct({
      allow_multiple_devices: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
      ),
      alternative_hosts: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alternative host emails or IDs. Multiple values separated by comma.',
        }),
      ),
      approval_type: Schema.Literals([0, 1, 2])
        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
        .annotate({
          description:
            '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        }),
      attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
              description:
                '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
            }),
          ),
        }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
      ),
      audio: Schema.Literals(['both', 'telephony', 'voip'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
        .annotate({
          description: 'Determine how participants can join the audio portion of the webinar.',
        }),
      authentication_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
        }),
      ),
      authentication_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
        }),
      ),
      authentication_option: Schema.optionalKey(
        Schema.String.annotate({ description: 'Webinar authentication option id.' }),
      ),
      auto_recording: Schema.Literals(['local', 'cloud', 'none'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
        .annotate({
          description:
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        }),
      close_registration: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
      ),
      contact_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact email for registration' }),
      ),
      contact_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact name for registration' }),
      ),
      email_language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
        }),
      ),
      enforce_login: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
        }),
      ),
      enforce_login_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
        }),
      ),
      follow_up_absentees_email_notification: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
              description:
                '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
            }),
          ),
        }).annotate({ description: 'Send follow-up email to absentees.' }),
      ),
      follow_up_attendees_email_notification: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
              description:
                '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
            }),
          ),
        }).annotate({ description: 'Send follow-up email to attendees.' }),
      ),
      global_dial_in_countries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
      ),
      hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Default to HD video.',
      }),
      host_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
      ),
      meeting_authentication: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true`- Only authenticated users can join Webinar.',
        }),
      ),
      notify_registrants: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send notification email to registrants when the host updates a webinar.',
        }),
      ),
      on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Make the webinar on-demand',
      }),
      panelists_invitation_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
        }),
      ),
      panelists_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
      ),
      post_webinar_survey: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Zoom will open a survey page in attendees' browsers after leaving the webinar",
        }),
      ),
      practice_session: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Enable practice session.' }),
      question_and_answer: Schema.optionalKey(
        Schema.Struct({
          allow_anonymous_questions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            }),
          ),
          answer_questions: Schema.optionalKey(
            Schema.Literals(['only', 'all']).annotate({
              description:
                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
            }),
          ),
          attendees_can_comment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            }),
          ),
          attendees_can_upvote: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            }),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
            }),
          ),
        }).annotate({
          description:
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
        }),
      ),
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
      ),
      registrants_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
        }),
      ),
      registrants_restrict_number: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(20000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description:
            'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        }),
      registration_type: Schema.Literals([1, 2, 3])
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        }),
      show_share_button: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show social share buttons on the registration page.',
        }),
      ),
      survey_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
      ),
    }).annotate({ description: 'Webinar settings.' }).fields,
    ...Schema.Struct({
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send confirmation email to registrants.' }),
      ),
    }).fields,
  }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([5, 6, 9])
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
    }),
})
  .annotate({ description: 'Base webinar object for sessions.' })
  .annotate({ identifier: 'SessionWebinarUpdate' })

export type SessionWebinarUpdate = Schema.Schema.Type<typeof SessionWebinarUpdateSchema>

export const SettingsUpdateTelephonySchema = Schema.Struct({
  audio_conference_info: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Third party audio conference info.' }),
  show_international_numbers_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show the international numbers link on the invitation email.',
    }),
  ),
  telephony_regions: Schema.optionalKey(
    Schema.Struct({
      selection_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
        }),
      ),
    }).annotate({
      description:
        'Indicates where most of the participants call into or call from duriing a meeting.',
    }),
  ),
  third_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Third party audio conference.' }),
  ),
}).annotate({ identifier: 'SettingsUpdateTelephony' })

export type SettingsUpdateTelephony = Schema.Schema.Type<typeof SettingsUpdateTelephonySchema>

export const TSPSchema = Schema.Struct({
  conference_code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).annotate({ description: 'Conference code: numeric value, length is less than 16.' }),
  dial_in_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 6, {
              expected: 'a string of at most 6 characters',
            }),
          ).annotate({ description: 'Country code.' }),
        ),
        country_label: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ).annotate({ description: 'Country Label, if passed, will display in place of code.' }),
        ),
        number: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16, {
              expected: 'a string of at most 16 characters',
            }),
          ).annotate({ description: 'Dial-in number: length is less than 16.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['toll', 'tollfree', 'media_link']).annotate({
            description:
              'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
          }),
        ),
      }),
    ).annotate({ description: 'List of dial in numbers.' }),
  ),
  leader_pin: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).annotate({ description: 'Leader PIN: numeric value, length is less than 16.' }),
  tsp_bridge: Schema.optionalKey(
    Schema.Literals(['US_TSP_TB', 'EU_TSP_TB']).annotate({ description: 'Telephony bridge' }),
  ),
})
  .annotate({ description: 'List of TSP accounts.' })
  .annotate({ identifier: 'TSP' })

export type TSP = Schema.Schema.Type<typeof TSPSchema>

export const TrackingFieldSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
  ),
  recommended_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
  ),
  required: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Tracking Field Required' })),
  visible: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Tracking Field Visible' })),
})
  .annotate({ description: 'Tracking Field' })
  .annotate({ identifier: 'TrackingField' })

export type TrackingField = Schema.Schema.Type<typeof TrackingFieldSchema>

export const TrackingFieldListSchema = Schema.Struct({
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of all records available across pages',
    }),
  ),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of Tracking Field' })),
        }).fields,
        ...Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({ description: 'Label/ Name for the tracking field.' }),
          ),
          recommended_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Array of recommended values' }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Required' }),
          ),
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Tracking Field Visible' }),
          ),
        }).annotate({ description: 'Tracking Field' }).fields,
      }),
    ).annotate({ description: 'Array of Tracking Fields' }),
  ),
})
  .annotate({ description: 'Tracking Field List' })
  .annotate({ identifier: 'TrackingFieldList' })

export type TrackingFieldList = Schema.Schema.Type<typeof TrackingFieldListSchema>

export const UserSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'User create time.' }),
  ),
  dept: Schema.optionalKey(Schema.String.annotate({ description: 'Department.' })),
  email: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('john.doe@email.com')),
  ).annotate({ description: "User's email address." }),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "User's first name." }),
  ),
  last_client_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'User last login client version.' }),
  ),
  last_login_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'User last login time.' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "User's last name." }),
  ),
  pmi: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Personal meeting ID.' }),
  ),
  role_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time zone of the user.' }),
  ),
  type: Schema.Literals([1, 2, 3, 99]).annotate({
    description:
      "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
  }),
  use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Use Personal Meeting ID for instant meetings.',
  }),
})
  .annotate({ description: 'The user object represents a specific user on Zoom.' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserAssistantsListSchema = Schema.Struct({
  assistants: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({ description: "Assistant's email address." }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: "Assistant's user ID." })),
      }),
    ).annotate({ description: "List of User's assistants." }),
  ),
})
  .annotate({ description: "List of user's assistants." })
  .annotate({ identifier: 'UserAssistantsList' })

export type UserAssistantsList = Schema.Schema.Type<typeof UserAssistantsListSchema>

export const UserListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    users: Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
        }).fields,
        ...Schema.Struct({
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'User create time.' }),
          ),
          dept: Schema.optionalKey(Schema.String.annotate({ description: 'Department.' })),
          email: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('john.doe@email.com')),
          ).annotate({ description: "User's email address." }),
          first_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "User's first name." }),
          ),
          last_client_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'User last login client version.' }),
          ),
          last_login_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'User last login time.' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "User's last name." }),
          ),
          pmi: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Personal meeting ID.' }),
          ),
          role_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone of the user.' }),
          ),
          type: Schema.Literals([1, 2, 3, 99]).annotate({
            description:
              "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
          }),
          use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Use Personal Meeting ID for instant meetings.',
          }),
        }).annotate({ description: 'The user object represents a specific user on Zoom.' }).fields,
        ...Schema.Struct({
          group_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          im_group_ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }).fields,
      }),
    ).annotate({ description: 'List of user objects.' }),
  }).fields,
})
  .annotate({ description: 'List of users.' })
  .annotate({ identifier: 'UserList' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const UserPermissionsSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of user permissions.' }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserPermissions' })

export type UserPermissions = Schema.Schema.Type<typeof UserPermissionsSchema>

export const UserSchedulersListSchema = Schema.Struct({
  schedulers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({ description: 'Email address of the scheduler.' }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique Identifier (User ID) of the Scheduler.' }),
        ),
        pmi: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'PMI of the meeting host in long (int64) format.' }),
        ),
      }),
    ).annotate({ description: 'List of users for whom the current user can schedule meetings.' }),
  ),
})
  .annotate({ description: "List of user's schedulers." })
  .annotate({ identifier: 'UserSchedulersList' })

export type UserSchedulersList = Schema.Schema.Type<typeof UserSchedulersListSchema>

export const UserSettingsSchema = Schema.Struct({
  email_notification: Schema.Struct({
    alternative_host_reminder: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'When an alternative host is set or removed from a meeting.' }),
    cancel_meeting_reminder: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'When a meeting is cancelled.' }),
    jbh_reminder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'When attendees join meeting before host.',
    }),
    schedule_for_reminder: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
    }),
  }).annotate({ description: '' }),
  feature: Schema.optionalKey(
    Schema.Struct({
      cn_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Host meeting in China.' }),
      ),
      in_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Host meeting in India.' }),
      ),
      large_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Large meeting feature.' }),
      ),
      large_meeting_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
        }),
      ),
      meeting_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'User’s meeting capacity.' }),
      ),
      webinar: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Webinar feature.' })),
      webinar_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
        }),
      ),
      zoom_phone: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Zoom phone feature.' }),
      ),
    }).annotate({ description: '' }),
  ),
  in_meeting: Schema.Struct({
    allow_live_streaming: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
    ),
    annotation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Allow participants to use annotation tools.',
    }),
    attendee_on_hold: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    }),
    auto_saving_chat: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Auto save all in-meeting chats.' }),
    breakout_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Allow host to split meeting participants into separate breakout rooms.',
    }),
    chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable chat during meeting for all participants.',
    }),
    closed_caption: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Enable closed captions.' },
    ),
    co_host: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Allow the host to add co-hosts.',
    }),
    custom_data_center_regions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow custom live streaming.' }),
    ),
    custom_service_instructions: Schema.optionalKey(
      Schema.String.annotate({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: Schema.optionalKey(
      Schema.Union([
        Schema.Literal('HK'),
        Schema.Literal('AU'),
        Schema.Literal('IN'),
        Schema.Literal('TY'),
        Schema.Literal('CN'),
        Schema.Literal('US'),
        Schema.Literal('CA'),
        Schema.Literal('DE'),
        Schema.Literal('NL'),
        Schema.Literal('LA'),
      ]).annotate({
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
      }),
    ),
    e2e_encryption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: Schema.Literals(['host', 'all', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
      .annotate({
        description:
          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
      }),
    far_end_camera_control: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Allow another user to take control of the camera.' }),
    feedback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable option to send feedback to Zoom at the end of the meeting.',
    }),
    file_transfer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
      }),
    ),
    group_hd: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable group HD video.',
    }),
    non_verbal_feedback: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable non-verbal feedback through screens.' }),
    polling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add polls to the meeting controls.',
    }),
    private_chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable 1:1 private chat between participants during meetings.',
    }),
    record_play_voice: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
    ),
    remote_control: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Enable remote control during screensharing.' },
    ),
    remote_support: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Allow host to provide 1:1 remote support to a participant.' },
    ),
    request_permission_to_unmute: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
      }),
    ),
    screen_sharing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow host and participants to share their screen or content during meetings\n',
      }),
    ),
    share_dual_camera: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Share dual camera (deprecated).' }),
    show_meeting_control_toolbar: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Always show meeting controls during a meeting.' }),
    ),
    virtual_background: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable virtual background.' }),
    virtual_background_settings: Schema.optionalKey(
      Schema.Struct({
        allow_upload_custom: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow user to upload custom backgrounds.' }),
        ),
        allow_videos: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
        ),
        files: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique identifier of the file.' }),
              ),
              is_default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether or not this file is the default virtual background file.',
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
              size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
            }),
          ),
        ),
      }).annotate({ description: 'Settings to manage virtual background.' }),
    ),
    waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable Waiting room - if enabled, attendees can only join after host approves.',
    }),
    who_can_share_screen: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    workplace_by_facebook: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow livestreaming by host through Workplace by Facebook.',
      }),
    ),
  }).annotate({ description: '' }),
  profile: Schema.optionalKey(
    Schema.Struct({
      recording_storage_location: Schema.optionalKey(
        Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Abbreviated country code.' }),
          ),
        }),
      ),
    }),
  ),
  recording: Schema.Struct({
    ask_host_to_confirm_disclaimer: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Ask host to confirm the disclaimer.' }),
    ),
    ask_participants_to_consent_disclaimer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
      }),
    ),
    auto_delete_cmr: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Auto delete cloud recordings.' }),
    auto_delete_cmr_days: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(60),
      ).annotate({ description: 'A specified number of days of auto delete cloud recordings.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('local')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
      }),
    cloud_recording: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Cloud recording.' }),
    host_pause_stop_recording: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Host can pause/stop the auto recording in the cloud.' }),
    ip_address_access_control: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
          }),
        ),
        ip_addresses_or_ranges: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
          }),
        ),
      }).annotate({
        description:
          'Setting to allow cloud recording access only from specific IP address ranges.\n',
      }),
    ),
    local_recording: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Local recording.' }),
    ),
    record_audio_file: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Record an audio only file.' }),
    record_gallery_view: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Record the gallery view.' }),
    record_speaker_view: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Record the active speaker view.' }),
    recording_audio_transcript: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Audio transcript.' }),
    ),
    recording_disclaimer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show a disclaimer to participants before a recording starts\n',
      }),
    ),
    recording_password_requirement: Schema.optionalKey(
      Schema.Struct({
        have_letter: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
          }),
        ),
        have_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
          }),
        ),
        have_special_character: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
          }),
        ),
        length: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
            description: 'Minimum required length for the passcode.',
          }),
        ),
        only_allow_numeric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates whether or not passcode must contain only numeric characters.',
          }),
        ),
      }).annotate({
        description:
          'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
      }),
    ),
    save_chat_text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Save chat text from the meeting.' },
    ),
    show_timestamp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Show timestamp on video.' },
    ),
  }).annotate({ description: '' }),
  schedule_meeting: Schema.Struct({
    audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('voip')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
      }),
    default_password_for_scheduled_meetings: Schema.optionalKey(
      Schema.String.annotate({ description: 'Passcode for already scheduled meetings\n' }),
    ),
    embed_password_in_join_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
      }),
    ),
    force_pmi_jbh_password: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a passcode for personal meetings if attendees can join before host.',
      }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start meetings with host video on.' }),
    ),
    join_before_host: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Join the meeting before host arrives.' }),
    ),
    meeting_password_requirement: Schema.optionalKey(
      Schema.Struct({
        consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
        have_letter: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
          }),
        ),
        have_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
          }),
        ),
        have_special_character: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
          }),
        ),
        have_upper_and_lower_characters: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must include both uppercase and lowercase characters.',
          }),
        ),
        length: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The minimum length that the meeting/webinar passcode needs to have.',
          }),
        ),
        only_allow_numeric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must only contain numbers and no other characters.',
          }),
        ),
        weak_enhance_detection: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, users will be informed if the provided passcode is weak.',
          }),
        ),
      }).annotate({
        description:
          'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
      }),
    ),
    participants_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start meetings with participants video on.' }),
    ),
    personal_meeting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    pmi_password: Schema.optionalKey(Schema.String.annotate({ description: 'PMI passcode\n' })),
    pstn_password_protected: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Generate and require passcode for participants joining by phone.',
      }),
    ),
    require_password_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: Schema.optionalKey(
      Schema.Literals(['jbh_only', 'all', 'none']).annotate({
        description:
          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a passcode for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    use_pmi_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
      }),
    ),
  }).annotate({ description: '' }),
  telephony: Schema.Struct({
    audio_conference_info: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('')))
      .annotate({ description: 'Third party audio conference info.' }),
    show_international_numbers_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show the international numbers link on the invitation email.',
      }),
    ),
    telephony_regions: Schema.optionalKey(
      Schema.Struct({
        allowed_values: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Telephony region options provided by Zoom to select from.',
          }),
        ),
        selection_values: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
          }),
        ),
      }).annotate({
        description:
          'Indicates where most of the participants call into or call from duriing a meeting.',
      }),
    ),
    third_party_audio: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Third party audio conference.' }),
    ),
  }),
  tsp: Schema.optionalKey(
    Schema.Struct({
      call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
      call_out_countries: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Call Out Countries/Regions' }),
      ),
      show_international_numbers_link: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show international numbers link on the invitation email',
        }),
      ),
    }).annotate({ description: 'Account Settings: TSP.' }),
  ),
}).annotate({ identifier: 'UserSettings' })

export type UserSettings = Schema.Schema.Type<typeof UserSettingsSchema>

export const UserSettingsEmailNotificationSchema = Schema.Struct({
  alternative_host_reminder: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'When an alternative host is set or removed from a meeting.' }),
  cancel_meeting_reminder: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'When a meeting is cancelled.' }),
  jbh_reminder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'When attendees join meeting before host.',
  }),
  schedule_for_reminder: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
  }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserSettingsEmailNotification' })

export type UserSettingsEmailNotification = Schema.Schema.Type<
  typeof UserSettingsEmailNotificationSchema
>

export const UserSettingsFeatureSchema = Schema.Struct({
  cn_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Host meeting in China.' }),
  ),
  in_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Host meeting in India.' }),
  ),
  large_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Large meeting feature.' }),
  ),
  large_meeting_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
    }),
  ),
  meeting_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'User’s meeting capacity.' }),
  ),
  webinar: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Webinar feature.' })),
  webinar_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
    }),
  ),
  zoom_phone: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Zoom phone feature.' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserSettingsFeature' })

export type UserSettingsFeature = Schema.Schema.Type<typeof UserSettingsFeatureSchema>

export const UserSettingsFeatureUpdateSchema = Schema.Struct({
  large_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
    }),
  ),
  large_meeting_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
    }),
  ),
  meeting_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
    }),
  ),
  webinar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable Webinar feature for the user.' }),
  ),
  webinar_capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
    }),
  ),
  zoom_phone: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Zoom phone feature.' })),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserSettingsFeatureUpdate' })

export type UserSettingsFeatureUpdate = Schema.Schema.Type<typeof UserSettingsFeatureUpdateSchema>

export const UserSettingsInMeetingSchema = Schema.Struct({
  allow_live_streaming: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
  ),
  annotation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow participants to use annotation tools.',
  }),
  attendee_on_hold: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    },
  ),
  auto_saving_chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Auto save all in-meeting chats.' },
  ),
  breakout_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow host to split meeting participants into separate breakout rooms.',
  }),
  chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable chat during meeting for all participants.',
  }),
  closed_caption: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable closed captions.',
  }),
  co_host: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow the host to add co-hosts.',
  }),
  custom_data_center_regions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
    }),
  ),
  custom_live_streaming_service: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow custom live streaming.' }),
  ),
  custom_service_instructions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom service instructions.' }),
  ),
  data_center_regions: Schema.optionalKey(
    Schema.Union([
      Schema.Literal('HK'),
      Schema.Literal('AU'),
      Schema.Literal('IN'),
      Schema.Literal('TY'),
      Schema.Literal('CN'),
      Schema.Literal('US'),
      Schema.Literal('CA'),
      Schema.Literal('DE'),
      Schema.Literal('NL'),
      Schema.Literal('LA'),
    ]).annotate({
      description:
        'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
    }),
  ),
  e2e_encryption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
    }),
  ),
  entry_exit_chime: Schema.Literals(['host', 'all', 'none'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
    .annotate({
      description:
        'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
    }),
  far_end_camera_control: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Allow another user to take control of the camera.' }),
  feedback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable option to send feedback to Zoom at the end of the meeting.',
  }),
  file_transfer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
    }),
  ),
  group_hd: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable group HD video.',
  }),
  non_verbal_feedback: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Enable non-verbal feedback through screens.' }),
  polling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Add polls to the meeting controls.',
  }),
  private_chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable 1:1 private chat between participants during meetings.',
  }),
  record_play_voice: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
  ),
  remote_control: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable remote control during screensharing.',
  }),
  remote_support: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow host to provide 1:1 remote support to a participant.',
  }),
  request_permission_to_unmute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
    }),
  ),
  screen_sharing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow host and participants to share their screen or content during meetings\n',
    }),
  ),
  share_dual_camera: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Share dual camera (deprecated).' }),
  show_meeting_control_toolbar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Always show meeting controls during a meeting.' }),
  ),
  virtual_background: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Enable virtual background.' }),
  virtual_background_settings: Schema.optionalKey(
    Schema.Struct({
      allow_upload_custom: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Allow user to upload custom backgrounds.' }),
      ),
      allow_videos: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
      ),
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
      ),
      files: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique identifier of the file.' }),
            ),
            is_default: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether or not this file is the default virtual background file.',
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
            size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
            type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
          }),
        ),
      ),
    }).annotate({ description: 'Settings to manage virtual background.' }),
  ),
  waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Enable Waiting room - if enabled, attendees can only join after host approves.',
  }),
  who_can_share_screen: Schema.optionalKey(
    Schema.Literals(['host', 'all']).annotate({
      description:
        'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    }),
  ),
  who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
    Schema.Literals(['host', 'all']).annotate({
      description:
        'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    }),
  ),
  workplace_by_facebook: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow livestreaming by host through Workplace by Facebook.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserSettingsInMeeting' })

export type UserSettingsInMeeting = Schema.Schema.Type<typeof UserSettingsInMeetingSchema>

export const UserSettingsRecordingSchema = Schema.Struct({
  ask_host_to_confirm_disclaimer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Ask host to confirm the disclaimer.' }),
  ),
  ask_participants_to_consent_disclaimer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
    }),
  ),
  auto_delete_cmr: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Auto delete cloud recordings.',
  }),
  auto_delete_cmr_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(60),
    ).annotate({ description: 'A specified number of days of auto delete cloud recordings.' }),
  ),
  auto_recording: Schema.Literals(['local', 'cloud', 'none'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('local')))
    .annotate({
      description:
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
    }),
  cloud_recording: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Cloud recording.',
  }),
  host_pause_stop_recording: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Host can pause/stop the auto recording in the cloud.' }),
  ip_address_access_control: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
        }),
      ),
      ip_addresses_or_ranges: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
        }),
      ),
    }).annotate({
      description:
        'Setting to allow cloud recording access only from specific IP address ranges.\n',
    }),
  ),
  local_recording: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Local recording.' })),
  record_audio_file: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Record an audio only file.' }),
  record_gallery_view: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Record the gallery view.' }),
  record_speaker_view: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Record the active speaker view.' }),
  recording_audio_transcript: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Audio transcript.' }),
  ),
  recording_disclaimer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show a disclaimer to participants before a recording starts\n',
    }),
  ),
  recording_password_requirement: Schema.optionalKey(
    Schema.Struct({
      have_letter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
        }),
      ),
      have_number: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
        }),
      ),
      have_special_character: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
        }),
      ),
      length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
          description: 'Minimum required length for the passcode.',
        }),
      ),
      only_allow_numeric: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether or not passcode must contain only numeric characters.',
        }),
      ),
    }).annotate({
      description:
        'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
    }),
  ),
  save_chat_text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Save chat text from the meeting.',
  }),
  show_timestamp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Show timestamp on video.',
  }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserSettingsRecording' })

export type UserSettingsRecording = Schema.Schema.Type<typeof UserSettingsRecordingSchema>

export const UserSettingsScheduleMeetingSchema = Schema.Struct({
  audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('voip')))
    .annotate({
      description:
        'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
    }),
  default_password_for_scheduled_meetings: Schema.optionalKey(
    Schema.String.annotate({ description: 'Passcode for already scheduled meetings\n' }),
  ),
  embed_password_in_join_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
    }),
  ),
  force_pmi_jbh_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a passcode for personal meetings if attendees can join before host.',
    }),
  ),
  host_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start meetings with host video on.' }),
  ),
  join_before_host: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Join the meeting before host arrives.' }),
  ),
  meeting_password_requirement: Schema.optionalKey(
    Schema.Struct({
      consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
      have_letter: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
        }),
      ),
      have_number: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
        }),
      ),
      have_special_character: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
        }),
      ),
      have_upper_and_lower_characters: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the passcode must include both uppercase and lowercase characters.',
        }),
      ),
      length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The minimum length that the meeting/webinar passcode needs to have.',
        }),
      ),
      only_allow_numeric: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, the passcode must only contain numbers and no other characters.',
        }),
      ),
      weak_enhance_detection: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to `true`, users will be informed if the provided passcode is weak.',
        }),
      ),
    }).annotate({
      description:
        'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
    }),
  ),
  participants_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start meetings with participants video on.' }),
  ),
  personal_meeting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
    }),
  ),
  pmi_password: Schema.optionalKey(Schema.String.annotate({ description: 'PMI passcode\n' })),
  pstn_password_protected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Generate and require passcode for participants joining by phone.',
    }),
  ),
  require_password_for_instant_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    }),
  ),
  require_password_for_pmi_meetings: Schema.optionalKey(
    Schema.Literals(['jbh_only', 'all', 'none']).annotate({
      description:
        'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    }),
  ),
  require_password_for_scheduled_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a passcode for meetings which have already been scheduled\n',
    }),
  ),
  require_password_for_scheduling_new_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    }),
  ),
  use_pmi_for_instant_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
    }),
  ),
  use_pmi_for_scheduled_meetings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UserSettingsScheduleMeeting' })

export type UserSettingsScheduleMeeting = Schema.Schema.Type<
  typeof UserSettingsScheduleMeetingSchema
>

export const UserSettingsTSPSchema = Schema.Struct({
  call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
  call_out_countries: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'Call Out Countries/Regions' }),
  ),
  show_international_numbers_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show international numbers link on the invitation email',
    }),
  ),
})
  .annotate({ description: 'Account Settings: TSP.' })
  .annotate({ identifier: 'UserSettingsTSP' })

export type UserSettingsTSP = Schema.Schema.Type<typeof UserSettingsTSPSchema>

export const UserSettingsTelephonySchema = Schema.Struct({
  audio_conference_info: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('')))
    .annotate({ description: 'Third party audio conference info.' }),
  show_international_numbers_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show the international numbers link on the invitation email.',
    }),
  ),
  telephony_regions: Schema.optionalKey(
    Schema.Struct({
      allowed_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Telephony region options provided by Zoom to select from.',
        }),
      ),
      selection_values: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
        }),
      ),
    }).annotate({
      description:
        'Indicates where most of the participants call into or call from duriing a meeting.',
    }),
  ),
  third_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Third party audio conference.' }),
  ),
}).annotate({ identifier: 'UserSettingsTelephony' })

export type UserSettingsTelephony = Schema.Schema.Type<typeof UserSettingsTelephonySchema>

export const UserSettingsUpdateSchema = Schema.Struct({
  email_notification: Schema.Struct({
    alternative_host_reminder: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'When an alternative host is set or removed from a meeting.' }),
    cancel_meeting_reminder: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'When a meeting is cancelled.' }),
    jbh_reminder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'When attendees join meeting before host.',
    }),
    schedule_for_reminder: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
    }),
  }).annotate({ description: '' }),
  feature: Schema.optionalKey(
    Schema.Struct({
      large_meeting: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
        }),
      ),
      large_meeting_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
        }),
      ),
      meeting_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
        }),
      ),
      webinar: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Enable Webinar feature for the user.' }),
      ),
      webinar_capacity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
        }),
      ),
      zoom_phone: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Zoom phone feature.' }),
      ),
    }).annotate({ description: '' }),
  ),
  in_meeting: Schema.Struct({
    allow_live_streaming: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow live streaming.' }),
    ),
    annotation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Allow participants to use annotation tools.',
    }),
    attendee_on_hold: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    }),
    auto_saving_chat: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Auto save all in-meeting chats.' }),
    breakout_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Allow host to split meeting participants into separate breakout rooms.',
    }),
    chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable chat during meeting for all participants.',
    }),
    closed_caption: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Enable closed captions.' },
    ),
    co_host: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Allow the host to add co-hosts.',
    }),
    custom_data_center_regions: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow custom live streaming.' }),
    ),
    custom_service_instructions: Schema.optionalKey(
      Schema.String.annotate({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: Schema.optionalKey(
      Schema.Union([
        Schema.Literal('HK'),
        Schema.Literal('AU'),
        Schema.Literal('IN'),
        Schema.Literal('TY'),
        Schema.Literal('CN'),
        Schema.Literal('US'),
        Schema.Literal('CA'),
        Schema.Literal('DE'),
        Schema.Literal('NL'),
        Schema.Literal('LA'),
      ]).annotate({
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
      }),
    ),
    e2e_encryption: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: Schema.Literals(['host', 'all', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
      .annotate({
        description:
          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
      }),
    far_end_camera_control: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Allow another user to take control of the camera.' }),
    feedback: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable option to send feedback to Zoom at the end of the meeting.',
    }),
    file_transfer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
      }),
    ),
    group_hd: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable group HD video.',
    }),
    non_verbal_feedback: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable non-verbal feedback through screens.' }),
    polling: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Add polls to the meeting controls.',
    }),
    private_chat: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable 1:1 private chat between participants during meetings.',
    }),
    record_play_voice: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Record and play their own voice.' }),
    ),
    remote_control: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Enable remote control during screensharing.' },
    ),
    remote_support: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Allow host to provide 1:1 remote support to a participant.' },
    ),
    request_permission_to_unmute: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
      }),
    ),
    screen_sharing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Allow host and participants to share their screen or content during meetings\n',
      }),
    ),
    share_dual_camera: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Share dual camera (deprecated).' }),
    show_meeting_control_toolbar: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Always show meeting controls during a meeting.' }),
    ),
    virtual_background: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable virtual background.' }),
    virtual_background_settings: Schema.optionalKey(
      Schema.Struct({
        allow_upload_custom: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow user to upload custom backgrounds.' }),
        ),
        allow_videos: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Allow use of videos for virtual backgrounds.' }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Enable virtual background.' }),
        ),
        files: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique identifier of the file.' }),
              ),
              is_default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether or not this file is the default virtual background file.',
                }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'File name.' })),
              size: Schema.optionalKey(Schema.String.annotate({ description: 'File size.' })),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'File type.' })),
            }),
          ),
        ),
      }).annotate({ description: 'Settings to manage virtual background.' }),
    ),
    waiting_room: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable Waiting room - if enabled, attendees can only join after host approves.',
    }),
    who_can_share_screen: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: Schema.optionalKey(
      Schema.Literals(['host', 'all']).annotate({
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    workplace_by_facebook: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Allow livestreaming by host through Workplace by Facebook.',
      }),
    ),
  }).annotate({ description: '' }),
  profile: Schema.optionalKey(
    Schema.Struct({
      recording_storage_location: Schema.optionalKey(
        Schema.Struct({
          allowed_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Abbreviated country code.' }),
          ),
        }),
      ),
    }),
  ),
  recording: Schema.Struct({
    ask_host_to_confirm_disclaimer: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Ask host to confirm the disclaimer.' }),
    ),
    ask_participants_to_consent_disclaimer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
      }),
    ),
    auto_delete_cmr: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Auto delete cloud recordings.' }),
    auto_delete_cmr_days: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(60),
      ).annotate({ description: 'A specified number of days of auto delete cloud recordings.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('local')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
      }),
    cloud_recording: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Cloud recording.' }),
    host_pause_stop_recording: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Host can pause/stop the auto recording in the cloud.' }),
    ip_address_access_control: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
          }),
        ),
        ip_addresses_or_ranges: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
          }),
        ),
      }).annotate({
        description:
          'Setting to allow cloud recording access only from specific IP address ranges.\n',
      }),
    ),
    local_recording: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Local recording.' }),
    ),
    record_audio_file: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Record an audio only file.' }),
    record_gallery_view: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Record the gallery view.' }),
    record_speaker_view: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Record the active speaker view.' }),
    recording_audio_transcript: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Audio transcript.' }),
    ),
    recording_disclaimer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show a disclaimer to participants before a recording starts\n',
      }),
    ),
    recording_password_requirement: Schema.optionalKey(
      Schema.Struct({
        have_letter: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
          }),
        ),
        have_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
          }),
        ),
        have_special_character: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
          }),
        ),
        length: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10)).annotate({
            description: 'Minimum required length for the passcode.',
          }),
        ),
        only_allow_numeric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates whether or not passcode must contain only numeric characters.',
          }),
        ),
      }).annotate({
        description:
          'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
      }),
    ),
    save_chat_text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Save chat text from the meeting.' },
    ),
    show_timestamp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Show timestamp on video.' },
    ),
  }).annotate({ description: '' }),
  schedule_meeting: Schema.Struct({
    audio_type: Schema.Literals(['both', 'telephony', 'voip', 'thirdParty'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('voip')))
      .annotate({
        description:
          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
      }),
    default_password_for_scheduled_meetings: Schema.optionalKey(
      Schema.String.annotate({ description: 'Passcode for already scheduled meetings\n' }),
    ),
    embed_password_in_join_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
      }),
    ),
    force_pmi_jbh_password: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a passcode for personal meetings if attendees can join before host.',
      }),
    ),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start meetings with host video on.' }),
    ),
    join_before_host: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Join the meeting before host arrives.' }),
    ),
    meeting_password_requirement: Schema.optionalKey(
      Schema.Struct({
        consecutive_characters_length: Schema.optionalKey(Schema.Literals([0, 4, 5, 6, 7, 8])),
        have_letter: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
          }),
        ),
        have_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
          }),
        ),
        have_special_character: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
          }),
        ),
        have_upper_and_lower_characters: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must include both uppercase and lowercase characters.',
          }),
        ),
        length: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The minimum length that the meeting/webinar passcode needs to have.',
          }),
        ),
        only_allow_numeric: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, the passcode must only contain numbers and no other characters.',
          }),
        ),
        weak_enhance_detection: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If set to `true`, users will be informed if the provided passcode is weak.',
          }),
        ),
      }).annotate({
        description:
          'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
      }),
    ),
    participants_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start meetings with participants video on.' }),
    ),
    personal_meeting: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    pmi_password: Schema.optionalKey(Schema.String.annotate({ description: 'PMI passcode\n' })),
    pstn_password_protected: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Generate and require passcode for participants joining by phone.',
      }),
    ),
    require_password_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: Schema.optionalKey(
      Schema.Literals(['jbh_only', 'all', 'none']).annotate({
        description:
          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Require a passcode for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    use_pmi_for_instant_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
      }),
    ),
  }).annotate({ description: '' }),
  telephony: Schema.Struct({
    audio_conference_info: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('')))
      .annotate({ description: 'Third party audio conference info.' }),
    show_international_numbers_link: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show the international numbers link on the invitation email.',
      }),
    ),
    telephony_regions: Schema.optionalKey(
      Schema.Struct({
        selection_values: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
          }),
        ),
      }).annotate({
        description:
          'Indicates where most of the participants call into or call from duriing a meeting.',
      }),
    ),
    third_party_audio: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Third party audio conference.' }),
    ),
  }),
  tsp: Schema.optionalKey(
    Schema.Struct({
      call_out: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Call Out' })),
      call_out_countries: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Call Out Countries/Regions' }),
      ),
      show_international_numbers_link: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show international numbers link on the invitation email',
        }),
      ),
    }).annotate({ description: 'Account Settings: TSP.' }),
  ),
}).annotate({ identifier: 'UserSettingsUpdate' })

export type UserSettingsUpdate = Schema.Schema.Type<typeof UserSettingsUpdateSchema>

export const UserUpdateSchema = Schema.Struct({
  cms_user_id: Schema.optionalKey(Schema.String.annotate({ description: 'Kaltura user ID.' })),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: "User's company." }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'Identifier for the custom attribute.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the custom attribute.' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'Value of the custom attribute.' }),
      ),
    }).annotate({ description: 'Custom attribute(s) of the user.' }),
  ),
  dept: Schema.optionalKey(
    Schema.String.annotate({ description: 'Department for user profile: use for report.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: "User's first name. Cannot contain more than 5 Chinese characters.",
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
    }),
  ),
  host_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'Host key. It should be a 6-10 digit number.' }),
  ),
  job_title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: "User's job title." }),
  ),
  language: Schema.optionalKey(Schema.String.annotate({ description: 'language' })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "User's last name. Cannot contain more than 5 Chinese characters." }),
  ),
  location: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: "User's location." }),
  ),
  manager: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The manager for the user.' }),
  ),
  phone_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
    }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
    }),
  ),
  phone_numbers: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
        }),
      ),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
        }),
      ),
      number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Phone number of the user.' }),
      ),
    }),
  ),
  pmi: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Personal meeting ID: length must be 10.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 99]).annotate({
      description:
        'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
    }),
  ),
  use_pmi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Use Personal Meeting ID for instant meetings.',
  }),
  vanity_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Personal meeting room name.' }),
  ),
})
  .annotate({ description: 'The user update object represents a user on Zoom.' })
  .annotate({ identifier: 'UserUpdate' })

export type UserUpdate = Schema.Schema.Type<typeof UserUpdateSchema>

export const WebinarSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Webinar duration (minutes). Used for scheduled webinars only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    ),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      }),
    ),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
          }),
        ),
      }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description: 'Determine how participants can join the audio portion of the webinar.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Webinar authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    close_registration: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
    ),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    email_language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    follow_up_absentees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to absentees.' }),
    ),
    follow_up_attendees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to attendees.' }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Default to HD video.',
    }),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join Webinar.',
      }),
    ),
    notify_registrants: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send notification email to registrants when the host updates a webinar.',
      }),
    ),
    on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Make the webinar on-demand',
    }),
    panelists_invitation_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable practice session.' }),
    question_and_answer: Schema.optionalKey(
      Schema.Struct({
        allow_anonymous_questions: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
          }),
        ),
        answer_questions: Schema.optionalKey(
          Schema.Literals(['only', 'all']).annotate({
            description:
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
          }),
        ),
        attendees_can_comment: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
          }),
        ),
        attendees_can_upvote: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
          }),
        ),
      }).annotate({
        description:
          "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(20000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      }),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show social share buttons on the registration page.',
      }),
    ),
    survey_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
    ),
  }).annotate({ description: 'Webinar settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([5, 6, 9])
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
    }),
})
  .annotate({ description: 'Base webinar object for sessions.' })
  .annotate({ description: 'Webinar object.' })
  .annotate({ identifier: 'Webinar' })

export type Webinar = Schema.Schema.Type<typeof WebinarSchema>

export const WebinarInfoSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar agenda.' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Create time.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Webinar duration.' }),
  ),
  join_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
    }),
  ),
  occurrences: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        duration: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Duration.' }),
        ),
        occurrence_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
          }),
        ),
        start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Start time.' }),
        ),
        status: Schema.optionalKey(Schema.String.annotate({ description: 'Occurrence status.' })),
      }).annotate({
        description: 'Occurence object. This object is only returned for Recurring Webinars.',
      }),
    ).annotate({ description: 'Array of occurrence objects.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    ),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      }),
    ),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
          }),
        ),
      }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description: 'Determine how participants can join the audio portion of the webinar.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({ description: 'Webinar authentication option id.' }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    close_registration: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
    ),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    email_language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    follow_up_absentees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to absentees.' }),
    ),
    follow_up_attendees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to attendees.' }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Default to HD video.',
    }),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true`- Only authenticated users can join Webinar.',
      }),
    ),
    notify_registrants: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Send notification email to registrants when the host updates a webinar.',
      }),
    ),
    on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Make the webinar on-demand',
    }),
    panelists_invitation_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable practice session.' }),
    question_and_answer: Schema.optionalKey(
      Schema.Struct({
        allow_anonymous_questions: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
          }),
        ),
        answer_questions: Schema.optionalKey(
          Schema.Literals(['only', 'all']).annotate({
            description:
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
          }),
        ),
        attendees_can_comment: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
          }),
        ),
        attendees_can_upvote: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
          }),
        ),
      }).annotate({
        description:
          "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      }),
    ),
    registrants_confirmation_email: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(20000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      }),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show social share buttons on the registration page.',
      }),
    ),
    survey_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
    ),
  }).annotate({ description: 'Webinar settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Webinar start time in GMT/UTC.' }),
  ),
  start_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time zone to format start_time.' }),
  ),
  topic: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Webinar topic.' }),
  ),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([5, 6, 9])
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
    }),
})
  .annotate({ description: 'Webinar object.' })
  .annotate({ identifier: 'WebinarInfo' })

export type WebinarInfo = Schema.Schema.Type<typeof WebinarInfoSchema>

export const WebinarInstancesSchema = Schema.Struct({
  webinars: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        start_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Start time.' }),
        ),
        uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar UUID.' })),
      }),
    ).annotate({ description: 'List of ended webinar instances.' }),
  ),
})
  .annotate({ description: 'List of webinars.' })
  .annotate({ identifier: 'WebinarInstances' })

export type WebinarInstances = Schema.Schema.Type<typeof WebinarInstancesSchema>

export const WebinarListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    webinars: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          agenda: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time of webinar creation.' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting duration.' }),
          ),
          host_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the host of the webinar.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              }),
          ),
          join_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Join URL of the webinar (using which others can join the webinar).',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Scheduled start time of the Webinar.' }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
            }),
          ),
          topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
            }),
          ),
        }),
      ).annotate({ description: 'List of webinar objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of webinars.' })
  .annotate({ identifier: 'WebinarList' })

export type WebinarList = Schema.Schema.Type<typeof WebinarListSchema>

export const WebinarMetricSchema = Schema.Struct({
  custom_keys: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Custom key associated with the Webinar.' }),
        ),
        value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Value of the custom key associated with the Webinar.' }),
        ),
      }),
    )
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Custom keys and values assigned to the Webinar.' }),
  ),
  dept: Schema.optionalKey(Schema.String.annotate({ description: 'Department of the host.' })),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'User email.' })),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Webinar end time.' }),
  ),
  has_3rd_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not TSP was used for the Webinar.',
    }),
  ),
  has_pstn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not PSTN was used for the Webinar.',
    }),
  ),
  has_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not recording was used for the Webinar.',
    }),
  ),
  has_screen_share: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not screen sharing was used for the Webinar.',
    }),
  ),
  has_sip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not SIP was used for the Webinar.',
    }),
  ),
  has_video: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not video was used for the Webinar.',
    }),
  ),
  has_voip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not VoIP was used for the Webinar.',
    }),
  ),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'User display name.' })),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
  ),
  participants: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Webinar participant count.' }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Webinar start time.' }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
  user_type: Schema.optionalKey(Schema.String.annotate({ description: 'User type.' })),
  uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Webinar UUID.' }),
  ),
})
  .annotate({ description: 'Webinar metric details.' })
  .annotate({ identifier: 'WebinarMetric' })

export type WebinarMetric = Schema.Schema.Type<typeof WebinarMetricSchema>

export const WebinarPanelistSchema = Schema.Struct({
  panelists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: "Panelist's email." }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: "Panelist's full name." })),
      }).annotate({ description: 'Panelist base object.' }),
    ).annotate({ description: 'List of panelist objects.' }),
  ),
})
  .annotate({ description: 'Webinar panelist.' })
  .annotate({ identifier: 'WebinarPanelist' })

export type WebinarPanelist = Schema.Schema.Type<typeof WebinarPanelistSchema>

export const WebinarPanelistListSchema = Schema.Struct({
  panelists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ...Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: "Panelist's ID." })),
        }).fields,
        ...Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: "Panelist's email." }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "Panelist's full name." }),
          ),
        }).annotate({ description: 'Panelist base object.' }).fields,
        ...Schema.Struct({
          join_url: Schema.optionalKey(Schema.String.annotate({ description: 'Join URL.' })),
        }).fields,
      }),
    ).annotate({ description: 'List of panelist objects.' }),
  ),
  total_records: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total records.' }),
  ),
})
  .annotate({ description: 'List of panelists.' })
  .annotate({ description: 'Webinar panelist.' })
  .annotate({ identifier: 'WebinarPanelistList' })

export type WebinarPanelistList = Schema.Schema.Type<typeof WebinarPanelistListSchema>

export const WebinarRegistrantSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's address." })),
  city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
  comments: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field that allows registrants to provide any questions or comments that they might have.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
    }),
  ),
  custom_questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        title: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }).annotate({ description: 'Custom Question.' }),
    ).annotate({ description: 'Custom questions.' }),
  ),
  email: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'A valid email address of the registrant.' }),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: "Registrant's first name." }),
  industry: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Industry." })),
  job_title: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's job title." })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: "Registrant's last name." }),
  ),
  no_of_employees: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
    }),
  ),
  org: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Organization." })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Phone number." })),
  purchasing_time_frame: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
    }),
  ),
  role_in_purchase_process: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: "Registrant's State/Province." }),
  ),
  zip: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's Zip/Postal Code." })),
})
  .annotate({ description: 'Registrant base object.' })
  .annotate({ description: 'Webinar registrant.' })
  .annotate({ identifier: 'WebinarRegistrant' })

export type WebinarRegistrant = Schema.Schema.Type<typeof WebinarRegistrantSchema>

export const WebinarRegistrantListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    registrants: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          ...Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Registrant ID.' })),
          }).fields,
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's address." }),
            ),
            city: Schema.optionalKey(Schema.String.annotate({ description: "Registrant's city." })),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A field that allows registrants to provide any questions or comments that they might have.',
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              }),
            ),
            custom_questions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  title: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }).annotate({ description: 'Custom Question.' }),
              ).annotate({ description: 'Custom questions.' }),
            ),
            email: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'A valid email address of the registrant.' }),
            first_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Registrant's first name." }),
            industry: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Industry." }),
            ),
            job_title: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's job title." }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ).annotate({ description: "Registrant's last name." }),
            ),
            no_of_employees: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              }),
            ),
            org: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Organization." }),
            ),
            phone: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Phone number." }),
            ),
            purchasing_time_frame: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              }),
            ),
            role_in_purchase_process: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's State/Province." }),
            ),
            zip: Schema.optionalKey(
              Schema.String.annotate({ description: "Registrant's Zip/Postal Code." }),
            ),
          })
            .annotate({ description: 'Registrant base object.' })
            .annotate({ description: ' Registrant.' }).fields,
          ...Schema.Struct({
            create_time: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'The time at which the registrant registered.' }),
            ),
            join_url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL using which an approved registrant can join the webinar.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
              }),
            ),
          }).fields,
        }),
      ).annotate({ description: 'List of registrant objects.' }),
    ),
  }).fields,
})
  .annotate({ description: 'List of users.' })
  .annotate({ description: 'List of users.' })
  .annotate({ identifier: 'WebinarRegistrantList' })

export type WebinarRegistrantList = Schema.Schema.Type<typeof WebinarRegistrantListSchema>

export const WebinarRegistrantQuestionsSchema = Schema.Struct({
  custom_questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        answers: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: "An array of answer choices. Can't be used for short answer type.",
          }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'State whether or not the custom question is required to be answered by a registrant.',
          }),
        ),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'Custom question.' })),
        type: Schema.optionalKey(
          Schema.Literals(['short', 'single_radio', 'single_dropdown', 'multiple']).annotate({
            description: 'The question-answer type.',
          }),
        ),
      }),
    ).annotate({ description: 'Array of Registrant Custom Questions.' }),
  ),
  questions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field_name: Schema.optionalKey(
          Schema.Literals([
            'last_name',
            'address',
            'city',
            'country',
            'zip',
            'state',
            'phone',
            'industry',
            'org',
            'job_title',
            'purchasing_time_frame',
            'role_in_purchase_process',
            'no_of_employees',
            'comments',
          ]).annotate({ description: 'Field name' }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'State whether the selected fields are required or optional.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Array of registration fields whose values should be provided by registrants during registration.',
    }),
  ),
})
  .annotate({ description: 'Webinar Registrant Questions' })
  .annotate({ identifier: 'WebinarRegistrantQuestions' })

export type WebinarRegistrantQuestions = Schema.Schema.Type<typeof WebinarRegistrantQuestionsSchema>

export const WebinarSettingsSchema = Schema.Struct({
  allow_multiple_devices: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
  ),
  alternative_hosts: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alternative host emails or IDs. Multiple values separated by comma.',
    }),
  ),
  approval_type: Schema.Literals([0, 1, 2])
    .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
    .annotate({
      description:
        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    }),
  attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
          description:
            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
        }),
      ),
    }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
  ),
  audio: Schema.Literals(['both', 'telephony', 'voip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
    .annotate({
      description: 'Determine how participants can join the audio portion of the webinar.',
    }),
  authentication_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    }),
  ),
  authentication_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    }),
  ),
  authentication_option: Schema.optionalKey(
    Schema.String.annotate({ description: 'Webinar authentication option id.' }),
  ),
  auto_recording: Schema.Literals(['local', 'cloud', 'none'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({
      description:
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    }),
  close_registration: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
  ),
  contact_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact email for registration' }),
  ),
  contact_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact name for registration' }),
  ),
  email_language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
    }),
  ),
  enforce_login: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    }),
  ),
  enforce_login_domains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    }),
  ),
  follow_up_absentees_email_notification: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
          description:
            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        }),
      ),
    }).annotate({ description: 'Send follow-up email to absentees.' }),
  ),
  follow_up_attendees_email_notification: Schema.optionalKey(
    Schema.Struct({
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
          description:
            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        }),
      ),
    }).annotate({ description: 'Send follow-up email to attendees.' }),
  ),
  global_dial_in_countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
  ),
  hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Default to HD video.',
  }),
  host_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
  ),
  meeting_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '`true`- Only authenticated users can join Webinar.' }),
  ),
  notify_registrants: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Send notification email to registrants when the host updates a webinar.',
    }),
  ),
  on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Make the webinar on-demand',
  }),
  panelists_invitation_email_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
    }),
  ),
  panelists_video: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
  ),
  post_webinar_survey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Zoom will open a survey page in attendees' browsers after leaving the webinar",
    }),
  ),
  practice_session: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Enable practice session.' },
  ),
  question_and_answer: Schema.optionalKey(
    Schema.Struct({
      allow_anonymous_questions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
        }),
      ),
      answer_questions: Schema.optionalKey(
        Schema.Literals(['only', 'all']).annotate({
          description:
            'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
        }),
      ),
      attendees_can_comment: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
        }),
      ),
      attendees_can_upvote: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
        }),
      ),
      enable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
        }),
      ),
    }).annotate({
      description:
        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
    }),
  ),
  registrants_confirmation_email: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
  ),
  registrants_email_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    }),
  ),
  registrants_restrict_number: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(20000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
    }),
  registration_type: Schema.Literals([1, 2, 3])
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
    }),
  show_share_button: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show social share buttons on the registration page.' }),
  ),
  survey_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
  ),
})
  .annotate({ description: 'Webinar settings.' })
  .annotate({ identifier: 'WebinarSettings' })

export type WebinarSettings = Schema.Schema.Type<typeof WebinarSettingsSchema>

export const WebinarUpdateSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Webinar duration (minutes). Used for scheduled webinar only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.Literals(['1', '2', '3', '4', '5', '6', '7'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
      .annotate({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      }),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  }),
  settings: Schema.Struct({
    ...Schema.Struct({
      allow_multiple_devices: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
      ),
      alternative_hosts: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Alternative host emails or IDs. Multiple values separated by comma.',
        }),
      ),
      approval_type: Schema.Literals([0, 1, 2])
        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
        .annotate({
          description:
            '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        }),
      attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
              description:
                '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
            }),
          ),
        }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
      ),
      audio: Schema.Literals(['both', 'telephony', 'voip'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
        .annotate({
          description: 'Determine how participants can join the audio portion of the webinar.',
        }),
      authentication_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
        }),
      ),
      authentication_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
        }),
      ),
      authentication_option: Schema.optionalKey(
        Schema.String.annotate({ description: 'Webinar authentication option id.' }),
      ),
      auto_recording: Schema.Literals(['local', 'cloud', 'none'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
        .annotate({
          description:
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        }),
      close_registration: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
      ),
      contact_email: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact email for registration' }),
      ),
      contact_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact name for registration' }),
      ),
      email_language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
        }),
      ),
      enforce_login: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
        }),
      ),
      enforce_login_domains: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
        }),
      ),
      follow_up_absentees_email_notification: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
              description:
                '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
            }),
          ),
        }).annotate({ description: 'Send follow-up email to absentees.' }),
      ),
      follow_up_attendees_email_notification: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
              description:
                '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
            }),
          ),
        }).annotate({ description: 'Send follow-up email to attendees.' }),
      ),
      global_dial_in_countries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
      ),
      hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Default to HD video.',
      }),
      host_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
      ),
      meeting_authentication: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '`true`- Only authenticated users can join Webinar.',
        }),
      ),
      notify_registrants: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send notification email to registrants when the host updates a webinar.',
        }),
      ),
      on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Make the webinar on-demand',
      }),
      panelists_invitation_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
        }),
      ),
      panelists_video: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
      ),
      post_webinar_survey: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Zoom will open a survey page in attendees' browsers after leaving the webinar",
        }),
      ),
      practice_session: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Enable practice session.' }),
      question_and_answer: Schema.optionalKey(
        Schema.Struct({
          allow_anonymous_questions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            }),
          ),
          answer_questions: Schema.optionalKey(
            Schema.Literals(['only', 'all']).annotate({
              description:
                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
            }),
          ),
          attendees_can_comment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            }),
          ),
          attendees_can_upvote: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            }),
          ),
          enable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
            }),
          ),
        }).annotate({
          description:
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
        }),
      ),
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send confirmation email to registrants' }),
      ),
      registrants_email_notification: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
        }),
      ),
      registrants_restrict_number: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(20000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description:
            'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        }),
      registration_type: Schema.Literals([1, 2, 3])
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        }),
      show_share_button: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show social share buttons on the registration page.',
        }),
      ),
      survey_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
      ),
    }).annotate({ description: 'Webinar settings.' }).fields,
    ...Schema.Struct({
      registrants_confirmation_email: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send confirmation email to registrants.' }),
      ),
    }).fields,
  }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields type' })),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([5, 6, 9])
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
    }),
})
  .annotate({ description: 'Base webinar object for sessions.' })
  .annotate({ description: 'Webinar object' })
  .annotate({ identifier: 'WebinarUpdate' })

export type WebinarUpdate = Schema.Schema.Type<typeof WebinarUpdateSchema>

export const ZoomRoomSchema = Schema.Struct({
  account_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zoom room email type.' }),
  ),
  calender_name: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom calendar name.' })),
  camera: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room camera.' })),
  device_ip: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room device IP.' })),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room email.' })),
  health: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room ID.' })),
  issues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Zoom Room issues.' }),
  ),
  last_start_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zoom room last start time.' }),
  ),
  location: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room location.' })),
  microphone: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room microphone.' })),
  room_name: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room name.' })),
  speaker: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room speaker.' })),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room status.' })),
})
  .annotate({ description: 'Zoom room.' })
  .annotate({ identifier: 'ZoomRoom' })

export type ZoomRoom = Schema.Schema.Type<typeof ZoomRoomSchema>

export const ZoomRoomListSchema = Schema.Struct({
  ...Schema.Struct({
    next_page_token: Schema.optionalKey(Schema.String),
    page_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({ description: 'The page number of the current results.' }),
    page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({ description: 'The number of records returned with a single API call.' }),
    total_records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The total number of all the records available across pages.',
      }),
    ),
  }).annotate({ description: 'Pagination Object.' }).fields,
  ...Schema.Struct({
    zoom_rooms: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          account_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom room email type.' }),
          ),
          calender_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom calendar name.' }),
          ),
          camera: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room camera.' })),
          device_ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom room device IP.' }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room email.' })),
          health: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room ID.' })),
          issues: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Zoom Room issues.' }),
          ),
          last_start_time: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom room last start time.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom room location.' }),
          ),
          microphone: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom room microphone.' }),
          ),
          room_name: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room name.' })),
          speaker: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zoom room speaker.' }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: 'Zoom room status.' })),
        }).annotate({ description: 'Zoom room.' }),
      ).annotate({ description: 'Array of Zoom Rooms' }),
    ),
  }).fields,
})
  .annotate({ description: 'Zoom Room List' })
  .annotate({ identifier: 'ZoomRoomList' })

export type ZoomRoomList = Schema.Schema.Type<typeof ZoomRoomListSchema>

export const AuthenticationusersettingsSchema = Schema.Union([
  Schema.Struct({
    authentication_option: Schema.optionalKey(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['update', 'delete', 'add']).annotate({
            description:
              'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
          }),
        ),
        default_option: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Specify whether you would like to set this authentication option as the default option or not.',
          }),
        ),
        domains: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `meeting_authentication`.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique name for the authentication option.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['enforce_login', 'enforce_login_with_domains']).annotate({
            description:
              ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.',
          }),
        ),
      }).annotate({ description: 'Meeting Authentication Options' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
      }),
    ),
  }).annotate({
    description:
      'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
  }),
  Schema.Struct({
    authentication_option: Schema.optionalKey(
      Schema.Struct({
        action: Schema.optionalKey(
          Schema.Literals(['update', 'delete', 'add']).annotate({
            description:
              'Specify the action that you would like to take via this API request:<br>\n\n* `update`: Choose this value if you are updating an existing authentication option.\n* `show` : Choose this value if you would like this option to be one of the authentication options that the host can use for sharing the recording settings. \n* `hide`:  Choose this value if you would like this option to not be made available to the host for recording sharing settings.  ',
          }),
        ),
        default_option: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Specify whether you would like to set this authentication option as the default option or not.',
          }),
        ),
        domains: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `recording_authentication`.<br><br>\n\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique name for the authentication option.' }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['internally', 'enforce_login', 'enforce_login_with_domains']).annotate({
            description:
              'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
          }),
        ),
      }).annotate({ description: 'Specify the authentication options for this account.' }),
    ),
    recording_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      }),
    ),
  }).annotate({
    description:
      'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
  }),
]).annotate({ identifier: 'authenticationusersettings' })

export type Authenticationusersettings = Schema.Schema.Type<typeof AuthenticationusersettingsSchema>

export const CreateWebinarSchema = Schema.Struct({
  agenda: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar description.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Webinar duration (minutes). Used for scheduled webinars only.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
    }),
  ),
  recurrence: Schema.Struct({
    end_date_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
      }),
    monthly_day: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    ),
    monthly_week: Schema.optionalKey(
      Schema.Literals([-1, 1, 2, 3, 4]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      }),
    ),
    monthly_week_day: Schema.optionalKey(
      Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      }),
    ),
    repeat_interval: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      }),
    ),
    type: Schema.Literals([1, 2, 3]).annotate({
      description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      }),
    ),
  }).annotate({
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  }),
  settings: Schema.Struct({
    allow_multiple_devices: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: Schema.Literals([0, 1, 2])
      .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
      .annotate({
        description:
          'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      }),
    attendees_and_panelists_reminder_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
          }),
        ),
      }).annotate({ description: 'Send reminder email to attendees and panelists.' }),
    ),
    audio: Schema.Literals(['both', 'telephony', 'voip'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('both')))
      .annotate({
        description: 'Determine how participants can join the audio portion of the meeting.',
      }),
    authentication_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
      }),
    ),
    authentication_option: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
      }),
    ),
    auto_recording: Schema.Literals(['local', 'cloud', 'none'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    close_registration: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Close registration after event date.' }),
    ),
    contact_email: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for registration' }),
    ),
    contact_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact name for registration' }),
    ),
    email_language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
      }),
    ),
    enforce_login_domains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
      }),
    ),
    follow_up_absentees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to absentees.' }),
    ),
    follow_up_attendees_email_notification: Schema.optionalKey(
      Schema.Struct({
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]).annotate({
            description:
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          }),
        ),
      }).annotate({ description: 'Send follow-up email to attendees.' }),
    ),
    global_dial_in_countries: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of global dial-in countries' }),
    ),
    hd_video: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Default to HD video.',
    }),
    host_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when host joins webinar.' }),
    ),
    meeting_authentication: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
      }),
    ),
    on_demand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Make the webinar on-demand',
    }),
    panelists_invitation_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Enable practice session.' }),
    question_and_answer: Schema.optionalKey(
      Schema.Struct({
        allow_anonymous_questions: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
          }),
        ),
        answer_questions: Schema.optionalKey(
          Schema.Literals(['only', 'all']).annotate({
            description:
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
          }),
        ),
        attendees_can_comment: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
          }),
        ),
        attendees_can_upvote: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
          }),
        ),
        enable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
          }),
        ),
      }).annotate({
        description:
          "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      }),
    ),
    registrants_email_notification: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(20000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      }),
    registration_type: Schema.Literals([1, 2, 3])
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      }),
    show_share_button: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Show social share buttons on the registration page.',
      }),
    ),
    survey_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Survey url for post webinar survey' }),
    ),
  }).annotate({ description: 'Create Webinar settings.' }),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
    }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Webinar topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.String.annotate({ description: 'Tracking fields type' }),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'Tracking fields value' })),
      }),
    ).annotate({ description: 'Tracking fields' }),
  ),
  type: Schema.Literals([5, 6, 9])
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
    }),
})
  .annotate({ description: 'Base webinar object for sessions.' })
  .annotate({ identifier: 'create_webinar' })

export type CreateWebinar = Schema.Schema.Type<typeof CreateWebinarSchema>

export const ListmeetingmetricsSchema = Schema.Struct({
  custom_keys: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Custom key associated with the meeting.' }),
        ),
        value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Value of the custom key associated with the meeting.' }),
        ),
      }),
    )
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Custom keys and values assigned to the meeting.' }),
  ),
  dept: Schema.optionalKey(Schema.String.annotate({ description: 'Department of the host.' })),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address of the host.' })),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Meeting end time.' }),
  ),
  has_3rd_party_audio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
    }),
  ),
  has_pstn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not the PSTN was used in the meeting.',
    }),
  ),
  has_recording: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not the recording feature was used in the meeting. ',
    }),
  ),
  has_screen_share: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not screenshare feature was used in the meeting.',
    }),
  ),
  has_sip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not someone joined the meeting using SIP.',
    }),
  ),
  has_video: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not video was used in the meeting.',
    }),
  ),
  has_voip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether or not VoIP was used in the meeting.',
    }),
  ),
  host: Schema.optionalKey(Schema.String.annotate({ description: 'Host display name.' })),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
  ),
  in_room_participants: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Zoom Room participants in the meeting.',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Meeting participant count.' }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Meeting start time.' }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ description: 'Meeting topic.' })),
  tracking_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'Label of the tracking field.' }),
        ),
        value: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'Value of the tracking field.' }),
        ),
      }),
    ).annotate({ description: 'Tracking fields and values assigned to the meeting.' }),
  ),
  user_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'License type of the user.' }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
    }),
  ),
})
  .annotate({ description: 'Meeting metric details.' })
  .annotate({ identifier: 'listmeetingmetrics' })

export type Listmeetingmetrics = Schema.Schema.Type<typeof ListmeetingmetricsSchema>

export const RecurrenceWebinarSchema = Schema.Struct({
  end_date_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    }),
  ),
  end_times: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(365))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
    }),
  monthly_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    }),
  ),
  monthly_week: Schema.optionalKey(
    Schema.Literals([-1, 1, 2, 3, 4]).annotate({
      description:
        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    }),
  ),
  monthly_week_day: Schema.optionalKey(
    Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
      description:
        "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    }),
  ),
  repeat_interval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
    }),
  ),
  type: Schema.Literals([1, 2, 3]).annotate({
    description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
  }),
  weekly_days: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
    }),
  ),
})
  .annotate({
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  })
  .annotate({ identifier: 'recurrence-webinar' })

export type RecurrenceWebinar = Schema.Schema.Type<typeof RecurrenceWebinarSchema>

export const TspGlobalDialInSchema = Schema.Struct({
  audio_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
    }),
  ),
}).annotate({ identifier: 'tsp-global-dial-in' })

export type TspGlobalDialIn = Schema.Schema.Type<typeof TspGlobalDialInSchema>

export const AccountIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DeviceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FeedbackIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FromDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
)
export const GroupIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LoginTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['0', '1', '99', '100', '101'])),
)
export const McParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
  ),
)
export const MeetingIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const MeetingId4MetricsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MeetingId4RecordingParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MeetingIdNumberParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MeetingTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['scheduled', 'live', 'upcoming']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('live')),
    ),
  ),
)
export const MeetingTypePastParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['past', 'pastOne', 'live']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('live')),
    ),
  ),
)
export const MeetingTypePast2ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['past', 'pastOne', 'live']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('live')),
    ),
  ),
)
export const MeetingTypePast3ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['past', 'pastOne', 'live']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('live')),
    ),
  ),
)
export const MeetingUUIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MemberIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NextPageTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OccurrenceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PageNumberParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt())
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const PageSizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const PageSize4QosParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isLessThanOrEqualTo(10))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const PageTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ParticipantIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RecordingDeleteActionParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['trash', 'delete']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('trash')),
    ),
  ),
)
export const RecordingIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RegistrantIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RegistrantStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['pending', 'approved', 'denied']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('approved')),
    ),
  ),
)
export const RoleIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SessionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TSPIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
  ),
)
export const ToDateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
)
export const TrackingSourceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TransferEmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TransferMeetingParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const TransferRecordingParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const TransferWebinarParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const TrashParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WebhookIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WebinarIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const WebinarId4MetricsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WebinarTypePastParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['past', 'live']).pipe(Schema.withDecodingDefaultType(Effect.succeed('live'))),
  ),
)
export const WebinarTypePast2ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['past', 'live']).pipe(Schema.withDecodingDefaultType(Effect.succeed('live'))),
  ),
)
export const WebinarUUIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ZoomRoomIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TrashTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('meeting_recordings'))),
  ),
)

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const ClientCredentialsSecurityScheme = {
  description: 'Client Credentials Flow for ChatBots',
  flows: { clientCredentials: { scopes: {}, tokenUrl: 'https://api.zoom.us/oauth/token' } },
  type: 'oauth2',
}
export const OAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://zoom.us/oauth/authorize',
      scopes: {},
      tokenUrl: 'https://zoom.us/oauth/token',
    },
  },
  type: 'oauth2',
}

export const RecordingStatusUpdateBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ action: Schema.optionalKey(Schema.Literal('recover')) }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({ action: Schema.optionalKey(Schema.Literal('recover')) }),
        ),
      ),
    },
  },
  required: true,
  'x-examples': { 'application/json': { action: 'recover' } },
}
export const UpdateChannelBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'A new name for the channel.' }),
          }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            name: Schema.String.annotate({ description: 'A new name for the channel.' }),
          }),
        ),
      ),
    },
  },
  'x-examples': { 'application/json': { name: 'Share happiness channel' } },
}
export const UploadVBRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            file: Schema.optionalKey(
              Schema.String.annotate({ description: "Provide the file's path here." }),
            ),
          }),
        ),
      ),
    },
  },
}
